# Figma Tokens - Guide d'utilisation

Ce fichier `tokens.json` contient tous les design tokens de votre mini design system, prêt à être importé dans Figma Tokens.

## Installation dans Figma

### Étape 1 : Installer le plugin Figma Tokens
1. Allez sur [Figma Tokens Plugin](https://www.figma.com/community/plugin/843461159747178978)
2. Cliquez sur "Install"
3. Ouvrez-le depuis dans Figma : `Plugins > Figma Tokens`

### Étape 2 : Importer le fichier
1. Ouvrez le plugin Figma Tokens
2. Allez dans l'onglet **Settings** ⚙️
3. Cliquez sur **Import Tokens** ou **Sync from API/GitHub**
4. Pour importer localement : glissez-déposez le fichier `tokens.json`
5. Sélectionnez **Global** et tous les sets de composants

### Étape 3 : Appliquer les tokens
1. Dans Figma, sélectionnez une forme ou un texte
2. Ouvrez le panel Figma Tokens
3. Sous **Colors**, **Typography**, **Spacing**, sélectionnez le token à appliquer

## Structure des Tokens

```
global/                  ← Tokens réutilisables partout
├── colors              ← Palette complète (primaire, secondaire, neutre, etc.)
├── typography          ← Styles de texte (H1, H2, body, etc.)
├── spacing             ← Espacements (small, medium, large, xl)
├── border-radius       ← Rayons de bordure
└── shadows             ← Ombres

Button/                 ← Tokens spécifiques au composant Button
├── colors              ← Variantes (primary, secondary, disabled)
├── typography
├── spacing             ← Padding, dimensions
└── border-radius

Card/                   ← Tokens spécifiques au composant Card
├── colors
├── typography
├── spacing
├── border-radius
└── shadows

Input/                  ← Tokens spécifiques aux Input
├── colors              ← États (normal, focus, error)
├── typography
├── spacing
└── border-radius

Checkbox/               ← Tokens spécifiques aux Checkbox
├── colors              ← États (unchecked, checked)
├── spacing
└── border-radius

Radio/                  ← Tokens spécifiques aux Radio
└── ... (idem Checkbox)

Modal/                  ← Tokens spécifiques au Modal
└── ... (padding, shadow, etc.)
```

## Utilisation des Références de Tokens

Les tokens utilisent des références (avec `{}`). Par exemple :
- `{global.colors.primary}` = #007bff
- `{global.spacing.medium}` = 1rem

Cela signifie que si vous changez `global.colors.primary`, tous les composants qui l'utilisent seront mis à jour automatiquement.

## Exemples d'Application

### Button Primaire
- Background: `Button/colors/primary-background`
- Text Color: `Button/colors/primary-text`
- Padding: `Button/spacing/padding-vertical` + `Button/spacing/padding-horizontal`
- Border Radius: `Button/border-radius/button`

### Card
- Background: `Card/colors/background`
- Title: `Card/typography/title`
- Padding: `Card/spacing/padding`
- Shadow: `Card/shadows/card`

### Input
- Background: `Input/colors/background`
- Border: `Input/colors/border`
- Border (Focus): `Input/colors/border-focus`
- Font: `Input/typography/input`

## Synchronisation Continuelle

Pour synchroniser automatiquement depuis un dépôt GitHub :
1. Allez dans **Settings**
2. Connectez votre GitHub
3. Pointez vers ce fichier `tokens.json`
4. Activez **Auto-sync** pour les mises à jour automatiques

## Export de Tokens vers CSS

Figma Tokens peut exporter vers CSS variables :
1. **Settings** → **Export**
2. Sélectionnez **CSS Variables**
3. Copiez dans votre `globals.css`

## Ajouter des Tokens Supplémentaires

Pour ajouter de nouveaux tokens :
1. Éditez `tokens.json`
2. Suivez la même structure
3. Réimportez le fichier dans Figma Tokens
4. Synchronisez (Ctrl/Cmd + S)

## Variantes de Composants

Les variantes principales incluses :

### Button
- Primary (normal & hover)
- Secondary (normal & hover)
- Disabled

### Input
- Normal
- Focus
- Error

### Checkbox/Radio
- Unchecked
- Checked

## Notes

- Les tokens référencent les CSS variables (voir `styles/globals.css`)
- Tous les espacements utilisent `rem` pour la scalabilité
- Les couleurs sont en hexadécimal (#RRGGBB)
- Les typographies incluent famille, taille, poids et line-height
