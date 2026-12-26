-- Private notes beside your code. The files themselves never change.
local red = require("red")

red.command {
    name = "MarginNote",
    title = "Add or edit the note on this line",
    category = "Notes",
    run = function(ctx)
        local text = ctx.ui.input { title = "New note", initial = "" }
        if text == nil then
            return
        end
        ctx.ui.message("You wrote: " .. text)
    end,
}
