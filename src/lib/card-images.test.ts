import { cardImages, cardLink } from "@/lib/card-images";
import { bannedCards, decks } from "@/lib/format-data";

const firstPrintingIds: Record<string, string> = {
  "Defense Grid": "5c2592c9-7e64-40c1-a9cb-c0994094a1e0", // ULG
  "Duplicant": "d48a96f2-738f-433f-bfae-fbf378832a3b", // MRD
  "Fabricate": "a742e23c-1991-4dce-b670-dea92a1cf4ec", // MRD
  "Goblin Cannon": "b023c0cd-7046-418b-ad31-5c91c6930d45", // 5DN
  "Metalworker": "2050d414-71c7-4c42-a1ff-4c04068ba7f2", // UDS
  "Mind Stone": "162e81d3-6cd4-4cb8-8ed8-cfbd8d34ca71", // WTH
  "Propaganda": "f67dde4d-3df1-480d-a8b8-ab22c768bb12", // TMP
  "Saprazzan Skerry": "006871fd-2641-42cb-a2ac-a33d05fc5a35", // MMQ
  "Staff of Domination": "7980fc3b-71d5-427d-bd42-087256fd2059", // 5DN
  "Thousand-Year Elixir": "18743fd4-2a15-40a2-ac90-e3f0fef07e37", // LRW
  "Triskelion": "a79c99e1-722a-44b6-8fa3-2be3f0c193d8", // ATQ
  "Worn Powerstone": "2224d7ef-2e2f-47dd-a4a0-e36b3170b124", // USG
  "Forbid": "29df5ef7-d679-4543-bdb7-3984155c87e0", // EXO
  "Gaea's Blessing": "ee83d511-57e0-40fb-a4db-62f6c2c39888", // WTH
  "Hunting Pack": "8b0f5d29-5342-4591-bdc9-c2bc9289ed41", // SCG
  "Krosan Verge": "bae25abc-22c2-436d-9e08-f123543a0911", // JUD
  "Mirari's Wake": "b5ddad46-5e2e-43c9-8c91-7aca6ca23562", // JUD
  "Stroke of Genius": "5e977755-8ea4-4a8b-90c4-dd175321e05d", // USG
  "Devastating Dreams": "9fffeed0-a5ea-47ac-a7a4-0cc3bb1d408a", // TOR
  "Forgotten Cave": "c5202668-a32c-4473-b272-e86264992576", // ONS
  "Hull Breach": "6907fa19-29ed-4319-8835-68f424c92831", // PLS
  "Terravore": "c39c412b-2f21-483a-b744-5d55bc007c0d", // ODY
  "Akroma's Vengeance": "5e33aaf7-7490-4b64-a966-82fbf7ca8686", // ONS
  "Boil": "2fa1c529-44e5-41b6-9704-ae2319f31f13", // TMP
  "Crovax, Ascendant Hero": "63049fe4-de25-4606-a271-4ccb1b8298f1", // PLC
  "Gilded Light": "01b92597-cb1e-4b8f-9ee9-07b48cf1a5c6", // SCG
  "Martyr of Sands": "59c55105-bffc-43dc-b5f3-2e6bb9323230", // CSP
  "Proclamation of Rebirth": "cc799c97-3df1-4194-b220-6cf862ce3810", // DIS
  "Runed Halo": "92b45f79-f23e-4eef-8cac-91780dc2a044", // SHM
  "Temple of the False God": "d7036f51-10a6-4036-8650-9bc12d2a55cb", // SCG
  "Akroma, Angel of Fury": "3815de82-5ba9-4fb6-9259-d5e50e046890", // PLC
  "Arc-Slogger": "d3dd67e0-72b4-4c55-b49b-c69950feccb1", // MRD
  "Cave-In": "440d9d26-f304-467d-af79-914cc65f082e", // MMQ
  "Crystal Vein": "1afb6e29-058e-44c5-a3fa-56c462f070a0", // MIR
  "Demigod of Revenge": "cfe235a9-9ecb-49a9-b91c-18e9725550cd", // SHM
  "Faerie Macabre": "ead8befa-27dd-4ec4-b317-1c231407e0ac", // SHM
  "Gathan Raiders": "8af5c695-d0f4-4ea7-bc12-f3a24d5b6a11", // FUT
  "Gemstone Caverns": "94d74254-4750-4fb3-9e53-473a5f98b315", // TSP
  "Jaya Ballard, Task Mage": "a1f85b2a-7836-4058-87a5-859c4311a7e4", // TSP
  "Loxodon Warhammer": "a1a6e375-5c47-4447-9453-adf0038693e3", // MRD
  "Magus of the Moon": "c06a4443-6851-4873-8fb8-2ef76c9d6d2c", // FUT
  "Rakdos Pit Dragon": "e47bdc80-26e9-4119-9dda-476aac8447ba", // DIS
  "Birchlore Rangers": "8ce3a3a1-3569-4909-a604-f78d4888781e", // ONS
  "Essence Warden": "da2a65d6-0887-4fe8-a6e6-909208fddd90", // PLC
  "Gilt-Leaf Palace": "cc4bbbb5-4218-4b2a-9ca2-de4d5f5dda19", // LRW
  "Glimpse of Nature": "1ddcd76b-a7a1-4ae6-bf4a-f929c6574bdc", // CHK
  "Heritage Druid": "a726acbd-724e-46c5-a4cf-4aee7c2abb16", // MOR
  "Mirror Entity": "adfff880-cbf6-4085-bc05-c72658b75f25", // LRW
  "Multani's Acolyte": "4e5fdecb-bca0-48ea-b5bb-d0886c7d3316", // ULG
  "Nettle Sentinel": "f9f21681-fd36-4106-8395-3153599a08a6", // EVE
  "Orzhov Pontiff": "f2b5813b-955b-469a-b287-65325c589b59", // GPT
  "Regal Force": "674a694a-22b8-4fb8-b901-91d64564c0db", // EVE
  "Summoner's Pact": "948b026c-cfce-462b-afb6-7a383bd121de", // FUT
  "Wirewood Hivemaster": "ea55b4fc-366f-4906-9eaa-9085f6a22612", // LGN
  "Wirewood Symbiote": "49488b76-abaf-4dba-b01f-7b418e4ff295", // SCG
  "Cascade Bluffs": "c3eede44-270a-481d-850b-b4862b9685ea", // EVE
  "Condescend": "e8303b80-e29a-46b8-90b0-c0cfe551b435", // 5DN
  "Conflagrate": "efc5f7fb-b7a6-433d-a0bb-240c7aa0a720", // TSP
  "Remove Soul": "63de147c-2e62-41b9-8ada-93406387f08b", // LEG
  "Simian Spirit Guide": "5d7f701c-dcdc-4067-8d00-b4b7aadee9ba", // PLC
  "Swans of Bryn Argoll": "0cdf78b7-3c32-422a-a73f-d198e6f06290", // SHM
  "Vexing Shusher": "ae04d776-c9e3-4ff7-998d-d264754d61db", // SHM
  "Dusk Urchins": "adce41c5-3a43-4fe0-b84e-8baaad1a0777", // SHM
  "Hypnotic Specter": "b43b900f-2d9b-442b-9699-058483604ec9", // LEA
  "Nantuko Shade": "2ed9dc9c-b92b-4305-8c54-1a63f750f8d1", // TOR
  "Snuff Out": "18a3cca1-e50e-49b6-9e1a-f86640e3b177", // MMQ
  "Stupor": "0fed2498-20ce-48ad-a56e-2c7e297c0c66", // MIR
  "Tombstalker": "8bd55a11-8658-4b92-9151-d6173a11991a", // FUT
  "Early Harvest": "4f4e18b5-baef-4fe9-807e-097b972c879f", // MIR
  "Eyes of the Wisent": "c6725b96-7390-4599-9d5f-ba08755605af", // LRW
  "Gigadrowse": "bf9f85b3-eb8c-43de-aaac-8a887e9c58da", // GPT
  "Heartbeat of Spring": "6be3ba05-dce0-463b-bfe6-d51df63cc1a8", // CHK
  "Ideas Unbound": "1b0fe46d-08d6-48c3-be0d-650d8d3d66af", // SOK
  "Mystical Teachings": "a057e5f3-b6bd-4995-b990-714201f36989", // TSP
  "Nostalgic Dreams": "70f1e794-a32e-4f91-acbb-7e60dad4cf53", // TOR
  "Recollect": "52aa7f09-a2cc-4bef-857a-32bcccb7366a", // RAV
  "Search for Tomorrow": "56f739e8-b4ba-426a-a159-0e0d5a0ebb6f", // TSP
  "Seedtime": "4ffd5c52-f260-400c-b088-8792282509a5", // JUD
  "Trickbind": "f2e58ff2-dea3-42b3-8c22-3e6202a7d433", // TSP
  "Aquamoeba": "1243552a-ca57-42ce-817e-d6268fc673e0", // TOR
  "Arrogant Wurm": "11b849c7-c91d-4c67-a357-f7d17f9b187a", // TOR
  "Basking Rootwalla": "1a67768a-6cd9-4163-b941-752f29c87a8d", // TOR
  "Merfolk Looter": "0fbb1c41-388f-4ff2-af37-ad64a0f4618e", // EXO
  "Oxidize": "1349969e-1cbe-4541-b3ed-154f5a39f1f0", // DST
  "Roar of the Wurm": "ddf54317-4c08-4a66-9fd2-9983384e2374", // ODY
  "Thought Courier": "837b6315-d5c6-480b-902e-44107a72b581", // 5DN
  "Waterfront Bouncer": "8dbdce9e-94fa-4ed5-9b97-d2026cffe7cb", // MMQ
  "Wild Mongrel": "5bb8dd5c-a79a-4afc-80b2-64645bb17a34", // ODY
  "Annul": "3f8c73ff-be92-41ca-93a7-76f9823adb38", // USG
  "Bitterblossom": "8145fed6-6b51-420a-84cf-4ea5e0aa1883", // MOR
  "Mistbind Clique": "cfc421e2-0dd4-4bdf-b5f5-a60c4b0df63b", // LRW
  "Remand": "581f3780-c480-48c6-b15c-1618f2feccb9", // RAV
  "Riptide Laboratory": "d993c973-2eb6-423c-8ee9-10749a751524", // ONS
  "Secluded Glen": "9e4afa65-7933-4a64-b50f-a9a9f832b112", // LRW
  "Spellstutter Sprite": "4e5ba4a9-a282-4d4b-b25a-179e05e458f4", // LRW
  "Angel's Grace": "580cb5be-fa59-4eb9-8808-7d2943fb6413", // TSP
  "Dawn Charm": "a4c9667b-1d94-42eb-ae8e-1ae4755e200a", // PLC
  "Memory Lapse": "3d2cc591-3a81-468a-91a4-3c3aac83a21a", // HML
  "Mine Excavation": "eee9dce2-3d2c-4ac4-a61e-3e352b6d4557", // SHM
  "Rebuff the Wicked": "fa47fcce-d4c4-40a2-8853-6d7569d50926", // PLC
  "Breakthrough": "a59a2cea-3b65-43da-bc6e-0e3c82f25b3c", // TOR
  "Bridge from Below": "52c44610-6d4b-4c14-839f-2c085badec90", // FUT
  "Careful Study": "dea15b53-2940-40e7-8d48-8ec11341da83", // ODY
  "Chain of Vapor": "30f6b4a2-5780-46e9-b239-459d2cf37743", // ONS
  "Filth": "37de06dc-c0c1-4edb-9732-2d16dbabfb31", // JUD
  "Golgari Grave-Troll": "f61b50e6-2166-435d-bf48-c4a0cff9999c", // RAV
  "Golgari Thug": "87c39e21-3e2f-4cbf-9f99-69e977924a73", // RAV
  "Ichorid": "97431dca-54ca-47ef-ab00-943140e8e758", // TOR
  "Narcomoeba": "f76b3746-2e2c-4560-a2d2-e7b5b92833b2", // FUT
  "Putrid Imp": "1b9e6c5c-4bc4-4f41-8c2c-f5b8c97c53c5", // TOR
  "Stinkweed Imp": "628903a0-6695-4643-80f3-9a6efc4d6a27", // RAV
  "Street Wraith": "672e2815-bbcc-4338-a8ba-9aa97142ea69", // FUT
  "Adarkar Wastes": "09dd9023-f7ee-4e99-8821-7059deb83730", // ICE
  "Brain Freeze": "59a43ef5-08f0-44fc-802d-b6cfd56b7d1f", // SCG
  "Disenchant": "2722d7e2-61c6-4934-9c21-875ee78fd06c", // LEA
  "Exalted Angel": "c2213eac-cea4-4dfd-90c4-c1f466967e2e", // ONS
  "Isochron Scepter": "878b0159-6917-45d3-b9ea-562ac49f0b8f", // MRD
  "Prohibit": "0daa5458-2a97-40d0-b18d-2381a7a68ee1", // INV
  "Skycloud Expanse": "c8c0da61-59c5-4206-83d9-c4676e169f01", // ODY
  "Kataki, War's Wage": "a5c99ac4-6551-4cc2-9a70-6e66b259b2a2", // SOK
  "Boomerang": "b8286edd-644b-4135-8dca-af97f3920de3", // LEG
  "Cephalid Coliseum": "d5d74112-7244-4c3f-a5eb-b6be671aefe8", // ODY
  "Circular Logic": "cd9198d6-201d-4175-8f70-eef92d7d5bb5", // TOR
  "Darkblast": "0dcaba91-06d3-4492-9e07-36a1b858ca47", // RAV
  "Ghastly Demise": "d9d2bfa3-0499-43ea-a76d-b12fddbc104e", // ODY
  "Meloku the Clouded Mirror": "1caaa733-6d4c-4e18-a64e-f95851c7063b", // CHK
  "Mental Note": "1f343724-6ecd-494f-8bfc-93676af4e173", // JUD
  "Oboro, Palace in the Clouds": "ffc2d68e-6543-43ec-b67a-afff1325a32f", // SOK
  "Skeletal Scrying": "ee49bae4-b53f-4d62-9ba6-6105b0087bcf", // ODY
  "Stalking Stones": "b4d3d349-5c23-43a9-b25e-0e1a35b84673", // TMP
  "Wonder": "44670666-9028-4b4a-a5af-a3bf35fc6a21", // JUD
  "Glen Elendra Archmage": "09516d3d-e6c2-4359-af2a-a4aa244ca033",
  "Deathmark": "e72e8728-d0a0-4ee5-87c3-092ca94225e0",
  "Clearwater Goblet": "5458c041-dde0-4df7-82bb-ada36a482c53",
  "Snow-Covered Forest": "4c0ad95c-d62c-4138-ada0-fa39a63a449e",
  "Reclaim": "2b47c082-57f6-4f69-87e8-a07cad9ef042",
  "Night of Souls' Betrayal": "dce44980-0540-4b31-9a81-35357a4382fa",
  "Gifts Ungiven": "32b91eb5-ea53-4a21-a2e5-9c545a42fa30",
  "Selkie Hedge-Mage": "5f66b0b4-44fc-444d-9181-0b717c9642fa",
  "Etched Oracle": "b7fcd005-9b54-42c1-8ce1-a20665d0fd8b",
  "Argothian Enchantress": "9ababc1a-515e-4e20-8819-19d84d9b0af5", // USG (first printing)
  "Holistic Wisdom": "2134a564-b089-4049-bd9c-a3f10e072263", // ODY (first printing)
  "Mistveil Plains": "af06f923-0c89-42ae-a4a8-618be7f39cce", // SHM (first printing)
  "Enchantress's Presence": "75def198-99d6-4b0a-8878-5151f44bc0a4", // ONS (first printing)
  "Sterling Grove": "40b26aa3-8169-4978-9554-bd2fc8e18e3b", // INV (first printing)
  "Ghostly Prison": "82d7de2b-c909-48dc-9ab7-c4a8328e37bb", // CHK (first printing)
  "Sacred Mesa": "6622f325-6bc3-49dc-ba8e-154e70772dd5", // MIR (first printing)
  "Utopia Sprawl": "5047e271-fbf1-402c-9eb9-0806e5988f76", // DIS (first printing)
  "Words of War": "2593a6a6-dc21-4742-acb8-f7092931b1ce", // ONS (first printing)
  "Wild Growth": "fd896dfa-66c0-4327-8e5b-489bbe350c95", // LEA (first printing)
  "Karmic Justice": "c2ffb8e7-7ae3-4846-b3da-ca6b4598eb7c", // ODY (first printing)
  "Oblivion Ring": "1c7fffe8-709c-4cb4-bbad-e4a0c35b616a", // LRW (first printing)
  "Sacred Ground": "37ae4b01-a9c1-4eec-9204-78cb2508e0df", // STH (first printing)
  "Rule of Law": "246a68e9-fd19-4a1e-8c7b-fcd3f7306dfb", // MRD (first printing)
  "Suppression Field": "0df7883b-f744-4410-a682-7391bd697afb", // RAV (first printing)
  "Xantid Swarm": "6a87911a-3931-46aa-9348-2728c4b73b96", // SCG (first printing)
  "Story Circle": "675378bb-7dc1-4bc8-b026-27e6e8e72e18", // MMQ (first printing)
  "Circle of Protection: Red": "b3dd94c5-42f6-4148-be6e-2a3a4226cc0e", // LEA (first printing)
  "Aegis of Honor": "9561ffdb-f4dd-4b62-a2c2-933498e3a061", // ODY (first printing)
  "Ground Seal": "977383a8-9a31-4aad-ace2-6ed4d0dd1cbe", // ODY (first printing)
  "Wheel of Sun and Moon": "55976e4b-718f-44b2-b93d-de5f75dc3bbe", // SHM (first printing)
  "Ornithopter": "59cc9bdb-7cf2-4795-bac7-ffff605c9eb0", // ATQ (first printing)
  "Arcbound Worker": "75561093-8892-4b51-813a-c933a06d8cbd", // DST (first printing)
  "Springleaf Drum": "fa8b09d0-fbd2-4441-9d87-02450412e0db", // LRW (first printing)
  "Delay": "e821d337-4bc5-4401-ac9b-34adf4012b73", // FUT (first printing)
  "Offalsnout": "632dcea3-53ad-4317-b8bc-457b1887e7b5", // MOR (first printing)
  "Tribal Flames": "9b32531e-c759-4603-abd0-1724e8df70db", // INV (first printing)
  "Kird Ape": "ebe8845e-df1c-481c-949c-aab84af99a05", // ARN (first printing)
  "Lightning Helix": "1b2ecf55-c1cc-4b28-b7ce-e1b25305155e", // RAV (first printing)
  "Gaea's Might": "67e5adce-7735-4fa5-aa14-8dce012e9fcc", // PLS (first printing)
  "Isamaru, Hound of Konda": "2e7f9919-0713-4ef9-96eb-3e0c444e47f4", // CHK (first printing)
  "Terminate": "190ca502-672d-4cc0-b6e0-b9de517058d0", // PLS (first printing)
  "Burrenton Forge-Tender": "c000c3e4-d71a-43c8-8ded-f3da54bc088d", // LRW (first printing)
  "Kami of Ancient Law": "b7cb7fdc-fa47-4485-b268-7c2ddff28568", // CHK (first printing)
  "Treefolk Harbinger": "9ef45cdc-2e1c-40c7-8978-b09a50f511fb", // LRW (first printing)
  "Doran, the Siege Tower": "b006b169-295d-4ead-8e8e-29a9c3246025", // LRW (first printing)
  "Dark Confidant": "94f7a441-bf2d-46fb-a7b6-9bd6137f86d9", // RAV (first printing)
  "Loxodon Hierarch": "a1d3ccca-8040-4a5f-9f2b-6fdb1a033234", // RAV (first printing)
  "Chameleon Colossus": "5459f1e6-7019-427d-9e2d-e494b3cd52d2", // MOR (first printing)
  "Murmuring Bosk": "7d4f8cc7-3d02-4cf2-920f-2cc32b58f397", // MOR (first printing)
  "Shizo, Death's Storehouse": "2de9a046-3db1-436e-b666-ba96e2e8c5db", // CHK (first printing)
  "Seal of Primordium": "b2ba91ee-1f8e-47db-bb2d-bbb62039db17", // PLC (first printing)
  "Nameless Inversion": "94b4e4d2-2358-48d2-9a2a-3d17afea28f5", // LRW (first printing)
  "Cabal Ritual": "5403b49d-03a7-4cc3-af3c-df098c1c9c2e", // TOR (first printing)
  "Rite of Flame": "c062caf7-f0eb-44db-9f74-e6711a13fada", // CSP (first printing)
  "Plunge into Darkness": "d21c74b4-dd9e-43d6-ad0a-06e026a8d672", // 5DN (first printing)
  "Channel the Suns": "7bf574c8-a7e0-482e-bb41-680454988097", // 5DN (first printing)
  "Mind's Desire": "3c7474e1-cfae-4867-a11a-d5cf9ff7ea5f", // SCG (first printing)
  "Tendrils of Agony": "0559352e-95c1-403b-bd8f-d0679717cfa2", // SCG (first printing)
  "Chromatic Star": "1d7a1357-debd-49b0-9fd5-560d5b3f589e", // TSP (first printing)
  "Geothermal Crevice": "e744b593-13fe-4967-b492-ac02f5815e57", // INV (first printing)
  "Gemstone Mine": "09507f7f-c58f-4f57-b878-b39811a5b619", // WTH (first printing)
  "Irrigation Ditch": "977f1b44-166c-4faf-8a7b-d431707e90ce", // INV (first printing)
  "Pact of Negation": "cca467a2-a2b3-4bdf-9d60-62979f675347", // FUT (first printing)
  "Tranquility": "774cc5a6-3a69-4812-add4-eb5eb6389238", // LEA (first printing)
  "Empty the Warrens": "952bb27c-c58a-478a-b637-eb4f7e1e0ab4", // TSP (first printing)
  "Price of Progress": "8e5283db-3e22-4862-9d95-56d03d09c2ae", // EXO (first printing)
  "Shrapnel Blast": "056affab-4e2a-4b68-b864-d879becd3c45", // MRD (first printing)
  "Shard Volley": "43db4810-078e-487a-afef-57cbc1db0cc7", // MOR (first printing)
  "Magma Jet": "51ea1728-08aa-4553-90b2-919c70712ed5", // 5DN (first printing)
  "Chain of Plasma": "f94aa774-9036-4016-8880-4bde2710cb90", // ONS (first printing)
  "Lava Spike": "60b2fae1-242b-45e0-a757-b1adc02c06f3", // CHK (first printing)
  "Snow-Covered Mountain": "ccd3afb3-5574-4f2d-adbe-969a428f1c63", // ICE (first printing)
  "Pyrostatic Pillar": "5973cd53-f6cd-4edc-b952-f6d3eef97988", // SCG (first printing)
  "Shattering Spree": "d6dcff21-5900-43c4-a38b-cdc19c704ce4", // GPT (first printing)
  "Flaring Pain": "eeb5c96a-1d16-459d-9968-ced9a8f1c520", // JUD (first printing)
  "Eternal Dragon": "0596928c-2b20-4dbb-aa78-3ab6c3ce0d72", // SCG (first printing)
  "Oblivion Stone": "ddba1566-2778-4636-b4d3-9095fb2d83c8", // MRD (first printing)
  "Innocent Blood": "d26af8f6-df64-4027-880c-f2fae2d8103f", // ODY (first printing)
  "Condemn": "58d4f5a0-b2d0-4a60-b1e1-bb2140abfd6d", // DIS (first printing)
  "Last Breath": "3b540da2-f8c6-48d6-af6d-db78958f0a17", // MMQ (first printing)
  "Porphyry Nodes": "21a8f0e5-8fec-45b2-a6a0-59d7b493a259", // PLC (first printing)
  "Decree of Justice": "5e8a7e5c-f252-4de8-94d7-e7327210bf26", // SCG (first printing)
  "Wrath of God": "a2788d69-6a3a-42f0-8736-cc6b57755ecd", // LEA (first printing)
  "Humility": "a2fb7128-806b-4148-80fe-eb967f248021", // TMP (first printing)
  "Standstill": "3ede3f6f-e642-4fe4-aa37-0f01cdf4d149", // ODY (first printing)
  "Faerie Conclave": "ae3ede87-b026-4781-81ab-8652664f8e41", // ULG (first printing)
  "Meddling Mage": "176f84c6-aa5e-449c-bd2b-cc91a898f0c7", // PLS (first printing)
  "Pulse of the Fields": "bdedff5d-4c5d-4120-9d9a-4bb5b0b2d2f2", // DST (first printing)
  "Return to Dust": "48185c8f-ac41-46e2-85b1-760abac914ac", // TSP (first printing)
  "Slaughter Pact": "42696fdb-de1f-44ae-bef3-b6af068958d0", // FUT (first printing)
  "Vendilion Clique": "f53d8540-fb6d-4d4c-b467-ebfbfa53c880", // MOR (first printing)
  "Nimble Mongoose": "99e5ecf5-a662-4df0-a6ba-9177c62b6503", // ODY (first printing)
  "Dead // Gone": "96fd8d8e-8f2a-4240-bcb7-18f73fd47bd5", // PLC (first printing)
  "Opt": "958262ec-8e52-40cf-a9fd-a60e42643e15", // INV (first printing)
  "Fire // Ice": "f98f4538-5b5b-475d-b98f-49d01dae6f04", // APC (first printing)
  "Submerge": "d2741fe4-37fe-427f-ae85-5107991d4eee", // NEM (first printing)
  "Guttural Response": "e0662ab6-b475-4b8d-ae77-a9b654e611da", // SHM (first printing)
  "Gempalm Incinerator": "2687c311-fd0c-4fe0-bce8-e3f412216796", // LGN (first printing)
  "Goblin Matron": "f99dc21c-8600-49bf-b0a3-c981f7ec7ac3", // P02 (first printing)
  "Goblin Piledriver": "f6c4df1f-f148-42ec-8e22-e7114216927d", // ONS (first printing)
  "Goblin Ringleader": "b6b2cd77-9552-48b1-80cb-26966323c1ea", // APC (first printing)
  "Goblin Sharpshooter": "7e689df7-b85d-4346-bee8-5e978b5cbbbc", // ONS (first printing)
  "Goblin Warchief": "66864a4b-8924-40ef-a337-15b12413a158", // SCG (first printing)
  "Mogg Fanatic": "ca2ecfd4-c874-4468-8601-87aa110d5a00", // TMP (first printing)
  "Mogg War Marshal": "8b9e0bdb-b615-447a-b80d-d7244c25c56e", // TSP (first printing)
  "Siege-Gang Commander": "92e78cec-aaf9-4fe8-887b-b7e356d63315", // SCG (first printing)
  "Skirk Prospector": "eb545dcd-3a7a-46a7-9c35-d28faebc6d17", // ONS (first printing)
  "Tin Street Hooligan": "ad525bb3-15fd-4887-a3e7-0a036258dcc7", // GPT (first printing)
  "Patriarch's Bidding": "2deba175-8c02-492d-b404-5d842910c095", // ONS (first printing)
  "Auntie's Hovel": "098685c9-cd85-4279-a3b5-b495485bba35", // LRW (first printing)
  "Blood Crypt": "f281e16f-0fe1-4095-bd63-0a4479f75c11", // DIS (first printing)
  "Mutavault": "8ca3c48b-f104-4292-9a4e-2ce87a65893c", // MOR (first printing)
  "Pendelhaven": "79427109-c1f3-476d-a029-0049217237b5", // LEG (first printing)
  "Peer Through Depths": "9be02570-b840-46cc-af54-5279463fdcab", // CHK
  "Ghost Quarter": "893eb7e4-5d8d-477b-aaa7-fb85ef2a54fc", // DIS
  "Mystical Tutor": "5d98101f-e32a-4a4a-a649-faa920d111ee", // MIR
  "Enlightened Tutor": "cbac1d27-15e2-4e2f-82ab-625a16e096cb", // MIR
  "Rude Awakening": "0164e2ed-b722-4a7d-a4fb-5401af008cbf", // 5DN
  "Tsabo's Decree": "0c1a0ebd-1add-49e6-b5e6-5b26abb1de88", // INV
  "Yixlid Jailer": "ff6ba6a5-942d-44ff-87a9-3febf0b7e39b", // FUT
  "Venser, Shaper Savant": "0e84fc99-4045-4518-b588-512a675f2933", // FUT
  "Tolaria West": "a9e80f06-ea05-4151-920f-7ddc88952169", // FUT
  "Force Spike": "70e64028-ae96-4950-aa6c-9d347409fad3", // LEG
  "Ancestral Vision": "bccedc4d-38c7-4bf3-9ca7-4febd6c49d3d", // TSP
  "Snow-Covered Island": "ad8b77cf-b53e-4da3-9c27-3851b7b25a98", // ICE
  "Ancient Grudge": "89cbad1f-4f16-4d5f-a485-5bf950565216", // TSP
  "Tarmogoyf": "b6876d9e-0908-43ac-8542-09c7aa02b5ba", // FUT
  "Chrome Mox": "6a058e68-70af-4a64-859c-c881e5578368", // MRD
  "Counterbalance": "c329ff2b-0331-4934-a8df-870dd7bf402b", // CSP
  "Thirst for Knowledge": "0ff1f608-203e-4413-8753-37fc49731c87", // MRD
  "Tree of Tales": "94db07aa-43d3-41b5-924e-60f1756b9c69", // MRD
  "Hallowed Fountain": "c28aea19-2a39-4934-afda-909e234fa3ba", // DIS
  "Miren, the Moaning Well": "53d414f0-15ae-446b-a8d7-56c1b502740c", // SOK
  "Gaddock Teeg": "32c16e1b-f4ce-409f-928a-42c666adac9d", // LRW
  "Extirpate": "2608b5fc-3b58-4b02-aef1-35d885b16b01", // PLC
  "Llanowar Wastes": "610b7cd5-5532-45a9-acfe-24a818034d1c", // APC
  "Sakura-Tribe Elder": "91c7707a-bae0-4196-bf26-d276f57b7369", // CHK
  "Naturalize": "c0acc41f-b55b-47cb-8803-d39d72788799", // ONS
  "Kitchen Finks": "7d203208-8a21-4c68-afa2-4efd8726f026", // SHM
  "Deranged Hermit": "bf0e94c9-61c4-4cc0-b5ce-db62bc2660ee", // ULG
  "Withered Wretch": "b8a82948-503f-4ad4-9e3c-c080c16afd63", // LGN
  "Kodama of the North Tree": "2d9b5c33-63c4-4ddd-9f04-37bb36970b43", // CHK
  "Vampiric Tutor": "0a07cba3-2e8d-48ec-a6f8-4d2edfcd833d", // VIS
  "Thoughtseize": "3df8c148-e87d-4043-9d8b-ec72bf8b6d5d", // LRW
  "Putrefy": "0a16086c-5a74-45d0-8b38-e832cfbc80f7", // RAV
  "Recurring Nightmare": "c8173030-1c33-417c-b8e9-79231b6a85a7", // EXO
  "Scrabbling Claws": "415027f8-ccef-4b38-ace2-db4e94f066fe", // MRD
  "Phyrexian Arena": "84e19975-e3e1-453b-b902-a1b1fc1d8504", // APC
  "Twilight Mire": "ff619a09-4fe5-4341-9077-88a0a9f4fbf9", // EVE
  "Bloodstained Mire": "68c72226-6f52-4322-8b14-18737293dfa0", // ONS
  "Volrath's Stronghold": "43bf015b-152e-4d67-b773-e75fb2487a32", // STH
  "Dust Bowl": "75b03c30-c2b8-4207-b675-26c59c40a7e5", // MMQ
  "Engineered Plague": "27e158d5-efb2-4f90-8898-60ede98f7d29", // ULG
  "Diabolic Edict": "a2ecf2ee-1e2d-4ab2-8b2c-717c794b09b2", // TMP
  "Choke": "e2f85205-3c4f-4411-b09c-d1271be56dde", // TMP
  "Wall of Roots": "aeb151d2-c313-44d2-972e-33487f070c23", // MIR
  "Goblin Welder": "6171e136-1167-4329-acb2-6853d3a814e5", // ULG
  "Myr Servitor": "06127e05-d1d6-4dd5-90e1-a93e3a51b1b0", // 5DN
  "Scryb Ranger": "3aacabde-f5ec-4519-895d-17f5e48746ee", // TSP
  "Llanowar Elves": "d4f1cc9e-4f99-4c26-ac1b-8ef069fa8ceb", // LEA
  "Razormane Masticore": "b81dbdc0-dffe-4c10-9e81-d66a77eb6c49", // 5DN
  "Solemn Simulacrum": "00f9955f-a522-47bf-b064-92dd21a76b18", // MRD
  "Sundering Titan": "3e4bd552-e629-41a4-868f-d656187317b7", // DST
  "Platinum Angel": "59bb5aee-b334-4c24-875b-56751d4add02", // MRD
  "Triskelavus": "978d11e7-cfb7-41bf-bb98-deb79549a074", // TSP
  "Tangle Wire": "ad62f313-8a8a-4ffa-ada2-b12b76288729", // NEM
  "Trinisphere": "d465597a-362e-4bd0-b547-f11d8807e597", // DST
  "Smokestack": "6a37ab2d-094f-431e-878f-93aef0360413", // USG
  "Sword of Fire and Ice": "8eb613ee-8b8b-4a34-886c-6592b27672b3", // DST
  "Chord of Calling": "e064174b-8f07-4fea-9eef-c3b5d0220b1a", // RAV
  "Mulch": "4cf9e9a9-325a-4010-acb8-1406adcaeca9", // STH
  "Yavimaya Hollow": "47dd5c4b-5972-43e1-ae2a-ebf275006458", // UDS
  "Karplusan Forest": "ba6f1263-d598-49fb-b5f8-09f11822ebd0", // ICE
  "Blood Moon": "78373616-e2d6-4ccf-998f-09f02bea45b4", // DRK
  "Sun Droplet": "9bdd01de-2ac6-4393-ad53-d52df137bc08", // MRD
  "Compost": "2523c403-0025-48c7-8ff1-e66ca27ee585", // UDS
  "Viridian Shaman": "932bf583-efd3-42e9-8a7b-7b3fe07fbcf0", // MRD

  "Cryptic Command": "829e3d6e-5d7c-4cc4-a7a6-7cbf5a7442ba", // LRW
  "Thwart": "c12a0717-e9ea-4be3-a29f-179671ed4489", // MMQ
  "Painter's Servant": "be407a81-b25a-4e5d-845e-be0cc0d18db8", // SHM
  "Trinket Mage": "4c5a41ab-1840-4abb-a8bb-f0b1e7d1b450", // 5DN
  "Grindstone": "f4459187-de64-456f-bb66-56dea40d5c3e", // TMP
  "Vedalken Shackles": "cef06f56-a7a8-4c0f-8755-56b46d2aa82c", // 5DN
  "Muddle the Mixture": "4cc785b0-0a77-4b02-b0b4-2bda2fc621cc", // RAV
  "Repeal": "9e7dd929-4bba-46a6-86c9-b8ed853eb721", // GPT
  "Spell Snare": "35554fdf-c70a-4baa-a35a-414caa9978be", // DIS
  "Jace Beleren": "39a89c44-1aa7-4f2e-909b-d821ec2b7948", // PMEI promo
  "Flooded Strand": "b4e3d844-d3b4-41d8-921d-c1cb3af343f8", // ONS
  "Steam Vents": "054f2276-2dd5-43da-bb26-c57c560861fe", // GPT
  "Sower of Temptation": "2f5320da-7214-4348-84d8-74bf951c9f2f", // LRW
  "Chill": "5a7bd777-6f11-441e-887f-9cee1ef96035", // TMP
  "Firespout": "13454f69-1458-4c03-ab02-bd697a32eb17", // SHM
  "Threads of Disloyalty": "999440a5-9659-4218-8594-1950f1155975", // BOK
  "Meekstone": "13a68a17-22ee-47c9-870a-83e911862b94", // LEA
  "Umezawa's Jitte": "3b6e5956-f795-451b-bb24-56462d1ced27", // BOK
  "Back to Basics": "fab4cd7e-b56f-4408-a0e9-c07e040cc38f", // USG
  "Cursecatcher": "20f2bfa5-bc30-46a4-b114-9d8c5b62e197", // SHM
  "Daze": "d03bff25-0d5e-4dcf-8d75-6df846afea3b", // NEM
  "Lord of Atlantis": "210c4a90-fc7a-4c76-aeaa-20a005e45386", // LEA
  "Merrow Reejerey": "b57434d9-6fa5-43a6-98b9-044d2259d699", // LRW
  "Silvergill Adept": "9e07a38a-2d88-4b01-9634-f24cbc8d96d6", // LRW
  "Stifle": "2d7643c0-b2db-478f-944e-b27b77bad3eb", // SCG
  "Tidal Warrior": "ab89a30a-ac4d-4a5e-bbff-a02366bc9cf6", // STH
  "Tidings": "7fcb93dc-503e-45fa-99da-1597a8a0ab4e", // S99
  "Kira, Great Glass-Spinner": "fc73a66f-4745-40c2-9c90-96396f6e7bce", // BOK
  "Riptide Pilferer": "4bcc3c1a-edb5-4534-aafa-5e078d503e64", // PLC
  "Mirrorweave": "dea002c6-d15f-4536-9349-92c77ae5021a", // SHM
  "Psionic Blast": "a6a86e6e-bfff-46af-9d36-c912901fea92", // LEA
  "Thorn of Amethyst": "e472d4f5-add4-4de3-8718-31a47a35277c", // LRW
  "Orim's Chant": "055afa78-b969-498f-a3ad-c792426e5ee6", // PLS
  "Seething Song": "9213d580-7953-455f-abbe-99d3db2705cf", // MRD
  "Lotus Bloom": "73127ee0-9a0c-48fa-9c60-b4c600ace8f7", // TSP
  "Tinder Farm": "989b5901-aeb0-4a48-8c53-3b0ec0e0deba", // INV
  "Pentad Prism": "672b9b16-daef-44e6-9a3a-cfd9f3c78bc7", // 5DN
  "Burning Wish": "1c9b692a-e832-4612-a6ec-93b52f6a0410", // JUD
  "Enduring Ideal": "7dc7091e-0c98-434d-9190-dcab813d3e14", // SOK
  "Ancient Spring": "004eefa4-947b-45fc-b45c-5263bfd763bc", // INV
  "Sacred Foundry": "168ef687-5797-4b45-b75b-393d8117cebd", // RAV
  "Form of the Dragon": "2058bcb4-50ac-4323-ab49-3b80a5891894", // SCG
  "Sulfur Vent": "22c66ed6-55fb-4c65-aac4-26d9cc3053b8", // INV
  "Solitary Confinement": "e7a8eb7a-eb3f-405e-8f44-d8ea64d76386", // JUD
  "Godless Shrine": "be010c2f-06db-47e3-80bd-df3f2a21ca34", // GPT
  "Dovescape": "b6e3d6e6-ac17-4d73-acac-089442de4af6", // DIS
  "Boseiju, Who Shelters All": "0180d9a8-992c-4d55-8ac4-33a587786993", // CHK
  "City of Brass": "f4e32327-380d-471e-813b-4c27477787ce", // ARN
  "Honden of Seeing Winds": "ad732186-eeb9-4edb-a17a-51f8bac71802", // CHK
  "Mikokoro, Center of the Sea": "7ef72797-328e-4303-8ffb-9686086648b8", // SOK
  "Plains": "b1623d57-4729-4796-b3f7-f1837a05c6ed", // LEA
  "Sphere of Law": "f3451ddf-efec-474b-884c-64288e5552d2", // ODY
  "Tormod's Crypt": "0f9668ba-d26d-4484-b4b8-6fb91fbfb617", // DRK
  "Cranial Extraction": "a8cad7a3-777e-4c84-b404-5f504844ab3b", // CHK
  "Vindicate": "2a1bfefd-dae8-49e9-9d56-cc852e3dc93b", // APC
  "Pyroclasm": "88040748-ad76-4b9a-bd4e-87e5980e9816", // ICE
  "Morningtide": "a62e17a7-3602-45af-bdb6-fa5f2a9f1155", // TOR
  "Shatterstorm": "0987461a-45c0-4956-8627-cd27a7e038d0", // ATQ
  "Scroll Rack": "5f7346d8-1aef-4618-88e6-74bd8865e0f3", // TMP

  "Overgrown Tomb": "fce07335-cc78-4683-b2f0-9c98a06ea1d8",
  "Forest": "6f1c8cb0-38eb-408b-94e8-16db83999b3b",
  "Havenwood Battleground": "9028f200-80dd-4c53-877f-ea380ff417cb",
  "Yavimaya Coast": "177ee102-d981-4fc3-9f09-9dd07755f22c",
  "Auriok Champion": "b9e6bf0b-bb39-4d0f-9035-a276e604f609",
  "Birds of Paradise": "55fe6449-1f23-43dc-adee-d144cd505b5c",
  "Cavern Harpy": "adfb0804-50d6-4bca-8733-72e01030a543",
  "Dream Stalker": "a0e8fc8e-3b23-4275-b19b-43aa6a307619",
  "Cloud of Faeries": "4e76d04a-0038-4b5b-a026-3056ee940da9",
  "Eternal Witness": "c7e10ca7-1e5d-4224-82cf-798a4d436d72",
  "Raven Familiar": "b104638d-29aa-490c-8cfb-e08fc94efb59",
  "Wall of Blossoms": "7eb4a1a3-efcf-4c9a-ad1f-0a3f8f2b456f",
  "Cabal Therapy": "0a5df970-c6ba-4824-b8ba-67244aec2b82",
  "Living Wish": "2478a8d2-ca44-4c42-8d75-dd9cb1b59f61",
  "Aluren": "268403bc-733d-446e-a7c1-abc957c42bc2",
  "Genesis": "b43aee5e-b12e-43ea-9fae-16310acdc640",
  "Gilded Drake": "8de3fdae-cc2c-4a14-b15b-4fe1a983dfbf",
  "Maggot Carrier": "ab2c3dc4-bb49-4ec3-a6c8-4256d1939326",
  "Masticore": "908a2215-7231-43a4-8fec-5d1e4233c028",
  "Stern Proctor": "7042fdc8-e2dd-4f9a-97b9-00d95c9eae74",
  "Ponder": "ba6b6fc5-5077-4812-b8e9-906783dbaf67", // LRW
  "Manabond": "212ca7e7-5ba3-4da7-a2f0-16c721004bac", // EXO
  "Exploration": "2f09e451-0246-45a2-8bfd-07d3c65ddfe6", // USG
  "Life from the Loam": "7ac16d09-8bc7-407c-a757-666f4707bc90", // RAV
  "Crucible of Worlds": "312a6058-de08-487d-95bd-b3c56807fdd6", // 5DN
  "Gamble": "0ee0f160-7339-4d98-8a8c-f08889ee52f5", // USG
  "Intuition": "c99f6785-e5a1-4fdc-9fb5-e1a372e7e848", // TMP
  "Mindslaver": "98fb1eaa-2871-491a-a4f5-3e358778ba40", // MRD
  "Ensnaring Bridge": "27d838a1-2739-45f7-a856-6202334fa76a", // STH
  "Treetop Village": "02212bd8-0c0f-4e8e-99f1-a8477476c03a", // ULG
  "Nantuko Monastery": "cb870406-9d59-4493-9f81-0f4b84642001", // JUD
  "Rishadan Port": "477a1f53-5cdf-4b45-b584-2e36b31a3fdb", // MMQ
  "Wasteland": "99ff731b-8399-40c8-b539-ba6ba5783771", // TMP
  "Tranquil Thicket": "afcb7cef-8aeb-4c84-88e9-6df17768e292", // ONS
  "Maze of Ith": "42dcceee-2a47-4eaa-a6a3-2931b3d50244", // DRK (first printing)
  "Kor Haven": "3d5529ca-5c20-4dfd-8595-96d6dfa6debe", // NEM
  "Desert": "fb89de70-d0e6-49ec-8aa9-1d31d3df1646", // TSB (Time Spiral timeshifted)
  "Quicksand": "11370658-8d80-4d2f-afa5-ec6df6dee369", // VIS
  "Kher Keep": "dde3b332-5bc3-47bc-ba24-5437f04c21a0", // TSP
  "Barbarian Ring": "1809361e-ae1a-4c47-8464-e6496e94d962", // ODY
  "Nomad Stadium": "64300b71-050f-47a3-83be-f24480bdc01d", // ODY
  "Academy Ruins": "af09af65-0a3b-42df-b0fd-372e2158beac", // TSP
  "Mox Diamond": "28028830-83ed-45e2-b495-3b9ad9d3e988", // STH
  "Stomping Ground": "a2773d8f-f906-475d-aaff-b7ca3b01f188", // GPT
  "Temple Garden": "794a2b79-8c55-4423-8843-7e6e96f84071", // RAV
  "Breeding Pool": "b98b2a35-ec2b-47fe-903d-dd292e469a3c", // DIS
  "Windswept Heath": "7a7c5941-9c8a-4a40-9efb-a84f05c58e53", // ONS
  "Wooded Foothills": "cdad38f7-9dfa-4f1b-9fac-41ab2b253f53", // ONS
  "Prahv, Spires of Order": "2a315f63-96ad-4a5f-8eb4-d81361797348", // DIS
  "Petrified Field": "eaeaf9f2-d196-4607-a704-06f2315d8cc5", // ODY
  "Leyline of the Void": "37dfe8b8-b39e-4e70-9e5b-be42c93b4f70", // GPT
  "Seismic Assault": "cc494af5-4da4-43f5-a193-426ef84d80a7", // EXO
  "Krosan Grip": "59b524bb-5a18-4dda-9c45-26ce9ff0f0c1", // TSP
  "Ray of Revelation": "6d762c8c-6172-4dc0-8fcc-d0f6dd8ca013", // JUD
  "Accumulated Knowledge": "ab061406-38f4-40e7-a9ea-e3cbcaabc127",
  Brainstorm: "8d42d7aa-7f53-4cfc-842a-086aab2448d1", // ICE
  "Arcbound Ravager": "72c1a731-7854-42b1-8719-ac3c2a269c1f",
  Atog: "2249fc40-4412-48fd-800a-7ea3678aee3f",
  "Blinkmoth Nexus": "bf51c665-7823-4d6a-b1da-8c2d93dae10b",
  "Blistering Firecat": "e0ddcf4a-1943-49dd-a02c-75804ce4bc3e",
  "Chainer's Edict": "014af391-3b4a-4aab-a3e9-f60e61016985",
  "Chalice of the Void": "1a02ca71-5e39-4a5f-aaba-a1e3e10a6a3e",
  "Chromatic Sphere": "920cd17f-9274-443e-906f-c9904f0658d5",
  "Coffin Purge": "541e06cb-5616-40b4-9d36-89471a795ac8",
  Counterspell: "0df55e3f-14de-46ef-b6b1-616618724d9e",
  "Cranial Plating": "90ea95d0-9f95-462b-a080-22a5da7b2e97",
  "Cunning Wish": "ca097675-5e82-493d-beab-9fc11efd7492",
  "Darksteel Citadel": "c5d0e808-d67b-4ea3-9c04-d20269fe692c",
  "Darkwater Catacombs": "2583b941-6156-4c4b-a068-0d0ac75a3dd3",
  "Deep Analysis": "01e3c2e9-d8df-4a7a-be86-7be8c6254fa2",
  "Disciple of the Vault": "644359dc-3c4c-4291-876d-7390dc466877",
  Duress: "ca367f49-0f4a-4b7f-8104-851893fbcd8a",
  "Echoing Truth": "4aefedd7-1bf5-4148-9084-d7d8f1138140",
  "Engineered Explosives": "8492a272-e595-4f94-a6eb-08d29f211fd6",
  "Fact or Fiction": "7fd4d018-dcf3-4439-8445-02d66e44f7d3",
  Firebolt: "d5e45005-dd81-4d80-b043-02f719aca929",
  "Flametongue Kavu": "e5056bca-bd90-4b50-8630-105558f8ef92",
  Frogmite: "ff504dcb-2eb8-4b3c-a8b9-29697739b649",
  Glimmervoid: "e2ab98a1-664c-4775-a3dd-22a15e2f836b",
  "Great Furnace": "2877281d-c85d-4f32-b40d-828b93c4ee8e",
  "Grim Lavamancer": "5dd72697-24be-42c7-a6d9-a837bdbd4662",
  "Haunting Echoes": "aca4c571-48b8-4150-93f8-4cb5c8e797c4",
  Incinerate: "9c3f00af-010d-4485-b8b7-47400d99c496",
  Island: "90a57c0e-fa61-45ef-955d-d296403967d5",
  "Keldon Marauders": "677c28db-34d2-4325-99d1-9b689753802f",
  "Lava Dart": "865bb1d3-5b7d-40e9-87cc-96be9524a105",
  "Mana Leak": "abcaf16d-aa02-43e2-aa38-bb1835d47a05",
  "Molten Rain": "f888b4d4-31f9-4322-8225-4d7e7a9f4dd5",
  "Moment's Peace": "40ebe935-ccf9-435e-8fe8-53bcbf3526e7",
  Mountain: "eace2c85-976c-425e-9800-5a6ccbd91b56",
  "Myr Enforcer": "eeeef899-a8b5-4416-a208-3bd5a0c7177b",
  "Pernicious Deed": "ae4cbb33-4947-49f0-b612-a92141fbfaa6",
  "Pithing Needle": "78eb9e1d-113e-45ff-8435-32ee42fa5631",
  "Polluted Delta": "0f7585c8-9e21-4eef-afc1-2852de23db2f",
  Psychatog: "6757bf0e-489f-4be2-9e41-463b59f00dd1",
  "Ravenous Baloth": "c98182d6-5b25-4493-9286-f29633e1bec4",
  "Rift Bolt": "88dde96e-6824-4d26-9fb5-86b9f3c50959",
  "Seal of Fire": "37eaf1f6-4bdc-4669-9a15-50b65e016ccf",
  "Seat of the Synod": "5da5587d-6b6c-4645-8cc9-2866d1e6911b",
  Shatter: "50dc7fc1-cb6a-4c68-b993-1a25cf16226e",
  Smother: "9a8321af-d667-44e7-8c03-3957286604b9",
  "Somber Hoverguard": "83a46ac2-d96d-4d5a-94fc-a9fc83a9ea1d",
  "Spark Elemental": "b9c8bcb2-8247-4d91-baf6-b08de1eb9cde",
  "Sulfuric Vortex": "79955e27-eef7-43bd-9895-e9209ed1537f",
  Swamp: "6176936d-72e2-4205-8871-4c5a4f1cb2d8",
  Thoughtcast: "efb965a7-877a-4302-b507-25b0a9e32d9b",
  "Underground River": "92369d7e-5e5a-46f9-bb31-c57d62410283",
  "Vault of Whispers": "73866487-33f4-4f64-b100-2c4ddadcd74e",
  "Watery Grave": "139b90cd-8272-457a-be32-1298145345be",
  "Welding Jar": "42b7b73b-4800-4fc7-9a5c-93e00ea88498",
};

