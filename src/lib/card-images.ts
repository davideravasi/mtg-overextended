// Direct Scryfall image URLs (avoid hitting the rate-limited API per image).
// Decklist cards use their first paper printing; banlist-specific art choices stay pinned.
export const cardImages: Record<string, string> = {
  "Cryptic Command": "https://cards.scryfall.io/normal/front/8/2/829e3d6e-5d7c-4cc4-a7a6-7cbf5a7442ba.jpg", // LRW
  "Thwart": "https://cards.scryfall.io/normal/front/c/1/c12a0717-e9ea-4be3-a29f-179671ed4489.jpg", // MMQ
  "Painter's Servant": "https://cards.scryfall.io/normal/front/b/e/be407a81-b25a-4e5d-845e-be0cc0d18db8.jpg", // SHM
  "Trinket Mage": "https://cards.scryfall.io/normal/front/4/c/4c5a41ab-1840-4abb-a8bb-f0b1e7d1b450.jpg", // 5DN
  "Grindstone": "https://cards.scryfall.io/normal/front/f/4/f4459187-de64-456f-bb66-56dea40d5c3e.jpg", // TMP
  "Vedalken Shackles": "https://cards.scryfall.io/normal/front/c/e/cef06f56-a7a8-4c0f-8755-56b46d2aa82c.jpg", // 5DN
  "Muddle the Mixture": "https://cards.scryfall.io/normal/front/4/c/4cc785b0-0a77-4b02-b0b4-2bda2fc621cc.jpg", // RAV
  "Repeal": "https://cards.scryfall.io/normal/front/9/e/9e7dd929-4bba-46a6-86c9-b8ed853eb721.jpg", // GPT
  "Spell Snare": "https://cards.scryfall.io/normal/front/3/5/35554fdf-c70a-4baa-a35a-414caa9978be.jpg", // DIS
  "Jace Baleren": "https://cards.scryfall.io/normal/front/3/9/39a89c44-1aa7-4f2e-909b-d821ec2b7948.jpg", // PMEI promo
  "Flooded Strand": "https://cards.scryfall.io/normal/front/b/4/b4e3d844-d3b4-41d8-921d-c1cb3af343f8.jpg", // ONS
  "Steam Vents": "https://cards.scryfall.io/normal/front/0/5/054f2276-2dd5-43da-bb26-c57c560861fe.jpg", // GPT
  "Sower of Temptation": "https://cards.scryfall.io/normal/front/2/f/2f5320da-7214-4348-84d8-74bf951c9f2f.jpg", // LRW
  "Chill": "https://cards.scryfall.io/normal/front/5/a/5a7bd777-6f11-441e-887f-9cee1ef96035.jpg", // TMP
  "Firespout": "https://cards.scryfall.io/normal/front/1/3/13454f69-1458-4c03-ab02-bd697a32eb17.jpg", // SHM
  "Threads of Disloyalty": "https://cards.scryfall.io/normal/front/9/9/999440a5-9659-4218-8594-1950f1155975.jpg", // BOK
  "Meekstone": "https://cards.scryfall.io/normal/front/1/3/13a68a17-22ee-47c9-870a-83e911862b94.jpg", // LEA
  "Umezawa's Jitte": "https://cards.scryfall.io/normal/front/3/b/3b6e5956-f795-451b-bb24-56462d1ced27.jpg", // BOK
  "Back to Basics": "https://cards.scryfall.io/normal/front/f/a/fab4cd7e-b56f-4408-a0e9-c07e040cc38f.jpg", // USG
  "Cursecatcher": "https://cards.scryfall.io/normal/front/2/0/20f2bfa5-bc30-46a4-b114-9d8c5b62e197.jpg", // SHM
  "Daze": "https://cards.scryfall.io/normal/front/d/0/d03bff25-0d5e-4dcf-8d75-6df846afea3b.jpg", // NEM
  "Lord of Atlantis": "https://cards.scryfall.io/normal/front/2/1/210c4a90-fc7a-4c76-aeaa-20a005e45386.jpg", // LEA
  "Merrow Reejerey": "https://cards.scryfall.io/normal/front/b/5/b57434d9-6fa5-43a6-98b9-044d2259d699.jpg", // LRW
  "Silvergill Adept": "https://cards.scryfall.io/normal/front/9/e/9e07a38a-2d88-4b01-9634-f24cbc8d96d6.jpg", // LRW
  "Stifle": "https://cards.scryfall.io/normal/front/2/d/2d7643c0-b2db-478f-944e-b27b77bad3eb.jpg", // SCG
  "Tidal Warrior": "https://cards.scryfall.io/normal/front/a/b/ab89a30a-ac4d-4a5e-bbff-a02366bc9cf6.jpg", // STH
  "Tidings": "https://cards.scryfall.io/normal/front/7/f/7fcb93dc-503e-45fa-99da-1597a8a0ab4e.jpg", // S99
  "Kira, Great Glass-Spinner": "https://cards.scryfall.io/normal/front/f/c/fc73a66f-4745-40c2-9c90-96396f6e7bce.jpg", // BOK
  "Riptide Pilferer": "https://cards.scryfall.io/normal/front/4/b/4bcc3c1a-edb5-4534-aafa-5e078d503e64.jpg", // PLC
  "Mirrorweave": "https://cards.scryfall.io/normal/front/d/e/dea002c6-d15f-4536-9349-92c77ae5021a.jpg", // SHM
  "Psionic Blast": "https://cards.scryfall.io/normal/front/a/6/a6a86e6e-bfff-46af-9d36-c912901fea92.jpg", // LEA
  "Thorn of Amethyst": "https://cards.scryfall.io/normal/front/e/4/e472d4f5-add4-4de3-8718-31a47a35277c.jpg", // LRW
  "Orim's Chant": "https://cards.scryfall.io/normal/front/0/5/055afa78-b969-498f-a3ad-c792426e5ee6.jpg", // PLS
  "Seething Song": "https://cards.scryfall.io/normal/front/9/2/9213d580-7953-455f-abbe-99d3db2705cf.jpg", // MRD
  "Lotus Bloom": "https://cards.scryfall.io/normal/front/7/3/73127ee0-9a0c-48fa-9c60-b4c600ace8f7.jpg", // TSP
  "Tinder Farm": "https://cards.scryfall.io/normal/front/9/8/989b5901-aeb0-4a48-8c53-3b0ec0e0deba.jpg", // INV
  "Pentad Prism": "https://cards.scryfall.io/normal/front/6/7/672b9b16-daef-44e6-9a3a-cfd9f3c78bc7.jpg", // 5DN
  "Burning Wish": "https://cards.scryfall.io/normal/front/1/c/1c9b692a-e832-4612-a6ec-93b52f6a0410.jpg", // JUD
  "Enduring Ideal": "https://cards.scryfall.io/normal/front/7/d/7dc7091e-0c98-434d-9190-dcab813d3e14.jpg", // SOK
  "Ancient Spring": "https://cards.scryfall.io/normal/front/0/0/004eefa4-947b-45fc-b45c-5263bfd763bc.jpg", // INV
  "Sacred Foundry": "https://cards.scryfall.io/normal/front/1/6/168ef687-5797-4b45-b75b-393d8117cebd.jpg", // RAV
  "Form of the Dragon": "https://cards.scryfall.io/normal/front/2/0/2058bcb4-50ac-4323-ab49-3b80a5891894.jpg", // SCG
  "Sulfur Vent": "https://cards.scryfall.io/normal/front/2/2/22c66ed6-55fb-4c65-aac4-26d9cc3053b8.jpg", // INV
  "Solitary Confinement": "https://cards.scryfall.io/normal/front/e/7/e7a8eb7a-eb3f-405e-8f44-d8ea64d76386.jpg", // JUD
  "Godless Shrine": "https://cards.scryfall.io/normal/front/b/e/be010c2f-06db-47e3-80bd-df3f2a21ca34.jpg", // GPT
  "Dovescape": "https://cards.scryfall.io/normal/front/b/6/b6e3d6e6-ac17-4d73-acac-089442de4af6.jpg", // DIS
  "Boseiju, Who Shelters All": "https://cards.scryfall.io/normal/front/0/1/0180d9a8-992c-4d55-8ac4-33a587786993.jpg", // CHK
  "City of Brass": "https://cards.scryfall.io/normal/front/f/4/f4e32327-380d-471e-813b-4c27477787ce.jpg", // ARN
  "Honden of Seeing Winds": "https://cards.scryfall.io/normal/front/a/d/ad732186-eeb9-4edb-a17a-51f8bac71802.jpg", // CHK
  "Mikokoro, Center of the Sea": "https://cards.scryfall.io/normal/front/7/e/7ef72797-328e-4303-8ffb-9686086648b8.jpg", // SOK
  "Plains": "https://cards.scryfall.io/normal/front/b/1/b1623d57-4729-4796-b3f7-f1837a05c6ed.jpg", // LEA
  "Sphere of Law": "https://cards.scryfall.io/normal/front/f/3/f3451ddf-efec-474b-884c-64288e5552d2.jpg", // ODY
  "Tormod's Crypt": "https://cards.scryfall.io/normal/front/0/f/0f9668ba-d26d-4484-b4b8-6fb91fbfb617.jpg", // DRK
  "Cranial Extraction": "https://cards.scryfall.io/normal/front/a/8/a8cad7a3-777e-4c84-b404-5f504844ab3b.jpg", // CHK
  "Vindicate": "https://cards.scryfall.io/normal/front/2/a/2a1bfefd-dae8-49e9-9d56-cc852e3dc93b.jpg", // APC
  "Pyroclasm": "https://cards.scryfall.io/normal/front/8/8/88040748-ad76-4b9a-bd4e-87e5980e9816.jpg", // ICE
  "Morningtide": "https://cards.scryfall.io/normal/front/a/6/a62e17a7-3602-45af-bdb6-fa5f2a9f1155.jpg", // TOR
  "Shatterstorm": "https://cards.scryfall.io/normal/front/0/9/0987461a-45c0-4956-8627-cd27a7e038d0.jpg", // ATQ
  "Scroll Rack": "https://cards.scryfall.io/normal/front/5/f/5f7346d8-1aef-4618-88e6-74bd8865e0f3.jpg", // TMP

  "Overgrown Tomb": "https://cards.scryfall.io/normal/front/f/c/fce07335-cc78-4683-b2f0-9c98a06ea1d8.jpg", // RAV
  "Forest": "https://cards.scryfall.io/normal/front/6/f/6f1c8cb0-38eb-408b-94e8-16db83999b3b.jpg", // LEA
  "Havenwood Battleground": "https://cards.scryfall.io/normal/front/9/0/9028f200-80dd-4c53-877f-ea380ff417cb.jpg", // FEM
  "Yavimaya Coast": "https://cards.scryfall.io/normal/front/1/7/177ee102-d981-4fc3-9f09-9dd07755f22c.jpg", // APC
  "Auriok Champion": "https://cards.scryfall.io/normal/front/b/9/b9e6bf0b-bb39-4d0f-9035-a276e604f609.jpg", // 5DN
  "Birds of Paradise": "https://cards.scryfall.io/normal/front/5/5/55fe6449-1f23-43dc-adee-d144cd505b5c.jpg", // LEA
  "Cavern Harpy": "https://cards.scryfall.io/normal/front/a/d/adfb0804-50d6-4bca-8733-72e01030a543.jpg", // PLS
  "Cloud of Faeries": "https://cards.scryfall.io/normal/front/4/e/4e76d04a-0038-4b5b-a026-3056ee940da9.jpg", // ULG
  "Eternal Witness": "https://cards.scryfall.io/normal/front/c/7/c7e10ca7-1e5d-4224-82cf-798a4d436d72.jpg", // 5DN
  "Raven Familiar": "https://cards.scryfall.io/normal/front/b/1/b104638d-29aa-490c-8cfb-e08fc94efb59.jpg", // ULG
  "Wall of Blossoms": "https://cards.scryfall.io/normal/front/7/e/7eb4a1a3-efcf-4c9a-ad1f-0a3f8f2b456f.jpg", // STH
  "Cabal Therapy": "https://cards.scryfall.io/normal/front/0/a/0a5df970-c6ba-4824-b8ba-67244aec2b82.jpg", // JUD
  "Living Wish": "https://cards.scryfall.io/normal/front/2/4/2478a8d2-ca44-4c42-8d75-dd9cb1b59f61.jpg", // JUD
  "Aluren": "https://cards.scryfall.io/normal/front/2/6/268403bc-733d-446e-a7c1-abc957c42bc2.jpg", // TMP
  "Show and Tell": "https://cards.scryfall.io/normal/front/4/b/4b851c17-55ed-4671-b471-dc7b34944432.jpg", // USG
  "Ponder": "https://cards.scryfall.io/normal/front/b/a/ba6b6fc5-5077-4812-b8e9-906783dbaf67.jpg", // LRW
  "Genesis": "https://cards.scryfall.io/normal/front/b/4/b43aee5e-b12e-43ea-9fae-16310acdc640.jpg", // JUD
  "Gilded Drake": "https://cards.scryfall.io/normal/front/8/d/8de3fdae-cc2c-4a14-b15b-4fe1a983dfbf.jpg", // USG
  "Maggot Carrier": "https://cards.scryfall.io/normal/front/a/b/ab2c3dc4-bb49-4ec3-a6c8-4256d1939326.jpg", // PLS
  "Masticore": "https://cards.scryfall.io/normal/front/9/0/908a2215-7231-43a4-8fec-5d1e4233c028.jpg", // UDS
  "Stern Proctor": "https://cards.scryfall.io/normal/front/7/0/7042fdc8-e2dd-4f9a-97b9-00d95c9eae74.jpg", // USG
  "Manabond": "https://cards.scryfall.io/normal/front/2/1/212ca7e7-5ba3-4da7-a2f0-16c721004bac.jpg", // EXO
  "Exploration": "https://cards.scryfall.io/normal/front/2/f/2f09e451-0246-45a2-8bfd-07d3c65ddfe6.jpg", // USG
  "Life from the Loam": "https://cards.scryfall.io/normal/front/7/a/7ac16d09-8bc7-407c-a757-666f4707bc90.jpg", // RAV
  "Crucible of Worlds": "https://cards.scryfall.io/normal/front/3/1/312a6058-de08-487d-95bd-b3c56807fdd6.jpg", // 5DN
  "Gamble": "https://cards.scryfall.io/normal/front/0/e/0ee0f160-7339-4d98-8a8c-f08889ee52f5.jpg", // USG
  "Intuition": "https://cards.scryfall.io/normal/front/c/9/c99f6785-e5a1-4fdc-9fb5-e1a372e7e848.jpg", // TMP
  "Mishra's Factory": "https://cards.scryfall.io/normal/front/a/6/a696c5b6-f216-454d-8029-74e84bbd1428.jpg", // ATQ
  "Treetop Village": "https://cards.scryfall.io/normal/front/0/2/02212bd8-0c0f-4e8e-99f1-a8477476c03a.jpg", // ULG
  "Nantuko Monastery": "https://cards.scryfall.io/normal/front/c/b/cb870406-9d59-4493-9f81-0f4b84642001.jpg", // JUD
  "Rishadan Port": "https://cards.scryfall.io/normal/front/4/7/477a1f53-5cdf-4b45-b584-2e36b31a3fdb.jpg", // MMQ
  "Wasteland": "https://cards.scryfall.io/normal/front/9/9/99ff731b-8399-40c8-b539-ba6ba5783771.jpg", // TMP
  "Tranquil Thicket": "https://cards.scryfall.io/normal/front/a/f/afcb7cef-8aeb-4c84-88e9-6df17768e292.jpg", // ONS
  "Kor Haven": "https://cards.scryfall.io/normal/front/3/d/3d5529ca-5c20-4dfd-8595-96d6dfa6debe.jpg", // NEM
  "Desert": "https://cards.scryfall.io/normal/front/f/b/fb89de70-d0e6-49ec-8aa9-1d31d3df1646.jpg", // TSB (Time Spiral timeshifted)
  "Quicksand": "https://cards.scryfall.io/normal/front/1/1/11370658-8d80-4d2f-afa5-ec6df6dee369.jpg", // VIS
  "Kher Keep": "https://cards.scryfall.io/normal/front/d/d/dde3b332-5bc3-47bc-ba24-5437f04c21a0.jpg", // TSP
  "Barbarian Ring": "https://cards.scryfall.io/normal/front/1/8/1809361e-ae1a-4c47-8464-e6496e94d962.jpg", // ODY
  "Nomad Stadium": "https://cards.scryfall.io/normal/front/6/4/64300b71-050f-47a3-83be-f24480bdc01d.jpg", // ODY
  "Academy Ruins": "https://cards.scryfall.io/normal/front/a/f/af09af65-0a3b-42df-b0fd-372e2158beac.jpg", // TSP
  "Mox Diamond": "https://cards.scryfall.io/normal/front/2/8/28028830-83ed-45e2-b495-3b9ad9d3e988.jpg", // STH
  "Stomping Ground": "https://cards.scryfall.io/normal/front/a/2/a2773d8f-f906-475d-aaff-b7ca3b01f188.jpg", // GPT
  "Temple Garden": "https://cards.scryfall.io/normal/front/7/9/794a2b79-8c55-4423-8843-7e6e96f84071.jpg", // RAV
  "Breeding Pool": "https://cards.scryfall.io/normal/front/b/9/b98b2a35-ec2b-47fe-903d-dd292e469a3c.jpg", // DIS
  "Windswept Heath": "https://cards.scryfall.io/normal/front/7/a/7a7c5941-9c8a-4a40-9efb-a84f05c58e53.jpg", // ONS
  "Wooded Foothills": "https://cards.scryfall.io/normal/front/c/d/cdad38f7-9dfa-4f1b-9fac-41ab2b253f53.jpg", // ONS
  "Prahv, Spires of Order": "https://cards.scryfall.io/normal/front/2/a/2a315f63-96ad-4a5f-8eb4-d81361797348.jpg", // DIS
  "Petrified Field": "https://cards.scryfall.io/normal/front/e/a/eaeaf9f2-d196-4607-a704-06f2315d8cc5.jpg", // ODY
  "Leyline of the Void": "https://cards.scryfall.io/normal/front/3/7/37dfe8b8-b39e-4e70-9e5b-be42c93b4f70.jpg", // GPT
  "Seismic Assault": "https://cards.scryfall.io/normal/front/c/c/cc494af5-4da4-43f5-a193-426ef84d80a7.jpg", // EXO
  "Krosan Grip": "https://cards.scryfall.io/normal/front/5/9/59b524bb-5a18-4dda-9c45-26ce9ff0f0c1.jpg", // TSP
  "Ray of Revelation": "https://cards.scryfall.io/normal/front/6/d/6d762c8c-6172-4dc0-8fcc-d0f6dd8ca013.jpg", // JUD
  "Accumulated Knowledge": "https://cards.scryfall.io/normal/front/a/b/ab061406-38f4-40e7-a9ea-e3cbcaabc127.jpg",
  "Academy Rector": "https://cards.scryfall.io/normal/front/4/3/4367bc78-0912-4abd-8edd-bc792558d01a.jpg",
  "Aether Vial": "https://cards.scryfall.io/normal/front/7/4/741c479b-5e92-4837-9673-9bc72aa11d26.jpg",
  "Ancient Tomb": "https://cards.scryfall.io/normal/front/3/0/30e401e3-282b-4524-87e1-c6cd50cd6d00.jpg",
  "Brainstorm": "https://cards.scryfall.io/normal/front/8/d/8d42d7aa-7f53-4cfc-842a-086aab2448d1.jpg",
  "Arcbound Ravager": "https://cards.scryfall.io/normal/front/7/2/72c1a731-7854-42b1-8719-ac3c2a269c1f.jpg",
  "Atog": "https://cards.scryfall.io/normal/front/2/2/2249fc40-4412-48fd-800a-7ea3678aee3f.jpg",
  "Blinkmoth Nexus": "https://cards.scryfall.io/normal/front/b/f/bf51c665-7823-4d6a-b1da-8c2d93dae10b.jpg",
  "Blistering Firecat": "https://cards.scryfall.io/normal/front/e/0/e0ddcf4a-1943-49dd-a02c-75804ce4bc3e.jpg",
  "Chainer's Edict": "https://cards.scryfall.io/normal/front/0/1/014af391-3b4a-4aab-a3e9-f60e61016985.jpg",
  "Chalice of the Void": "https://cards.scryfall.io/normal/front/1/a/1a02ca71-5e39-4a5f-aaba-a1e3e10a6a3e.jpg",
  "Chromatic Sphere": "https://cards.scryfall.io/normal/front/9/2/920cd17f-9274-443e-906f-c9904f0658d5.jpg",
  "Coffin Purge": "https://cards.scryfall.io/normal/front/5/4/541e06cb-5616-40b4-9d36-89471a795ac8.jpg",
  "Counterspell": "https://cards.scryfall.io/normal/front/0/d/0df55e3f-14de-46ef-b6b1-616618724d9e.jpg",
  "Cranial Plating": "https://cards.scryfall.io/normal/front/9/0/90ea95d0-9f95-462b-a080-22a5da7b2e97.jpg",
  "Cunning Wish": "https://cards.scryfall.io/normal/front/c/a/ca097675-5e82-493d-beab-9fc11efd7492.jpg",
  "Dark Ritual": "https://cards.scryfall.io/normal/front/b/f/bf4708e8-2149-4990-987c-2ea55fc6c508.jpg",
  "Darksteel Citadel": "https://cards.scryfall.io/normal/front/c/5/c5d0e808-d67b-4ea3-9c04-d20269fe692c.jpg",
  "Darkwater Catacombs": "https://cards.scryfall.io/normal/front/2/5/2583b941-6156-4c4b-a068-0d0ac75a3dd3.jpg",
  "Deep Analysis": "https://cards.scryfall.io/normal/front/0/1/01e3c2e9-d8df-4a7a-be86-7be8c6254fa2.jpg",
  "Disciple of the Vault": "https://cards.scryfall.io/normal/front/6/4/644359dc-3c4c-4291-876d-7390dc466877.jpg",
  "Duress": "https://cards.scryfall.io/normal/front/c/a/ca367f49-0f4a-4b7f-8104-851893fbcd8a.jpg",
  "Earthcraft": "https://cards.scryfall.io/normal/front/9/d/9dda7531-82a1-4f49-8858-601ddbc6e2bc.jpg",
  "Echoing Truth": "https://cards.scryfall.io/normal/front/4/a/4aefedd7-1bf5-4148-9084-d7d8f1138140.jpg",
  "Engineered Explosives": "https://cards.scryfall.io/normal/front/8/4/8492a272-e595-4f94-a6eb-08d29f211fd6.jpg",
  "Fact or Fiction": "https://cards.scryfall.io/normal/front/7/f/7fd4d018-dcf3-4439-8445-02d66e44f7d3.jpg",
  "Firebolt": "https://cards.scryfall.io/normal/front/d/5/d5e45005-dd81-4d80-b043-02f719aca929.jpg",
  "Flametongue Kavu": "https://cards.scryfall.io/normal/front/e/5/e5056bca-bd90-4b50-8630-105558f8ef92.jpg",
  "Flash": "https://cards.scryfall.io/normal/front/f/4/f4e2f44d-74a9-4635-bf10-bf4cf179cab5.jpg",
  "Frogmite": "https://cards.scryfall.io/normal/front/f/f/ff504dcb-2eb8-4b3c-a8b9-29697739b649.jpg",
  "Gaea's Cradle": "https://cards.scryfall.io/normal/front/2/5/25b0b816-0583-44aa-9dc5-f3ff48993a51.jpg",
  "Glimmervoid": "https://cards.scryfall.io/normal/front/e/2/e2ab98a1-664c-4775-a3dd-22a15e2f836b.jpg",
  "Goblin Lackey": "https://cards.scryfall.io/normal/front/9/b/9b848caa-aad8-4060-8f86-304a8556de2d.jpg",
  "Goblin Recruiter": "https://cards.scryfall.io/normal/front/6/1/61bd1548-2ffa-4705-ba88-913f37d4ce92.jpg",
  "Great Furnace": "https://cards.scryfall.io/normal/front/2/8/2877281d-c85d-4f32-b40d-828b93c4ee8e.jpg",
  "Grim Lavamancer": "https://cards.scryfall.io/normal/front/5/d/5dd72697-24be-42c7-a6d9-a837bdbd4662.jpg",
  "Grim Monolith": "https://cards.scryfall.io/normal/front/9/d/9ddc9fe1-17c8-4e1d-aeb8-c4214e881280.jpg",
  "Gush": "https://cards.scryfall.io/normal/front/e/7/e755bbef-bf34-49c0-ae72-d70e3599de52.jpg",
  "Haunting Echoes": "https://cards.scryfall.io/normal/front/a/c/aca4c571-48b8-4150-93f8-4cb5c8e797c4.jpg",
  "Hermit Druid": "https://cards.scryfall.io/normal/front/3/e/3efc0622-ac2c-4722-ba05-961cc98c5940.jpg",
  "Hypergenesis": "https://cards.scryfall.io/normal/front/d/a/da4d6969-e579-4b28-a76b-5a99c7488f15.jpg",
  "Incinerate": "https://cards.scryfall.io/normal/front/9/c/9c3f00af-010d-4485-b8b7-47400d99c496.jpg",
  "Island": "https://cards.scryfall.io/normal/front/9/0/90a57c0e-fa61-45ef-955d-d296403967d5.jpg",
  "Keldon Marauders": "https://cards.scryfall.io/normal/front/6/7/677c28db-34d2-4325-99d1-9b689753802f.jpg",
  "Lava Dart": "https://cards.scryfall.io/normal/front/8/6/865bb1d3-5b7d-40e9-87cc-96be9524a105.jpg",
  "Lotus Petal": "https://cards.scryfall.io/normal/front/6/c/6c877da3-68fa-41d0-8a24-8c79fcd8ecc1.jpg",
  "Mana Leak": "https://cards.scryfall.io/normal/front/a/b/abcaf16d-aa02-43e2-aa38-bb1835d47a05.jpg",
  "Memory Jar": "https://cards.scryfall.io/normal/front/a/1/a15d33d6-7213-4482-a1be-ac0a73644af6.jpg",
  "Molten Rain": "https://cards.scryfall.io/normal/front/f/8/f888b4d4-31f9-4322-8225-4d7e7a9f4dd5.jpg",
  "Moment's Peace": "https://cards.scryfall.io/normal/front/4/0/40ebe935-ccf9-435e-8fe8-53bcbf3526e7.jpg",
  "Mountain": "https://cards.scryfall.io/normal/front/e/a/eace2c85-976c-425e-9800-5a6ccbd91b56.jpg",
  "Myr Enforcer": "https://cards.scryfall.io/normal/front/e/e/eeeef899-a8b5-4416-a208-3bd5a0c7177b.jpg",
  "Oath of Druids": "https://cards.scryfall.io/normal/front/c/f/cf14de50-d123-400c-862e-2c95fd2aa23f.jpg",
  "Pernicious Deed": "https://cards.scryfall.io/normal/front/a/e/ae4cbb33-4947-49f0-b612-a92141fbfaa6.jpg",
  "Pithing Needle": "https://cards.scryfall.io/normal/front/7/8/78eb9e1d-113e-45ff-8435-32ee42fa5631.jpg",
  "Polluted Delta": "https://cards.scryfall.io/normal/front/0/f/0f7585c8-9e21-4eef-afc1-2852de23db2f.jpg",
  "Psychatog": "https://cards.scryfall.io/normal/front/6/7/6757bf0e-489f-4be2-9e41-463b59f00dd1.jpg",
  "Ravenous Baloth": "https://cards.scryfall.io/normal/front/c/9/c98182d6-5b25-4493-9286-f29633e1bec4.jpg",
  "Replenish": "https://cards.scryfall.io/normal/front/7/f/7fd2fe13-bbc0-42b7-bc42-3b51910ce118.jpg",
  "Rift Bolt": "https://cards.scryfall.io/normal/front/8/8/88dde96e-6824-4d26-9fb5-86b9f3c50959.jpg",
  "Seal of Fire": "https://cards.scryfall.io/normal/front/3/7/37eaf1f6-4bdc-4669-9a15-50b65e016ccf.jpg",
  "Seat of the Synod": "https://cards.scryfall.io/normal/front/5/d/5da5587d-6b6c-4645-8cc9-2866d1e6911b.jpg",
  "Sensei's Divining Top": "https://cards.scryfall.io/normal/front/4/a/4a08ca06-58db-4ce6-b490-be4bea8956a1.jpg",
  "Serra's Sanctum": "https://cards.scryfall.io/normal/front/f/7/f7a18130-dbaa-4657-a885-3a96a985935a.jpg",
  "Shatter": "https://cards.scryfall.io/normal/front/5/0/50dc7fc1-cb6a-4c68-b993-1a25cf16226e.jpg",
  "Simian Spirit Guide": "https://cards.scryfall.io/normal/front/5/d/5d7f701c-dcdc-4067-8d00-b4b7aadee9ba.jpg",
  "Smother": "https://cards.scryfall.io/normal/front/9/a/9a8321af-d667-44e7-8c03-3957286604b9.jpg",
  "Sol Ring": "https://cards.scryfall.io/normal/front/1/a/1a5b855b-f391-4963-a3d9-47880e084a7f.jpg",
  "Somber Hoverguard": "https://cards.scryfall.io/normal/front/8/3/83a46ac2-d96d-4d5a-94fc-a9fc83a9ea1d.jpg",
  "Spark Elemental": "https://cards.scryfall.io/normal/front/b/9/b9c8bcb2-8247-4d91-baf6-b08de1eb9cde.jpg",
  "Sulfuric Vortex": "https://cards.scryfall.io/normal/front/7/9/79955e27-eef7-43bd-9895-e9209ed1537f.jpg",
  "Survival of the Fittest": "https://cards.scryfall.io/normal/front/c/0/c060c178-3c0e-493f-b6f0-ead5b1d6f191.jpg",
  "Swamp": "https://cards.scryfall.io/normal/front/6/1/6176936d-72e2-4205-8871-4c5a4f1cb2d8.jpg",
  "Thoughtcast": "https://cards.scryfall.io/normal/front/e/f/efb965a7-877a-4302-b507-25b0a9e32d9b.jpg",
  "Time Spiral": "https://cards.scryfall.io/normal/front/f/3/f3d62dbd-63db-4ac9-950f-9852627f23f2.jpg",
  "Tinker": "https://cards.scryfall.io/normal/front/7/d/7da23b15-dfb8-4267-9b33-d7a4c035c434.jpg",
  "Tolarian Academy": "https://cards.scryfall.io/normal/front/a/d/ad7ac9a5-340f-4509-826c-7b9416d47887.jpg",
  "Underground River": "https://cards.scryfall.io/normal/front/9/2/92369d7e-5e5a-46f9-bb31-c57d62410283.jpg",
  "Vault of Whispers": "https://cards.scryfall.io/normal/front/7/3/73866487-33f4-4f64-b100-2c4ddadcd74e.jpg",
  "Watery Grave": "https://cards.scryfall.io/normal/front/1/3/139b90cd-8272-457a-be32-1298145345be.jpg",
  "Welding Jar": "https://cards.scryfall.io/normal/front/4/2/42b7b73b-4800-4fc7-9a5c-93e00ea88498.jpg",
  "Windfall": "https://cards.scryfall.io/normal/front/2/a/2aef4608-5ba8-4636-b5e7-cac57c5c0608.jpg",
  "Yawgmoth's Bargain": "https://cards.scryfall.io/normal/front/8/6/86901bf2-7722-43f8-b879-7a30630371fa.jpg",
  "Yawgmoth's Will": "https://cards.scryfall.io/normal/front/6/d/6d3e3c3a-d351-4d91-8884-312d4b6f540d.jpg",
};

// Scryfall resolves a printing UUID to its canonical set/collector-number page.
// Derive it from the displayed image so artwork and destination cannot drift.
export function cardLink(name: string): string {
  const id = cardImages[name]?.match(/\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\.jpg(?:\?.*)?$/i)?.[1];
  return id
    ? `https://scryfall.com/card/${id}`
    : `https://scryfall.com/search?q=${encodeURIComponent(`!"${name}"`)}`;
}
