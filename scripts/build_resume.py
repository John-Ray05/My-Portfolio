"""Build the CV in reading order. Install the reportlab package before running."""
from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, HRFlowable

ROOT = Path(__file__).resolve().parents[1]
INK = colors.HexColor('#172033')
styles = {
    'name': ParagraphStyle('name', fontName='Helvetica-Bold', fontSize=17, leading=20, alignment=TA_CENTER, textColor=INK, spaceAfter=4),
    'subtitle': ParagraphStyle('subtitle', fontName='Helvetica', fontSize=9, leading=11, alignment=TA_CENTER, textColor=INK, spaceAfter=3),
    'contact': ParagraphStyle('contact', fontName='Helvetica', fontSize=8, leading=10, alignment=TA_CENTER, textColor=INK, spaceAfter=6),
    'heading': ParagraphStyle('heading', fontName='Helvetica-Bold', fontSize=9.5, leading=12, textColor=INK, spaceBefore=7, spaceAfter=2, keepWithNext=True),
    'body': ParagraphStyle('body', fontName='Helvetica', fontSize=8.7, leading=11, textColor=INK, spaceAfter=2),
    'label': ParagraphStyle('label', fontName='Helvetica-Bold', fontSize=9, leading=11, textColor=INK, spaceAfter=2, keepWithNext=True),
    'bullet': ParagraphStyle('bullet', fontName='Helvetica', fontSize=8.7, leading=11, textColor=INK, leftIndent=9, firstLineIndent=-7, spaceAfter=2),
}
story=[]
def p(text, style='body'): story.append(Paragraph(text,styles[style]))
def bullet(text): p('&#8226; '+text,'bullet')
def link(title,url): return f'<link href="{url}" color="#2457b8">{title}</link>'
def heading(text):
    p(text,'heading')
    story.append(HRFlowable(width='100%',thickness=.4,color=colors.HexColor('#a9b3c1'),spaceAfter=4))

p('JOHN RAY SIGLOS','name')
p('Full-Stack Engineer | Vue 3 / TypeScript + Laravel | Open to Remote, Hybrid &amp; Contract','subtitle')
p('Manila, Philippines (UTC+8) | '+link('johnraysiglos@gmail.com','mailto:johnraysiglos@gmail.com')+' | '+link('LinkedIn','https://www.linkedin.com/in/john-ray-siglos/')+' | '+link('GitHub','https://github.com/John-Ray05')+' | '+link('Portfolio','https://john-ray05.github.io/My-Portfolio/'),'contact')
heading('PROFESSIONAL SUMMARY')
p('Full-Stack Engineer with 2.5 years building production Vue 3/TypeScript and Laravel applications for US clients. Focused on interactive 2D product customizers, reusable components, and rendering performance.')
heading('WORK EXPERIENCE')
p('Qstrike Innovations Phils., OPC | Philippines (Remote / Hybrid)','label')
p('<b>Associate Software Engineer (Frontend + Laravel API)</b> | July 2024 - Present')
p('<i>Software Engineer Intern | March - June 2024; converted to full-time before graduation.</i>')
bullet('Develop and maintain a 2D product customizer (Vue 3, Inertia.js, Laravel, TypeScript, PixiJS, HTML5 Canvas) for a multi-tenant platform handling 100K+ designs per quarter.')
bullet('Reduced peak canvas memory usage by <b>55%</b> and PDF generation time by <b>40%</b> through off-screen buffer reuse, client-side image compression, and sequential vector rendering during batch exports.')
bullet('Built indexed SQL queries and AWS S3 workflows for order lookups, role-based tenant access, co-browsing support, and analytics tracking.')
bullet('Maintain a modular 2D rendering engine in a Lerna monorepo; fixed production rendering bugs in font strokes, curved text, and typography, and published versioned internal packages.')
bullet('Built a Vue 3 + Pinia style picker library using Vite library mode, dual ESM/UMD exports, and generated TypeScript declarations.')
bullet('Collaborate asynchronously with US-based stakeholders across time zones through Jira, daily standups, and Git-based code reviews.')
heading('TECHNICAL SKILLS')
p('<b>Frontend:</b> Vue 3, TypeScript, Pinia, Inertia.js, React, Angular, Tailwind CSS, PixiJS, HTML5 Canvas')
p('<b>Backend:</b> Laravel, PHP 8, MySQL, REST APIs, Laravel Sanctum/Passport')
p('<b>Cloud &amp; Tooling:</b> AWS S3, Docker, Git, CI/CD, Vite, Lerna, npm publishing')
p('<b>Unit testing:</b> Jasmine/Karma (Angular) - Movie Diary personal project')
heading('SELECTED PROJECTS')
p('BIMS-V2: Barangay E-Governance Portal | Capstone Leader &amp; Lead Full-Stack Developer','label')
bullet('Digitized resident profiling and workflows for 4,000+ residents using Laravel, PHP, MySQL, Livewire, Alpine.js, and Tailwind CSS with role-based access.')
bullet('Generated official certificates with QR verification and Google Maps household mapping. '+link('View BIMS-V2 repository','https://github.com/John-Ray05/BIMS_V2'))
p('Movie Diary: Angular Watchlist | Personal Project','label')
bullet('Angular watchlist with a JSON Server REST API to add, search, and archive movies. '+link('View Movie Diary repository','https://github.com/John-Ray05/Movie-Diary-Full-Stack'))
bullet('Added Jasmine/Karma tests for HTTP failures, partial bulk archiving, search filtering, form validation, and save/retry state.')
p('Finding Dormie: Student Housing Locator | Frontend &amp; Mobile Developer','label')
bullet('React Native / Expo app with map-based dormitory search, geolocation, and AsyncStorage offline caching.')
heading('EDUCATION')
p('La Verdad Christian College, Inc. | Apalit, Pampanga | 2020 - 2024','label')
p('Bachelor of Science in Information Systems (BSIS)')
p('Department Head of Creatives, Association of ICT Majors (AIM): UI/UX design, branding, and technical workshops.')
heading('COURSES &amp; CERTIFICATES')
p(link('Master Full-Stack Web Development with Laravel &amp; PHP','https://coursera.org/share/f55bb3dcaf2c157592c1af0bbc0463bc')+' - Coursera')
p('Angular series (4 courses) - Coursera: '+', '.join([
    link('Introduction to Angular','https://coursera.org/share/e01eab098819ddb278e085279b6836f2'),
    link('Building Web Applications','https://coursera.org/share/0ce91a4a09a945f03328b446cf735a86'),
    link('Forms and REST API Integration','https://coursera.org/share/56cdebc9b9b5acbf8cd6ae37675e688b'),
    link('State Management and Testing','https://coursera.org/share/8c16fddbac5ce9e9f29bb35031544faf'),
]))
SimpleDocTemplate(str(ROOT/'public/resume.pdf'),pagesize=letter,rightMargin=36,leftMargin=36,topMargin=28,bottomMargin=28,title='John Ray Siglos - Resume',author='John Ray Siglos').build(story)
print('Built public/resume.pdf in top-to-bottom reading order.')
