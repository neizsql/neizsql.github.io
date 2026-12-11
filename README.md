# bio link ✦

Bio link + portfolio, zéro build. 3 fichiers :

| fichier      | rôle                                    |
|--------------|-----------------------------------------|
| `config.js`  | **le seul à modifier** (pseudo, liens…) |
| `index.html` | la page                                 |
| `icons.js`   | icônes intégrées                        |

## Le panel (`?edit`)
Ouvre ton site avec **`?edit`** à la fin : `https://tonpseudo.github.io/?edit`.
Tout se voit en direct :
- **Textes** : pseudo, texte de l'écran d'entrée, bio, sous-titre
- **Photo de profil, bannière, fond** (image, gif ou vidéo mp4) + assombrir / flou du fond
- **Transparence des cartes** : opacité + flou derrière les cartes
- **Musique de fond** : glisse un mp3, mets titre + artiste (pour les paroles), règle le volume

Puis **Publier sur GitHub** : le panel envoie tout dans ton repo en un seul commit, et le site se met à jour en ~1 min.
Un visiteur peut ouvrir `?edit`, mais sans ton token il ne peut rien publier.

### Créer le token (une seule fois)
1. GitHub → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**
   (lien direct : https://github.com/settings/personal-access-tokens/new)
2. *Repository access* → **Only select repositories** → ton repo du site.
3. *Permissions* → *Repository permissions* → **Contents : Read and write**.
4. Génère, copie le token (`github_pat_…`) et colle-le dans le panel (champ *Token*).
   Coche « Se souvenir » pour ne pas le recoller : il reste dans ton navigateur, jamais dans le repo.

> Sans token : bouton **…ou télécharger les fichiers**, puis upload-les à la main sur GitHub
> (*Add file → Upload files*, les sons dans un dossier `music/`). Limite web : 25 Mo par fichier.

## Le reste (`config.js`)
- **Couleurs** : `accent` (glow, barre de musique) et `tint` (teinte du fond et des cartes).
- **Liens** : grille de cartes, le logo du site est récupéré tout seul. `url: "#portfolio"` descend jusqu'à la section Who am I.
  `icon: "discord"` (ou github, tiktok, instagram, x, youtube, twitch, steam, spotify) force le logo officiel en blanc.
- **Widgets** (empilés sous ta carte, ils apparaissent en douceur quand on descend) dans `widgets` :
  - `github: "tonpseudo"` → profil GitHub + grille de contributions de l'année
  - `weather: "Paris"` → météo en direct + prévisions heure par heure (Open-Meteo, gratuit)
  - ton **serveur Discord** apparaît aussi en widget si `discordInvite` est rempli (voir plus bas)
  Mets `""` pour cacher un widget.
- **Musique + paroles** : mets tes mp3 dans le repo et liste-les dans `music` avec `title` + `artist` :
  les **paroles synchronisées** sont trouvées automatiquement sur lrclib.net. Tu peux aussi fournir ton propre fichier `lrc: "son.lrc"`.
- **Portfolio** : titre, texte, « Founder of », compétences (logos de simpleicons.org via `slug`), projets.
- **Likes / dislikes + vues** : automatiques (compteur gratuit Abacus), 1 vote par visiteur.
- **3D** : `tilt` (0 = off).

## Discord
**Statut en direct** (via Lanyard, gratuit) :
1. Rejoins https://discord.gg/lanyard et restes-y.
2. Discord → Paramètres → Avancés → **Mode développeur**.
3. Clic droit sur ton profil → **Copier l'identifiant** → colle-le dans `discordId`.

**Carte de ton serveur** (widget sous ta carte) : mets juste le code de ton invitation dans `discordInvite`
(`discord.gg/abcd` → `"abcd"`). Choisis une invitation **sans expiration**.

## Héberger sur GitHub Pages
1. Crée un repo public **`tonpseudo.github.io`**
2. *Add file → Upload files* : `index.html`, `config.js`, `icons.js` (+ pdp, bannière, fond, mp3) → Commit
3. *Settings → Pages* → **Deploy from a branch** → `main` / `/ (root)` → Save
4. ~1 min plus tard : **https://tonpseudo.github.io**

## Ton propre domaine (ex: `tondomaine.com`)
**1. Chez ton registrar** (là où tu as acheté le domaine), zone DNS :

| Type    | Nom / Hôte | Valeur                   |
|---------|------------|--------------------------|
| `A`     | `@`        | `185.199.108.153`        |
| `A`     | `@`        | `185.199.109.153`        |
| `A`     | `@`        | `185.199.110.153`        |
| `A`     | `@`        | `185.199.111.153`        |
| `CNAME` | `www`      | `tonpseudo.github.io`    |

Supprime les anciens `A` / `CNAME` sur `@` et `www` mis par défaut par le registrar (page de parking).

**2. Sur GitHub** : repo → *Settings → Pages → Custom domain* → tape `tondomaine.com` → **Save**
(GitHub crée tout seul un fichier `CNAME` dans le repo, ne le supprime pas).

**3.** Attends que la vérification DNS passe au vert (de quelques minutes à quelques heures), puis coche **Enforce HTTPS**.

Le panel marche pareil : `https://tondomaine.com/?edit`. Le repo vient de `githubRepo` dans `config.js`.

> En local, ouvre via un petit serveur (`python -m http.server`) plutôt qu'en double-cliquant, sinon les `.js` ne se chargent pas.
