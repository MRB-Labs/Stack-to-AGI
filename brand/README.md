# Companies in the value chains

`brand/COMPANY_VALUE_CHAIN_DATABASE.md` decides which companies appear at each
stage. The builder reads that file directly — names, tickers and value-chain
positions all come from it. Edit the tables there to change the company map;
nothing else needs touching.

```bash
python3 brand/build-companies.py           # rebuild the market map and CT rows
python3 brand/build-companies.py --check   # fail if script.js is out of date
python3 brand/build-companies.py --logos   # list named companies with no logo
python3 bump-assets.py                     # re-stamp the asset hashes afterwards
```

It writes a block into `script.js` between `BEGIN generated-company-data` and
`END generated-company-data` holding `MARKET_MAP` and the `CT` rows those
companies need, plus `brand/company_registry.csv` for reference. **Do not edit
the block in `script.js`** — `--check` will say so, and the next build would
overwrite it.

## Logos are not generated here

Company marks come from `assets/logos/`, vendored from CompaniesLogo.com and
from company sites. This builder does not touch them and never creates one.

A company with no mark shows a **blank plate** with its name and ticker. That is
the correct behaviour. An earlier version of this script generated neutral
initial tiles for every entity, and it was a mistake: a generated tile sits in
the same place as a real logo and reads as the company's own mark, so the
reader cannot tell which marks are real. No mark is honest; an invented one is
not.

Currently 696 of the 841 companies the database names have no logo. To add one,
put the file in `assets/logos/` and add the entry to `LOGO` in `script.js`;
`--logos` lists what is missing.

Generic groups — "Hyperscalers", "Utilities", "Frontier labs" — are excluded
from the registry entirely. They are categories, not companies.

## How positions map onto this report's chains

The database uses its own value-chain positions; this report's chains were
written to their own brief and carry their own prose, ordering and
chokepoint qualifications. Neither is wrong, so `brand/stage_map.py` maps all
126 database positions onto the stage each belongs to here, by hand, with
deliberate omissions marked `None` and their reason given.

In a stage the curated entries come first and carry the argument — what that
company supplies at that point. The rest follow in a collapsed block carrying
coverage. Conflating the two would lose the distinction.

## Interpretation

The database is a curated global market map, not an exhaustive registry.
Inclusion means relevance to the stage, not market leadership, endorsement or
investment suitability. A company can appear at several stages and in several
layers. Ownership and listing status are time-sensitive and should be refreshed
before publication.

## Marks added in December 2026

- `nebius.png` — the colour logo from Nebius's own media kit
  (nebius.com/media-kit), scaled to 96 px wide. Nebius allows its brand assets
  in articles and commentary, unaltered.
- `spacex.png` — the SpaceX "X" mark from CompaniesLogo.com, scaled to 96 px.
  SpaceX's site offers no logo file.
- `nscale.png` — the wordmark from Nscale's own brand-asset site
  (assets.nscale.com, `img/nscale/blue/logo.svg`), drawn at 96 px wide.
- `iren.png` — the logo from IREN's own website (iren.com/icons/logo.svg),
  drawn at 96 px wide.
- `bytedance.png` — the mark ByteDance serves as the icon of bytedance.com,
  from its own CDN, scaled to 96 px. ByteDance publishes no press kit.
- `cerebras.png` — the colour logo for white backgrounds from Cerebras's own
  press kit (cerebras.ai/company/press-kit), scaled to 144 px wide.
- `fluidstack.png` — the picture of Fluidstack's own GitHub account
  (github.com/fluidstackio, verified and linked to fluidstack.io), white on
  black as they show it, empty margin trimmed. Its site refuses automated
  requests and publishes no press kit that we found.

## Rack, tray and chip images of layer 4, In the real world

`assets/images/racks/` holds 39 images, added on 2026-12-23, from the makers'
own pages and stored here (no hotlinking). None of the pages states a
licence for reuse. NVIDIA's slide images are cropped to the hardware and its
callouts; AMD's cut-outs are placed on a dark canvas. If a maker objects,
delete the file and its row in `REAL[4]`.

