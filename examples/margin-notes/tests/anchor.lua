local red = require("red")
local anchor = require("anchor")

-- One letter per line: "abc" is a file with the lines a, b and c.
local function lines(text)
    local list = {}
    for letter in text:gmatch(".") do
        table.insert(list, letter)
    end
    return list
end

local function follows(before, line, after)
    return anchor.find(lines(after), anchor.at(lines(before), line))
end

red.test("stays on an untouched line", function()
    assert(follows("abc", 1, "abc") == 1)
end)

red.test("follows a line pushed down or pulled up", function()
    assert(follows("abc", 1, "xxabc") == 3)
    assert(follows("abc", 2, "bc") == 1)
end)

red.test("survives an edit of the line itself", function()
    assert(follows("abc", 1, "aBc") == 1)
end)

red.test("prefers the copy with the same neighbors, then the closest", function()
    assert(follows("a}b}", 1, "xx}xa}b}") == 5)
    assert(follows("abc", 1, "bxxbxxx") == 0)
end)

red.test("reports a deleted line as gone", function()
    assert(follows("abc", 1, "ac") == nil)
end)

red.test("trusts a note that knows only its line", function()
    assert(anchor.find(lines("abc"), { line = 1 }) == 1)
    assert(anchor.find(lines("abc"), { line = 9 }) == nil)
end)
