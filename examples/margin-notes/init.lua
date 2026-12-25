-- Private notes beside your code. The files themselves never change.
local red = require("red")
local anchor = require("anchor")

local NAMESPACE = "margin-notes"

-- Storage belongs to the plugin, not to a project, so the folder is in the key.
local function storage_key(ctx)
    return "notes:" .. ctx.config.get("cwd")
end

local function load(ctx)
    local notes = ctx.storage.get(storage_key(ctx))
    return type(notes) == "table" and notes or red.array()
end

local function save(ctx, notes)
    ctx.storage.set(storage_key(ctx), notes)
end

-- The open document as a list of lines. Without a path, the one you are in.
local function read(ctx, path)
    local snapshot, err = ctx.documents.snapshot(path)
    if snapshot == nil then
        return nil, err
    end
    local document = snapshot.document
    document.lines = ctx.util.split(document.text, "\n")
    return document
end

local function note_at(notes, document, line)
    for _, note in ipairs(notes) do
        if note.path == document.path and anchor.find(document.lines, note.anchor) == line then
            return note
        end
    end
end

-- Draw the notes of every file on screen, and remember where they are now.
local function render(ctx)
    local layout = ctx.editor.windows()
    if layout == nil then
        return
    end

    local documents, seen = {}, {}
    for _, window in ipairs(layout.windows) do
        local path = window.buffer_path
        if type(path) == "string" and not seen[path] then
            seen[path] = true
            local document = read(ctx, path)
            if document then
                table.insert(documents, document)
            end
        end
    end

    local notes = load(ctx)
    local theme = ctx.snapshot.info().theme
    local style = { fg = theme.colors["editorWarning.foreground"], bold = false, italic = true }
    local decorations, signs, moved = red.array(), red.array(), false
    for _, document in ipairs(documents) do
        for _, note in ipairs(notes) do
            local line = note.path == document.path and anchor.find(document.lines, note.anchor)
            if line then
                local now = anchor.at(document.lines, line)
                if not ctx.util.equal(now, note.anchor) then
                    note.anchor, moved = now, true
                end
                table.insert(decorations, {
                    buffer_index = document.buffer_index,
                    line = line,
                    anchor = "eol",
                    text = "  » " .. note.text,
                    style = style,
                })
                table.insert(signs, {
                    buffer_index = document.buffer_index,
                    line = line,
                    text = "»",
                })
            end
        end
    end
    if moved then
        save(ctx, notes)
    end
    ctx.ui.set_decorations(NAMESPACE, decorations)
    ctx.ui.set_gutter_signs(NAMESPACE, signs)
end

red.command {
    name = "MarginNote",
    title = "Add or edit the note on this line",
    category = "Notes",
    run = function(ctx)
        local cursor = ctx.editor.cursor()
        local document, err = read(ctx)
        if document == nil then
            return nil, err
        end
        if type(document.path) ~= "string" then
            ctx.ui.message("Save the file before adding a note")
            return
        end
        if ctx.text.trim(document.lines[cursor.y + 1] or "") == "" then
            ctx.ui.message("Put the cursor on a line with text")
            return
        end

        local existing = note_at(load(ctx), document, cursor.y)
        local text = ctx.ui.input {
            title = existing and "Edit note" or "New note",
            initial = existing and existing.text or "",
        }
        if text == nil then
            return
        end

        -- Load again: anything can happen while a dialog is open.
        local notes = load(ctx)
        local note = note_at(notes, document, cursor.y)
        if note then
            note.text = text
        else
            table.insert(notes, {
                path = document.path,
                text = text,
                anchor = anchor.at(document.lines, cursor.y),
            })
        end
        save(ctx, notes)
        render(ctx)
    end,
}

local function rows(ctx, notes)
    local folder = ctx.config.get("cwd") .. "/"
    local items = red.array()
    for index, note in ipairs(notes) do
        local path = ctx.util.strip_prefix(note.path, folder) or note.path
        table.insert(items, {
            id = tostring(index),
            label = note.text,
            annotation = path .. ":" .. note.anchor.line + 1,
            data = note,
            preview = { path = note.path, line = note.anchor.line, column = 0 },
        })
    end
    return items
end

red.command {
    name = "MarginNotes",
    title = "List all notes",
    category = "Notes",
    scope = "global",
    run = function(ctx)
        local notes = load(ctx)
        if #notes == 0 then
            ctx.ui.message("No notes in this project yet")
            return
        end

        local picker
        picker = ctx.ui.picker {
            title = "Margin notes",
            items = rows(ctx, notes),
            options = {
                placeholder = "Search your notes…",
                actions = { { action = "delete", key = "Ctrl-d", label = "Delete note" } },
            },
            selected = function(item)
                ctx.editor.open_location {
                    path = item.data.path,
                    line = item.data.anchor.line,
                    column = 0,
                }
            end,
            action = function(event)
                if event.action ~= "delete" or event.item == nil then
                    return
                end
                local current = load(ctx)
                for index, note in ipairs(current) do
                    if ctx.util.equal(note, event.item.data) then
                        table.remove(current, index)
                        break
                    end
                end
                save(ctx, current)
                picker:items(rows(ctx, current))
                render(ctx)
            end,
        }
    end,
}

local function refresh(ctx)
    ctx.time.debounce("render", 50, function()
        ctx.tasks.latest("render", function()
            render(ctx)
        end)
    end)
end

red.on("buffer:changed", refresh)
red.on("file:opened", refresh)
red.on("file:reloaded", refresh)
red.on("window:buffer_changed", refresh)
red.on("window:layout_changed", refresh)
red.on("theme:changed", refresh)

-- Runs at startup and after every reload, when no other event would come.
red.lifecycle("activate", refresh)