| Files | Source |
|---|---|
| vera-rubin-pod, vera-rubin-rows, vera-cpu-board, vera-cpu, rubin-gpu | developer.nvidia.com: Vera Rubin POD post |
| vera-rubin-compute-tray, vera-rubin-superchip, nvlink6-switch-chip, connectx9-chip, bluefield4-chip, spectrum6-switch | developer.nvidia.com: Inside the Vera Rubin platform |
| nvlink6-switch-tray | nvidia.com: NVLink page |
| vera-rubin-google, vera-rubin-coreweave | blogs.nvidia.com: Vera Rubin partners post (photo courtesy of Google Cloud; CoreWeave's rack) |
| helios-hall, helios-row | newsroom.amd.com: Helios launch gallery |
| helios-rear, helios-compute-tray, helios-switch-tray, epyc-venice, pensando | amd.com: Helios page |
| mi455x-in-tray | amd.com: Instinct MI400 series page |
| ironwood-superpod-hall, ironwood-cooling, ironwood-network, ironwood-cold-plates | cloud.google.com: Ironwood general availability post |
| ironwood-board | blog.google: Ironwood, things to know |
| trainium-hall | aboutamazon.com: Project Rainier post (Trainium2) |
| trainium3-racks | aboutamazon.com: Trainium3SR post, December 2026 |
| trainium-chip-to-rack | aws.amazon.com: Trainium page |
| maia200-racks, maia200-tray, maia200-in-place | news.microsoft.com: Maia 200 media page, January 2026 |
| cerebras-cs4-racks, cerebras-cs4-open, cerebras-exploded | cerebras.ai: CS-4 page |
| groq3-lpx-tray | developer.nvidia.com: Inside Groq 3 LPX |
| groq3-lpx-open, groq3-lpu | nvidia.com: LPX page |

Section 1 also reuses ironwood-chip, trainium3-board, trainium3-chip-dark,
maia200-chip and wse3-wafer-hand from `assets/images/chips/`.

NVIDIA's photo of eight cabled racks is left out on purpose: it shows a
GB200-based prototype, not Vera Rubin.

## Photographs in the tab In the real world

`assets/images/world/` holds these photographs, added on 2026-12-28 (the newer layer 1 pictures have their own table below), all from
Wikimedia Commons under a free licence or in the public domain, resized to at most
1200 px. The number in the name is the layer. The credit with its licence link is
shown under each picture, which the licences ask for: keep it. Captions say only
what the file page or the picture itself shows.

| File | Author and source page | Licence |
|---|---|---|
| 1-fuel-uranium | [IAEA Imagebank](https://commons.wikimedia.org/wiki/File:Yellowcake_(03010301).jpg) | CC BY-SA 2.0 |
| 1-enrich | [U.S. Department of Energy](https://commons.wikimedia.org/wiki/File:Gas_centrifuge_cascade.jpg) | public domain |
| 1-pellet | [NRC](https://commons.wikimedia.org/wiki/File:Fuel_Pellet.jpg) | public domain |
| 1-lines | [Hubert Berberich (HubiB)](https://commons.wikimedia.org/wiki/File:Stromtrasse_bei_Mannheim-Seckenheim.jpg) | CC BY 3.0 |
| 1-hvdc | [Marshelec](https://commons.wikimedia.org/wiki/File:Pole_2_Thyristor_Valve.jpg) | CC BY-SA 3.0 |
| 1-xfmr-factory | [Faruku](https://commons.wikimedia.org/wiki/File:Leistungstrafo_Wicklungen.jpg) | public domain |
| 1-gis | [Dingy](https://commons.wikimedia.org/wiki/File:GIS_420kV.jpg) | CC BY-SA 3.0 |
| 2-drillcore | [Blastcube](https://commons.wikimedia.org/wiki/File:Diamond_Core.jpeg) | CC BY-SA 3.0 |
| 2-copperpit | [Eric.Prado](https://commons.wikimedia.org/wiki/File:Bingham_Canyon_Mine,_2018.jpg) | CC BY-SA 4.0 |
| 2-haul | [Diego Delso](https://commons.wikimedia.org/wiki/File:Mina_de_Chuquicamata,_Calama,_Chile,_2016-02-01,_DD_115.JPG) | CC BY-SA 4.0 |
| 2-rareearth | [Tmy350](https://commons.wikimedia.org/wiki/File:Mountain_Pass_Rare_Earth_Mine_%26_Processing_Facility.jpg) | CC BY-SA 4.0 |
| 2-oxides | [Peggy Greb, US department of agriculture](https://commons.wikimedia.org/wiki/File:Rareearthoxides.jpg) | public domain |
| 2-flotation | [Geomartin](https://commons.wikimedia.org/wiki/File:Prominenthill-flotation.jpg) | CC BY-SA 4.0 |
| 2-smelter | [andrijbulba](https://commons.wikimedia.org/wiki/File:Karabash_copper_smelter.jpg) | CC BY 2.0 |
| 2-potline | [CHABERT Louis](https://commons.wikimedia.org/wiki/File:S%C3%A9rie_de_cuves_d%27%C3%A9lectrolyse.jpg) | CC BY-SA 4.0 |
| 2-anode | [PennyBrowns23651](https://commons.wikimedia.org/wiki/File:CopperAnodeRejects.jpg) | CC BY-SA 4.0 |
| 2-gallium | [Arònel123](https://commons.wikimedia.org/wiki/File:Gallium_bar_cracked_open_to_show_crystal_structure_with_scale_1.png) | CC BY 4.0 |
| 2-magnets | [Saimon (Researcher)](https://commons.wikimedia.org/wiki/File:Big_neodymium_magnet.jpg) | CC BY-SA 4.0 |
| 2-diskmagnets | [Raimond Spekking](https://commons.wikimedia.org/wiki/File:4_Neodymium_magnets_from_hard_disks-6175.jpg) | CC BY-SA 4.0 |
| 2-billets | [Swoolverton](https://commons.wikimedia.org/wiki/File:Al_extrusion_blanks.jpg) | CC BY-SA 3.0 |
| 2-lithium | [Pierre Markuse, contains modified Copernicus Sentinel data 2023](https://commons.wikimedia.org/wiki/File:Lithium_brine_extraction_in_the_Salar_de_Uyuni_salt_flat,_Potos%C3%AD,_Bolivia_-_3_January_2023_(52616752619).jpg) | CC BY 2.0 |
| 2-graphite | [Mike Beauregard](https://commons.wikimedia.org/wiki/File:Kimmirut_Graphite.jpg) | CC BY 2.0 |
| 2-steel | [Alfred T. Palmer](https://commons.wikimedia.org/wiki/File:White-hot_steel_pours_like_water_from_a_35-ton_electric_furnace,_Allegheny_Ludlum_Steel_cropped_high_contrast.jpg) | public domain |
| 2-recycle | [Muntaka Chasant](https://commons.wikimedia.org/wiki/File:Electronic_waste_at_Agbogbloshie,_Ghana.jpg) | CC BY-SA 4.0 |
| 2-cpus | [Ondřej Martin Mach](https://commons.wikimedia.org/wiki/File:RetiredCPUs.jpg) | CC BY-SA 3.0 |
| 2-assay | [Talos at German Wikipedia](https://commons.wikimedia.org/wiki/File:FlammenAAS.jpg) | CC BY-SA 3.0 |
| 2-cable | [Wdwd](https://commons.wikimedia.org/wiki/File:Hochspannungskabel_110kV_400kV.JPG) | CC BY-SA 3.0 |
| 3-water | [Z22](https://commons.wikimedia.org/wiki/File:Cutaway_of_a_16%22_reverse_osmosis_tube.jpg) | CC BY-SA 4.0 |
| 4-dimm | [Bretwa](https://commons.wikimedia.org/wiki/File:2*8Go_DDR4_Corsair_-_2018-05-08.jpg) | CC BY-SA 4.0 |
| 4-ssd | [Dmitry Nosachev](https://commons.wikimedia.org/wiki/File:OCZ_Z6300_NVMe_flash_SSD,_U.2_(SFF-8639)_form-factor.jpg) | CC BY-SA 4.0 |
| 4-pcb | [Megger Ltd.](https://commons.wikimedia.org/wiki/File:Juki_KE-2080L_by_Megger.jpg) | CC BY 3.0 |
| 4-plating | [Swoolverton](https://commons.wikimedia.org/wiki/File:PCBs_hanging_in_electroplating_machine.jpg) | CC BY-SA 3.0 |
| 4-switch | [Dragon Sully](https://commons.wikimedia.org/wiki/File:Disassembled_QSFP_transciever.jpg) | CC0 |
| 4-cabling | [Argonne National Laboratory](https://commons.wikimedia.org/wiki/File:IBM_Blue_Gene_P_supercomputer.jpg) | CC BY-SA 2.0 |
| 4-cluster | [Steve Jurvetson](https://commons.wikimedia.org/wiki/File:BSC_MareNostrum_5_(54686085845).jpg) | CC BY 4.0 |
| 4-summit | [Carlos Jones/ORNL](https://commons.wikimedia.org/wiki/File:Summit_(supercomputer).jpg) | CC BY 2.0 |
| 4-edge | [Gareth Halfacree](https://commons.wikimedia.org/wiki/File:Nvidia_Jetson_TK1_-_Full_Board_(14672953894).png) | CC BY-SA 2.0 |
| 5-frame | [Wikideas1](https://commons.wikimedia.org/wiki/File:Steel_frame_structure.jpg) | CC0 |
| 5-aws | [Tedder](https://commons.wikimedia.org/wiki/File:Amazon_AWS_us-west-2_morrow_east_AZ_01.jpg) | CC BY-SA 4.0 |
| 5-google | [Lambtron](https://commons.wikimedia.org/wiki/File:Google_data_center.jpg) | CC BY-SA 4.0 |
| 5-equinix | [Equinix](https://commons.wikimedia.org/wiki/File:Equinix_-_Silicon_Valley_Data_Center_(2026).jpg) | CC BY-SA 4.0 |
| 5-aisle | [Eclipse55](https://commons.wikimedia.org/wiki/File:Datove_centrum_TCP.jpg) | CC BY-SA 4.0 |
| 5-fire | [Robert.Harker](https://commons.wikimedia.org/wiki/File:FM200_Three.jpg) | CC BY-SA 3.0 |
| 5-racks | [Victorgrigas](https://commons.wikimedia.org/wiki/File:Wikimedia_Foundation_Servers-8055_23.jpg) | CC BY-SA 3.0 |
| 5-noc | [Mike Reyher](https://commons.wikimedia.org/wiki/File:NOC-Architel.jpg) | CC BY 2.0 |
| 5-edge | [Raysonho @ Open Grid Scheduler / Grid Engine](https://commons.wikimedia.org/wiki/File:IBMPortableModularDataCenter.jpg) | CC BY-SA 3.0 |
| 5-pionen | [Jonas Krantz](https://commons.wikimedia.org/wiki/File:Pionen.jpg) | public domain |
| 5-chapel | [Gemmaribasmaspoch](https://commons.wikimedia.org/wiki/File:MareNostrum_4_supercomputer_at_Barcelona_Supercomputing_Center_1.jpg) | CC BY-SA 4.0 |
| 5-cscs | [CSCS](https://commons.wikimedia.org/wiki/File:Outside_View_of_the_Swiss_National_Supercomputing_Centre.JPG) | CC BY-SA 3.0 |
| 6-scan | [Dvortygirl](https://commons.wikimedia.org/wiki/File:Internet_Archive_book_scanner_1.jpg) | CC BY-SA 4.0 |
| 6-liege | [Sam.Donvil](https://commons.wikimedia.org/wiki/File:Book_scanner_digitization_lab_university_of_Li%C3%A8ge_(2).jpg) | CC BY-SA 4.0 |
| 6-servers | [Jason "Textfiles" Scott](https://commons.wikimedia.org/wiki/File:Internet_Archive_servers_5034_-_Jason_Scott.jpg) | CC BY 2.0 |
| 6-microfilm | [Jason "Textfiles" Scott](https://commons.wikimedia.org/wiki/File:Unrelated_Microfilm.jpg) | CC BY 2.0 |
| 6-library | [Michael Kastelic](https://commons.wikimedia.org/wiki/File:20170420_Beinecke_Rare_Book_Library_Interior_Yale_University_New_Haven_Connecticut.jpg) | CC BY-SA 4.0 |
| 6-tape | [Linda Bartlett](https://commons.wikimedia.org/wiki/File:Computer_tapes.jpg) | public domain |
| 6-silo | [Speculos](https://commons.wikimedia.org/wiki/File:Silo_STK.jpg) | CC BY-SA 3.0 |
| 6-hdd | [Jacek Halicki](https://commons.wikimedia.org/wiki/File:2019_Rozebrane_dyski_twarde.jpg) | CC BY-SA 4.0 |
| 6-storage | [Redline](https://commons.wikimedia.org/wiki/File:HP_EVA4400-1.jpg) | CC BY-SA 3.0 |
| 6-streetcar | [Gordon Leggett](https://commons.wikimedia.org/wiki/File:2014-04-29_Google_Maps_Streetview_car.jpg) | CC BY-SA 4.0 |
| 6-sentinel | [ESA/M. Pédoussaut](https://commons.wikimedia.org/wiki/File:Sentinel-2A_satellite_-_CSG_-_Carefully_aligning_the_satellite_to_the_adapter.jpg) | CC BY-SA 2.0 |
| 6-lava | [European Space Agency, contains modified Copernicus Sentinel data 2021](https://commons.wikimedia.org/wiki/File:La_Palma_lava_flows_into_the_sea_(51564701938).jpg) | CC BY-SA 2.0 |
| 6-shred | [IT Liquidators](https://commons.wikimedia.org/wiki/File:Destroyed_Hard_Drive.jpg) | CC BY-SA 3.0 |
| 6-weather | [William M. Connolley](https://commons.wikimedia.org/wiki/File:IMG_0430-aws-rothera_1200x900.jpg) | CC BY-SA 3.0 |
| 6-cern | [Marián Hubinský](https://commons.wikimedia.org/wiki/File:Rack_of_Worldwide_LHC_Computing_Grid.jpg) | CC BY-SA 4.0 |
| 6-label | [MTheiler](https://commons.wikimedia.org/wiki/File:Detected-with-YOLO--Schreibtisch-mit-Objekten.jpg) | CC BY-SA 4.0 |
| 7-conference | [The U.S. Food and Drug Administration](https://commons.wikimedia.org/wiki/File:PhUSE_Computational_Science_Symposium_2016_C_1089_(26340497691).jpg) | public domain |
| 7-frontier | [OLCF at ORNL](https://commons.wikimedia.org/wiki/File:Frontier_Supercomputer_(2).jpg) | CC BY 2.0 |
| 7-alps | [Marco Abram, CSCS](https://commons.wikimedia.org/wiki/File:CSCS_Supercomputer_Alps_1.jpg) | CC BY-SA 3.0 |
| 7-water | [CSCS](https://commons.wikimedia.org/wiki/File:CSCS_Raffreddamento_Watercooling1.jpg) | CC BY-SA 3.0 |
| 7-go | [Immigrant laborer](https://commons.wikimedia.org/wiki/File:AlphaGo_computer_rack.jpg) | CC0 |
| 7-books | [Artem.G](https://commons.wikimedia.org/wiki/File:Books_about_ChatGPT_in_Osaka_bookstore.jpg) | CC BY 4.0 |
| 7-gpu | [CSIRO](https://commons.wikimedia.org/wiki/File:CSIRO_ScienceImage_11313_The_CSIRO_GPU_cluster_at_the_data_centre.jpg) | CC BY 3.0 |
| 7-p100 | [FritzchensFritz](https://commons.wikimedia.org/wiki/File:Nvidia@16nm@Pascal@GP100@Tesla_P100@T_Taiwan_1912A1_PN9G70.S6W_GP100-897-A1_DSCx01@SWIR.jpg) | CC0 |
| 7-tpu | [Zinskauf](https://commons.wikimedia.org/wiki/File:Tensor_Processing_Unit_3.0.jpg) | CC BY-SA 4.0 |
| 7-glasses | [CCadio](https://commons.wikimedia.org/wiki/File:Ray-Ban_Meta_Gen_1_smart_glasses_with_charging_case.jpg) | CC BY 4.0 |
| 7-waymo | [Dllu](https://commons.wikimedia.org/wiki/File:Waymo_Jaguar_I-Pace_in_San_Francisco_2023_dllu.jpg) | CC BY 4.0 |
| 7-waymoin | [9yz](https://commons.wikimedia.org/wiki/File:Waymo_Jaguar_I-Pace_Interior_In_Motion.jpg) | CC BY-SA 4.0 |
| 8-pair | [Lisamarie Babik](https://commons.wikimedia.org/wiki/File:Pair_programming_1.jpg) | CC BY 2.0 |
| 8-office | [Benn](https://commons.wikimedia.org/wiki/File:TradeMe_offices.jpg) | CC BY-SA 2.0 |
| 8-code | [Vitaly Zdanevich](https://commons.wikimedia.org/wiki/File:Vim8-autocompletion-go-syntastic.png) | CC0 |
| 8-callcentre | [Petiatil](https://commons.wikimedia.org/wiki/File:Callcentre.jpg) | public domain |
| 8-key | [Tony Webster, cropped by SUM1](https://commons.wikimedia.org/wiki/File:YubiKey_4_and_4C.jpg) | CC BY 2.0 |
| 8-finger | [Rachmaninoff](https://commons.wikimedia.org/wiki/File:Fingerprint_scanner_identification.jpg) | CC BY-SA 3.0 |
| 8-gates | [Fabtron](https://commons.wikimedia.org/wiki/File:Q-Lane_Turnstiles.jpg) | CC BY-SA 4.0 |
| 8-radiology | [Zackstarr](https://commons.wikimedia.org/wiki/File:Radiologist_in_San_Diego_CA_2010.jpg) | CC BY-SA 3.0 |
| 8-scanner | [IAEA 3](https://commons.wikimedia.org/wiki/File:Package_tracking_barcode_scanner_3.jpg) | CC BY-SA 2.0 |
| 8-trading | [Dontworry](https://commons.wikimedia.org/wiki/File:Deutsche-boerse-parkett-ffm008.jpg) | CC BY-SA 3.0 |
| 8-water | [U.S. Department of Agriculture](https://commons.wikimedia.org/wiki/File:Freer_Water_Control_and_Improvement_District_-_Diana_Adame.jpg) | public domain |
| 8-meeting | [TANDBERG Corporation](https://commons.wikimedia.org/wiki/File:Tandberg_Image_Gallery_-_telepresence-t3-side-view-hires.jpg) | Attribution |
| 8-kiosk | [Shirley Ku](https://commons.wikimedia.org/wiki/File:Self_check_out_machines.jpg) | CC BY-SA 3.0 |
| 9-laserchip | [NASA/JPL](https://commons.wikimedia.org/wiki/File:Laser_diode_chip.jpg) | public domain |
| 9-laser | [NASA/JPL](https://commons.wikimedia.org/wiki/File:Diode_laser.jpg) | public domain |
| 9-light | [Hustvedt](https://commons.wikimedia.org/wiki/File:Fiber_optic_illuminated.jpg) | CC BY-SA 3.0 |
| 9-reels | [Jonathan Cutrer](https://commons.wikimedia.org/wiki/File:Reels_of_orange_HDPE_innerduct_-_Flickr_-_joncutrer.jpg) | CC0 |
| 9-ribbon | [Infestor](https://commons.wikimedia.org/wiki/File:RibbonCutout2.jpg) | CC BY-SA 4.0 |
| 9-street | [Stealth Communications](https://commons.wikimedia.org/wiki/File:Stealth_Fiber_Crew_installing_fiber_cable_underneath_the_streets_of_Manhattan.jpg) | CC BY-SA 3.0 |
| 9-plug | [Christophe.Finot](https://commons.wikimedia.org/wiki/File:SFP_board_2.jpg) | CC BY-SA 3.0 |
| 9-router | [Redfox hq at Romanian Wikipedia](https://commons.wikimedia.org/wiki/File:ASR9006.jpg) | CC BY 3.0 |
| 9-switches | [Dsimic](https://commons.wikimedia.org/wiki/File:19-inch_rackmount_Ethernet_switches_and_patch_panels.jpg) | CC BY-SA 4.0 |
| 9-frame | [Adamantios](https://commons.wikimedia.org/wiki/File:Optical-fiber-distribution-frame-0a.jpg) | CC BY-SA 3.0 |
| 9-splice | [Jérôme Nicolle](https://commons.wikimedia.org/wiki/File:Optical_fiber_fusion_splicing.jpg) | CC BY-SA 3.0 |
| 9-splicer | [Yifangzheng](https://commons.wikimedia.org/wiki/File:Fusion_splicer_working.jpg) | CC BY-SA 4.0 |
| 9-decisive | [Pburka](https://commons.wikimedia.org/wiki/File:CS_Decisive_departing_Charleston.jpg) | CC BY-SA 4.0 |
| 9-innovator | [DeVos Max](https://commons.wikimedia.org/wiki/File:Port_Side_of_CS_Cable_Innovator.jpg) | CC BY-SA 4.0 |
| 9-landing | [Mak](https://commons.wikimedia.org/wiki/File:Submarine_Landed_in_BD.JPG) | CC BY-SA 3.0 |
| 9-amsix | [Fabienne Serriere](https://commons.wikimedia.org/wiki/File:AMS-IX_optical_patch_panel.jpg) | CC BY-SA 3.0 |
| 9-decix | [Stefan Funke](https://commons.wikimedia.org/wiki/File:DE-CIX_GERMANY_-_Switch_Rack_(6218137120).jpg) | CC BY-SA 2.0 |
| 9-tower | [Wikideas1](https://commons.wikimedia.org/wiki/File:Lattice_cell_tower-2.jpg) | CC0 |
| 9-cell | [IToms](https://commons.wikimedia.org/wiki/File:Small_Cell.jpg) | CC BY-SA 4.0 |
| 9-dish | [Odapresste](https://commons.wikimedia.org/wiki/File:Starlink_antenna_on_the_ground.jpg) | CC BY-SA 4.0 |
| 9-satellite | [Blervis](https://commons.wikimedia.org/wiki/File:Starlink_v1.5_satellite_California_Science_Center.jpg) | CC0 |
| 9-radome | [Stevie39, edited by AxelHH](https://commons.wikimedia.org/wiki/File:Radom_2011_mit_neuer_H%C3%BClle-2.jpg) | CC BY-SA 3.0 |
| 9-drill | [LKyle89](https://commons.wikimedia.org/wiki/File:Small_HDD_Rig.jpg) | CC BY-SA 4.0 |
| 9-launch | [SpaceX](https://commons.wikimedia.org/wiki/File:Bangabandhu_Satellite-1_Mission_(42025498972).jpg) | CC0 |
| 10-gear | [Elacy](https://commons.wikimedia.org/wiki/File:Ford_transmission_planet_gears.JPG) | CC BY-SA 3.0 |
| 10-screw | [Graibeard](https://commons.wikimedia.org/wiki/File:BallScrews-with-detail-insets.jpg) | CC BY-SA 3.0 |
| 10-motor | [Zureks](https://commons.wikimedia.org/wiki/File:Stator_and_rotor_by_Zureks.JPG) | CC BY-SA 3.0 |
| 10-lidar | [APJarvis](https://commons.wikimedia.org/wiki/File:Velodyne_AlphaPuck_W_Velarray_VelaDome_Family_BlueLens.png) | CC BY-SA 4.0 |
| 10-cloud | [Daniel L. Lu](https://commons.wikimedia.org/wiki/File:Ouster_OS1-64_lidar_point_cloud_of_intersection_of_Folsom_and_Dore_St,_San_Francisco.png) | CC BY 4.0 |
| 10-camera | [Feudiable](https://commons.wikimedia.org/wiki/File:Image_sensor_and_motherbord_nikon_coolpix_l2.JPG) | CC BY-SA 3.0 |
| 10-battery | [Tennen-Gas](https://commons.wikimedia.org/wiki/File:Nissan_Leaf_012.JPG) | CC BY-SA 3.0 |
| 10-gripper | [Lionel Allorge](https://commons.wikimedia.org/wiki/File:Futur_en_Seine_2012_51.jpg) | CC BY-SA 3.0 |
| 10-humanoids | [RuinDig/Yuki Uchida](https://commons.wikimedia.org/wiki/File:Japan-Mobility-Show-2025-RuinDig_0538.jpg) | CC BY 4.0 |
| 10-spot | [Senior Airman John Ennis](https://commons.wikimedia.org/wiki/File:Spot_robot_Royal_Air_Force.jpg) | public domain |
| 10-weld | [Phasmatisnox](https://commons.wikimedia.org/wiki/File:FANUC_6-axis_welding_robots.jpg) | CC BY 3.0 |
| 10-carline | [Marek Ślusarczyk (Tupungato)](https://commons.wikimedia.org/wiki/File:002_Production_line_-_car_assembly_line_in_General_Motors_Manufacturing_Poland_-_Gliwice,_Poland.jpg) | CC BY 3.0 |
| 10-zoox | [9yz](https://commons.wikimedia.org/wiki/File:Zoox_Autonomous_Robotaxi_-_San_Francisco_May_2025_(5).jpg) | CC BY 4.0 |
| 10-agv | [MakoGomez90](https://commons.wikimedia.org/wiki/File:AGV_con_carro.jpg) | CC BY-SA 4.0 |
| 10-amazon | [Geni](https://commons.wikimedia.org/wiki/File:Amazon_warehouse_robot_2020.JPG) | CC BY-SA 4.0 |
| 10-roll | [AGVExpertJS](https://commons.wikimedia.org/wiki/File:Roll_Clamp_AGV,_Egemin_Automation_Inc.png) | CC BY-SA 3.0 |
| 10-surgical | [Cmglee](https://commons.wikimedia.org/wiki/File:Cmglee_Cambridge_Science_Festival_2015_da_Vinci.jpg) | CC BY-SA 3.0 |
| 10-tractor | [ASIrobots](https://commons.wikimedia.org/wiki/File:Autonomous_compact_tractors_in_a_Texas_vineyard,_Nov_2012.jpg) | CC BY-SA 3.0 |
| 10-wingcopter | [Akash 1997](https://commons.wikimedia.org/wiki/File:Wingcopter_Drone_in_Scotland.png) | CC BY-SA 4.0 |
| 10-zipline | [Roksenhorn](https://commons.wikimedia.org/wiki/File:Zipline-package-drop.jpg) | CC BY-SA 4.0 |
| 10-mocap | [Raíssa Ruschel](https://commons.wikimedia.org/wiki/File:Body_Motion_Capture.jpg) | CC BY 2.0 |
| 10-robonaut | [Robert Markowitz](https://commons.wikimedia.org/wiki/File:Robonaut_2_working.jpg) | public domain |
| 10-cobot | [Luka Peternel](https://commons.wikimedia.org/wiki/File:Human-Robot-Collaboration-Sawing-2016-Luka-Peternel.jpg) | CC BY-SA 4.0 |

### Layer 1: pictures from the makers and operators

Added on 2026-12-29, replacing fifteen Commons photographs. They come from the
owner's or maker's own pages, or from the press where the table says so. Hoover
Dam is a US government picture. For the others no written reuse licence was found;
if an owner objects, delete the file and its entry in `REAL[1]`.

| File | Where it came from |
|---|---|
| 1-lng | cheniere.com: Sabine Pass page |
| 1-vestas | vestas.com: offshore product page. The page does not name the site |
| 1-hoover | usbr.gov: Hoover Dam gallery, C45-300-21092. US Bureau of Reclamation |
| 1-vogtle-ring | bechtel.com: Vogtle Unit 4 |
| 1-reactor, 1-turbine-hall | vogtlegallery.georgiapower.com, October 2022 and September 2023. Georgia Power, all rights reserved. Its caption strip is cropped off; the credit is in our caption |
| 1-arabelle | ge.com: news report on the Arabelle turbine, 2020 |
| 1-dc-transformer, 1-dc-substation | mortenson.com: Abilene data centre, phase 2 substation |
| 1-switchgear | Schneider Electric, from storagereview.com. Computer image |
| 1-busbar | servethehome.com: LITEON at OCP Summit 2024 |
| 1-power-module | Infineon, from electronicdesign.com. Computer image |
| 1-blackwell-tray | blogs.nvidia.com: Blackwell water efficiency |
| 1-microchannels | news.microsoft.com: microfluidic cooling, September 2025. Dan DeLong |
| 1-colossus-hoses, 1-colossus-cdu, 1-colossus-pipes | servethehome.com: visit to xAI Colossus, October 2024 |
| 1-york-chiller | Johnson Controls, from buildings.com. Computer image |
| 1-fairwater, 1-fairwater-fans | blogs.microsoft.com: Fairwater post, September 2025 |
| 1-dalles-steam | Google, The Dalles, Oregon |
| 1-supercharger | tesla.com: Supercharger page |
| 1-lost-hills | Tesla, from electrek.co, July 2025 |
| 1-lost-hills-solar | Tesla, from cleantechnica.com, November 2025 |
| 1-tesla-inverter | automoto.it, August 2023. 625 px, the largest found, set on white by us. The photographer is not named there |
| 1-tesla-drive | electrek.co: Model 3 teardown, July 2018 |

## Pictures of layer 3, In the real world

`assets/images/fab/` holds the pictures of the fab, added on 2026-12-23, resized
to at most 1500 px and stored here (no hotlinking). If an owner objects, delete
the file and its row in `REAL[3]`.

| Files | Source | Terms |
|---|---|---|
| layout-floorplan, layout-clock, layout-routed | OpenROAD repository, docs/images, cropped to the drawing | BSD 3-Clause |
| polysilicon | Wikimedia Commons, Warut Roonguthai | CC BY-SA 3.0 |
| float-zone | Wikimedia Commons, Matthias Renner, cropped | CC BY-SA 3.0 |
| ingot, wafers-sliced, wafers-notch, wafer-polished, freiberg, burghausen, singapore | siltronic.com press media | Free for editorial use, not for advertising, not distorted |
| masks, mask-wafer, wafer-close, nxe-cutaway, euv-*, highna-full, highna-lift, duv-*, yieldstar, ebeam, zeiss-mirror | asml.com product, technology and story pages | ASML's media library allows editorial use only, credited to ASML |
| fab52, xeon-hand | intel.com press kit, Technology Tour 2025, white side bars trimmed | No written licence found |
| highna-intel | intel.com, High-NA article of September 2026 | No written licence found |
| pack-frame, pack-emib | intel.com, advanced packaging article of July 2026 | No written licence found |
| pack-wafer, pack-attach, pack-place, pack-robot | intel.com, Foundry Direct Connect 2024 | No written licence found; the page gives no captions |
| tel-* | tel.com product pages, set on a wider white sheet | No written licence found |
| implant | axcelis.com, Purion H6 | No written licence found |
| tsmc-arizona | Wikimedia Commons, Hunter Trick, cropped; added 2026-12-24 | CC BY-SA 4.0 |
| tsmc-fab14-*, tsmc-fab16-* | pr.tsmc.com gallery, supplied by Mark | TSMC gallery terms, see below |
| tsmc-arizona-front, tsmc-arizona-side | supplied by Mark; the file names give Okland (builder) and SmithGroup (architect) | No written licence found |
| gas-plant | linde-engineering.com, air separation page | No written licence found |
| clean-room, suit, rails-white, rails-yellow, foup-open | supplied by Mark on 2026-12-24, sources not confirmed; foup-open is set on a wider sheet | No written licence found |
| tsmc-rd | Wikimedia Commons, 曾 成訓; added 2026-12-24 | CC BY 2.0 |
| hbm3e | news.skhynix.com | No written licence found |
| hbm4 | micron.com | No written licence found |

The four TSMC gallery files were supplied by Mark on 2026-12-24. Its terms, which
the download form asks to accept, want the credit "Taiwan Semiconductor Manufacturing Co., Ltd."
and forbid editing: keep the files byte for byte, and show them uncropped (the `f`
or `a` ratio in `REAL[3]` is each file's own). If TSMC asks, delete them.

## Data-centre photos on the Race to AGI page

`assets/images/datacenters/` holds eight site photos, added on 2026-12-21, each
cropped to 16:9 and at most 1600 px wide. They come from the builders' own
newsrooms and pages and are stored here (no hotlinking). Each is shown with a
caption naming the company. None of these pages states terms, so the photos
are not under a written licence. If a company objects, delete the file and its
row in `RACE.photos` and in `REAL[5]`, which shows them too.

| File | Shows | Source |
|---|---|---|
| google-the-dalles.jpg | The Dalles, Oregon, at dusk | datacenters.google — Oregon location page |
| meta-hyperion.jpg | Hyperion, Louisiana, under construction | about.fb.com — Richland Parish post, December 2025 |
| amazon-rainier-aerial.jpg | Project Rainier, Indiana, at sunset (first frame of an animation) | aboutamazon.com — Project Rainier post |
| amazon-rainier-dusk.jpg | Project Rainier lit at dusk | aboutamazon.com — Project Rainier post |
| microsoft-fairwater-atlanta.jpg | Fairwater, Atlanta, from the air | news.microsoft.com — AI superfactory feature, November 2025 |
| microsoft-fairwater-wisconsin.jpg | Cooling fans at Fairwater, Wisconsin, during construction (1072 px, the largest published) | blogs.microsoft.com — Fairwater post, September 2025 |
| openai-stargate-abilene.jpg | Stargate, Abilene, Texas | openai.com — five new Stargate sites post |
| xai-colossus.jpg | Colossus, Memphis | spacexsi.com/colossus |

## Power photos: layer 1, and the campuses on Race to AGI

`assets/images/power/` holds seventeen pictures, added on 2026-12-23 and 24. One is
freely licensed, from Wikimedia Commons. The rest come from the owners' or
builders' own pages unless the table says otherwise, and no written reuse
licence was found for them.

| File | Where it came from |
|---|---|
| google-quantum-solar | intersect.com: Quantum project page |
| megapack-field, megapack-solar | tesla.com: Megapack page. Grid storage projects Tesla does not name, not data centres |
| abilene-gas-turbines | gevernova.com: Crusoe article, image credited to Crusoe |
| gas-turbine-rows | gevernova.com: TM2500 case study, Birr, Switzerland. A reserve plant, not a data centre |
| gas-turbine-package | supplied by Mark on 2026-12-24. Carries the GE logo; the model and the page it came from are not confirmed |
| gas-turbine-cutaway | supplied by Mark on 2026-12-24. Maker and source not confirmed |
| zaya-transformer | Austrian Power Grid (APG) press photo, file marked (c)APG, supplied by Mark on 2026-12-24. The date and weight are from APG's July 2024 press release. A grid substation, not a data centre |
| substation-illustration, transformer-closeup | supplied by Mark on 2026-12-24. Sources not confirmed; the first looks computer-made |
| bloom-korea | Bloom Energy photo, from delawarebusinessnow.com; bloomenergy.com has the same one at 600 px |
| bloom-row | bloomenergy.com: press kit, labelled "offices" |
| peru-ridge-render, starbase-render | measuredai.substack.com: covers of the Nevada and Starbase articles. Computer images: neither campus was finished in December 2026. The maker is not named |
| susquehanna-campus | measuredai.substack.com: article on the Susquehanna campus. The photographer is not named there |
| crane-nuclear | constellationenergy.com: Crane page |
| backup-generators | Wikimedia Commons: Rsparks3, 2025, CC0 |

## Product images in the comparisons of layer 4

`assets/images/chips/` holds the chip and rack images, downloaded from the
maker's own newsroom, product page, blog or press kit, or supplied by Mark, and
stored here (no hotlinking). Each is shown with a caption naming the maker.
Only Google states terms ("Source: Google"); the others give none, so these
images are not under a written licence. If a maker objects, delete the file and
the entry's `img`, `cap` and `cr` fields in `ACCEL`, and the card shows its text
alone.

The first set, nine 760 px images, was retired and deleted on 2026-12-21 in
favour of the 3:2 set below; git history keeps them.

### The 3:2 image set

A second set was added on 2026-12-21 for a consistent look, and the page now
uses it. Each image is on a 3:2 canvas, at most
1800 px wide and never enlarged beyond its source. Cut-outs were placed on white
with a 10% margin; photos were centre-cropped. The same terms apply as above:
the makers publish these for press use, and none gives a written licence.

| File | Shows | Background | Source page |
|---|---|---|---|
| b200-chip.jpg | Blackwell GPU (render) | White: **black replaced with white by us** | nvidianews.nvidia.com — Blackwell platform release, March 2024 |
| b300-rack.jpg | Blackwell Ultra rack | Black | nvidianews.nvidia.com — Blackwell Ultra release, March 2025 |
| rubin-nvl4-board.jpg | Vera Rubin NVL4 board | Black | nvidia.com — Rubin platform page |
| mi355x-module.jpg | Instinct MI350-series module | White | amd.com — MI355X product page |
| mi355x-module-dark.jpg | MI350-series module and heatsink | Dark | amd.com — MI355X product page |
| mi455x-die.jpg | MI400-series package, half lidded | White (cut-out) | amd.com — MI400 product page |
| mi455x-lidded.jpg | MI450X package, lidded | White (cut-out) | amd.com — MI400 product page |
| gaudi3-module.jpg | Gaudi 3 module | White | Supplied by Mark on 2026-12-21; source page not recorded |
| gaudi3-exploded.jpg | Gaudi 3 software-stack diagram | White (cut-out) | intel.com — Gaudi product page |
| ironwood-chip.jpg | Ironwood chip | Dark photo | cloud.google.com/blog — Ironwood TPUs and Axion VMs post |
| trainium3-chip-dark.jpg | Trainium3 package | Black photo | aboutamazon.com — Trainium3 UltraServer story |
| trainium3-board.jpg | Trainium3 on its board | Photo | aboutamazon.com — Trainium3 UltraServer story |
| maia200-chip.jpg | Maia 200 chip | Photo | blogs.microsoft.com — Maia 200 post, January 2026 |
| maia200-blade.jpg | Maia 200 server blade | White (cut-out) | blogs.microsoft.com — Maia 200 post, January 2026 |
| mtia-chip.jpg | MTIA chip, from above | Photo, cropped to 3:2 (621 px wide, all the source gives) | Supplied by Mark on 2026-12-21, replacing an earlier one with white margins; source page not recorded |
| wse3-wafer.jpg | WSE-3 wafer | White (cut-out) | cerebras.ai/company/press-kit — Wafer-Scale Engine zip |
| wse3-wafer-hand.jpg | WSE-3 wafer held in gloves | Photo | cerebras.ai/company/press-kit — Wafer-Scale Engine zip |
| groq3-lpx-rack.jpg | NVIDIA Groq 3 LPX rack | Black | nvidianews.nvidia.com — Vera Rubin release, March 2026 |

Added the same day for the page itself:

| File | Shows | Background | Source page |
|---|---|---|---|
| b300-chip.jpg | Blackwell Ultra GPU (render) | White: **black replaced with white by us** | developer.nvidia.com — Inside NVIDIA Blackwell Ultra |
| rubin-chip.jpg | Rubin GPU (render) | White, cropped from NVIDIA's comparison graphic | developer.nvidia.com — Inside NVIDIA Groq 3 LPX |
| groq3-lpu-chip.jpg | Groq 3 LPU (render) | White, cropped from the same graphic | developer.nvidia.com — Inside NVIDIA Groq 3 LPX |
| gb200-nvl72-rack.jpg | GB200 NVL72 racks | Black | nvidianews.nvidia.com — Blackwell platform release, March 2024 |
| vera-rubin-nvl72-rack.jpg | Vera Rubin NVL72 racks | Black | nvidianews.nvidia.com — Rubin platform release, January 2026 |
| helios-rack.jpg | AMD Helios rack | White (cut-out) | amd.com — MI400 product page |
| ironwood-superpod.jpg | An Ironwood board beside a row of Ironwood racks | Photo, cropped to 3:2 | Supplied by Mark on 2026-12-21; source page not recorded |
| trainium-racks.jpg | A Trainium chip and two racks | Black | aws.amazon.com — Trainium page |
| maia200-rack.jpg | Maia 200 racks and cooling unit | Photo | blogs.microsoft.com — Maia 200 post, January 2026 |
| cerebras-cs3.jpg | The CS-4 rack, front and side (same rack as on the Cerebras CS-4 page, despite the file name) | White | Supplied by Mark on 2026-12-21; source page not recorded |

**What the page uses.** Section 2 (the chip cards) uses the `-chip`, `-module`,
`-die` and `-wafer` files; its rack cards use the rack files above plus
`b300-rack.jpg` and `groq3-lpx-rack.jpg`.

No Trainium3 UltraServer photo was published; the rack card shows the Trainium
hardware AWS shows on its Trainium page.
