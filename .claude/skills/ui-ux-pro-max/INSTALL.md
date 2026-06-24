# UI/UX Pro Max — installed skill

Source: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill (v2.6.2, MIT)

This is a project-level Claude Code skill. It activates automatically on UI/UX
design tasks (building pages/components, choosing colors/typography, reviewing UI).

## Layout
- `SKILL.md` — skill instructions (auto-loaded by Claude Code)
- `scripts/` — Python search engine (`search.py`, `core.py`, `design_system.py`)
- `data/` — CSV databases (styles, colors, fonts, charts, UX rules, per-stack guidelines)

## Requirements
Python 3.x (used by the search engine; no extra packages needed).

## Manual usage examples
```bash
python3 scripts/search.py "minimalism dark mode" --domain style
python3 scripts/search.py "beauty spa wellness service" --design-system -p "Serenity Spa"
python3 scripts/search.py "list performance navigation" --stack react-native
```