const selectedDeckPrintingIds: Record<string, string> = {
  ...firstPrintingIds,
  "Mystical Tutor": "1571b584-9007-45ee-a3c3-6c72f227fee2", // 6ED owner-approved exception
  "Enlightened Tutor": "e869da95-2c47-4796-aadc-50652ebb4d03", // 6ED owner-approved exception
  "Solemn Simulacrum": "246d2ce1-6926-4acc-810a-4894dc346b8b", // M12 owner-approved exception
  "Vampiric Tutor": "c8505bc8-218f-4b56-be78-ebde535ebaa0", // 6ED owner-approved exception
};

test("every decklist image uses its first printing or owner-approved artwork", () => {
  const deckCardNames = [
    ...new Set(decks.flatMap((deck) => [...deck.main, ...deck.side].map(([, name]) => name))),
  ].sort();

  expect(deckCardNames).toHaveLength(446);
  for (const name of deckCardNames) {
    const id = selectedDeckPrintingIds[name];
    expect(id, `${name} needs a first-printing ID`).toBeDefined();
    if (!id) continue;
    const expectedUrl = `https://cards.scryfall.io/normal/front/${id[0]}/${id[1]}/${id}.jpg`;
    expect(cardImages[name], name).toBe(expectedUrl);
  }
});

