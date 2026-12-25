-- Private notes beside your code. The files themselves never change.
local red = require("red")

local NAMESPACE = "margin-notes"
local notes = {}

-- The open document. Without a path, the one you are in.
local function read(ctx, path)
    local snapshot, err = ctx.documents.snapshot(path)
    if snapshot == nil then
        return nil, err
    end
    return snapshot.document
end

local function render(ctx)
    local document = read(ctx)
    if document == nil then
        return
    end

    local theme = ctx.snapshot.info().theme
    local style = { fg = theme.colors["editorWarning.foreground"], bold = false, italic = true }
    local decorations, signs = red.array(), red.array()
    for _, note in ipairs(notes) do
        if note.path == document.path then
            table.insert(decorations, {
                buffer_index = document.buffer_index,
                line = note.anchor.line,
                anchor = "eol",
                text = "  » " .. note.text,
                style = style,
            })
            table.insert(signs, {
                buffer_index = document.buffer_index,
                line = note.anchor.line,
                text = "»",
            })
        end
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

        local text = ctx.ui.input { title = "New note", initial = "" }
        if text == nil then
            return
        end

        table.insert(notes, {
            path = document.path,
            text = text,
            anchor = { line = cursor.y },
        })
        render(ctx)
    end,
}
