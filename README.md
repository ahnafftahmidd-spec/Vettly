# Vettly

COD order checker for online sellers, in English and বাংলা.

Type the buyer's phone number and their accepted and returned parcel counts. Vettly suggests what to do and writes a message to copy.

It does not fetch courier data yet. The counts are typed in by hand.

## Deploy on Vercel
Import this repository, set Framework Preset to "Other", leave build settings empty, and deploy.

## Result rules
The score (0 to 100) is calculated in `api/check.js`: under 35 is OK, 35 to 64 means confirm first, 65 and up means take the delivery charge first. The weights are starting guesses.