test("newly banned cards are listed and shown with their first paper printing", () => {
  const firstPrintings: Record<string, string> = {
    "Aether Vial": "741c479b-5e92-4837-9673-9bc72aa11d26", // Darksteel
    "Parallax Tide": "7fe593eb-df3c-43e5-97a6-418f91e87cb3", // Nemesis
  };
  for (const [name, id] of Object.entries(firstPrintings)) {
    expect(bannedCards, name).toContain(name);
    expect(cardImages[name], name).toContain(id);
    expect(cardLink(name), name).toBe(`https://scryfall.com/card/${id}`);
  }
});

test("deck image updates preserve the explicitly selected banlist printings", () => {
  expect(cardImages["Dark Ritual"]).toContain("bf4708e8-2149-4990-987c-2ea55fc6c508");
  expect(cardImages["Flash"]).toContain("f4e2f44d-74a9-4635-bf10-bf4cf179cab5");
  expect(cardImages["Goblin Recruiter"]).toContain("61bd1548-2ffa-4705-ba88-913f37d4ce92");
});

test("deck links open the same selected printing as the displayed card", () => {
  for (const name of new Set(decks.flatMap((deck) => [...deck.main, ...deck.side].map(([, card]) => card)))) {
    expect(selectedDeckPrintingIds[name], name).toBeDefined();
    expect(cardLink(name), name).toBe(`https://scryfall.com/card/${selectedDeckPrintingIds[name]}`);
  }
});

