# Website guide source

`guide.src.html` is the guide's content. To rebuild the PDF (needs Node with Playwright, Python with pypdf and reportlab):

    cd guide-source && python3 build.py

It writes `Amy-Louise-Crisp-Website-Guide.pdf` here; copy it to the repo root.
Screenshots in `img/` come from a local copy of the site (admin) and the live site (front end).
