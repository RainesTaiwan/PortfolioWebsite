# Notes generator

Generates the static pages under `frontend/public/leetcode/` and `frontend/public/learn/`.

```
python tools/notes/batch1.py     # LeetCode pages (one script per batch)
python tools/notes/index.py      # /leetcode/ overview
python tools/notes/pitfalls.py   # /leetcode/pitfalls.html
python tools/notes/learn.py      # /learn/ learning map (edit DONE_UNTIL / CURRENT to update progress)
```

`cards.json` holds the flashcard data (same content as the Anki deck).