test("banlist links open their pictured printing, including the selected exceptions", () => {
  for (const name of bannedCards) {
    const id = cardImages[name]?.split("/").pop()?.replace(".jpg", "");
    expect(id, name).toMatch(/^[0-9a-f-]{36}$/);
    expect(cardLink(name), name).toBe(`https://scryfall.com/card/${id}`);
  }
  expect(cardLink("Dark Ritual")).toBe("https://scryfall.com/card/bf4708e8-2149-4990-987c-2ea55fc6c508");
  expect(cardLink("Flash")).toBe("https://scryfall.com/card/f4e2f44d-74a9-4635-bf10-bf4cf179cab5");
  expect(cardLink("Goblin Recruiter")).toBe("https://scryfall.com/card/61bd1548-2ffa-4705-ba88-913f37d4ce92");
});


test("banned Mox Diamond uses its Stronghold first printing and matching link", () => {
  expect(bannedCards.filter((name) => name === "Mox Diamond")).toHaveLength(1);
  expect(cardImages["Mox Diamond"]).toBe("https://cards.scryfall.io/normal/front/2/8/28028830-83ed-45e2-b495-3b9ad9d3e988.jpg");
  expect(cardLink("Mox Diamond")).toBe("https://scryfall.com/card/28028830-83ed-45e2-b495-3b9ad9d3e988");
});

