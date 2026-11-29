# Instrucciones por integrante (máx. 4)

Cada integrante trabaja en su propia rama y edita **su** archivo de lección
(`data/leccion-N.js`) y **la sección Integrantes del README.md**.
Como los 4 editan la misma línea del README, se produce un **conflicto real** que
el grupo debe resolver en el video.

## Antes de empezar (todos)
Instalar Git y tener cuenta de GitHub. No se necesita nada más: el proyecto se abre con doble clic en `index.html`.

---
## Integrante 1: Líder del repositorio + lección "Lo básico"
1. Descomprime el proyecto y, dentro de la carpeta `git-explicado`:
   ```bash
   git init
   git add .
   git commit -m "Proyecto base"
   git branch -M main
   ```
2. Crea un repositorio VACÍO en GitHub (sin README) y conéctalo:
   ```bash
   git remote add origin [URL_DEL_REPOSITORIO]
   git push -u origin main
   ```
3. En GitHub: Settings > Collaborators, invita a los otros 3 integrantes.
4. Crea tu rama:
   ```bash
   git checkout -b feature/[TU_NOMBRE]
   ```
5. Edita `data/leccion-1.js`: pon tu nombre en `author` y agrega comandos:
   `git clone`, `git status`, `git add`, `git commit`, `git log`.
6. En `README.md`, sección Integrantes, reemplaza la línea por: `- [Tu nombre]: líder del repo, lección 1`
7. Sube y abre el PR:
   ```bash
   git add .
   git commit -m "Agrega lección 1: lo básico"
   git push origin feature/[TU_NOMBRE]
   ```
   En GitHub: Compare & pull request > base `main`. Describe tus cambios.

---
## Integrante 2: Lección "Ramas"
1. Acepta la invitación y clona:
   ```bash
   git clone [URL_DEL_REPOSITORIO]
   cd git-explicado
   git checkout -b feature/[TU_NOMBRE]
   ```
2. Edita `data/leccion-2.js`: tu nombre en `author` y comandos:
   `git branch`, `git checkout -b`, `git switch`, `git branch -d`.
3. En `README.md`, reemplaza la línea de Integrantes por: `- [Tu nombre]: lección 2`
4. `git add .` > `git commit -m "Agrega lección 2: ramas"` > `git push origin feature/[TU_NOMBRE]`
5. Abre el PR hacia `main` y describe los cambios.

---
## Integrante 3: Lección "Remotos y Pull Request"
1. Clona y crea tu rama (igual que el integrante 2).
2. Edita `data/leccion-3.js`: tu nombre y comandos:
   `git remote -v`, `git push`, `git pull`, `git fetch`, y explica qué es un Pull Request.
3. En `README.md`, reemplaza la línea de Integrantes por: `- [Tu nombre]: lección 3`
4. Commit, push y abre el PR hacia `main`.
5. Extra: deja un comentario de revisión en el PR de otro compañero.

---
## Integrante 4: Lección "Merge y conflictos"
1. Clona y crea tu rama.
2. Edita `data/leccion-4.js`: tu nombre y comandos:
   `git merge`, `git status` (durante un conflicto), `git merge --abort`, y explica los marcadores `<<<<<<<`, `=======`, `>>>>>>>`.
3. En `README.md`, reemplaza la línea de Integrantes por: `- [Tu nombre]: lección 4`
4. Commit, push y abre el PR hacia `main`.

---
## Fase de merge (todo el grupo, grabando)
1. Se aprueba y se hace merge del PR del integrante 1 (sin conflicto).
2. El PR del integrante 2 mostrará **conflicto en README.md**. Resolverlo en grupo:
   ```bash
   git checkout feature/[NOMBRE_INTEGRANTE_2]
   git pull origin main
   # editar README.md: conservar ambas líneas y borrar los marcadores
   git add README.md
   git commit -m "Resuelve conflicto en README"
   git push origin feature/[NOMBRE_INTEGRANTE_2]
   ```
   Luego se hace merge del PR en GitHub.
3. Repetir el paso 2 con los PR de los integrantes 3 y 4.

## Verificación (todos)
```bash
git checkout main
git pull origin main
```
Abrir `index.html`: deben verse las 4 lecciones y el README con 4 integrantes.

## Guion sugerido del video (3-5 min)
- 0:00 Repositorio y ramas en GitHub
- 1:00 Qué cambió cada integrante (mostrar los PR)
- 2:00 Merge y resolución del conflicto
- 4:00 Proyecto funcionando tras el pull
