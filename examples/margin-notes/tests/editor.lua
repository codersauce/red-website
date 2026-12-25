local red = require("red")

local SOURCE = "local a = 1\nlocal b = 2\nlocal c = 3\n"

local function type_text(steps, text)
    for letter in text:gmatch(".") do
        table.insert(steps, { key = letter })
    end
    table.insert(steps, { key = "Enter" })
    return steps
end

local function run(t, steps, command)
    return t:run {
        command = command or "MarginNote",
        buffers = { { name = "a.lua", text = SOURCE } },
        steps = steps,
    }
end

red.test("shows a note without changing the file", function(t)
    local r = run(t, type_text({}, "why"))
    assert(r.screen[1]:find("» 1 local a = 1  » why", 1, true))
    assert(r.text == SOURCE and r.revision == 0)
end)

red.test("notes survive a reload", function(t)
    local steps = type_text({}, "why")
    table.insert(steps, { reload = true })
    table.insert(steps, { advance_ms = 50 })
    assert(run(t, steps).screen[1]:find("» why", 1, true))
end)

red.test("a second note on the line replaces the first", function(t)
    local steps = type_text({}, "old")
    table.insert(steps, { command = "MarginNote" })
    type_text(steps, "new")
    local r = run(t, steps)
    assert(r.screen[1]:find("» new", 1, true) and not r.screen[1]:find("old", 1, true))
end)

red.test("Escape keeps things as they were", function(t)
    assert(not run(t, { { key = "x" }, { key = "Escape" } }).screen[1]:find("»", 1, true))
end)

red.test("the list shows the note and its place", function(t)
    local steps = type_text({}, "why")
    table.insert(steps, { command = "MarginNotes" })
    local r = run(t, steps)
    assert(r.dialog and table.concat(r.screen, "\n"):find("why a.lua:1", 1, true))
end)