test("banned Skullclamp uses its Darksteel first printing and matching link", () => {
  expect(bannedCards.filter((name) => name === "Skullclamp")).toHaveLength(1);
  expect(cardImages["Skullclamp"]).toBe("https://cards.scryfall.io/normal/front/5/5/55318397-de3c-47ea-a088-72a24df5c8fa.jpg");
  expect(cardLink("Skullclamp")).toBe("https://scryfall.com/card/55318397-de3c-47ea-a088-72a24df5c8fa");
});

test("Reanimate is no longer banned", () => {
  expect(bannedCards).not.toContain("Reanimate");
});

test("banned Entomb and Frantic Search use their first printings and matching links", () => {
  expect(cardLink("Entomb")).toBe("https://scryfall.com/card/f60a2091-fb97-4f04-911b-fce9b6351044");
  expect(cardLink("Frantic Search")).toBe("https://scryfall.com/card/1904db14-6df7-424f-afa5-e3dfab31300a");
  expect(bannedCards).toEqual(expect.arrayContaining(["Entomb", "Frantic Search"]));
});

test("banned Disciple of the Vault uses its Mirrodin first printing and matching link", () => {
  expect(bannedCards.filter((name) => name === "Disciple of the Vault")).toHaveLength(1);
  expect(cardImages["Disciple of the Vault"]).toBe("https://cards.scryfall.io/normal/front/6/4/644359dc-3c4c-4291-876d-7390dc466877.jpg");
  expect(cardLink("Disciple of the Vault")).toBe("https://scryfall.com/card/644359dc-3c4c-4291-876d-7390dc466877");
});

