import pathlib
code = open('navbar_code.tsx', encoding='utf-8').read()
pathlib.Path('components/Navbar.tsx').write_text(code, encoding='utf-8')
print('Done! Lines:', len(code.splitlines()))