test("banned City of Traitors and Dread Return use their first printings and matching links", () => {
  expect(bannedCards.filter((name) => name === "City of Traitors")).toHaveLength(1);
  expect(bannedCards.filter((name) => name === "Dread Return")).toHaveLength(1);
  expect(cardImages["City of Traitors"]).toBe("https://cards.scryfall.io/normal/front/a/7/a7a8b6b8-b95f-4014-b17a-a6d44d965995.jpg");
  expect(cardLink("City of Traitors")).toBe("https://scryfall.com/card/a7a8b6b8-b95f-4014-b17a-a6d44d965995");
  expect(cardImages["Dread Return"]).toBe("https://cards.scryfall.io/normal/front/d/7/d7e304fc-0ace-459e-8d2f-376f1899639c.jpg");
  expect(cardLink("Dread Return")).toBe("https://scryfall.com/card/d7e304fc-0ace-459e-8d2f-376f1899639c");
});

test("Hypergenesis is no longer banned", () => {
  expect(bannedCards).not.toContain("Hypergenesis");
  expect(cardImages["Hypergenesis"]).toBeUndefined();
});


test("Solemn Simulacrum uses the requested M12 artwork and matching link", () => {
  expect(cardImages["Solemn Simulacrum"]).toBe("https://cards.scryfall.io/normal/front/2/4/246d2ce1-6926-4acc-810a-4894dc346b8b.jpg");
  expect(cardLink("Solemn Simulacrum")).toBe("https://scryfall.com/card/246d2ce1-6926-4acc-810a-4894dc346b8b");
});

test("Vampiric Tutor uses the requested Sixth Edition artwork and matching link", () => {
  expect(cardImages["Vampiric Tutor"]).toBe("https://cards.scryfall.io/normal/front/c/8/c8505bc8-218f-4b56-be78-ebde535ebaa0.jpg");
  expect(cardLink("Vampiric Tutor")).toBe("https://scryfall.com/card/c8505bc8-218f-4b56-be78-ebde535ebaa0");
});

test("Mystical Tutor uses the requested Sixth Edition artwork and matching link", () => {
  expect(cardImages["Mystical Tutor"]).toBe("https://cards.scryfall.io/normal/front/1/5/1571b584-9007-45ee-a3c3-6c72f227fee2.jpg");
  expect(cardLink("Mystical Tutor")).toBe("https://scryfall.com/card/1571b584-9007-45ee-a3c3-6c72f227fee2");
});

test("Enlightened Tutor uses the requested Sixth Edition artwork and matching link", () => {
  expect(cardImages["Enlightened Tutor"]).toBe("https://cards.scryfall.io/normal/front/e/8/e869da95-2c47-4796-aadc-50652ebb4d03.jpg");
  expect(cardLink("Enlightened Tutor")).toBe("https://scryfall.com/card/e869da95-2c47-4796-aadc-50652ebb4d03");
});
