/* ══════════════════════════════════════════════════════════════════════════
   THE CONTENT
   Every data table the report is written in: the layers and their prose, the
   value chains, the companies, the materials and elements, the sources, the
   projects, the deployment and environment sections.

   Split out of script.js, which had grown to 582KB of data and logic together —
   a broken quote anywhere took down every page, and it did once. This file holds
   what the report says; script.js holds what it does with it.

   Load order matters: assets/taxonomy.js, then this, then script.js. Tables here
   use C and LC from the taxonomy and nothing else from script.js.

   Wording in this file is covered by check-content.py. The block marked
   "generated-company-data" is written by brand/build-companies.py — do not edit
   it by hand.
   ══════════════════════════════════════════════════════════════════════════ */

/* Country of domicile and an approximate share of the specific niche named.
   Shares come from the report body where stated, otherwise from widely
   published industry estimates. Bases and dates differ between rows, so they
   indicate order of magnitude and position, not a like-for-like ranking.
   "n/d" means no share figure I am willing to state. */
const COMETA={
 '1|GE Vernova':['United States','Largest maker of turbines for gas plants under construction, ≈55 GW (2024, Global Energy Monitor)'],
 '1|Siemens Energy':['Germany','One of three makers holding ≈two-thirds of turbines for gas plants under construction (2024, Global Energy Monitor)'],
 '1|Schneider Electric':['France','Top three in DC electrical · n/d'],
 '1|Vertiv':['United States','Top two in DC power and thermal · n/d'],
 '1|Eaton':['Ireland / United States','n/d'],
 '1|Constellation Energy':['United States','Largest US nuclear fleet, ≈22 GW (2025, annual report)'],
 '1|Cleveland-Cliffs':['United States','100% of US grain-oriented electrical steel'],
 '2|MP Materials':['United States','Most advanced integrated non-Chinese rare earth position'],
 '2|Lynas Rare Earths':['Australia','The established non-Chinese separation capacity'],
 '2|Freeport-McMoRan':['United States','≈4bn lb of copper a year; largest listed pure-play'],
 '2|Aurubis':['Germany','Europe\u2019s largest copper smelter'],
 '2|Cleveland-Cliffs':['United States','100% of US grain-oriented electrical steel'],
 '2|Howmet Aerospace':['United States','Leading single-crystal superalloy castings'],
 '2|Linde':['United Kingdom / United States','≈25% of industrial gases'],
 '2|Wacker Chemie':['Germany','One of four electronic-grade polysilicon producers'],
 '2|Sibelco and The Quartz Corp (private)':['Belgium / Norway','≈80% of world high-purity quartz between them'],
 '3|ASML':['Netherlands','100% of EUV — the only supplier (2026)'],
 '3|TSMC':['Taiwan','≈72% of foundry revenue (Q2 2026, TrendForce)'],
 '3|Cadence Design Systems':['United States','≈30% of EDA (2024, TrendForce)'],
 '3|Synopsys':['United States','≈31% of EDA (2024, TrendForce)'],
 '3|Applied Materials':['United States','≈18% of wafer fab equipment'],
 '3|Lam Research':['United States','≈13% of wafer fab equipment'],
 '3|KLA':['United States','>50% of process control (2024, The Information Network)'],
 '3|ASE Technology':['Taiwan','≈45% of the top ten OSATs by revenue (2024, TrendForce)'],
 '4|NVIDIA':['United States','≈80–90% of AI accelerators (2025, estimates vary)'],
 '4|Broadcom':['United States','Leading custom AI ASIC and DC networking silicon'],
 '4|AMD':['United States','Low single digits of AI accelerators'],
 '4|SK hynix':['South Korea','≈50% of HBM (Q2 2026, Counterpoint)'],
 '4|Micron Technology':['United States','≈18% of HBM · ≈24% of DRAM (Q2 2026, Counterpoint)'],
 '4|Marvell Technology':['United States','Number two in custom silicon · n/d'],
 '4|Arista Networks':['United States','Leads the data centre Ethernet switch market (3Q 2025, Dell’Oro)'],
 '5|Alphabet':['United States','≈15% of cloud infrastructure (Q2 2026, Synergy)'],
 '5|Microsoft':['United States','≈20% of cloud infrastructure (Q2 2026, Synergy)'],
 '5|Amazon':['United States','≈28% of cloud infrastructure (Q2 2026, Synergy)'],
 '5|Meta Platforms':['United States','Self-consumption — not a merchant provider'],
 '5|Oracle':['United States','Low single digits of cloud infrastructure'],
 '5|CoreWeave':['United States','Largest listed neocloud · n/d'],
 '5|Equinix':['United States','Clear worldwide leader in retail colocation'],
 '7|Alphabet':['United States','n/d — frontier model share is contested'],
 '7|Microsoft':['United States','n/d — distribution rather than model share'],
 '7|Meta Platforms':['United States','Leading Western open-weight releases'],
 '8|Palantir':['United States','n/d — deployment layer, not a frontier lab'],
 '7|OpenAI (private)':['United States','Leading consumer assistant reach · n/d'],
 '7|Anthropic':['United States','Leading enterprise API traction · n/d'],
 '7|DeepSeek and Alibaba Qwen':['China','Leading non-Western open-weight models'],
 '8|CrowdStrike':['United States','≈18% of modern endpoint security'],
 '8|Palo Alto Networks':['United States','≈20% of network security'],
 '8|Microsoft':['United States','Largest security vendor by revenue'],
 '6|Snowflake':['United States','≈20% of cloud data warehousing'],
 '8|Datadog':['United States','≈12% of observability'],
 '8|ServiceNow':['United States','≈40% of IT service management'],
 '8|Salesforce':['United States','≈20% of CRM'],
 '10|Harmonic Drive Systems':['Japan','>50% of high-precision strain-wave reducers'],
 '10|Nabtesco':['Japan','>60% of RV cycloidal reducers'],
 '10|Sony':['Japan','>50% of image sensors · in ≈80% of humanoids'],
 '10|NVIDIA':['United States','≈80–90% of humanoid AI compute'],
 '10|THK and Hiwin':['Japan / Taiwan','Leaders in linear motion · n/d'],
 '10|Tesla':['United States','n/d — pre-commercial in humanoids'],
 '10|Hyundai (Boston Dynamics)':['South Korea','n/d — pre-commercial in humanoids'],
  '10|Keyence':['Japan','Leader in machine vision and factory sensing · n/d'],
  '10|Alphabet (Waymo)':['United States','Largest US driverless commercial fleet'],
 '10|Deere':['United States','≈50% of US large agricultural equipment'],
 '10|Scale AI, Surge, Mercor (private)':['United States','Private — no reliable share disclosed'],
 '1|ABB':["Switzerland", "n/d"],
 '1|Quanta Services':["United States", "n/d"],
 '2|Shin-Etsu Chemical':["Japan", "n/d"],
 '2|BHP':["Australia", "n/d"],
 '2|Rio Tinto':["United Kingdom / Australia", "n/d"],
 '3|Tokyo Electron':["Japan", "n/d"],
 '3|Advantest':["Japan", "n/d"],
 '4|Samsung Electronics':["South Korea", "n/d"],
 '4|Foxconn':["Taiwan", "n/d"],
 '5|Digital Realty':["United States", "n/d"],
 '6|MongoDB':["United States", "n/d"],
 '7|xAI':["United States", "n/d"],
 '7|Amazon':["United States", "n/d"],
 '8|SAP':["Germany", "n/d"],
 '9|Cisco':["United States", "n/d"],
 '9|Lumentum':["United States", "n/d"],
 '10|FANUC':["Japan", "n/d"]
};

/* What each entity supplies at the point it appears in a chain. Role
   identification written for this report, not a sourced share claim; the
   market column beside it carries the figures, and says n/d where none is
   stated. */
const CDESC={"SpaceX": "Rockets, the Starlink satellites and, through xAI, the Colossus data centres.", "Cerebras": "Maker of the wafer-scale engine, a chip as large as a whole wafer.", "Nscale": "British AI cloud company that builds and rents out GPU data centres.", "IREN": "Former bitcoin miner that now rents out GPU data centres.", "ByteDance": "Chinese owner of TikTok and Douyin, and a large buyer of AI chips.", "Fluidstack": "AI cloud company that builds and runs GPU clusters for AI labs.", "ABB": "Swiss-Swedish electrical group; switchgear, drives and data centre power distribution.", "AMD": "The credible second source in both server CPUs and AI accelerators.", "ASE": "Taiwan’s largest outsourced assembly and test house.", "ASML": "Sole maker of EUV lithography machines. No substitute exists at the leading edge.", "AT&S": "Austrian maker of IC substrates and high-end printed circuit boards.", "ATI Industrial": "Robotic end-effectors, tool changers and force-torque sensors.", "AWS": "Amazon’s cloud arm, and the largest renter of accelerator capacity.", "AWS Trainium": "Amazon’s in-house training accelerator, built to cut its merchant silicon bill.", "Adobe": "Creative and document software; an incumbent testing whether agents erode seat pricing.", "AgiBot": "Chinese humanoid developer shipping units at aggressive price points.", "Agility": "US humanoid maker; its Digit platform is in warehouse pilots.", "Air Liquide": "French industrial gases group supplying fab-grade bulk and specialty gases.", "Ajinomoto": "Makes the insulating build-up film used in nearly every high-end IC substrate.", "Alfa Laval": "Swedish heat exchanger specialist used in data centre cooling loops.", "Alibaba Qwen": "Alibaba’s open-weight model family, widely deployed across Chinese industry.", "Amazon": "Hyperscaler, accelerator designer, and the largest cloud operator.", "Amkor": "US-listed outsourced assembly and test provider, second to ASE.", "Amphenol": "High-speed connectors and cable assemblies inside and between racks.", "Anthropic": "Frontier model lab; developer of Claude.", "Applied Materials": "The broadest wafer fab equipment portfolio; leads deposition, implant and polishing.", "Apptronik": "US humanoid developer working with Mercedes-Benz on plant deployment.", "Arista": "High-speed data centre Ethernet switching, taking share from InfiniBand.", "Arm": "Licenses the instruction set behind most edge silicon and a rising share of server CPUs.", "Astera Labs": "Connectivity silicon that keeps PCIe and CXL links viable at rack scale.", "Aurubis": "Europe’s largest copper smelter and refiner.", "Azure": "Microsoft’s cloud, and the primary compute host for OpenAI.", "BHP": "Diversified miner; copper is the input that matters to this stack.", "BMW": "Carmaker running humanoid pilots on its own assembly lines.", "Baseten": "Inference hosting for teams that would rather not run a serving stack.", "Boliden": "Swedish miner and smelter of copper and zinc.", "Bosch": "Automotive-grade sensors and actuators, transferable to robotics volume.", "Boston Dynamics": "Hyundai-owned robotics developer; Atlas is the reference humanoid platform.", "Boyd": "Liquid cooling loops, cold plates and thermal assemblies.", "Broadcom": "Custom AI accelerators and the switch silicon most data centre networks are built on.", "Cadence": "One of two companies a modern chip can realistically be designed in.", "Cameco": "Canadian uranium miner; fuel for the reactors backing nuclear-powered halls.", "Carpenter Technology": "Specialty alloys for turbine hot sections and precision components.", "Caterpillar": "Standby generators and prime power for sites the grid cannot yet serve.", "ChatGPT": "OpenAI’s consumer surface, and the largest single distribution point for a model.", "China separation capacity": "The state-backed refining base that separates most of the world’s rare earths.", "Claude": "Anthropic’s model family, distributed through its own apps and cloud partners.", "Clayco": "US design-build contractor active in data centre construction.", "Cleveland-Cliffs": "The only domestic US producer of grain-oriented electrical steel.", "Coherent": "Optical transceivers, lasers and photonic components for rack-to-rack links.", "Confluent": "Streaming data platform; moves enterprise events to where models can use them.", "Constellation": "Operator of the largest US nuclear fleet; sells firm power to hyperscalers.", "Copilot": "Microsoft’s assistant surface, bundled through Windows and Office.", "CoreWeave": "Neocloud renting accelerator capacity at scale to labs and enterprises.", "Corning": "Optical fibre and specialty glass, including fibre for data centre interconnect.", "Credo": "Active electrical cables and SerDes that extend copper reach inside a rack.", "CrowdStrike": "Endpoint and workload security, extending into machine identity.", "Cummins": "Diesel and gas generating sets for backup and bridging power.", "DPR": "US contractor with a large mission-critical and data centre practice.", "Databricks": "Data and model platform where enterprises keep the context agents need.", "Datadog": "Observability; consumption pricing tracks agent volume rather than headcount.", "DeepSeek": "Chinese lab whose open-weight releases reset cost expectations for frontier training.", "Dell": "Servers and storage, and one of the largest integrators of accelerator racks.", "Digital Realty": "Wholesale data centre landlord leasing halls to hyperscalers and enterprises.", "Dynatrace": "Application observability and automated root-cause analysis.", "Eaton": "Power distribution, switchgear and uninterruptible supply for critical facilities.", "Enterprise APIs": "Model access sold as a metered API — a cost line, not an owned asset.", "Enterprises": "The end buyers of agent software, and the owners of the context it needs.", "Equinix": "The largest colocation and interconnection operator.", "Fabrinet": "Contract manufacturer that builds much of the world’s high-end optical hardware.", "Figure": "US humanoid developer with a BMW deployment and its own model stack.", "Fireworks": "Fast inference hosting for open-weight models.", "Foxconn": "The largest contract manufacturer; assembles servers and, increasingly, robots.", "Freeport-McMoRan": "The largest listed copper pure-play.", "Frontier labs": "The handful of organisations running training at the capability frontier.", "GE Vernova": "Heavy-duty gas turbines and grid equipment; delivery slots sold years forward.", "Gemini": "Google’s model family, distributed through Search, Workspace and Cloud.", "GlobalFoundries": "Foundry for mature and specialty nodes rather than the leading edge.", "Google": "Hyperscaler, frontier lab, and designer of its own accelerators.", "Google Cloud": "Google’s cloud arm; sells both its own TPU and merchant accelerator capacity.", "Google DeepMind": "Google’s frontier research and model organisation.", "Google TPU": "Google’s in-house training and inference accelerator, now several generations deep.", "Governments": "Sovereign buyers funding national compute and model programmes.", "Grafana": "Open-source dashboards and metrics for the systems agents run on.", "Green Harmonic": "Chinese harmonic reducer maker attacking Japanese pricing.", "HPE": "Servers, high-performance systems, and networking after the Juniper acquisition.", "Harmonic Drive Systems": "The incumbent in strain-wave reducers — the joint most humanoids depend on.", "Hemlock": "US producer of electronic-grade polysilicon; privately held.", "Hitachi Energy": "Transformers, HVDC and grid equipment; order books stretch years out.", "Hiwin": "Taiwanese maker of ball screws, linear guides and robot joints.", "Howmet": "Single-crystal superalloy castings for turbine hot sections.", "Hyperscalers": "The handful of buyers whose capital spending sets demand for the whole stack.", "Hyundai Mobis": "Hyundai’s components arm; actuators and modules for its robotics programmes.", "Ibiden": "Japanese maker of the high-layer-count IC substrates advanced packages need.", "InnoLight": "Chinese optical transceiver maker, dominant in high-speed volume.", "Intel Foundry": "Intel’s contract manufacturing arm, attempting to become a credible second source.", "Intuit": "Financial software; an incumbent testing agent pricing against seats.", "JL MAG": "The largest Chinese sintered rare earth magnet producer.", "JSR": "Japanese photoresist maker; one of a handful qualified at the leading edge.", "KLA": "Process control — metrology and inspection — at every stage of the fab.", "Kazatomprom": "The world’s largest uranium producer, state-controlled in Kazakhstan.", "Lam Research": "Etch and deposition; the key enabler as memory and logic go vertical.", "LangChain": "Framework for chaining model calls into applications and agents.", "Layer 7": "The models themselves, bought as an input by everything above.", "Licensed corpora": "Text, image and video licensed from publishers rather than scraped.", "Leader Drive": "Chinese harmonic reducer maker, one of the domestic challengers on price.", "Linde": "The largest industrial gases group; bulk and specialty gases for fabs.", "LiquidStack": "Immersion and direct-to-chip liquid cooling systems.", "Logistics operators": "Warehouse and fulfilment operators — the first real market for humanoid fleets.", "Lumentum": "Lasers and optical components for transceivers.", "Lynas": "The largest rare earth separator outside China.", "Lynas Malaysia": "Lynas’s Malaysian separation plant — the established non-Chinese capacity.", "MP Materials": "The only integrated US rare earth miner and separator.", "MYR Group": "Electrical contractor building transmission and substation infrastructure.", "Magnet motor makers": "The assemblers turning magnets and windings into finished motors.", "Maintenance depots": "The service network a deployed robot fleet needs and does not yet have.", "Marvell": "Custom silicon and data centre interconnect; the number two in custom accelerators.", "Mercor": "Marketplace supplying expert human data for model training and evaluation.", "Meta": "Hyperscaler consuming its own compute; publisher of the Llama open weights.", "Micron": "US memory maker, and the only non-Korean source of high-bandwidth memory.", "Microsoft": "Hyperscaler, OpenAI’s compute partner, and the largest enterprise software vendor.", "Microsoft Entra": "Microsoft’s identity platform, where machine identity is being defined.", "Mistral": "European frontier lab shipping both open-weight and hosted models.", "Mitsubishi Heavy": "Japanese heavy engineering; gas turbines and nuclear plant.", "Model labs": "The organisations that train and sell frontier models.", "MongoDB": "Document database widely used as the store behind agent applications.", "Mortenson": "US contractor with a large data centre and renewable construction practice.", "Motivair (Schneider)": "High-density liquid cooling, acquired by Schneider Electric.", "NSK": "Japanese precision bearings and ball screws.", "NVIDIA": "The dominant accelerator vendor; its software stack is why customers stay.", "NVIDIA Jetson": "NVIDIA’s edge compute module — the default brain in most robot prototypes.", "NVIDIA NVLink": "NVIDIA’s scale-up fabric for linking accelerators inside a rack.", "Nabtesco": "The incumbent in cycloidal reducers for heavy robot joints.", "Neo Performance": "Rare earth processor and magnet maker with non-Chinese capacity.", "Neoclouds": "Accelerator-first cloud providers renting the capacity hyperscalers do not.", "NextEra": "The largest US renewables developer; power purchase agreements for new halls.", "Nidec": "The largest precision motor maker, scaling into robot actuators.", "Nippon Steel": "Japanese steelmaker; electrical steel for transformer cores.", "OCI": "South Korean producer of polysilicon for solar cells and semiconductors.", "Okta": "Identity and access management, extending to non-human identities.", "On-robot selection": "Deciding on board which sensor data is worth transmitting at all.", "Open weights": "Freely downloadable model weights — the floor under API pricing.", "OpenAI": "Frontier lab; ChatGPT is the largest consumer distribution of a model.", "Oracle": "Enterprise software, and a cloud increasingly rented to model labs.", "POSCO": "Korean steelmaker; electrical steel and battery materials.", "Palo Alto Networks": "Network and cloud security across enterprise estates.", "Precision Castparts": "Berkshire-owned maker of superalloy castings and forgings.", "Prysmian": "The largest cable maker; high-voltage transmission and data centre cabling.", "Qualcomm": "Edge and mobile silicon, pushing into on-device inference.", "Quanta": "Taiwanese ODM assembling a large share of the world’s AI servers.", "Quanta Services": "US electrical infrastructure contractor building transmission and substations.", "Regal Rexnord": "Motors, gearing and power transmission components.", "Renishaw": "Precision encoders and metrology; position feedback for robot joints.", "Rio Tinto": "Diversified miner; copper, aluminium and lithium.", "Rosendin": "One of the largest US electrical contractors — the binding trade on site.", "SAP": "Enterprise resource planning, where much industrial process context lives.", "SK hynix": "The leading supplier of high-bandwidth memory to accelerator makers.", "SUMCO": "Japanese silicon wafer maker; one of a handful at leading-edge quality.", "Salesforce": "Enterprise applications; the clearest test of agents against seat pricing.", "Samsung": "Memory, foundry and consumer electronics conglomerate.", "Samsung Foundry": "Samsung’s contract manufacturing arm — the only other leading-edge logic source.", "Sanhua": "Chinese thermal components maker moving into robot actuators.", "Scale AI": "Data labelling and evaluation for model training.", "Schneider": "Schneider Electric’s data centre power and cooling business.", "Schneider Electric": "French electrical group; power distribution, UPS and cooling for data halls.", "ServiceNow": "Workflow automation, positioning agents as the execution layer for enterprise process.", "Shin-Etsu": "The largest silicon wafer maker, and a major photoresist supplier.", "Shinko": "Japanese IC substrate maker for high-end packages.", "Sibelco": "Belgian minerals group, and a source of high-purity quartz.", "Siemens": "German industrial group; electrification, automation and factory software.", "Siemens EDA": "Siemens’ chip design software arm, the third EDA vendor.", "Siemens Energy": "Gas turbines, grid technology and transformers.", "Snowflake": "Cloud data warehouse; enterprise context for retrieval and agents.", "Solvay": "Belgian chemicals group; rare earth processing and specialty materials.", "Sony": "Image sensors — the dominant supplier for the cameras robots see with.", "Sovereign programmes": "State-funded national compute and model efforts.", "Splunk (Cisco)": "Log analytics and security operations, now inside Cisco.", "Supermicro": "Server integrator that scaled fastest on accelerator rack demand.", "Surge": "Human data provider for model training and evaluation.", "Synopsys": "The largest design software vendor — the other half of the EDA duopoly.", "Synthetic generation": "Training data the labs produce themselves rather than collect.", "THK": "Japanese linear motion and ball screw maker.", "TSMC": "Manufactures the overwhelming majority of leading-edge logic.", "TSMC CoWoS": "TSMC’s advanced packaging line — the binding constraint on accelerator supply.", "Talen": "Independent power producer selling nuclear output directly to data centres.", "Temporal": "Durable execution framework for long-running agent workflows.", "Tesla": "Vehicle fleet, in-house silicon, and the Optimus humanoid programme.", "The Quartz Corp": "Norwegian-French producer of ultra-high-purity quartz.", "Together": "Inference and training hosting for open-weight models.", "Tokuyama": "Japanese producer of polysilicon and electronic materials.", "Tokyo Electron": "Coaters and deposition; a near monopoly in track systems.", "Transformer makers": "The transformer industry as a whole; lead times measured in years.", "Tuopu": "Chinese automotive components supplier moving into humanoid actuators.", "Turbine OEMs": "The three companies able to supply heavy-duty gas turbines at scale.", "Turner": "One of the largest US construction managers.", "UBTech": "Chinese humanoid maker shipping into education and industrial pilots.", "Unimicron": "Taiwanese IC substrate and printed circuit board maker.", "Unitree": "Chinese robot maker undercutting Western humanoid pricing sharply.", "Utilities": "The regulated utilities whose interconnection queues set the schedule.", "Vertiv": "Data centre power and thermal management; a primary liquid cooling supplier.", "Vistra": "Independent power producer with nuclear and gas capacity.", "Wacker Chemie": "German chemicals group; one of few electronic-grade polysilicon producers.", "Wafer makers": "The silicon wafer industry — a handful of firms at leading-edge quality.", "Wistron": "Taiwanese ODM building AI servers and modules.", "Zeiss SMT": "Makes the optics inside every EUV scanner — a monopoly upstream of ASML.", "Zscaler": "Cloud security; zero-trust access for users and workloads.", "xAI": "Frontier lab, training on its own Colossus cluster.", "Microsoft Maia": "Microsoft’s in-house AI accelerator, designed to run Azure and OpenAI workloads on its own silicon.", "Meta MTIA": "Meta’s in-house training and inference accelerator, built for its own ranking and model workloads.", "Tesla AI5": "Tesla’s next-generation inference chip for the vehicle fleet and Optimus.",
 "Fluence":"Grid-scale battery storage systems and the software that bids them into power markets.",
 "Infineon":"Europe\u2019s largest power semiconductor maker; motor drives, chargers and board-level conversion.",
 "Monolithic Power":"Power management silicon; has won significant content in accelerator board power delivery.",
 "Vicor":"High-density power conversion modules that step voltage down close to the processor.",
 "CATL":"The largest battery cell maker in the world, in both vehicles and grid storage.",
 "LG Energy Solution":"Korean cell maker supplying vehicles, storage and increasingly robotics platforms.",
 "Intel":"Host server CPUs, plus a foundry business trying to re-enter the leading edge.",
 "Seagate":"Hard drives \u2014 still the cost floor for the bulk capacity tier behind AI training data.",
 "Western Digital":"Hard drives and, through its flash heritage, a supplier into the storage tier.",
 "Kioxia":"NAND flash maker spun out of Toshiba; a major supplier of the storage tier.",
 "Cisco":"Switching, routing and, through Splunk, observability; the incumbent enterprise network vendor.",
 "Nokia":"Radio access, optical transport and \u2014 through Alcatel Submarine Networks \u2014 subsea cable systems.",
 "Ericsson":"Radio access networks; one of three vendors that can build a national mobile network.",
 "Ciena":"Coherent optical transport for metro, long-haul and data-centre interconnect.",
 "Fujikura":"Optical fibre, cable and the fusion splicers used to join it in the field.",
 "Sumitomo Electric":"Optical fibre and cable, plus compound semiconductor devices for optical links.",
 "NEC":"Submarine cable systems and optical transport; one of a very short list of subsea suppliers.",
 "Lumen":"US long-haul fibre routes, now selling dark fibre capacity to hyperscalers for AI traffic.",
 "Cloudflare":"Edge network, CDN and security sitting between users and origin infrastructure.",
 "Akamai":"The original CDN; content delivery, edge compute and security.",
 "AT&T":"US carrier; fibre routes, mobile access and enterprise connectivity.",
 "Verizon":"US carrier with the mobile access network that most connected devices ride on.",
 "Deutsche Telekom":"European carrier group, and through T-Mobile a large US access network.",
 "Starlink":"SpaceX\u2019s satellite constellation; connectivity where fibre and cell coverage do not reach.",
 "Zayo":"Privately held US fibre infrastructure operator selling dark fibre and wavelengths.",
 "SubCom":"Private submarine cable installer; one of three firms that can lay a transoceanic system.",
 "Huawei":"Chinese network equipment group; dominant in domestic radio, transport and subsea supply.",
 "Elastic":"Search and vector retrieval; the index layer under a large share of enterprise RAG.",
 "Palantir":"Data integration and operational decision platforms, heavily weighted to government.",
 "Pure Storage":"All-flash storage arrays sold into the high-throughput tier feeding training clusters.",
 "NetApp":"Enterprise storage and data management across on-premises and cloud.",
 "VAST Data":"Private storage platform built for the read bandwidth that large training runs demand.",
 "Fivetran":"Private managed data ingestion; moves source systems into warehouses on a schedule.",
 "Reddit":"Owns a large human conversation corpus and now licenses it explicitly for training.",
 "Shutterstock":"Stock media library that licenses rights-cleared images and video for model training.",
 "Thomson Reuters":"Professional legal, tax and news content \u2014 licensed, high-value proprietary text.",
 "Appen":"Data annotation and human feedback at scale, sold to model developers.",
 "Pinecone":"Private managed vector database used for retrieval at inference time.",
 "Collibra":"Private data governance and catalogue software; lineage, ownership and policy."
, "Doosan Enerbility": "Korean heavy-equipment maker; gas turbines, nuclear reactor components and power plant equipment.", "Sungrow": "Chinese maker of solar inverters and one of the largest suppliers of grid-scale battery storage systems.", "HD Hyundai Electric": "Korean maker of large power transformers and switchgear, a major supplier to US utilities.", "Rolls-Royce Power Systems": "The Rolls-Royce division behind mtu diesel and gas generator sets used for data centre backup.", "Delta Electronics": "Taiwanese maker of server power supplies, rack power shelves and liquid-cooling units for AI racks.", "Lite-On": "Taiwanese maker of server and rack power supplies.", "Renesas": "Japanese chipmaker; microcontrollers, power management and voltage regulators.", "Texas Instruments": "The largest analog chipmaker; power management, converters and embedded processors.", "Trane Technologies": "Chillers and HVAC systems, a leading supplier of data centre cooling plant.", "Johnson Controls": "Building systems and chillers, including York data centre cooling equipment.", "Asia Vital Components": "Taiwanese maker of cold plates, fans and thermal modules for AI servers.", "nVent": "Enclosures, electrical connections and liquid-cooling distribution units for data centres.", "CoolIT Systems": "Direct liquid cooling: cold plates and coolant distribution units for servers.", "Hitachi High-Tech": "Hitachi subsidiary; electron-beam metrology and inspection tools for chip fabs.", "Lasertec": "Japanese maker of mask and mask-blank inspection systems, including for EUV.", "Advantest": "Automated test equipment for processors, AI accelerators and memory.", "Teradyne": "Automated test equipment for chips; also owns Universal Robots.", "FormFactor": "Probe cards and wafer probing systems for testing die on the wafer.", "Corgan": "US architecture firm and one of the most active data centre designers.", "Jacobs": "US engineering and consulting group; designs mission-critical facilities and infrastructure.", "Burns & McDonnell": "Employee-owned US engineering and construction firm; substations, power and data centres.", "Black & Veatch": "Employee-owned US engineering firm; power, transmission and data centre design.", "ASM International": "Dutch maker of atomic layer deposition and epitaxy equipment.", "Atlas Copco": "Swedish industrial group; its Edwards business leads in fab vacuum pumps and exhaust abatement.", "Ebara": "Japanese maker of fab vacuum pumps, abatement systems and chemical-mechanical polishing tools.", "Kurita Water": "Japanese leader in ultrapure water systems and water treatment for fabs.", "Exyte": "German engineering firm that designs and builds semiconductor cleanrooms and fabs.", "SMIC": "China’s largest foundry, and the most advanced logic manufacturer inside China.", "Samsung Electro-Mechanics": "Korean maker of flip-chip package substrates and multilayer ceramic capacitors.", "Blackstone": "Alternative asset manager; owns QTS and finances large data centre campuses.", "Brookfield": "Brookfield Asset Management; infrastructure investor in data centres, power and fibre.", "Blue Owl": "Alternative asset manager financing hyperscale and AI data centre campuses through joint ventures.", "Nebius": "GPU cloud provider spun out of Yandex, listed in the US.", "Crusoe": "Private builder and operator of AI data centres and GPU cloud capacity.", "Lambda": "Private GPU cloud provider for training and inference.", "Eoptolink": "Chinese maker of high-speed optical transceivers for AI data centres.", "Alcatel Submarine Networks": "French state-owned supplier and installer of subsea cable systems, formerly part of Nokia.", "FANUC": "The largest industrial robot maker; also CNC controls and factory automation.", "Yaskawa": "Japanese maker of industrial robots, servo motors and drives.", "Samsung Electronics": "Memory, HBM, foundry and consumer devices; the largest memory maker by capacity.", "Shin-Etsu Chemical": "The largest silicon wafer maker, and a supplier of photoresists and synthetic quartz."};

const PROC={"3": {"t": "Inside wafer fabrication", "lead": "One layer of a chip is built by this sequence, and the sequence is then repeated — dozens of times for a leading-edge part. Early layers carry the smallest features and need the most capable machines; later layers do not. Almost every step has a different owner, which is why no single company can supply a fab.", "steps": [["Deposition", "Applied Materials", "Material is laid down across the wafer, a film at a time."], ["Coat and develop", "Tokyo Electron", "The wafer is coated in light-sensitive photoresist, then developed after exposure. A near monopoly in coaters."], ["Lithography", "ASML", "The pattern is projected through a reticle onto the resist. The only source of EUV machines in the world."], ["Etch", "Lam Research", "Exposed material is removed to leave the pattern behind. The step that matters most as devices go vertical."], ["Ion implantation", "Applied Materials", "Ions are driven into the wafer to set its electrical properties."], ["Clean and polish", "Applied Materials", "Contaminants are washed off and the surface is polished flat enough to take the next layer."], ["Metrology and inspection", "KLA", "Wafers are measured and checked for defects throughout, and the results fed back to raise yield. Over half the market."]], "note": "Once the last layer is complete the wafer is cut into die and packaged — and for accelerators it is that packaging step, not any of the ones above, that is currently rationing supply.", "src": "Sequence and vendor positions per Generative Value, “A Primer on Semiconductor Capital Equipment” and “An Overview of the Semiconductor Industry”."}, "5": {"t": "What a hall is actually made of", "lead": "Roughly half to sixty per cent of a data centre’s cost is the IT it holds; the rest is the building that keeps it powered and cool. Power management is the largest line in that second half, which is why an electrical supply chain sits underneath a compute thesis.", "steps": [["Compute", "NVIDIA", "Accelerators and the CPUs beside them. The single largest line in the budget, and the one that depreciates fastest."], ["Networking", "Arista", "Switches, network cards and the fabric between racks. Ethernet has been taking share from InfiniBand."], ["Storage", "Dell", "Flash and disk for the training corpus and checkpoints. Small next to compute, but it gates utilisation."], ["Servers", "Supermicro", "Integration of silicon, memory, networking and cooling into a rack. ODMs increasingly sell direct to hyperscalers, bypassing the brands."], ["Power management", "Schneider Electric", "Distribution, generators and uninterruptible supply — the biggest facility cost of the lot."], ["Cooling", "Vertiv", "Chillers, air handlers and, increasingly, direct liquid to the chip."], ["Operator", "Equinix", "Whoever builds, hosts and manages the hall. Colocation lets a tenant rent space rather than build it."]], "note": "The split matters for who captures the spend: the IT half is concentrated in a handful of silicon vendors, while the facility half is spread across industrial companies with far longer order books and far less pricing power over their customers.", "src": "Cost split, segment structure and vendor positions per Generative Value, “A Primer on Data Centers”."}};

/* Value chains, restructured to the AUDIT brief.

   Two things changed from the earlier single-line chains. Layers are no
   longer one queue in which every stage buys from the stage on its left —
   most layers run several chains in parallel that converge, so each layer
   carries named branches. And every chokepoint now has to say what it
   affects, where, as of when, over what horizon, whether it is structural
   or cyclical, what can substitute and how long relief takes. A stage
   without that qualification does not get marked. */
const CHAIN={
1:{lead:'Four chains run in parallel here, not one. Fuel and grid capacity on one side; the electrical equipment that conditions power on another; the thermal system that removes the resulting heat on a third; and a miniature of all three inside every machine at the edge. They converge on the rack, but none of them buys from the others.',
 branches:[
  {t:'Energy resource and grid',w:'From a resource in the ground or a natural flow to an energised connection at the fence.',
   stages:[
   {t:'Resource and fuel supply',w:'Uranium, gas and the renewable resource itself. Enrichment matters more than mining: the fuel is abundant, the qualified conversion capacity is not.',n:['Cameco','Kazatomprom','Utilities'],c:1,note:'Enrichment, not extraction, is the narrow step',
    cq:{what:'Enriched uranium, including high-assay low-enriched fuel for advanced reactors',where:'Russia held roughly 44% of world enrichment capacity; Western replacement capacity is under construction',as_of:'2026',horizon:'Structural to the early 2030s',kind:'Structural',sub:'Existing LEU stockpiles and re-contracting can bridge conventional reactors; HALEU has no scaled Western source',lead:'New enrichment trains run five years or more',src:'World Nuclear Association; US Department of Energy'}},
   {t:'Generation',w:'Turning the resource into electrons. The binding item is not fuel but the turbine slot, and those are sold years forward.',n:['GE Vernova','Siemens Energy','Mitsubishi Heavy','Constellation','Vistra','NextEra','Doosan Enerbility'],c:1,note:'Heavy-duty turbine slots sold years forward',
    cq:{what:'Heavy-duty gas turbine deliveries',where:'Global; three OEMs hold effectively all heavy-duty capacity',as_of:'H1 2026',horizon:'Binding to roughly 2030',kind:'Structural — hot-section casting and skilled-labour capacity, not order book alone',sub:'Reciprocating engines and fuel cells cover smaller blocks at worse heat rates',lead:'Combined-cycle lead times about five years, up from 3.5 in 2023',src:'Company backlog disclosures; Wood Mackenzie'}},
   {t:'Storage and firming',w:'Batteries and other firming that turn an intermittent resource into something dispatchable. Increasingly sited behind the meter.',n:['Fluence','Tesla','CATL','LG Energy Solution','Sungrow'],note:'Firming is what makes a renewable resource bankable'},
   {t:'Market, tariff and contract',w:'Where power is actually bought: wholesale markets, utility tariffs and long-term purchase agreements. The commercial layer that decides who carries price risk.',n:['Constellation','Vistra','NextEra','Utilities'],note:'A PPA is a financing instrument as much as an energy one'},
   {t:'Transmission',w:'Moving bulk power to the region. High-voltage lines, and the transformers and switchgear that terminate them.',n:['Hitachi Energy','Prysmian','Quanta Services','MYR Group'],c:1,note:'Equipment lead times, not route capacity, set the pace',
    cq:{what:'Large power transformers and generator step-up units',where:'United States',as_of:'2026',horizon:'Two to three years',kind:'Cyclical capacity shortage on a structurally thin supplier base',sub:'Refurbished units and rerating existing assets, in limited volume',lead:'Average about 128 weeks; step-up units about 144',src:'Wood Mackenzie; utility procurement disclosures'}},
   {t:'Distribution',w:'The medium-voltage network between the transmission substation and the site. Frequently the forgotten constraint in siting studies.',n:['Utilities','MYR Group','Quanta Services'],note:'Nominal regional capacity is not deliverable capacity'},
   {t:'Grid interconnection',w:'The study, the agreement and the energisation date. A site without one is land, not capacity.',n:['Utilities'],c:1,note:'The genuinely scarce asset in the whole layer',
    cq:{what:'Executed and energised large-load interconnection agreements',where:'United States, worst in PJM and ERCOT',as_of:'2026',horizon:'Five to seven years in the slowest queues',kind:'Structural — process and equipment bound, not physics bound',sub:'Behind-the-meter generation and co-location at existing plants',lead:'Five to seven years for new queue entrants',src:'FERC and RTO queue reporting'}}]},
  {t:'Electrical equipment',w:'Processed metal at one end, a regulated voltage at the pin of a processor at the other.',
   stages:[
   {t:'Processed materials in',w:'Copper, aluminium and grain-oriented electrical steel arriving from layer 2. The input that gates transformer output.',n:['Cleveland-Cliffs','Nippon Steel','POSCO','Freeport-McMoRan'],note:'Grain-orientation annealing is the narrow step'},
   {t:'Transformers, switchgear and cable',w:'The manufactured products that step, protect and carry power. Long-lead, capital-intensive, and ordered before ground is broken.',n:['Hitachi Energy','Siemens Energy','Schneider Electric','Eaton','ABB','Prysmian','HD Hyundai Electric'],c:1,note:'Ordered before the building is designed',
    cq:{what:'Data-centre specification medium-voltage switchgear',where:'North America and Western Europe',as_of:'2026',horizon:'Two to three years',kind:'Cyclical, on a supplier base that consolidated through the 2010s',sub:'Alternative topologies and lower-spec gear, at a reliability cost',lead:'Roughly two to three years',src:'Vendor lead-time guidance; Wood Mackenzie'}},
   {t:'Utility substation',w:'The step-down yard where the site meets the grid. Built by specialist contractors on the utility’s schedule.',n:['Quanta Services','MYR Group','Hitachi Energy'],note:'Built to the utility’s standard, not the tenant’s'},
   {t:'On-site medium-voltage distribution',w:'Distributing power around the campus at medium voltage, as close to the hall as the design allows.',n:['Schneider Electric','Eaton','ABB','Siemens'],note:'Distributing at higher voltage saves copper'},
   {t:'UPS and backup',w:'Ride-through and standby: static UPS, batteries, generators and, increasingly, on-site microgrids.',n:['Vertiv','Schneider Electric','Eaton','Cummins','Caterpillar','Rolls-Royce Power Systems'],note:'Generators are the last non-negotiable diesel in the stack'},
   {t:'Rack power',w:'Busway, rack PDUs and the shelf-level supplies. The point where the facility hands over to the IT equipment.',n:['Vertiv','Schneider Electric','Eaton','Amphenol','Delta Electronics','Lite-On'],note:'50–130 kW per rack, against 5–15 kW a decade ago'},
   {t:'Board and chip power conversion',w:'The last two conversions, from rack voltage to the fraction of a volt an accelerator actually runs at, at currents in the high hundreds of amps.',n:['Monolithic Power','Infineon','Vicor','STMicroelectronics','Renesas','Texas Instruments'],note:'Conversion losses here are paid twice — once as power, once as heat'}]},
  {t:'Thermal',w:'A parallel chain that serves the same load. It does not buy from the electrical plant.',
   stages:[
   {t:'Cooling equipment and fluids',w:'Chillers, dry coolers, pumps, cold plates and the dielectric and water-glycol fluids they circulate.',n:['Vertiv','Boyd','Alfa Laval','LiquidStack','Motivair (Schneider)','Solvay','Trane Technologies','Johnson Controls'],note:'Fragmented — the top vendors hold roughly a third between them'},
   {t:'Heat capture at chip and server',w:'Cold plates and immersion at the package. Where liquid stopped being optional.',n:['Boyd','LiquidStack','Motivair (Schneider)','Vertiv','Asia Vital Components'],note:'Density, not efficiency, forced the change'},
   {t:'Coolant distribution',w:'CDUs, manifolds and secondary loops moving heat from the rack to the facility.',n:['Vertiv','Boyd','Motivair (Schneider)','nVent','CoolIT Systems','Delta Electronics'],note:'The interface between IT and facility responsibility'},
   {t:'Facility loop',w:'Primary loops, heat exchangers and the plant that carries heat to the outside of the building.',n:['Alfa Laval','Vertiv','Schneider Electric'],note:'Where water and electricity trade against each other'},
   {t:'Heat rejection or reuse',w:'Rejecting heat to air or water, or selling it into a district system. Reuse is a permitting argument as much as an energy one.',n:['Alfa Laval','Utilities'],note:'Reuse is worth more in policy than in revenue, so far'}]},
  {t:'Energy inside the machine',w:'The same four functions again, at the scale of a robot rather than a campus.',
   stages:[
   {t:'Energy source or charger',w:'Grid charging, swap stations or tethered supply. The duty cycle of a fleet is set here.',n:['Utilities','Tesla'],note:'Charging time is downtime'},
   {t:'Battery or fuel system',w:'Cells and packs. At 280–300 Wh/kg, close to the practical lithium-ion ceiling, run time is the binding design constraint.',n:['CATL','LG Energy Solution','Tesla'],note:'No commercial humanoid runs a full shift on one charge'},
   {t:'Power electronics',w:'Converting pack voltage for drives, compute and sensors, inside a mass and thermal budget.',n:['Infineon','STMicroelectronics','Monolithic Power'],note:'Efficiency here buys run time directly'},
   {t:'Motors, compute and sensors',w:'The loads themselves. Actuation dominates peak draw; compute dominates idle.',n:['Nidec','Sanhua','NVIDIA Jetson'],note:'Peak and average draw are set by different subsystems'},
   {t:'Thermal management',w:'Removing heat from a sealed, moving machine with no facility loop to hand it to.',n:['Boyd','Sanhua'],note:'The constraint that limits continuous torque'}]}]},
2:{lead:'One long chain from rock to qualified input, plus a grouping by where the material ends up. The audit’s correction matters here: extraction can be a chokepoint, and qualification is a gate that recurs rather than a final stage. Several of these materials are recovered as by-products, so supply cannot respond to their own price.',
 branches:[
  {t:'Resource to qualified material',w:'The full sequence, including the stages the earlier five-stage chain skipped.',
   stages:[
   {t:'Exploration and resource definition',w:'Finding and proving a deposit to a standard a financier will lend against. Decades of lead time before a tonne moves.',n:['BHP','Rio Tinto','Freeport-McMoRan','Lynas','MP Materials'],note:'Discovery to production runs 10–20 years'},
   {t:'Permitting and financing',w:'Approvals, community consent and capital. In Western jurisdictions this is usually longer than construction.',n:['MP Materials','Lynas','BHP'],c:1,note:'Where Western supply projects actually stall',
    cq:{what:'New mine and separation permits',where:'United States, Canada, Australia, European Union',as_of:'2026',horizon:'A decade or more',kind:'Structural — regulatory and social, not geological',sub:'Recycling and expanding existing permitted operations',lead:'Typically 7–15 years from application to production',src:'USGS; national permitting authorities'}},
   {t:'Extraction and recovery',w:'Mining, or recovery as a by-product of another metal. Gallium and germanium come out of aluminium and zinc processing, so they do not respond to their own price.',n:['BHP','Rio Tinto','Freeport-McMoRan','Cameco','Sibelco','The Quartz Corp','MP Materials','Lynas'],c:1,note:'Some of these cannot be produced to order at any price',
    cq:{what:'High-purity quartz for crucibles, and by-product gallium and germanium',where:'Spruce Pine, North Carolina for quartz; China for by-product refining',as_of:'2026',horizon:'Structural',kind:'Structural — geological for quartz, co-product economics for the metals',sub:'Synthetic quartz at higher cost; recovery from existing streams for the metals',lead:'Qualification of an alternative quartz source takes years',src:'USGS Mineral Commodity Summaries'}},
   {t:'Beneficiation and concentration',w:'Upgrading ore to a concentrate. Where recovery rates and reagent chemistry decide whether a deposit is economic.',n:['BHP','Rio Tinto','MP Materials','Lynas'],note:'Grade decides the economics, not tonnage'},
   {t:'Refining and separation',w:'Smelting, chemical conversion and — for rare earths — hundreds of sequential solvent-extraction stages. Separation, not mining, is the concentrated step.',n:['China separation capacity','Aurubis','Boliden','Lynas Malaysia','Solvay','Neo Performance'],c:1,note:'Separate the element from the process: China’s share is in separation',
    cq:{what:'Separated individual rare-earth oxides, particularly the heavy elements',where:'China holds the large majority of separation capacity; Lynas Malaysia and Solvay La Rochelle are the main non-Chinese routes',as_of:'2026',horizon:'Five years or more for meaningful Western share',kind:'Structural — process know-how accumulated over decades',sub:'Lynas and MP are scaling; recycling covers a small share',lead:'A new separation train takes years to commission and qualify',src:'USGS; company disclosures'}},
   {t:'High-purity processing',w:'Getting to electronic grade. Polysilicon, specialty gases, wet chemicals and photoresists, where the specification is measured in parts per billion.',n:['Wacker Chemie','Hemlock','Tokuyama','OCI','Shin-Etsu','SUMCO','Linde','Air Liquide','JSR'],c:1,note:'Purity, not volume, is the barrier',
    cq:{what:'Electronic-grade photoresists and specialty gases',where:'Japanese suppliers hold the majority of leading-edge resist chemistry',as_of:'2026',horizon:'Structural',kind:'Structural — qualification-bound',sub:'Second sources exist but need process requalification per fab and per node',lead:'Requalification measured in quarters to years',src:'SEMI; company disclosures'}},
   {t:'Precursors and engineered materials',w:'Turning a pure substance into the form the customer buys: wafers, alloys, magnet blocks, preforms, powders and fluids.',n:['Shin-Etsu','SUMCO','JL MAG','Neo Performance','Corning','Howmet','Carpenter Technology'],note:'The step where a commodity becomes a specified product'},
   {t:'Usable product form',w:'Castings, laminations, foils, films and cable. Where materials become the shapes the equipment makers consume.',n:['Cleveland-Cliffs','Nippon Steel','POSCO','Precision Castparts','Prysmian','Corning'],note:'Form, tolerance and finish are as specified as composition'},
   {t:'Customer and process qualification',w:'The gate. Qualification is customer-, process- and application-specific: a chemical approved for one wafer process is not approved for another.',n:['Wafer makers','Transformer makers','Turbine OEMs','Magnet motor makers'],c:1,note:'A gate that recurs, not a final stage',
    cq:{what:'Requalification of an alternative material source into a running process',where:'Global, per fab and per production line',as_of:'2026',horizon:'Persistent',kind:'Structural — a property of how the industry manages risk',sub:'None; the gate is the substitute mechanism',lead:'Months for commodity inputs, years at the leading edge',src:'SEMI; customer quality standards'}},
   {t:'Recycling and recovery',w:'Scrap, swarf and end-of-life recovery. Small today for most of these materials, and the only supply source that scales with the installed base rather than with new permits.',n:['Aurubis','Boliden','Neo Performance','Solvay'],note:'Grows with the installed base, not with permitting'}]},
  {t:'Where the material ends up',w:'The same chain, grouped by functional destination rather than by processing step.',
   stages:[
   {t:'Energy and grid materials',w:'Copper, aluminium, grain-oriented electrical steel, and the superalloys and castings inside a turbine hot section.',n:['Freeport-McMoRan','Cleveland-Cliffs','Nippon Steel','POSCO','Howmet','Carpenter Technology','Precision Castparts'],note:'Feeds layer 1’s equipment chain'},
   {t:'Semiconductor-grade inputs',w:'Quartz, polysilicon, wafers, gases, resists and the build-up film under every high-end substrate.',n:['Sibelco','The Quartz Corp','Wacker Chemie','Hemlock','Shin-Etsu','SUMCO','Linde','Air Liquide','JSR','Ajinomoto'],note:'Feeds layer 3'},
   {t:'Optical and communications materials',w:'Glass preforms, drawn fibre and the compound semiconductor substrates behind lasers and detectors.',n:['Corning','Fujikura','Sumitomo Electric','Shin-Etsu'],note:'Feeds layer 9'},
   {t:'Construction and cooling materials',w:'Structural steel, cement, copper, and the refrigerants and dielectric fluids in the thermal loop.',n:['Nippon Steel','POSCO','Freeport-McMoRan','Solvay'],note:'Feeds layer 5'},
   {t:'Battery and power-electronics materials',w:'Lithium, nickel, graphite and cobalt, plus the wide-bandgap substrates behind efficient conversion.',n:['BHP','CATL','LG Energy Solution','Sumitomo Electric'],note:'Feeds layers 1 and 10'},
   {t:'Robot structure, joint and sensor materials',w:'Bearing steels, magnet alloys, precision castings and the optical and tactile sensing materials.',n:['JL MAG','Neo Performance','Carpenter Technology','MP Materials','Lynas'],note:'Feeds layer 10'}]}]},
3:{lead:'Three branches converge on a finished device. Design and manufacturing inputs are parallel — EDA houses do not buy from equipment makers — and they meet at the fab. The audit’s correction stands: which step rations accelerators is a dated, conditional question, not a fixed answer.',
 branches:[
  {t:'Design',w:'From architecture to a mask set. Nothing physical is produced in this branch.',
   stages:[
   {t:'Research and architecture',w:'Choosing what to build: instruction set, memory hierarchy, interconnect topology and the power envelope everything else lives inside.',n:['Arm','NVIDIA','AMD','Broadcom','Intel'],note:'The decisions that are cheapest to change here'},
   {t:'EDA and core IP',w:'The tools and the licensed blocks. Two firms hold most of the flow, and the tools are export-controlled.',n:['Cadence','Synopsys','Siemens EDA','Arm'],c:1,note:'Two suppliers for a tool nobody can design without',
    cq:{what:'Leading-edge digital design and verification flows',where:'Cadence and Synopsys are US-headquartered and subject to US export control',as_of:'2026',horizon:'Structural',kind:'Structural — decades of tool and library ecosystem',sub:'Siemens EDA in parts of the flow; nothing complete',lead:'Replacing a flow is a multi-year programme',src:'Company disclosures; BIS rules'}},
   {t:'RTL and design implementation',w:'Writing and structuring the logic itself, against a process design kit from the intended foundry.',n:['NVIDIA','AMD','Broadcom','Marvell','Google TPU','AWS Trainium','Microsoft Maia','Meta MTIA','Tesla AI5'],note:'Where the custom-silicon programmes live'},
   {t:'Verification',w:'Proving the design does what was intended before committing to a mask set. Routinely the largest share of engineering hours.',n:['Cadence','Synopsys','Siemens EDA'],note:'A respin costs a quarter and a mask set'},
   {t:'Physical design',w:'Placement, routing, timing and power closure against the foundry’s rules.',n:['Cadence','Synopsys','TSMC'],note:'Where the design meets the process'},
   {t:'Tape-out and masks',w:'Committing the design to reticles. A leading-edge EUV mask set is a capital item in its own right.',n:['Zeiss SMT','TSMC','Samsung Foundry','Intel Foundry'],note:'The point of no return in the design cycle'}]},
  {t:'Manufacturing inputs',w:'Parallel inputs that arrive at the fab. None of them buys from another.',
   stages:[
   {t:'Wafers, chemicals and gases',w:'Substrates, resists, wet chemicals and bulk and specialty gases, all qualified to the specific process.',n:['Shin-Etsu','SUMCO','JSR','Linde','Air Liquide','Sibelco','The Quartz Corp'],note:'Qualified per process, not per product'},
   {t:'Lithography and patterning equipment',w:'The tools that define features. One supplier at the leading edge, and one optics supplier behind it.',n:['ASML','Zeiss SMT','Tokyo Electron'],c:1,note:'One EUV supplier; no substitute at the leading edge',
    cq:{what:'EUV lithography scanners, including High-NA',where:'ASML, Netherlands, with Zeiss optics from Germany; export-controlled to China',as_of:'2026',horizon:'Structural through the decade',kind:'Structural — no competing programme is close',sub:'Multi-patterning DUV at higher cost, yield loss and cycle time; not viable below a point',lead:'Output is set by Zeiss optics throughput; a new entrant is a decade away',src:'ASML disclosures; Dutch export-control notices'}},
   {t:'Deposition, etch, implant and clean',w:'The rest of the process module set. Broader supplier bases than lithography, but still concentrated.',n:['Applied Materials','Lam Research','Tokyo Electron','ASM International'],note:'Broader competition than lithography, but not wide'},
   {t:'Process control, metrology and inspection',w:'Measuring what was built and finding defects. What converts installed capacity into yielded output.',n:['KLA','Applied Materials','Hitachi High-Tech','Lasertec'],c:1,note:'Yield learning is the real product',
    cq:{what:'Leading-edge optical and e-beam defect inspection',where:'KLA holds the majority position; US export-controlled',as_of:'2026',horizon:'Structural',kind:'Structural — data and algorithm advantage compounds with installed base',sub:'Partial alternatives at trailing nodes',lead:'Years to qualify an alternative into a running line',src:'Company disclosures; SEMI'}},
   {t:'Cleanroom, water and abatement',w:'The facility itself: ultrapure water, filtered air, gas delivery and the abatement of what comes out.',n:['Linde','Air Liquide','Utilities','Atlas Copco','Ebara','Kurita Water','Exyte'],note:'A fab is a chemical plant with a clean box in it'}]},
  {t:'Production',w:'Front end, back end and the qualification that lets a part ship.',
   stages:[
   {t:'Front-end fabrication',w:'Building transistors and interconnect on the wafer. Capacity, utilisation, yield and lead time are four different numbers.',n:['TSMC','Samsung Foundry','Intel Foundry','GlobalFoundries','SMIC'],c:1,note:'Leading-edge logic capacity is concentrated in one company and one island',
    cq:{what:'Leading-edge logic wafer capacity, 5nm-class and below',where:'Overwhelmingly Taiwan, with capacity being added in Arizona, Japan and Germany',as_of:'2026',horizon:'Structural, easing slowly as overseas fabs qualify',kind:'Structural, with a geographic concentration risk on top',sub:'Samsung and Intel Foundry at lower volume and different yield',lead:'A new fab is roughly three years to first output and longer to mature yield',src:'Company disclosures; SEMI'}},
   {t:'Memory fabrication',w:'A separate industry with its own cycle, converging with logic only in the package. HBM sold out well ahead of delivery.',n:['SK hynix','Micron','Samsung','Kioxia'],c:1,note:'Logic and memory are not one manufacturing input',
    cq:{what:'High-bandwidth memory stacks for accelerators',where:'SK hynix, Micron and Samsung; Korea and the United States',as_of:'2026',horizon:'Binding while accelerator demand outruns stack capacity',kind:'Cyclical capacity, on a structurally short supplier list',sub:'Lower-bandwidth memory, at a direct cost in delivered performance',lead:'Roughly two years to add qualified stack capacity',src:'Company disclosures'}},
   {t:'Wafer probe and sort',w:'Testing die on the wafer before anything expensive is done to them. Where yield is first observed.',n:['FormFactor','Advantest','ASE','Amkor'],note:'Cheaper to discard a die here than a package later'},
   {t:'Substrates and interposers',w:'The carrier the die sit on. Build-up film has one dominant supplier, and substrate capacity has been a live constraint.',n:['Ibiden','Shinko','Unimicron','AT&S','Ajinomoto','Samsung Electro-Mechanics'],c:1,note:'One dominant supplier of the insulating build-up film',
    cq:{what:'Ajinomoto build-up film and the high-layer-count substrates that use it',where:'Ajinomoto, Japan, for the film; substrate fabrication in Japan, Taiwan and Austria',as_of:'2026',horizon:'Two to three years for meaningful new substrate capacity',kind:'Structural for the film; cyclical for substrate capacity',sub:'No qualified equivalent film at the leading edge',lead:'Substrate lines take about two years to add and qualify',src:'Company disclosures'}},
   {t:'Die stacking, bonding and advanced packaging',w:'Assembling logic and memory into one package. Capacity here has rationed accelerator output — but so, at times, have wafers, HBM, substrates and test.',n:['TSMC CoWoS','ASE','Amkor','Samsung'],c:1,note:'One of several binding steps, not the only one',
    cq:{what:'2.5D advanced packaging capacity of the CoWoS type',where:'Concentrated at TSMC in Taiwan, with OSAT capacity being qualified',as_of:'2026',horizon:'Easing as capacity is added through 2026–27',kind:'Cyclical capacity constraint',sub:'OSAT alternatives qualifying; some designs can use cheaper packaging at a performance cost',lead:'Roughly 12–18 months to add and qualify a line',src:'Company disclosures'}},
   {t:'Final test, burn-in and qualification',w:'Proving the packaged part meets specification over temperature and time. Test time is capacity.',n:['ASE','Amkor','Advantest','Teradyne'],note:'Test time per part rose with package complexity'},
   {t:'Distribution',w:'Allocating finished devices to system builders and buyers. Allocation, not price, has been the rationing mechanism.',n:['NVIDIA','Broadcom','SK hynix','Micron'],note:'Allocation is the rationing mechanism, not price'}]},
  {t:'What comes out',w:'The device categories this layer delivers into the rest of the stack.',
   stages:[
   {t:'Accelerators and custom ASICs',w:'The parts that do the arithmetic, merchant and in-house.',n:['NVIDIA','AMD','Google TPU','AWS Trainium','Microsoft Maia','Meta MTIA','Tesla AI5','Broadcom','Marvell'],note:'Into layer 4'},
   {t:'Host CPUs and control processors',w:'The processors that feed the accelerators and run everything else.',n:['Intel','AMD','Arm','NVIDIA'],note:'Into layer 4'},
   {t:'HBM, DRAM and NAND',w:'Capacity and bandwidth. Frequently the actual limit on delivered performance.',n:['SK hynix','Micron','Samsung','Kioxia'],note:'Into layers 4 and 7'},
   {t:'Switch ASICs, DPUs, NICs and retimers',w:'The silicon that moves data between processors, racks and buildings.',n:['Broadcom','Marvell','NVIDIA','Astera Labs','Credo'],note:'Into layers 4 and 6'},
   {t:'Optical DSPs, drivers and detectors',w:'The silicon and compound-semiconductor devices behind every optical link.',n:['Broadcom','Marvell','Coherent','Lumentum','ams OSRAM'],note:'Into layer 9'},
   {t:'Sensors and edge-AI SoCs',w:'Image sensors, radar and lidar front ends, and the low-power inference parts they feed.',n:['Sony','ams OSRAM','Ambarella','Hailo','Qualcomm','NVIDIA Jetson','STMicroelectronics'],note:'Into layer 10'},
   {t:'Power management and motor control',w:'Conversion and drive silicon, in the rack and in the joint.',n:['Infineon','Monolithic Power','STMicroelectronics','Vicor','Texas Instruments'],note:'Into layers 1, 4 and 10'}]}]},
4:{lead:'This layer begins where layer 3 ends — with packaged devices, not with a foundry. Five component families arrive in parallel and converge at system integration. The old chain put foundry first and a buyer last; foundry belongs upstream, and the buyer is a commercial relationship rather than a manufacturing step.',
 branches:[
  {t:'Component families',w:'Five parallel inputs. They converge at integration; none of them is downstream of another.',
   stages:[
   {t:'Compute processors',w:'Accelerators, host CPUs and custom ASICs arriving as packaged parts.',n:['NVIDIA','AMD','Intel','Broadcom','Marvell','Google TPU','AWS Trainium','Microsoft Maia','Meta MTIA'],note:'More accelerators alone do not produce more useful compute'},
   {t:'Memory and storage',w:'HBM beside the processor, DRAM behind it, and the flash and disk tiers that hold the data. Capacity and bandwidth frequently bind before arithmetic does.',n:['SK hynix','Micron','Samsung','Kioxia','Seagate','Western Digital','Pure Storage'],c:1,note:'Bandwidth, not flops, is often the limit',
    cq:{what:'HBM stacks qualified to a specific accelerator',where:'Three suppliers; Korea and the United States',as_of:'2026',horizon:'Binding while accelerator shipments grow faster than stack capacity',kind:'Cyclical capacity on a short supplier list',sub:'Lower-bandwidth configurations, at a direct performance cost',lead:'About two years to add qualified capacity',src:'Company disclosures'}},
   {t:'Networking and optics',w:'NICs, DPUs, switch silicon, retimers, transceivers and cable. Copper over short reach, optics beyond it — the two are distance domains, not old and new.',n:['Broadcom','NVIDIA NVLink','Arista','Cisco','Astera Labs','Credo','Coherent','Lumentum','InnoLight','Fabrinet','Amphenol','Corning'],note:'Copper has not been displaced; it owns the short reach'},
   {t:'Power delivery and cooling interfaces',w:'The board-level conversion and the cold plates and manifolds that mate the server to the facility loop.',n:['Monolithic Power','Infineon','Vicor','Vertiv','Boyd','Motivair (Schneider)'],note:'Where layers 1 and 4 physically meet'},
   {t:'Mechanical, PCB and manufacturing integration',w:'Boards, connectors, trays, rails and the contract manufacturing that turns parts into product.',n:['Ibiden','AT&S','Amphenol','Foxconn','Quanta','Wistron'],note:'Real volume, structurally thin margins'}]},
  {t:'Integration to operating cluster',w:'From a board to a commissioned, useful machine.',
   stages:[
   {t:'Compute modules and accelerator boards',w:'Mounting devices onto boards and modules with their power and thermal interfaces.',n:['NVIDIA','Foxconn','Quanta','Wistron','Supermicro'],note:'Where the reference design becomes a product'},
   {t:'Server, storage and network equipment',w:'Complete machines: accelerator servers, storage appliances and switches.',n:['Supermicro','Dell','HPE','Foxconn','Quanta','Arista','Cisco','NetApp','Pure Storage'],note:'The unit an operator actually buys'},
   {t:'Scale-up interconnect',w:'The tight fabric inside a node or a rack — NVLink, PCIe and CXL. Where memory coherence and latency are won or lost.',n:['NVIDIA NVLink','Broadcom','Astera Labs','Credo'],c:1,note:'The proprietary fabric is a large part of the accelerator moat',
    cq:{what:'High-bandwidth scale-up fabric within a rack',where:'NVIDIA’s NVLink ecosystem, with open alternatives at earlier maturity',as_of:'2026',horizon:'Contested from 2026 onward as UALink and Ethernet-based alternatives ship',kind:'Structural, weakening — an ecosystem lock rather than a physical one',sub:'PCIe/CXL and emerging open fabrics, at a performance and software cost',lead:'Ecosystem maturity, not manufacturing, sets the pace',src:'Vendor specifications; consortium roadmaps'}},
   {t:'Scale-out network',w:'The cluster network across racks and halls — Ethernet or InfiniBand, and the topology that decides collective performance.',n:['Arista','Broadcom','NVIDIA','Cisco','Marvell'],note:'Topology and congestion, not link speed, set training throughput'},
   {t:'Rack integration',w:'Assembling racks with their power, cooling and cabling as a single delivered unit.',n:['Foxconn','Quanta','Wistron','Supermicro','Vertiv','Dell'],note:'Increasingly shipped as a rack, not as servers'},
   {t:'Cluster integration',w:'Wiring racks into one machine: fabric bring-up, storage attachment and the physical plant that supports it.',n:['NVIDIA','Arista','Dell','HPE','Supermicro'],note:'The point at which a room becomes a computer'},
   {t:'Firmware and software enablement',w:'Firmware, drivers, compilers, libraries and cluster management. The layer that decides how much of the hardware is reachable.',n:['NVIDIA','AMD','Broadcom','Intel','Arm'],c:1,note:'The software stack is a large part of why substitution is slow',
    cq:{what:'Mature accelerator software stacks — compilers, kernels and framework support',where:'CUDA and its ecosystem; alternatives exist and are improving',as_of:'2026',horizon:'Eroding gradually rather than breaking',kind:'Structural — accumulated ecosystem, not physical scarcity',sub:'ROCm, XLA, Triton and framework-level abstraction, at a porting cost',lead:'Porting a production workload is a quarters-long project',src:'Vendor documentation; published porting studies'}},
   {t:'Qualification and commissioning',w:'Burn-in, fabric validation and acceptance testing before the cluster carries work.',n:['NVIDIA','Dell','HPE','Supermicro'],note:'Delivered is not the same as productive'},
   {t:'Sale, lease or operated compute',w:'How the machine reaches a user: outright sale, lease, or capacity sold by the hour. A commercial route, not a manufacturing step.',n:['Hyperscalers','Neoclouds','CoreWeave','Sovereign programmes','Dell','HPE'],note:'The commercial boundary of the layer'}]},
  {t:'Where it is installed',w:'The same capability class at two physical scales. Not two separate value chains.',
   stages:[
   {t:'Central — inside layer 5',w:'Accelerator servers, storage and fabric installed in a data centre hall, sized for training and cloud inference.',n:['NVIDIA','Dell','Supermicro','Arista','SK hynix'],note:'Sized for throughput'},
   {t:'Edge — inside layer 10',w:'An SoC or edge accelerator with memory, local storage and real-time I/O, sized for latency and a power budget measured in watts.',n:['NVIDIA Jetson','Qualcomm','Ambarella','Hailo','STMicroelectronics'],note:'Sized for latency and watts'}]}]},
5:{lead:'A physical enclosure with a lifecycle, and a set of commercial models that are routinely confused with it. Operator and tenant are not construction stages. Layer 5 contains the on-site part of layer 1, central layer 4, and layers 6, 7 and 8 running on it — containment is not ownership, and different companies may own the land, the building, the plant, the hardware and the workload.',
 branches:[
  {t:'Site to operating facility',w:'The lifecycle, from a map to a decommissioning plan.',
   stages:[
   {t:'Market and site selection',w:'Choosing where to look: power availability, fibre routes, latency to users, tax treatment and political tolerance.',n:['Equinix','Digital Realty','Hyperscalers'],note:'The cheapest decision to get right'},
   {t:'Resource feasibility',w:'Whether power, water and fibre can actually be delivered here, on this schedule. Nominal grid capacity is not an energisation date.',n:['Utilities','Zayo','Lumen'],c:1,note:'Deliverable power, not nominal capacity',
    cq:{what:'Deliverable large-load power at a specific site and date',where:'United States; acute in Northern Virginia, Texas and parts of the Midwest',as_of:'2026',horizon:'Five to seven years in the slowest interconnection queues',kind:'Structural — process and equipment bound',sub:'Behind-the-meter generation, co-location at existing plants, and secondary markets',lead:'Five to seven years for a new queue position',src:'FERC and RTO queue data; utility disclosures'}},
   {t:'Site control',w:'Acquiring or optioning the land, and the rights that come with it.',n:['Digital Realty','Equinix','Hyperscalers'],note:'Land is cheap; land with power is not'},
   {t:'Grid, fibre and water commitments',w:'Executed agreements rather than letters of intent. The point at which a site becomes financeable.',n:['Utilities','Constellation','Vistra','Talen','NextEra','Zayo'],c:1,note:'The scarce asset in the whole layer',
    cq:{what:'Executed interconnection and long-term power agreements at scale',where:'United States and Western Europe',as_of:'2026',horizon:'Multi-year',kind:'Structural',sub:'On-site generation, in limited blocks and with its own permitting',lead:'Years, and the queue position is itself tradeable',src:'FERC filings; company disclosures'}},
   {t:'Permitting and environmental review',w:'Local approvals, water and noise limits, and increasingly community opposition as a live schedule risk.',n:['Utilities','Hyperscalers'],note:'A social licence question as much as a legal one'},
   {t:'Financing and contractual structure',w:'How the build is paid for — balance sheet, project finance, SPVs or lease structures. This is where the risk actually sits.',n:['Hyperscalers','Neoclouds','CoreWeave','Digital Realty','Blackstone','Brookfield','Blue Owl'],note:'Project finance, not software, is the right toolkit here'},
   {t:'Architecture and engineering',w:'Designing the electrical topology, the thermal system and the redundancy that everything else follows from.',n:['Corgan','Jacobs','Burns & McDonnell','Black & Veatch'],note:'Redundancy topology sets the cost floor'},
   {t:'Civil construction and powered shell',w:'Ground works, structure and envelope. Fast relative to everything around it.',n:['Turner','DPR','Mortenson','Clayco'],note:'Rarely the critical path'},
   {t:'Electrical and mechanical installation',w:'Substation, switchgear, UPS, generators, chillers and the loops. Skilled electricians are the binding trade.',n:['Rosendin','Quanta Services','MYR Group','Vertiv','Schneider Electric','Eaton','Cummins','Caterpillar'],c:1,note:'Electricians, not concrete, are the binding trade',
    cq:{what:'Qualified data-centre electrical labour',where:'United States, concentrated in a few metros',as_of:'2026',horizon:'Persistent through the current build cycle',kind:'Structural — a training pipeline problem, not a wage problem',sub:'Prefabricated and skidded plant moves work to the factory',lead:'Apprenticeship pipelines run four to five years',src:'Contractor disclosures; trade body reporting'}},
   {t:'Network and IT fit-out',w:'Installing the compute, storage and fabric, and the carrier connections that reach it.',n:['NVIDIA','Supermicro','Dell','Arista','Cisco','Equinix'],note:'Where layer 4 physically enters layer 5'},
   {t:'Commissioning and load testing',w:'Proving the facility under load before it carries production work.',n:['Vertiv','Schneider Electric','Turner'],note:'Energised is not the same as commissioned'},
   {t:'Operations, maintenance and security',w:'Running the plant: monitoring, controls, fire systems, physical security and the people on site.',n:['Equinix','Digital Realty','AWS','Azure','Google Cloud','CoreWeave'],note:'The recurring business behind the capital event'},
   {t:'Refresh and expansion',w:'Replacing hardware on a cycle much shorter than the building, and adding halls against the same connection.',n:['Hyperscalers','Neoclouds','Dell','Supermicro'],note:'Useful life assumptions are load-bearing for reported earnings'},
   {t:'Repowering, retrofit and decommissioning',w:'Converting older air-cooled halls to density they were never designed for, or retiring them.',n:['Vertiv','Schneider Electric','Digital Realty'],note:'Floor area is not AI capacity'}]},
  {t:'Commercial structures',w:'Who owns what, and who carries which risk. Business models, not construction stages.',
   stages:[
   {t:'Hyperscale self-build',w:'Owns the building and the compute, financed from operating cash flow. The strongest position in the layer.',n:['AWS','Azure','Google Cloud','Meta','Oracle'],note:'Owns both halves, funds from cash flow'},
   {t:'Build-to-suit and wholesale',w:'Developed to a single tenant’s specification on a long lease. The developer carries construction risk, the tenant carries the term.',n:['Digital Realty','Equinix'],note:'Construction risk transferred, term risk retained'},
   {t:'Colocation',w:'Retail and wholesale space where interconnection density, not floor area, is the moat.',n:['Equinix','Digital Realty'],note:'Interconnection is the moat, not square metres'},
   {t:'GPU and neocloud services',w:'Owns compute, leases the building. Long debt, short contracts and depreciating collateral — the most levered structure in the layer.',n:['CoreWeave','Neoclouds','Nebius','Crusoe','Lambda'],c:1,note:'Long debt against short contracts and depreciating collateral',
    cq:{what:'Refinancing risk on accelerator-backed debt',where:'Primarily United States',as_of:'2026',horizon:'Acute at each refinancing point',kind:'Structural to the business model rather than to the technology',sub:'Longer customer contracts or equity funding, both of which change the returns',lead:'Immediate — it is a financing condition, not a supply one',src:'Company filings; rating agency commentary'}},
   {t:'Sovereign and public-private',w:'State-backed capacity built for jurisdictional control of compute rather than for return.',n:['Sovereign programmes','Governments'],note:'Built for control, priced accordingly'},
   {t:'Edge and telecom facilities',w:'Small distributed sites at aggregation points, where latency rather than scale is the reason to build.',n:['Equinix','AT&T','Verizon','Deutsche Telekom','Lumen'],note:'Latency is the product'}]},
  {t:'What the enclosure contains',w:'Physical containment, not ownership. These layers run inside this building.',
   stages:[
   {t:'On-site layer 1 plant',w:'Substation, switchgear, UPS, backup generation, chillers and the water system.',n:['Vertiv','Schneider Electric','Eaton','Cummins','Alfa Laval'],note:'Layer 1, inside the fence'},
   {t:'Central layer 4',w:'Accelerator racks, host CPUs, HBM, storage and the network fabrics. The execution engine for everything above.',n:['NVIDIA','SK hynix','Supermicro','Dell','Arista'],note:'The installed productive equipment'},
   {t:'Layer 6 data systems',w:'Databases, object storage, data lakes and the ingestion and governance systems around them.',n:['Snowflake','Databricks','VAST Data','Pure Storage','NetApp','AWS','Google Cloud','Azure'],note:'Runs on layer 4, inside layer 5'},
   {t:'Layer 7 training and cloud inference',w:'Pre-training, post-training, evaluation and model serving.',n:['OpenAI','Anthropic','Google DeepMind','Meta','xAI','Azure','AWS','Google Cloud'],note:'Weights are portable; the compute is not'},
   {t:'Layer 8 cloud agents and applications',w:'Agent runtimes, orchestration, enterprise applications and observability.',n:['Microsoft','ServiceNow','Salesforce','Datadog','Palantir'],note:'Some agents stay here; others deploy to the edge'}]}]},
6:{lead:'The second new layer. Data was a single card inside the model layer, which understated it: data supports evaluation, retrieval, monitoring, personalisation, simulation and safety investigation, not only training. The audit is firm on the distinction this layer exists to enforce — possessing data is not owning it, and owning it is not having the right to train on it.',
 branches:[
  {t:'Origin to governed data product',w:'The lifecycle, including the stages that decide whether data can lawfully be used at all.',
   stages:[
   {t:'Source discovery and rights',w:'Establishing where data comes from and what may be done with it: licence, consent, purpose and retention, tracked separately from possession.',n:['Reddit','Shutterstock','Thomson Reuters','Licensed corpora','Collibra'],c:1,note:'Possession, ownership and the right to train are three different things',
    cq:{what:'Clear, transferable rights to use third-party content for model training',where:'Divergent across the United States, European Union and United Kingdom',as_of:'2026',horizon:'Unresolved; active litigation and legislation in several jurisdictions',kind:'Structural — legal rather than technical',sub:'Licensed corpora, synthetic generation and first-party data',lead:'Court and legislative timelines, not procurement timelines',src:'Ongoing litigation; EU AI Act and national implementations'}},
   {t:'Acquisition and contracting',w:'Buying or licensing the data, and negotiating what happens when the licence ends.',n:['Reddit','Shutterstock','Thomson Reuters','Appen'],note:'Termination terms matter more than price'},
   {t:'Ingestion',w:'Streaming and batch movement from source systems into storage, at volumes that are themselves an infrastructure problem.',n:['Confluent','Fivetran','Databricks','Snowflake'],note:'Where schema drift becomes someone’s problem'},
   {t:'Storage and catalogue',w:'Object stores, lakes, warehouses and the metadata that makes them findable. Read bandwidth, not capacity, is what training runs starve on.',n:['AWS','Google Cloud','Azure','Snowflake','Databricks','VAST Data','Pure Storage','NetApp','Seagate'],c:1,note:'Training starves on read bandwidth, not on capacity',
    cq:{what:'Sustained read bandwidth into large training clusters',where:'Global; a design constraint in every large cluster',as_of:'2026',horizon:'Persistent as cluster size grows',kind:'Structural — a system-design constraint rather than a supply shortage',sub:'Caching tiers, data layout and format changes',lead:'Addressed by design, not by lead time',src:'Vendor architecture guides; published cluster designs'}},
   {t:'Quality processing',w:'Cleaning, normalisation, filtering and deduplication. More data is not automatically better data.',n:['Databricks','Snowflake','Scale AI'],note:'Deduplication changes model behaviour measurably'},
   {t:'Annotation and human feedback',w:'Labelling, ranking and preference collection. A large, genuinely human-labour-intensive industry.',n:['Scale AI','Surge','Mercor','Appen'],note:'Where a large part of post-training cost actually sits'},
   {t:'Governance, lineage and provenance',w:'Recording where every record came from, who may see it, and how long it is kept. The infrastructure that makes a rights claim auditable.',n:['Collibra','Palantir','Databricks','Snowflake'],c:1,note:'Provenance is what makes a data moat defensible rather than merely large',
    cq:{what:'End-to-end dataset lineage sufficient to evidence training rights',where:'Required in the European Union; expected by enterprise buyers elsewhere',as_of:'2026',horizon:'Tightening',kind:'Structural — regulatory and contractual',sub:'None; retrofitting lineage after the fact is largely infeasible',lead:'Years, because it has to be built in from ingestion',src:'EU AI Act; enterprise procurement standards'}},
   {t:'Curation and mixture design',w:'Choosing what actually goes into a training run, in what proportion. One of the least published and most consequential decisions in the stack.',n:['OpenAI','Anthropic','Google DeepMind','Meta','Synthetic generation'],note:'Mixture design is a bigger lever than raw volume'},
   {t:'Training, evaluation and retrieval use',w:'Where the data is consumed: training corpora, held-out evaluation sets with contamination controls, and retrieval indexes serving live queries.',n:['Elastic','Pinecone','MongoDB','Databricks','OpenAI','Anthropic'],note:'Evaluation data must never enter training'},
   {t:'Monitoring and feedback',w:'Capturing what the system did in production and feeding it back, subject to the same rights and retention rules as anything else.',n:['Datadog','Palantir','On-robot selection'],note:'Production output is itself data with a licence question'},
   {t:'Retention, deletion and incident response',w:'Deleting on schedule and on request, and being able to answer what was in a dataset after something goes wrong.',n:['Collibra','Palantir','AWS','Azure'],note:'Deletion is a capability, not a policy'}]},
  {t:'Four data products',w:'They share infrastructure and almost nothing else. Conflating them is the most common error in this layer.',
   stages:[
   {t:'Training and post-training datasets',w:'Corpora assembled for pre-training and alignment, where mixture, rights and deduplication dominate.',n:['Licensed corpora','Reddit','Shutterstock','Scale AI','Surge','Synthetic generation'],note:'Most collected data should never enter this'},
   {t:'Evaluation and safety datasets',w:'Held-out sets for measurement and red-teaming, whose whole value depends on never being trained on.',n:['Scale AI','Surge','Mercor','Frontier labs'],note:'Contamination destroys the asset silently'},
   {t:'Retrieval-time enterprise knowledge',w:'The corpus an agent consults at inference: documents, records and systems of record, governed by the customer’s own permissions.',n:['Elastic','Pinecone','MongoDB','Snowflake','Databricks','Palantir'],note:'Belongs to the customer, not to the model'},
   {t:'Operational sensor and experience data',w:'What fleets generate in the field, selected on the machine and returned for evaluation and retraining.',n:['On-robot selection','Tesla','Waymo','Scale AI'],note:'Selection criteria are value, cost, privacy, connectivity and safety'}]}]},
7:{lead:'Compute and data are parallel inputs to model development — neither is downstream of the other, which the old chain implied. Training and inference are also different markets with different workload shapes, hardware economics and customers. Weights are portable artifacts, so this layer runs in the data centre and, optimised, inside the machine at the edge.',
 branches:[
  {t:'Research to deployed capability',w:'The development chain. Compute and data enter it in parallel at the start.',
   stages:[
   {t:'Research and architecture',w:'Architecture selection and scaling experiments. Small spend, and the largest single determinant of what the run produces.',n:['OpenAI','Anthropic','Google DeepMind','Meta','xAI','Mistral','DeepSeek'],note:'The cheapest stage to be right in'},
   {t:'Compute preparation',w:'Securing and configuring the cluster: allocation, fabric topology, distributed-training software and checkpointing.',n:['NVIDIA','Google TPU','AWS Trainium','AMD','CoreWeave','Azure','Oracle'],note:'A parallel input, not an upstream supplier of data'},
   {t:'Data and mixture preparation',w:'The curated corpora arriving from layer 6, with the mixture design that decides what the model actually learns.',n:['Scale AI','Surge','Mercor','Licensed corpora','Synthetic generation'],note:'A parallel input, not downstream of compute'},
   {t:'Pre-training',w:'The large run. Capital-intensive, long-duration and largely unrecoverable if the architecture choice was wrong.',n:['OpenAI','Anthropic','Google DeepMind','Meta','xAI','Mistral','DeepSeek','Alibaba Qwen'],note:'Where the capital is spent'},
   {t:'Post-training and alignment',w:'Supervised fine-tuning, preference-based training, reinforcement learning and tool-use training. Increasingly where capability differences are actually made.',n:['OpenAI','Anthropic','Google DeepMind','Scale AI','Surge','Mercor'],note:'Cheaper than pre-training, and increasingly decisive'},
   {t:'Evaluation, red-teaming and safety validation',w:'Measuring capability and failure modes before release, against held-out sets that must stay uncontaminated.',n:['Anthropic','OpenAI','Google DeepMind','Frontier labs'],note:'The gate before anything ships'},
   {t:'Optimisation and compilation',w:'Distillation, pruning, quantisation and compilation. What makes a model cheap enough to serve, and small enough to run on a machine.',n:['NVIDIA','Qualcomm','Hailo','Ambarella','Together'],note:'The step that makes edge inference possible at all'},
   {t:'Deployment and inference serving',w:'Engines, caching, batching and routing. A different business from training: latency-bound, utilisation-sensitive and continuously priced.',n:['Azure','AWS','Google Cloud','Together','Fireworks','Baseten','CoreWeave','Oracle'],note:'Different workload shape, different economics'},
   {t:'Monitoring, rollback and retraining',w:'Watching production behaviour, responding to incidents, reverting and refreshing. The loop that keeps a deployed model current.',n:['Datadog','OpenAI','Anthropic','Google DeepMind'],note:'Rollback is a capability, not a plan'},
   {t:'Distribution and licensing',w:'How capability reaches a user: API, licence, embedded deployment or open weights. Distribution is one possible moat among several, not the only one.',n:['ChatGPT','Gemini','Copilot','Claude','Enterprise APIs','Open weights','Alibaba Qwen','DeepSeek'],note:'Performance, cost, feedback, ecosystem and trust are moats too'}]},
  {t:'Three deployment modes',w:'The same weights, three physical placements with different constraints.',
   stages:[
   {t:'Central training',w:'Large clusters inside layer 5. Throughput-bound, scheduled, and the only place the largest runs can happen.',n:['NVIDIA','Google TPU','AWS Trainium','CoreWeave','Azure'],note:'Throughput-bound'},
   {t:'Cloud inference',w:'Served from layer 5 across layer 9. Latency-sensitive, and priced per token in a market that has repriced repeatedly.',n:['Azure','AWS','Google Cloud','Together','Fireworks','Baseten'],note:'Latency-bound and continuously repriced'},
   {t:'Edge inference',w:'Optimised models running on layer 4 hardware inside layer 10, under hard power, thermal and latency budgets — and without assuming a network.',n:['NVIDIA Jetson','Qualcomm','Hailo','Ambarella','STMicroelectronics','Tesla FSD silicon'],note:'Must work when the link is gone'}]}]},
8:{lead:'Model outputs become controlled work here. The correction the audit insists on: security, identity, evaluation and observability are not final stages purchased after the application — they run across the whole layer as a control plane. And the tool and integration layer, which was missing entirely, is what makes an agent useful at all.',
 branches:[
  {t:'From model access to operated work',w:'The execution chain. Every stage in it is subject to the control plane below.',
   stages:[
   {t:'Model access and routing',w:'Gateways that choose which model handles which request, and hold the commercial relationship with the labs.',n:['OpenAI','Anthropic','Google','Open weights','Microsoft','Amazon'],note:'Routing is where cost and quality are traded'},
   {t:'Context, retrieval and memory',w:'Assembling what the model sees: retrieved documents, short-term state and long-term memory, subject to the customer’s permissions.',n:['Elastic','Pinecone','MongoDB','Snowflake','Databricks'],note:'Reaches into layer 6, under the customer’s access rules'},
   {t:'Connectors and tools',w:'APIs, enterprise systems, browsers, code environments and machines. The stage that was missing, and the one that makes agents useful.',n:['Microsoft','Salesforce','SAP','ServiceNow','LangChain'],c:1,note:'Permissions and transaction boundaries are the design problem',
    cq:{what:'Safe, permissioned tool access into enterprise systems of record',where:'Enterprise deployments generally',as_of:'2026',horizon:'Early and unsettled',kind:'Structural — an authorisation and liability problem, not a capability one',sub:'Read-only integration and human approval before any write',lead:'Set by enterprise security review cycles, not by vendors',src:'Enterprise security frameworks; vendor documentation'}},
   {t:'Planning and orchestration',w:'Task decomposition, workflow state and coordination. Note that deterministic workflows with model steps are frequently preferable to autonomy.',n:['Microsoft','ServiceNow','LangChain','Temporal'],note:'Autonomy is a choice, not an upgrade'},
   {t:'Secure execution and workflow state',w:'Sandboxes, durable execution, queues and retries. Where a long-running process survives a failure without repeating an irreversible action.',n:['Temporal','Microsoft','Databricks'],note:'Retries are dangerous around side effects'},
   {t:'Human oversight',w:'Approval, override and escalation. For high-consequence tasks this is the control that makes deployment possible at all.',n:['ServiceNow','Microsoft','Palantir'],note:'The condition of deployment in regulated settings'},
   {t:'Application and interface',w:'The surface a person actually uses. Agents mostly operate through applications rather than replacing them.',n:['Salesforce','ServiceNow','Adobe','Intuit','SAP','Microsoft'],c:1,note:'Owning the workflow is where value is captured',
    cq:{what:'Ownership of the customer workflow and system of record',where:'Enterprise software generally',as_of:'2026',horizon:'Contested over the next several years',kind:'Structural — switching cost and integration depth',sub:'Agent-native challengers reaching the same systems through connectors',lead:'Enterprise replacement cycles run years',src:'Vendor disclosures; enterprise procurement patterns'}},
   {t:'Enterprise integration',w:'Wiring into systems of record, identity and change management. Where a pilot either becomes production or dies.',n:['SAP','ServiceNow','Salesforce','Palantir','Microsoft'],note:'The commonest place a pilot fails'},
   {t:'Operations and continuous improvement',w:'Running the deployed system: cost, latency, reliability and the evaluation loop that keeps quality from drifting.',n:['Datadog','Dynatrace','Grafana','Splunk (Cisco)'],note:'Quality drifts even when nothing is changed'}]},
  {t:'Control plane',w:'Cross-cutting. These operate across every stage above and across layers 7 to 10 — not after them.',
   stages:[
   {t:'Identity and permissions',w:'Human and machine identity, secrets and least-privilege access. An agent needs an identity of its own, with a smaller grant than the person it acts for.',n:['Okta','Microsoft Entra','CrowdStrike'],note:'Machine identity is the unsolved part'},
   {t:'Cybersecurity and guardrails',w:'Protecting the systems the agent reaches, and constraining what it may do when a tool call goes wrong or an input is hostile.',n:['CrowdStrike','Palo Alto Networks','Zscaler','Cloudflare'],note:'Prompt-borne instruction is an authorisation problem'},
   {t:'Evaluation and testing',w:'Continuous measurement of the deployed system, not just of the model. Runs before and after every change.',n:['Datadog','Frontier labs','Scale AI'],note:'The model is one component of a system that must be tested whole'},
   {t:'Tracing and observability',w:'Seeing what the system actually did, step by step, well enough to explain it afterwards.',n:['Datadog','Dynatrace','Splunk (Cisco)','Grafana'],note:'Non-determinism makes tracing mandatory, not optional'},
   {t:'Audit, compliance and cost control',w:'Evidence for regulators and auditors, and management of the spend the whole thing generates.',n:['ServiceNow','Palantir','Datadog','Microsoft'],note:'Usage is normally opex; some owned infrastructure and qualifying development is not'}]}]},
9:{lead:'A new layer, and one the earlier map did not have. Connectivity was partly hidden inside compute silicon and partly missing altogether. It spans the rack, the building, the carrier network and the link to a machine in the field — and the audit’s warning applies throughout: link speed is not application performance, and an autonomous machine cannot assume the cloud is reachable.',
 branches:[
  {t:'Component to endpoint',w:'The manufacturing and deployment chain, from a laser die to a connected device.',
   stages:[
   {t:'Optical and electronic components',w:'Lasers, modulators, photodetectors, optical DSPs and the retimers that keep copper viable at higher rates.',n:['Coherent','Lumentum','Broadcom','Marvell','ams OSRAM','Credo','Astera Labs','Sumitomo Electric'],note:'Compound semiconductors, not silicon, do the light'},
   {t:'Fibre, preforms and cable',w:'Glass preforms drawn into fibre and cabled. A capital-intensive business with a long capacity cycle.',n:['Corning','Prysmian','Fujikura','Sumitomo Electric'],c:1,note:'Preform capacity moves on a multi-year cycle',
    cq:{what:'Optical fibre and cable supply against a step change in data-centre interconnect demand',where:'Global; preform capacity concentrated in the United States, Japan and China',as_of:'2026',horizon:'Two to three years to add capacity',kind:'Cyclical capacity on a concentrated base',sub:'Higher-count cables and better route utilisation defer new build',lead:'Roughly two years to commission new draw capacity',src:'Company disclosures; industry associations'}},
   {t:'Modules, transceivers and cables',w:'Packaging components into pluggable optics and active and passive copper assemblies. Copper still owns the short reach.',n:['InnoLight','Fabrinet','Coherent','Lumentum','Amphenol','Credo','Eoptolink'],note:'Not every high-bandwidth link is optical'},
   {t:'Switching, routing and transport equipment',w:'The boxes: data-centre switches, carrier routers and coherent optical transport systems.',n:['Arista','Cisco','Nokia','Ciena','Broadcom','NEC','Huawei'],note:'Merchant switch silicon commoditised the box, not the software'},
   {t:'Data-centre and metro networks',w:'Interconnecting halls, campuses and buildings in a region, plus the carrier-neutral facilities where networks meet.',n:['Equinix','Digital Realty','Zayo','Lumen','Ciena'],c:1,note:'Metro fibre routes are effectively unrepeatable assets',
    cq:{what:'Metro dark fibre and conduit on established routes',where:'Major data-centre metros in the United States and Western Europe',as_of:'2026',horizon:'Structural',kind:'Structural — rights of way and construction permits, not manufacturing',sub:'Wavelength services over existing fibre, at a recurring cost',lead:'New metro builds take years and frequently cannot be permitted at all',src:'Operator disclosures; municipal permitting records'}},
   {t:'Long-haul and subsea backbone',w:'Transoceanic systems and terrestrial long-haul. Three firms in the world can lay a transoceanic cable, and hyperscalers now fund much of it.',n:['SubCom','NEC','Alcatel Submarine Networks','Lumen','Zayo'],c:1,note:'Three credible suppliers of transoceanic systems',
    cq:{what:'Submarine cable system supply and installation',where:'Global; SubCom, Alcatel Submarine Networks and NEC hold the non-Chinese market',as_of:'2026',horizon:'Structural',kind:'Structural — specialised ships and installation capability',sub:'Satellite for low bandwidth; nothing at transoceanic capacity',lead:'Three to four years from contract to service',src:'TeleGeography; supplier disclosures'}},
   {t:'Peering, exchange and content delivery',w:'Where networks exchange traffic and where content is cached close to users.',n:['Cloudflare','Akamai','Equinix','Lumen'],note:'Cheaper to move the content than the request'},
   {t:'Access network',w:'The last segment: fixed, Wi-Fi, private wireless, mobile and satellite. Three vendors can build a national mobile network.',n:['AT&T','Verizon','Deutsche Telekom','Ericsson','Nokia','Qualcomm','Starlink','Huawei'],note:'Coverage, not capacity, decides whether a fleet can operate'},
   {t:'Enterprise and embodied endpoint',w:'Gateways, on-machine radios, time synchronisation and deterministic networking at the edge of the network.',n:['Cisco','Qualcomm','NVIDIA Jetson','Starlink'],note:'The machine must stay safe when this link degrades'}]},
  {t:'What actually flows',w:'Three traffic classes with different directions, volumes and failure consequences.',
   stages:[
   {t:'Sensor and experience data, edge to centre',w:'Selected telemetry and experience travelling from layer 10 to layer 6. Selected, because uploading raw sensor streams is neither affordable nor lawful in most settings.',n:['On-robot selection','Starlink','AT&T','Verizon','Cloudflare'],note:'Selection happens on the machine, not in the cloud'},
   {t:'Models, policies and software updates, centre to edge',w:'Validated weights and software returning from layers 7 and 8 to the machine. Signed, staged and reversible, or it is a fleet-wide outage.',n:['Cloudflare','Akamai','Qualcomm','NVIDIA Jetson'],note:'An update path is also an attack surface'},
   {t:'Supervision, fleet control and tools',w:'Bidirectional traffic: teleoperation, human approval, tool calls and fleet coordination. The class with the tightest latency budget.',n:['Cisco','Verizon','AT&T','Starlink'],c:1,note:'Safety-critical control must not depend on this link',
    cq:{what:'Continuous low-latency connectivity for remote supervision of autonomous machines',where:'Varies by deployment; worst in rural, indoor-industrial and maritime settings',as_of:'2026',horizon:'Persistent',kind:'Structural — a physics and coverage limit, not a supply one',sub:'Local autonomy with a defined safe state; store-and-forward for non-critical traffic',lead:'Not resolvable by procurement; it is a design constraint',src:'IEEE and 3GPP latency work; operator coverage data'}}]}]},
10:{lead:'Six component branches converge at machine integration, then a lifecycle chain runs from integration to refurbishment. Inside the machine, sensors feed edge compute, which feeds local models, which feed control software, which drives actuators — and the loop closes back through layers 6, 7 and 8. Two claims from the old chain are gone: not every actuator needs a rare-earth magnet, and no universal BOM percentage applies across robot types.',
 branches:[
  {t:'Component branches',w:'Six parallel subsystem inputs. They converge at integration; none is upstream of another.',
   stages:[
   {t:'Structure and precision mechanics',w:'Chassis, covers, sealing, bearings, gears, screws and reducers. The tolerance chain that decides repeatability.',n:['Harmonic Drive Systems','Nabtesco','THK','NSK','Hiwin','Green Harmonic','Leader Drive'],c:1,note:'Precision reducers are the genuine mechanical chokepoint',
    cq:{what:'High-precision strain-wave and cycloidal reducers',where:'Japanese suppliers hold the majority; Chinese suppliers scaling at lower price and rising quality',as_of:'2026',horizon:'Narrowing over three to five years',kind:'Structural — process capability and accumulated tolerance know-how',sub:'Chinese reducers at lower cost, with a repeatability trade; direct-drive designs avoid them entirely',lead:'Qualification of an alternative into a platform takes several quarters',src:'Company disclosures; International Federation of Robotics'}},
   {t:'Actuation, transmission and power electronics',w:'Motors, drives, brakes and joint modules. Many compact designs use permanent magnets; induction, reluctance, hydraulic and pneumatic actuation do not.',n:['Nidec','Sanhua','Tuopu','Hyundai Mobis','Regal Rexnord','Infineon','STMicroelectronics'],note:'Magnet dependence is a design choice, not a law'},
   {t:'Magnets and magnetic materials',w:'Where a design does use permanent magnets, this is the exposure — and it sits in separation and sintering, not in the ore.',n:['China separation capacity','JL MAG','Lynas','MP Materials','Neo Performance','Solvay'],c:1,note:'The exposure is separation and magnet-making, not mining',
    cq:{what:'Sintered NdFeB magnets containing dysprosium and terbium, and the separation technology behind them',where:'China holds most separation and magnet-making capacity, and controls export of the separation technology itself',as_of:'2026',horizon:'Five years or more for meaningful alternative capacity',kind:'Structural',sub:'Ferrite and non-permanent-magnet motor topologies, at a power-density cost; recycled magnet feedstock at small volume',lead:'Years to build and qualify separation and sintering capacity',src:'USGS; Chinese export-control notices'}},
   {t:'Sensors and perception modules',w:'Cameras, lidar, radar, microphones, tactile arrays and the inertial, force, torque and position sensing that closes the control loop.',n:['Sony','ams OSRAM','Keyence','ATI Industrial','Renishaw','Bosch','STMicroelectronics'],note:'Proprioception matters as much as vision'},
   {t:'Edge compute, memory and communications',w:'The SoC or accelerator, memory, local storage, real-time I/O and the radios. Layer 4 and layer 9, at machine scale.',n:['NVIDIA Jetson','Qualcomm','Ambarella','Hailo','Tesla FSD silicon','STMicroelectronics'],note:'Layer 4 inside layer 10'},
   {t:'Battery, power and thermal',w:'Cells, packs, conversion, distribution and heat removal from a sealed moving machine. The subsystem that sets run time and continuous torque.',n:['CATL','LG Energy Solution','Tesla','Infineon','Boyd','Sanhua'],note:'280–300 Wh/kg is close to the practical ceiling'},
   {t:'End effectors and application tools',w:'Hands, grippers, tool changers and the task-specific tooling that decides what the machine can actually do.',n:['ATI Industrial','Renishaw','Sanhua','Symbotic'],note:'Where general-purpose hardware meets a specific job'}]},
  {t:'Integration and lifecycle',w:'From components to a fleet in service, and back again.',
   stages:[
   {t:'Subsystem modules',w:'Joint modules, sensor heads and compute units built as replaceable assemblies.',n:['Nidec','Harmonic Drive Systems','Tuopu','Sanhua','Hyundai Mobis'],note:'Modularity decides field serviceability'},
   {t:'Mechanical and electrical integration',w:'Building the machine: structure, harness, thermal path and the assembly process itself.',n:['Tesla','Figure','Agility','Apptronik','Unitree','UBTech','Boston Dynamics','AgiBot','FANUC','Yaskawa'],note:'Design for manufacture is where unit cost is set'},
   {t:'Firmware and real-time control',w:'Low-level control, drive tuning and the deterministic loops safety depends on.',n:['Tesla','Boston Dynamics','Bosch','STMicroelectronics'],note:'Hard real-time, and not negotiable'},
   {t:'Model and software integration',w:'Perception, world models, policies and the agent logic from layers 7 and 8, running locally.',n:['NVIDIA','Figure','Tesla','Boston Dynamics','Google DeepMind'],note:'Layers 7 and 8 inside layer 10'},
   {t:'Simulation and digital twins',w:'Synthetic environments for training and for validating changes before they touch a physical machine.',n:['NVIDIA','Siemens','Tesla','Waymo'],note:'Cheaper failures, and the only affordable coverage of rare events'},
   {t:'Factory test and calibration',w:'Per-unit calibration and quality control. Where a design that works becomes a fleet that works.',n:['Keyence','Renishaw','Tesla','UBTech'],note:'Per-unit calibration is a real cost line'},
   {t:'Safety validation and certification',w:'Functional safety, emergency systems, redundancy and, where it applies, third-party certification.',n:['Bosch','Boston Dynamics','Governments'],note:'The gate between a demonstration and a deployment'},
   {t:'Application deployment',w:'Putting machines into a specific workflow at a customer site, with the integration that requires.',n:['BMW','Amazon','Symbotic','Logistics operators','Deere'],note:'Deployment is an integration project, not a delivery'},
   {t:'Fleet operations and maintenance',w:'Monitoring, teleoperation, spares, repair and the intervention rate that decides the economics.',n:['Maintenance depots','Logistics operators','Amazon','Waymo'],note:'Intervention rate is the number that matters'},
   {t:'Experience-data selection',w:'Choosing on the machine what is worth keeping. Bandwidth, privacy, cost and retention force the choice locally.',n:['On-robot selection','Tesla','Waymo','Scale AI'],note:'Raw sensor streams are not uploaded'},
   {t:'Retraining and update',w:'Curated experience returning through layers 6, 7 and 8, and validated updates coming back. This is where the loop either closes or the thesis stops compounding.',n:['Frontier labs','Scale AI','NVIDIA','Tesla'],note:'The loop closes here, or it does not compound'},
   {t:'Refurbishment and recycling',w:'Second life for the machine, and recovery of magnets, cells and metals at end of life.',n:['Maintenance depots','Aurubis','Neo Performance'],note:'Recovered feedstock scales with the installed base'}]},
  {t:'Inside the machine',w:'The internal containment the audit requires, and the loop it closes.',
   stages:[
   {t:'Sensors',w:'Vision, tactile, audio, proprioception and environment sensing. The conversion of physical phenomena into data.',n:['Sony','ams OSRAM','Keyence','Bosch','ATI Industrial'],note:'The observe step'},
   {t:'Edge compute — layer 4',w:'SoC, memory, local storage and real-time I/O, under a power budget measured in watts.',n:['NVIDIA Jetson','Qualcomm','Ambarella','Hailo','Tesla FSD silicon'],note:'Layer 4, at machine scale'},
   {t:'Local models — layer 7',w:'Perception, world model and policy running locally, because a safety-critical loop cannot wait for the cloud.',n:['NVIDIA','Google DeepMind','Tesla','Figure'],note:'Layer 7, optimised and local'},
   {t:'Agent and control — layer 8',w:'Planning, tool use, safety supervision and control coordination on the machine itself.',n:['Boston Dynamics','Tesla','Figure','Apptronik'],note:'Layer 8, with a defined safe state'},
   {t:'Actuators',w:'Motors, drives, joints, wheels, grippers and effectors. Where the decision becomes a change in the physical world.',n:['Nidec','Harmonic Drive Systems','Tuopu','Sanhua','ATI Industrial'],note:'The act step'},
   {t:'Battery, power and thermal system',w:'Supports every block above it. Not a stage in the loop — a service to all of them.',n:['CATL','LG Energy Solution','Infineon','Boyd'],note:'Serves the whole internal chain'}]}]}
};

/* Listing lookups for stockanalysis.com. US listings use /stocks/{ticker}/,
   everything else uses /quote/{exchange}/{ticker}/. Rows naming more than one
   company carry several entries; private companies carry none. */


/* The value chain on The Infrastructure, told in words: one description per
   stage of CHAIN, keyed layer.chain.stage, and a second text on each stage
   marked as a chokepoint, saying why it is one. The companies are on the
   investor page. check-content.py fails when a stage has no text here. */
const CHAINTXT={
 col:'Description',why:'Why it is a chokepoint',
 key:'Chokepoint: a step that few can do and that everything after it has to wait for',
 more:'Where, for how long, and what could replace it',
 note:'Companies named here are examples, not recommendations. The full list for every step is in Investor space, under Value chain.',
 s:{
  "1.0.0":["Every power plant starts with a source: uranium, natural gas, sunlight, wind or water. Uranium takes the longest road. It is mined by companies such as Cameco and Kazatomprom, turned into a gas, enriched, and pressed into fuel.","Mining is not the problem, enrichment is. Very few plants in the world can enrich uranium, and a large part of that capacity is in Russia. Western buyers want to leave it, but new enrichment lines take years to build and license, and the richer fuel that many advanced reactors need has almost no other supplier at scale."],
  "1.0.1":["This is where the source becomes electricity. A gas turbine burns gas and spins a generator, a reactor boils water to do the same, and wind and solar skip the heat. Data centres want power day and night, so gas and nuclear matter most here.","Three companies, GE Vernova, Siemens Energy and Mitsubishi Heavy, make nearly all the large gas turbines. Their hottest blades are cast by a handful of specialists, and that skill cannot be bought quickly. When everyone orders at once, the only thing that grows is the queue."],
  "1.0.2":["Batteries store power when there is too much and give it back when there is too little. They make wind and solar dependable, and they smooth the sudden jumps in demand of a large AI cluster. Tesla, Fluence and Sungrow build the systems, and CATL makes many of the cells."],
  "1.0.3":["Power is bought in wholesale markets, from the local utility, or directly from a plant under a long contract. That contract decides who suffers when prices move. It also helps a new plant get built, because a bank lends more easily when a buyer has already signed."],
  "1.0.4":["High-voltage lines carry power from the plants to the region where it is used. The voltage is very high because less energy is lost that way. Large transformers at both ends raise it and bring it down again.","The lines are not what holds projects back, the large transformers are. Each one is built almost by hand for its place in the grid, from a special steel that few mills make. Factories were sized for a quiet market, and it takes years to train the people who wind the coils."],
  "1.0.5":["From the regional substation, smaller lines bring power to the site at medium voltage. This last stretch is easy to forget. A region can have plenty of power on paper and still be unable to deliver it to one particular field."],
  "1.0.6":["This is the permission and the physical connection to the grid. The utility studies what the new load would do to everyone else, lists the upgrades needed, and gives a date. Until that date a data centre is a building without power.","Every large project asks the same few grid operators, and each request has to be studied before it is approved. Many requests are speculative, yet they still take a place in the queue. Money does not shorten it much, because the upgrades need the same scarce transformers and crews."],
  "1.1.0":["Electrical equipment is mostly metal: copper and aluminium to carry current, and a special steel for the core of transformers. In that steel the crystals all point the same way, so it wastes less energy. Cleveland-Cliffs, Nippon Steel and POSCO are among the few that make it."],
  "1.1.1":["Transformers change the voltage, switchgear turns circuits on and off and protects them from faults, and cable carries the power between them. Hitachi Energy, Siemens Energy, Schneider Electric and Eaton are the big names. Buyers order it before the building is even designed.","The industry shrank to a few suppliers during years of slow demand, and then data centres, grid renewal and new factories all ordered together. Each unit is built to order and tested one by one. A buyer cannot easily switch either, because the utility has to approve the equipment."],
  "1.1.2":["This is the fenced yard where the grid meets the campus and high voltage comes down to a level the site can use. Contractors such as Quanta Services and MYR Group build it. It follows the utility’s rules and calendar, not the owner’s."],
  "1.1.3":["Inside the campus, power travels at medium voltage and is only brought down close to the servers. A higher voltage needs less current for the same power, so the cables can be thinner and less energy turns into heat on the way."],
  "1.1.4":["If the grid fails, batteries take over at once and carry the load until diesel generators start. Vertiv, Schneider Electric and Eaton make the battery systems. Caterpillar, Cummins and Rolls-Royce make the engines."],
  "1.1.5":["Heavy copper bars above the racks, or thick cables, bring power to each cabinet, and power shelves inside it feed the servers. An AI rack uses many times more than an ordinary one, so this equipment had to be designed again."],
  "1.1.6":["A chip runs at less than one volt but draws an enormous current. Small converters beside it do the last step down, as close as possible because every millimetre wastes power. Monolithic Power, Infineon and Vicor are the specialists, and whatever is lost here becomes heat that must be cooled."],
  "1.2.0":["Nearly all the electricity a chip uses ends up as heat, so cooling is as large a job as power. This part covers chillers, pumps, cold plates and the liquids inside them. Many companies share the market, among them Vertiv, Trane, Johnson Controls and Boyd."],
  "1.2.1":["A metal plate with tiny channels sits on the chip, and liquid flows through it and takes the heat away. Air can no longer do this for the newest AI chips. Another way is to put the whole server in a bath of fluid that does not conduct electricity."],
  "1.2.2":["A cooling unit near the racks pumps clean liquid through the servers and hands the heat to the building’s own water, without mixing the two. It also watches pressure and leaks. This is the border between the people who run the computers and those who run the building."],
  "1.2.3":["Large pipes carry the warm water from the halls to the plant outside. How warm that water may be matters a lot. Warmer water means the chillers work less and the site uses less electricity."],
  "1.2.4":["In the end the heat leaves to the outside. Dry coolers use fans and very little water, while cooling towers evaporate water and use less power. Some sites sell their warm water to heat homes nearby, though this needs a customer close by."],
  "1.3.0":["A robot fills up from a charger, swaps its battery at a station, or stays on a cable. How this is done decides how many hours of the day it works, because a machine on a charger earns nothing."],
  "1.3.1":["The battery decides how long a robot runs and makes up a good part of its weight. A bigger one lasts longer but has to be carried, so the gain gets smaller each time. CATL and LG Energy Solution make cells for this kind of use."],
  "1.3.2":["Small converters turn the battery’s voltage into what the motors, computer and sensors each need. A better converter wastes less, and in a machine that lives on a battery that means more working time. Infineon and STMicroelectronics are typical suppliers."],
  "1.3.3":["These are the parts that spend the energy. The motors take most of it when the robot lifts or walks, and the computer takes most of it when the robot stands still. The battery has to cope with both."],
  "1.3.4":["A robot has no water pipes to carry its heat away, so it leaves through the body or with small fans. If the motors get too hot they must slow down. This limits how long a robot can work hard, even with a full battery."],
  "2.0.0":["Geologists look for a deposit, drill it, and measure how much is there and how rich it is. Only then will a bank lend money. Large miners such as BHP and Rio Tinto do this all the time, and most finds never become a mine."],
  "2.0.1":["A mine needs environmental approval, agreements with the people who live there, and a lot of money before it earns anything. In many Western countries this takes longer than building the mine itself.","The limit is the process. A project passes several authorities one after another, and a court case can send it back to the start. Investors wait for the permit and prices can fall in the meantime, so many known deposits in the West stay in the ground."],
  "2.0.2":["Ore is dug up or, for some metals, collected as a side product. Gallium comes out of aluminium refining and germanium mostly out of zinc. The purest quartz, needed to melt silicon, comes largely from one small town in the United States, Spruce Pine.","Two different reasons. The quartz is an accident of nature, and nobody has found a deposit as pure at the same scale. Gallium and germanium are side products, so a higher price does not bring more of them. Output only grows if someone makes more aluminium or zinc."],
  "2.0.3":["Ore is mostly useless rock. It is crushed, ground and washed so that the valuable part can be shipped as a concentrate. How much metal is lost here often decides whether a mine makes money."],
  "2.0.4":["The concentrate becomes a pure metal or oxide. For copper this means a smelter. For rare earths it means hundreds of tanks in a row, because the elements are so alike that each step separates them only a little.","Rare earths are found in many countries, but most of the separation is done in China. It has decades of practice, low costs and the chemicals and engineers nearby. A new plant elsewhere needs years to reach the right purity, and can be pushed out of business by low prices before it gets there."],
  "2.0.5":["Chip factories need materials far cleaner than normal industry does. A few wrong atoms among billions can ruin a chip. Wacker and Hemlock purify silicon, Linde and Air Liquide supply gases, and JSR and Shin-Etsu make the light-sensitive coating called resist.","The recipe is only half of it. A supplier must deliver the same purity in every bottle for years, and each fab tests the product for a long time before using it. After that nobody wants to change. Japanese companies earned that place long ago and still hold most of the advanced resist."],
  "2.0.6":["A pure substance now gets a useful form: a silicon wafer, a block of magnet, a glass rod for fibre, an alloy powder. This is where a commodity becomes a product with a specification. Shin-Etsu and SUMCO do it for wafers, Corning for glass and JL MAG for magnets."],
  "2.0.7":["Mills and foundries make the shapes that factories buy: sheet, foil, cable, castings. For a turbine blade or a transformer core, the shape and the surface matter as much as the metal. Precision Castparts, Prysmian and POSCO work here."],
  "2.0.8":["Before a customer uses a new material, it tests it on its own line. A chemical approved for one step in one fab is not approved for the next step, or for another fab. So this gate comes back every time something changes.","A bad batch can ruin wafers or a turbine worth far more than the material saved. Customers therefore test for months or years, and prefer the supplier they already know. A new producer can have a good product and still wait a long time for its first real order."],
  "2.0.9":["Metals can be used again. Aurubis and Boliden recover copper and precious metals from scrap, and others recover magnets and battery metals. The amount is still small for many of these materials, but it grows with every machine that gets old, and it needs no new mine."],
  "2.1.0":["Copper and aluminium for cables, special steel for transformers, and heat-resistant alloys for the hottest part of gas turbines. If any of these is late, the power equipment of layer 1 is late too."],
  "2.1.1":["Pure quartz, silicon, wafers, gases and resists, plus the thin insulating film under almost every advanced chip package. The film comes mainly from Ajinomoto, a company better known for food seasoning."],
  "2.1.2":["Very pure glass for optical fibre, and special crystals such as indium phosphide for the lasers that send light through it. Silicon is poor at making light, so these other materials are needed. Corning, Fujikura and Sumitomo Electric are strong here."],
  "2.1.3":["A data centre is also an ordinary large building made of steel, concrete and copper. Then come the refrigerants and liquids of its cooling system. Most of this is easy to buy, so it rarely stops a project."],
  "2.1.4":["Lithium, nickel, graphite and cobalt go into batteries. Silicon carbide and gallium nitride go into the switches that convert power with little loss. The same materials serve the grid, the data centre and the robot."],
  "2.1.5":["Robots need hard steel for bearings, strong magnets for motors, light metal for the body and special materials for touch and vision. The magnets are the sensitive part, because they need rare earths that are mostly separated in China."],
  "3.0.0":["Engineers decide what the chip should do well: how many cores it has, how much memory it reaches and how much power it may use. Everything after this follows from these choices. A mistake is cheap to fix here and very expensive later."],
  "3.0.1":["A modern chip has billions of transistors, so nobody can draw it by hand. Design software, called EDA, does most of the work. Companies also license ready-made blocks, for example processor cores from Arm.","Cadence and Synopsys, both American, cover most of the work on advanced chips, with Siemens as the third. Their software has been tuned with the foundries for decades, so a new tool would have to prove itself on every process. The United States can also restrict its export, and there is no complete replacement."],
  "3.0.2":["Designers write in code what the chip does at every tick of its clock. NVIDIA, AMD and Broadcom work here, and so do Google, Amazon, Microsoft and Meta for their own chips. The code already has to suit the factory that will make it."],
  "3.0.3":["Before anything is made, the design is tested in simulation, again and again. This usually takes more hours than the design itself. An error found after production means new masks and months of delay."],
  "3.0.4":["Software places the blocks and draws the wires between them, layer by layer. The signals must arrive on time and the chip must not get too hot. The rules come from the foundry, so the design now belongs to one process."],
  "3.0.5":["The finished design is sent to the factory, a moment called tape-out. It is copied onto a set of masks, the plates that light passes through or bounces off to print each layer. After this a change means making masks again."],
  "3.1.0":["The fab receives blank wafers, resists, acids and gases. Shin-Etsu and SUMCO lead in wafers, JSR in resists, Linde and Air Liquide in gases. Every product is approved for one exact step, so a fab cannot simply buy from someone else next week."],
  "3.1.1":["A lithography machine prints the pattern of the chip on the wafer with light. The finest patterns need extreme ultraviolet light, or EUV. ASML builds these machines, Zeiss makes their mirrors, and Tokyo Electron makes the machines that coat and develop the wafer.","Only ASML makes EUV machines, and only Zeiss makes mirrors smooth enough for them. It took decades of work by many suppliers, paid for in part by the chip makers themselves. Older machines can print the pattern in several passes, but this costs more and stops working well as features shrink. Export rules decide who may buy one."],
  "3.1.2":["Between two prints, other machines add thin films, cut away material, implant atoms and wash the wafer. This happens hundreds of times. Applied Materials, Lam Research and Tokyo Electron are the largest, and here a fab at least has more than one choice."],
  "3.1.3":["Machines check the wafer between steps and look for defects smaller than a virus. The fab learns from them why chips fail and fixes the cause. That is how a new process goes from many bad chips to mostly good ones.","KLA holds most of the market for advanced inspection. It has seen defects in nearly every large fab for decades, and that experience goes into its software. A fab that changes supplier would lose the comparison with its own past data in the middle of production, so few try."],
  "3.1.4":["A fab needs air almost free of dust, extremely pure water, steady gas supply, and systems that clean what comes out. Exyte builds clean rooms, Kurita treats water, and Ebara and Atlas Copco make vacuum pumps. In this sense a fab is a chemical plant."],
  "3.2.0":["This is where the transistors are made. A wafer goes through hundreds of steps over a few months before it holds finished chips. TSMC makes most of the advanced ones, for customers such as NVIDIA, AMD and Apple.","Making the most advanced chips with few defects is something only TSMC does at large scale, and most of that happens in Taiwan. Samsung and Intel can make advanced chips too, but customers must redesign for their process. A new fab costs many billions, takes years, and then has to learn. An earthquake or a conflict in one place would reach the whole industry."],
  "3.2.1":["AI chips need memory that delivers data very fast. In HBM, several memory chips are stacked and connected by thousands of tiny vertical wires. SK hynix, Samsung and Micron make it, in factories separate from the logic chips.","Only three companies make HBM. A stack is hard to build, because one bad chip can spoil all of it, and each accelerator maker must approve the memory for its own design. The same factories also make ordinary memory, so more HBM means less of something else until new lines open."],
  "3.2.2":["Thin needles touch every chip on the wafer and test it before it is cut out. Bad chips are marked and thrown away. It is much cheaper to do this now than after a chip has been packed together with expensive memory."],
  "3.2.3":["The chip does not sit directly on the circuit board. It sits on a substrate, a small board with very fine wiring, and often on a silicon plate called an interposer that links it to the memory. Ibiden, Unimicron and AT&S make substrates.","The insulating film in these substrates comes almost entirely from Ajinomoto. It works, every maker has built its process around it, and no other film is approved at the top end. The substrates themselves get larger and more layered with each AI chip, so the same factory produces fewer of them."],
  "3.2.4":["Logic and memory are placed side by side on one base and joined into a single product. TSMC calls its version CoWoS. ASE and Amkor do similar work. An AI accelerator does not exist until this step is done.","Demand for this step jumped with AI, while it had been a small business before. TSMC does most of it, often because it also made the chip. AI packages are very large, so few fit on a wafer, and a mistake here destroys chips and memory that were already good. New lines are being added, so this one is easing."],
  "3.2.5":["The finished part is tested hot, cold and under load, sometimes for hours. The testers come from Advantest and Teradyne. The bigger the package, the longer the test, so test machines can also become a limit."],
  "3.2.6":["Finished chips go to the companies that build servers. When there are not enough, the maker decides who gets them first. That choice shapes who can build AI capacity and who has to wait."],
  "3.3.0":["These chips do the mathematics of AI. NVIDIA and AMD sell theirs to everyone. Google, Amazon, Microsoft and Meta design their own for their own data centres, often with help from Broadcom or Marvell."],
  "3.3.1":["The CPU is the general processor of the server. It prepares the data, starts the work and keeps the accelerators busy. Intel and AMD are the classic suppliers, and more and more designs are based on Arm."],
  "3.3.2":["HBM sits next to the AI chip, DRAM holds what the server is working on, and NAND flash stores data for longer. An AI chip often waits for memory, so faster memory can help more than a faster chip."],
  "3.3.3":["These chips move data between processors, racks and buildings. Large AI models run on thousands of chips at once, and slow links leave them waiting. Broadcom, Marvell and NVIDIA lead, with Astera Labs and Credo in the short links."],
  "3.3.4":["These parts turn electrical signals into light and back again. There is a small set of them at both ends of every optical link. Coherent and Lumentum make lasers, Broadcom and Marvell the chips that drive them."],
  "3.3.5":["Cameras, radar and small AI chips let a machine see and react by itself. Sony leads in image sensors. NVIDIA, Qualcomm, Ambarella and Hailo make chips that run AI on little power."],
  "3.3.6":["These chips control electricity. In a server they feed the processor, and in a robot they drive the motors. They use older and cheaper factories, but nothing moves or computes without them."],
  "4.0.0":["The main processors arrive here as finished parts. Accelerators do the heavy mathematics and CPUs organise the work. Adding more of them only helps if memory, network and power keep up."],
  "4.0.1":["Data lives on several levels. HBM is next to the chip and very fast, DRAM is larger and slower, and flash and disks hold everything else. Seagate and Western Digital make the disks, and Pure Storage sells complete systems.","Processors became faster much more quickly than memory did, so chips often wait for data. HBM is the best answer, and only three companies make it. Each stack must be approved for one specific accelerator, so spare memory made for one chip cannot simply go to another."],
  "4.0.2":["Network cards, switches, cables and optical modules connect the machines. Copper is used inside a rack because it is cheap and needs little power. Light takes over for longer distances. Broadcom, NVIDIA and Arista lead in switching."],
  "4.0.3":["This is the point where the server meets the building. Small converters feed the chips, and cold plates connect to the cooling pipes. The parts must fit exactly, so server makers and building engineers have to agree early."],
  "4.0.4":["Circuit boards, connectors, frames and trays hold it all together. Foxconn, Quanta and Wistron put the parts together at large scale. Volumes are high and profits per unit are low."],
  "4.1.0":["Chips are mounted on a board with their power and cooling. NVIDIA designs many of these boards itself, and partners such as Foxconn build them. The buyer receives a tested module, not loose chips."],
  "4.1.1":["Boards become complete servers, storage systems and switches. Dell, Supermicro and HPE sell the servers, and Arista and Cisco the switches. This is what a data centre operator orders."],
  "4.1.2":["Inside a rack, very fast links join many accelerators so they work almost like one large chip. NVIDIA’s version is called NVLink. Other companies are working on open standards that do the same.","NVLink only works with NVIDIA’s own system and has been developed over many generations. Open alternatives are younger and still have to prove themselves in large installations. Someone who wants the fastest rack today therefore buys the chips, the links and the switches from one company. This hold gets weaker as the alternatives mature."],
  "4.1.3":["A second network connects the racks, so that thousands of accelerators can train one model together. It runs on Ethernet or InfiniBand. If one path is crowded everyone waits, so the layout matters more than the speed of a single cable."],
  "4.1.4":["Servers, switches, power and cooling are assembled into one rack and tested at the factory. It arrives almost ready to connect. This saves time on site, but a rack is heavy and full of liquid pipes, so moving it needs care."],
  "4.1.5":["Racks are wired together, storage is attached and the network is started up. There can be many thousands of cables, and one wrong connection slows everything down. After this step a room full of machines behaves like one computer."],
  "4.1.6":["Software lets programmers use the hardware: drivers, compilers and libraries for the common operations. NVIDIA’s is called CUDA and AMD’s is called ROCm. The same chip can be much faster with better software.","Most AI code was written with CUDA in mind, and engineers have learned it for well over a decade. A company can buy another chip, but then it has to move its code, find new errors and tune the speed again. That costs time, so many stay. Better common tools are slowly making the move easier."],
  "4.1.7":["New machines run hard for days, so that weak parts fail early and not during real work. The whole network is tested too. Only then does the owner accept the cluster and start using it."],
  "4.1.8":["Some companies buy the machines, some lease them, and many rent them by the hour from a cloud. CoreWeave and the large cloud companies sell it that way. The hardware is the same, but another party carries the risk that it stands idle or gets old."],
  "4.2.0":["Here the machines stand in large halls and are built for as much work as possible. They train models and answer requests from many users at once. Power and cooling set the limit."],
  "4.2.1":["Here a small computer sits inside a robot or a car. It must answer in a fraction of a second and live on battery power. NVIDIA Jetson, Qualcomm and Hailo make chips for this."],
  "5.0.0":["Companies compare regions first. They look for available power, fibre lines, land, low taxes and a community that accepts the project. A good choice costs little here, and a bad one cannot be repaired later."],
  "5.0.1":["Before buying land, engineers check whether power, water and fibre can really reach it, and when. The answer has to come from the utility. A map that shows a power line nearby proves very little.","A large AI campus can ask for as much power as a city, and the grid was not planned for that. The plants, lines and substations need years, while the building needs much less. So the date of the power decides the date of the project. In regions such as Northern Virginia, many developers are asking for the same power."],
  "5.0.2":["The developer buys the land, or pays for the right to buy it later. The price of the land is small next to everything else. What makes a site valuable is a power connection that comes with it."],
  "5.0.3":["Letters of interest now become signed contracts for power, fibre and water. Lenders wait for this, because they know a data centre without power earns nothing. Constellation, Vistra and Talen sell power from existing plants this way.","A signed contract with a delivery date is what everyone needs and few have. Utilities can only promise what their grid can carry, and existing plants can be sold only once. That is why companies pay a high price for sites with contracts already in place, or build their own gas plant next door."],
  "5.0.4":["Local authorities review noise, water, emissions and traffic. Neighbours now take part much more than before, and some projects have been stopped. A developer who explains the project early has a better chance."],
  "5.0.5":["A campus costs billions before it earns anything. Large cloud companies pay from their own cash. Others borrow, often through a separate company that owns the building, with money from firms such as Blackstone, Brookfield or Blue Owl."],
  "5.0.6":["Engineers design how power and cooling reach every rack, and what happens when something breaks. Each spare system adds cost. A site for training can accept more risk than a site that runs a bank, so the design depends on the use."],
  "5.0.7":["Crews prepare the ground, pour concrete and raise the walls and roof. The result is called a powered shell. Turner, DPR and Mortenson do this often, and it is usually the predictable part of the schedule."],
  "5.0.8":["Transformers, switchgear, batteries, generators, chillers and pipes are installed and connected. This is the longest and most difficult work inside the building. Companies such as Rosendin and Quanta Services bring the electricians.","There are not enough electricians with this experience. Training one takes years, and the projects are concentrated in a few places that compete for the same people. Higher pay moves workers from one site to another but does not create new ones quickly. That is why more parts are now assembled in factories first."],
  "5.0.9":["The servers, switches and storage arrive and are connected, along with the lines of the telecom companies. From this moment the building holds expensive equipment that loses value every month. So everyone tries to be quick."],
  "5.0.10":["Before real work starts, the site is run at full load with heaters in place of servers. Engineers cut the power on purpose to see if the backup works. A fault found now is far cheaper than one found later."],
  "5.0.11":["People watch the building day and night, repair equipment, test the generators and control who gets in. Equinix and Digital Realty do this for others. It is a steady business that lasts long after the construction is finished."],
  "5.0.12":["The building lasts for decades, but AI servers are replaced after some years. Each new generation needs more power and cooling. How long a company says its servers will last also changes the profit it reports."],
  "5.0.13":["Older halls were built for air cooling and small loads. Some can be converted with new power and liquid cooling, and others are not worth it. A large old building therefore says little about how much AI it can hold."],
  "5.1.0":["Amazon, Microsoft, Google and Meta build and own both the building and the computers. They pay mostly from their normal business. This gives them control and cheaper money than anyone else in this list."],
  "5.1.1":["A developer builds a site for one large tenant, who signs a long lease. The developer takes the risk of building it. The tenant gets the space without owning it, but must pay for many years."],
  "5.1.2":["Many customers rent space in the same building and bring their own machines. They come because so many networks meet there and a cable to a partner is short. Equinix is the best-known example."],
  "5.1.3":["These companies buy AI chips with borrowed money and rent them out by the hour. CoreWeave, Nebius, Crusoe and Lambda work this way. They can move faster than the large clouds.","The weak point is money, not technology. The debt runs for years, some customers sign for less time than that, and the chips lose value while the loan is still open. If the company must borrow again at a bad moment, lenders can ask for more or refuse. Long contracts with strong customers are the protection."],
  "5.1.4":["Some states pay for their own AI centres, so that their data and services do not depend on foreign companies. The goal is control and security, not the best return. Several countries in Europe, the Gulf and Asia are doing this."],
  "5.1.5":["Small data centres stand close to the users, for example next to a phone network’s equipment. They cannot do the largest jobs. They exist because the signal has less distance to travel, so the answer comes sooner."],
  "5.2.0":["Everything from layer 1 that stands on the site: the substation, batteries, generators and cooling plant. It takes up a large share of the land. Without it the computers could not run for a minute."],
  "5.2.1":["The racks with accelerators, memory, storage and network from layer 4. They are the reason the building exists. In an AI data centre they cost more than the building around them."],
  "5.2.2":["The databases and storage systems of layer 6 run on these machines. They hold what the models learn from and what companies ask them about. Snowflake, Databricks and the large clouds provide them."],
  "5.2.3":["Models from layer 7 are trained here and then answer questions here. Training needs one very large cluster. Answering can be spread over many sites, which makes it easier to place."],
  "5.2.4":["The agents and applications of layer 8 run here too. A person sees a chat window or a tool on a screen, while the work is done in this building. Some agents instead run on the machine itself."],
  "6.0.0":["Before anyone uses data, they must know where it comes from and what is allowed. Having a copy does not mean having the right to train a model on it. Reddit, Shutterstock and Thomson Reuters own content that others want to use.","The law is not settled. Courts and lawmakers in the United States, Europe and Britain are giving different answers to the question whether a model may learn from protected work. Until that is clear, a company either pays for a licence, uses its own data, or takes a legal risk. More money or better technology does not make a court faster."],
  "6.0.1":["The buyer and the owner agree on a price and on the terms. The hard question is what happens at the end. A model that has already learned from the data cannot easily forget it."],
  "6.0.2":["Data moves from its source into storage, in a steady stream or in large batches. Tools from Confluent and Fivetran do this. Often the source changes its format without warning, and then something breaks further on."],
  "6.0.3":["The data is kept in large storage systems, with a catalogue so people can find it. Amazon, Google and Microsoft offer this as a service. VAST Data, Pure Storage and NetApp sell systems a company can run itself.","There is enough room to store data. The hard part is reading it fast enough. Thousands of accelerators ask for data at the same moment, and if storage is too slow, very expensive chips sit and wait. This is solved with clever design, such as keeping copies close to the chips, and it comes back each time clusters grow."],
  "6.0.4":["Raw data is full of copies, errors and useless text. This step cleans it and removes duplicates. A smaller clean set often teaches a model more than a large messy one."],
  "6.0.5":["People label pictures, write good answers and say which of two answers is better. Scale AI, Surge and Mercor organise this work. For difficult subjects they now need doctors, lawyers and programmers, so the cost per answer has gone up."],
  "6.0.6":["For every record, someone must know where it came from, who may see it and when it must be deleted. Tools from Collibra or Databricks keep track of this. It is quiet work, but customers and regulators ask for the proof.","This history has to be recorded from the first day. If a company mixed its data years ago without notes, it is almost impossible to rebuild the origin of each piece. New rules in Europe and large customers now ask for exactly that, so firms without records can lose access to a market whatever the quality of their model."],
  "6.0.7":["Someone decides how much code, science, conversation and other text goes into the training. This recipe shapes what the model is good at. AI labs guard it closely, because it can matter more than the amount of data."],
  "6.0.8":["The data is now used in three ways: to train a model, to test it, or to look things up while it answers. These must stay apart. If a model has seen the test questions during training, the test says nothing."],
  "6.0.9":["Once a system is in use, its results are recorded: what worked, what failed and what people corrected. This is some of the most useful data there is. It is also subject to privacy and contracts, like any other data."],
  "6.0.10":["Data must be deleted when its time is over or when a person asks for it. A company also has to be able to say what was in a dataset if something goes wrong. That only works if it was planned from the start."],
  "6.1.0":["Large collections of text, images and code that a model learns from, plus the examples that teach it how to behave. Most of what is collected is thrown away before training."],
  "6.1.1":["Test questions and difficult situations used to check a model. Their value is that the model has never seen them. If they leak into training, they become worthless and nobody notices at once."],
  "6.1.2":["A company’s own documents and records, which an AI looks up when it needs an answer. The model does not learn them for ever. They stay with the company, and each user should only see what they are allowed to see."],
  "6.1.3":["Robots and cars see situations that no website describes. The machine keeps the unusual moments and sends them back for training. Tesla and Waymo work this way, and this data cannot simply be bought."],
  "7.0.0":["Researchers test ideas on small models before spending money on a large one. They choose how the model is built and estimate how good it will become. The cost is small compared with training, and the effect on the result is large."],
  "7.0.1":["The team secures the chips, connects them and prepares the software that splits the work. It also saves copies along the way. In a run that lasts months some machines will fail, and the training must go on."],
  "7.0.2":["The cleaned and selected data arrives from layer 6. The team decides the order and the proportions. This happens at the same time as the preparation of the computers, and both must be ready before training starts."],
  "7.0.3":["The model reads an enormous amount of data and learns to predict what comes next. It runs on thousands of chips for weeks or months. This is the most expensive single step, and a wrong early choice is hard to repair."],
  "7.0.4":["After the first training the model knows a lot but is not yet helpful. People and automatic rewards teach it to follow instructions, use tools and refuse harmful requests. Much of the difference between today’s models is made here."],
  "7.0.5":["The model is tested before release. Specialists try to make it fail or behave badly, which is called red-teaming. The results decide whether it can be released, and with which limits."],
  "7.0.6":["A large model is made smaller or faster with little loss in quality. For example, a small model can learn from a big one, or numbers can be stored with less precision. This is what makes it possible to run AI on a robot."],
  "7.0.7":["The model is put to work and answers real users. Every answer costs computing time, so requests are grouped and common parts are reused. Together, Fireworks and Baseten specialise in this, next to the large clouds."],
  "7.0.8":["The team watches how the model behaves in daily use. If a new version causes trouble, the old one must come back quickly. What is learned here goes into the next round of training."],
  "7.0.9":["People reach the model through an app, companies through a programming interface, and some models can be downloaded freely. ChatGPT, Gemini and Claude are examples of the first. DeepSeek and Alibaba’s Qwen are known for the last."],
  "7.1.0":["The largest models are trained in a few very large data centres. The work can be planned, and a user does not wait for it. What counts is how much the whole cluster gets done."],
  "7.1.1":["Here the model answers people from a data centre. The answer must come quickly, at any hour. Prices for the same quality have fallen again and again, so providers must keep lowering their own costs."],
  "7.1.2":["A smaller model runs inside the car, phone or robot. It works without a connection and reacts at once. In return it must fit into little memory and use little power."],
  "8.0.0":["An application first has to reach a model. A gateway can send easy questions to a cheap model and hard ones to a strong one. This keeps the cost down and avoids depending on one supplier."],
  "8.0.1":["A model only knows what it is shown at that moment. This step collects the right documents, the history of the conversation and what is known about the task. Elastic, Pinecone and MongoDB provide the search behind it."],
  "8.0.2":["Tools let the model do something and not only talk: read a database, send a message, run code, book an order. This is what turns a model into an agent. Salesforce, SAP and ServiceNow open their systems for this.","The technology works, but trust is missing. A company’s main systems were made for people, with rights for people, and an agent that makes a mistake can change thousands of records in a moment. It is often unclear who is responsible. So each connection goes through a security review, and many agents may only read or must ask first."],
  "8.0.3":["A large task is divided into small steps, and something keeps track of what is done. Sometimes a fixed plan with a few AI steps works better than an agent that decides everything. Tools come from Microsoft, LangChain and Temporal."],
  "8.0.4":["The agent works in a closed space where it cannot damage anything else. Its progress is saved, so it can continue after a crash. It must also remember what it already did, or it could pay the same bill twice."],
  "8.0.5":["A person approves important steps, can stop the agent, and takes over when it is unsure. In medicine, finance or public service this is often the condition for using AI at all."],
  "8.0.6":["This is the screen people work with. Most agents appear inside programs that companies already use, such as Salesforce, SAP or Microsoft Office. That is easier than teaching everyone a new tool.","The company that owns the daily tool also holds the data, the habits of the staff and the links to other systems. Changing it can take a large firm years, so a better agent alone is not enough to win the customer. New companies try to work around this by connecting to the old systems from outside. Who wins is still open."],
  "8.0.7":["The agent is connected to the real systems of the company, its user accounts and its rules. Many trials look good in a demonstration and stop here. The old systems are complicated, and every company’s are different."],
  "8.0.8":["After the launch the work continues. Teams watch cost, speed and mistakes, and correct what gets worse. Quality can change even when nobody touched the system, because users and data change. Datadog and Dynatrace make tools for this."],
  "8.1.0":["Every person and every agent needs an identity and a list of what it may do. An agent should have fewer rights than the person it works for. Okta and Microsoft are strong here, but identities for machines are still new."],
  "8.1.1":["Security tools protect the systems an agent can reach. One new danger is a hidden instruction in an email or a web page that tricks the agent. CrowdStrike, Palo Alto Networks and Zscaler work on this."],
  "8.1.2":["The whole system is tested before and after each change, not only the model. A good model with a bad search tool still gives bad answers. The same tests are repeated, so that people see at once if something got worse."],
  "8.1.3":["Every step of the agent is recorded: what it read, what it decided and which tool it used. The same question can lead to different steps on another day. Without a record nobody could explain a mistake."],
  "8.1.4":["Companies must prove to auditors what their systems did. They also need to see what it costs, because an agent that works for hours can become expensive. ServiceNow and Palantir offer tools for this control."],
  "9.0.0":["Lasers create the light, modulators write the data into it, and detectors read it at the other end. They are made from special crystals, because silicon makes light badly. Coherent, Lumentum and Sumitomo Electric are important makers."],
  "9.0.1":["A thick rod of very pure glass is heated and pulled into a fibre thinner than most human hair. Many fibres together make a cable. Corning, Prysmian, Fujikura and Sumitomo Electric do this.","AI data centres use far more fibre than ordinary ones, and the demand came quickly. Making the glass rods needs large, special plants, and only a few companies run them. They were careful about building more after earlier years of too much supply. A new line needs about as long as a new data centre, so the shortage does not end at once."],
  "9.0.2":["The small modules that plug into a switch turn electrical signals into light. InnoLight, Eoptolink and Coherent make many of them. For short distances a copper cable is still cheaper and uses less power."],
  "9.0.3":["Switches connect machines in a building, routers connect networks, and transport systems send many colours of light through one long fibre. Arista and Cisco are known for the first two, Ciena and Nokia for the last."],
  "9.0.4":["Fibre rings connect the data centres of one region. They meet in neutral buildings where many networks exchange traffic. Zayo and Lumen own fibre, and Equinix and Digital Realty own meeting points.","The fibre itself is cheap, but the way into the city is not. The old pipes under the streets are full or belong to someone, and digging needs permits for every road, bridge and railway. Some routes would not be allowed again today. Whoever already has a pipe on the right route keeps an advantage for a long time."],
  "9.0.5":["Cables on the sea floor carry nearly all data between continents. Lines on land do the same across countries. Google, Meta, Microsoft and Amazon now pay for many of the new sea cables.","Outside China, three companies build and lay most ocean cables: SubCom, Alcatel Submarine Networks and NEC. The work needs special ships, trained crews and very reliable equipment, and there are few of each. A repair needs similar ships. Satellites help in remote places, but cannot carry anything close to the same amount."],
  "9.0.6":["Networks connect directly to each other so that traffic takes a shorter way. Popular content is also stored in many cities, close to the users. Cloudflare and Akamai do this, which makes pages faster and long lines less crowded."],
  "9.0.7":["This is the last piece, from the network to the user or the machine: fibre to the building, Wi-Fi, mobile or satellite. Nokia and Ericsson build mobile networks, and Starlink covers places without them."],
  "9.0.8":["The radio or gateway in the machine itself. It keeps the connection and the exact time. A robot must still be safe when the connection is lost, so this part can support it but never be the only thing it relies on."],
  "9.1.0":["Robots and cars send what they learned to the data centre. They choose the interesting parts, because sending every camera picture would cost too much and raise privacy questions."],
  "9.1.1":["New models and software travel the other way, to the machines. Each update is signed, so that a machine only accepts the real one, and is given to a few machines first. A bad update sent to all would stop the whole fleet."],
  "9.1.2":["People watch the machines from a distance, help when one is stuck, and coordinate the fleet. This traffic goes in both directions. It is not much data, but it must arrive quickly.","No network can promise a fast signal everywhere, at every moment. Buildings, hills and distance get in the way, and a signal can never travel faster than light. Buying more equipment helps in some places but does not remove the limit. So a machine has to be able to stop safely or continue alone when the link is gone."],
  "10.0.0":["The frame, bearings, gears and screws that carry the robot and move it exactly. A special gear in each joint turns the fast motor into a slow and strong movement. Harmonic Drive Systems and Nabtesco are the famous makers.","A joint gear must have almost no play and survive years of use, and that comes from long experience with steel, heat treatment and grinding. Japanese companies have led for decades. Robots need many of these gears each, so demand can grow faster than the factories. Chinese makers are catching up, so this chokepoint is getting smaller."],
  "10.0.1":["Motors with their electronics move the joints. They must be strong, light and precise at the same time. Nidec, Sanhua and Tuopu make motors or complete joints, and several of these companies come from the car industry."],
  "10.0.2":["Strong magnets make a motor small and powerful. The best ones contain the rare earths neodymium and, for heat, dysprosium or terbium. JL MAG is a large maker in China, and MP Materials and Lynas are building a chain outside it.","China separates most of the rare earths and also makes most of the magnets, so there are two narrow steps in the same country. It also controls the export of some materials and of the technology itself. New plants elsewhere need years and steady customers. Motors without these magnets exist, but they are heavier for the same strength."],
  "10.0.3":["Cameras and lidar show the robot the world. Other sensors tell it where its own arms are, how hard it is pressing and whether it is falling. This second group is less visible but just as important for good movement."],
  "10.0.4":["A small computer in the robot runs the models, stores data and speaks to the network. It must be fast and use little power. NVIDIA Jetson and Qualcomm are common, and Tesla designs its own chip."],
  "10.0.5":["The battery, its electronics and the way heat leaves the body. Together they decide how long the robot works and how hard. Improving one alone does not help much, because the next one becomes the limit."],
  "10.0.6":["Hands, grippers and tools do the actual job. A simple gripper is strong and reliable, while a hand with fingers can do more but breaks more easily. This choice decides what the robot is useful for."],
  "10.1.0":["Parts are assembled into blocks, for example a complete joint or a head with cameras. If a block fails, it can be exchanged quickly. Good blocks make a robot easier to build and to repair."],
  "10.1.1":["The blocks, cables and body come together as a complete machine. Tesla, Figure, Unitree and Boston Dynamics do this for humanoids, FANUC and Yaskawa for factory robots. A design that is easy to assemble is what brings the price down."],
  "10.1.2":["This software controls each motor many times per second and keeps the robot stable. It must never be late. It runs separately from the AI, so the machine stays safe even if the model makes a poor decision."],
  "10.1.3":["Here the robot gets its brain: models that understand the scene and decide how to move. They run on the robot’s own computer. NVIDIA, Google DeepMind, Figure and Tesla are working on this."],
  "10.1.4":["The robot practises in a virtual world first. It can fall a million times without breaking anything, and rare dangers can be repeated. It still has to prove itself in reality, because a simulation is never exact."],
  "10.1.5":["Every robot differs a little from the next. In this step it is measured and corrected, so that the same command gives the same movement. It takes time for each unit, and that is a real part of the cost."],
  "10.1.6":["Before it works near people, the robot must show that it stops safely and handles faults. There are standards for this, and in some cases an outside body checks it. It is the step between a nice video and a real job."],
  "10.1.7":["The robot is installed at a customer, for example in a car plant or a warehouse. It must fit the existing work, the building and the people. This often takes longer than the delivery of the machine."],
  "10.1.8":["Someone watches the robots, repairs them and helps from a distance when one is stuck. The number of times a person must step in decides whether the robots save money. Waymo and Amazon run large fleets this way."],
  "10.1.9":["The robot meets new situations every day. It keeps the useful ones and deletes the rest on the spot. This saves network cost and protects the people it has seen."],
  "10.1.10":["The chosen experience is used to train a better model, which goes back to all robots. One robot’s mistake can then help every other one. This is the loop the whole thesis depends on."],
  "10.1.11":["Old robots are repaired and used again, or taken apart. Magnets, batteries and copper are valuable and can go back to layer 2. The more robots there are, the more this supply grows."],
  "10.2.0":["The sensors turn light, sound, touch and movement into data. They are the first step of every action. What the sensors miss, the robot does not know."],
  "10.2.1":["The computer on board takes in the sensor data and runs the models. It is layer 4 again, only small. Its power comes from the same battery as the motors, so it cannot be as large as the engineers would like."],
  "10.2.2":["Models on the robot understand what is around it and choose a movement. They run locally because catching a falling box cannot wait for an answer from a data centre."],
  "10.2.3":["This part plans the task, chooses the next step and watches for danger. If something is wrong, it brings the robot to a safe state. It is layer 8 on the machine."],
  "10.2.4":["Motors, joints, wheels and hands carry out the decision. Here a calculation becomes a movement in the real world. The result is seen by the sensors, and the cycle starts again."],
  "10.2.5":["The battery and cooling support all the other parts. They are not a step in the cycle, but every step uses them. When they reach their limit, the robot must slow down."]
 }};

const TICK={
 'Databricks':[],
 'Scale AI':[],
 'Elastic':[["ESTC", "stocks/estc"]],
 'Reddit':[["RDDT", "stocks/rddt"]],
 'Thomson Reuters':[["TRI", "stocks/tri"]],
 'Pure Storage':[["PSTG", "stocks/pstg"]],
 'Confluent':[["CFLT", "stocks/cflt"]],
 'Corning':[["GLW", "stocks/glw"]],
 'Ciena':[["CIEN", "stocks/cien"]],
 'Arista':[["ANET", "stocks/anet"]],
 'Nokia':[["HEL:NOKIA", "quote/hel/nokia"]],
 'Ericsson':[["STO:ERIC-B", "quote/sto/eric-b"]],
 'Cloudflare':[["NET", "stocks/net"]],
 'Coherent':[["COHR", "stocks/cohr"]],
 'GE Vernova':[['GEV','stocks/gev']],
 'Siemens Energy':[['ETR:ENR','quote/etr/enr']],
 'Schneider Electric':[['EPA:SU','quote/epa/su']],
 'Vertiv':[['VRT','stocks/vrt']],
 'Eaton':[['ETN','stocks/etn']],
 'Constellation Energy':[['CEG','stocks/ceg']],
 'Cleveland-Cliffs':[['CLF','stocks/clf']],
 'MP Materials':[['MP','stocks/mp']],
 'Lynas Rare Earths':[['ASX:LYC','quote/asx/lyc']],
 'Freeport-McMoRan':[['FCX','stocks/fcx']],
 'Aurubis':[['ETR:NDA','quote/etr/nda']],
 'Howmet Aerospace':[['HWM','stocks/hwm']],
 'Linde':[['LIN','stocks/lin']],
 'Wacker Chemie':[['ETR:WCH','quote/etr/wch']],
 'Sibelco and The Quartz Corp (private)':[],
 'ASML':[['ASML','stocks/asml']],
 'TSMC':[['TSM','stocks/tsm']],
 'Cadence Design Systems':[['CDNS','stocks/cdns']],
 'Synopsys':[['SNPS','stocks/snps']],
 'Applied Materials':[['AMAT','stocks/amat']],
 'Lam Research':[['LRCX','stocks/lrcx']],
 'KLA':[['KLAC','stocks/klac']],
 'ASE Technology':[['ASX','stocks/asx']],
 'NVIDIA':[['NVDA','stocks/nvda']],
 'Broadcom':[['AVGO','stocks/avgo']],
 'AMD':[['AMD','stocks/amd']],
 'SK hynix':[['KRX:000660','quote/krx/000660']],
 'Micron Technology':[['MU','stocks/mu']],
 'Marvell Technology':[['MRVL','stocks/mrvl']],
 'Arista Networks':[['ANET','stocks/anet']],
 'Alphabet':[['GOOGL','stocks/googl']],
 'Alphabet (Waymo)':[['GOOGL','stocks/googl']],
 'Microsoft':[['MSFT','stocks/msft']],
 'Amazon':[['AMZN','stocks/amzn']],
 'Meta Platforms':[['META','stocks/meta']],
 'Oracle':[['ORCL','stocks/orcl']],
 'CoreWeave':[['CRWV','stocks/crwv']],
 'Equinix':[['EQIX','stocks/eqix']],
 'Palantir':[['PLTR','stocks/pltr']],
 'CrowdStrike':[['CRWD','stocks/crwd']],
 'Palo Alto Networks':[['PANW','stocks/panw']],
 'Snowflake':[['SNOW','stocks/snow']],
 'Datadog':[['DDOG','stocks/ddog']],
 'ServiceNow':[['NOW','stocks/now']],
 'Salesforce':[['CRM','stocks/crm']],
 'Harmonic Drive Systems':[['TYO:6324','quote/tyo/6324']],
 'Nabtesco':[['TYO:6268','quote/tyo/6268']],
 'Sony':[['SONY','stocks/sony']],
 'Keyence':[['TYO:6861','quote/tyo/6861']],
 'Deere':[['DE','stocks/de']],
 'Tesla':[['TSLA','stocks/tsla']],
 'Hyundai (Boston Dynamics)':[['KRX:005380','quote/krx/005380']],
 'THK and Hiwin':[['TYO:6481','quote/tyo/6481'],['TPE:2049','quote/tpe/2049']],
 'THK, NSK, Hiwin':[['TYO:6481','quote/tyo/6481'],['TYO:6471','quote/tyo/6471'],['TPE:2049','quote/tpe/2049']],
 'Sanhua, Tuopu, Green Harmonic':[['SHE:002050','quote/she/002050'],['SHA:601689','quote/sha/601689']],
 'CATL, LG Energy, Panasonic':[['SHE:300750','quote/she/300750'],['KRX:373220','quote/krx/373220'],['TYO:6752','quote/tyo/6752']],
 'DeepSeek and Alibaba Qwen':[['BABA','stocks/baba']],
 'OpenAI (private)':[],'Anthropic':[["ANT", "stocks/ant"]],
 'Scale AI, Surge, Mercor (private)':[],
 'ABB':[["SWX:ABBN", "quote/swx/abbn"]],
 'Quanta Services':[["PWR", "stocks/pwr"]],
 'Shin-Etsu Chemical':[["TYO:4063", "quote/tyo/4063"]],
 'BHP':[["BHP", "stocks/bhp"]],
 'Rio Tinto':[["RIO", "stocks/rio"]],
 'Tokyo Electron':[["TYO:8035", "quote/tyo/8035"]],
 'Advantest':[["TYO:6857", "quote/tyo/6857"]],
 'Samsung Electronics':[["KRX:005930", "quote/krx/005930"]],
 'Foxconn':[["TPE:2317", "quote/tpe/2317"]],
 'Digital Realty':[["DLR", "stocks/dlr"]],
 'MongoDB':[["MDB", "stocks/mdb"]],
 'xAI':[["SPCX", "stocks/spcx"]],
 'SAP':[["SAP", "stocks/sap"]],
 'Cisco':[["CSCO", "stocks/csco"]],
 'Lumentum':[["LITE", "stocks/lite"]],
 'FANUC':[["TYO:6954", "quote/tyo/6954"]]
};

const SOURCES={
1:{lead:'Power, generation and electrical plant. The lead-time and interconnection figures are the least stable numbers in the report and change quarterly.',
 items:[
  ['US Energy Information Administration','Electricity generation, capacity additions and retirements; fuel prices','https://www.eia.gov/'],
  ['International Energy Agency','Data centre electricity demand projections and grid investment','https://www.iea.org/'],
  ['Lawrence Berkeley National Laboratory','United States data centre energy use reports','https://www.lbl.gov/'],
  ['North American Electric Reliability Corporation','Reliability assessments and load growth forecasts','https://www.nerc.com/'],
  ['Federal Energy Regulatory Commission','Interconnection queue policy and large-load interconnection dockets','https://www.ferc.gov/'],
  ['World Nuclear Association','Reactor status, SMR programmes and construction timelines','https://world-nuclear.org/'],
  ['Company disclosure — GE Vernova, Siemens Energy, Schneider, Eaton, Vertiv','Backlog, capacity, lead times and segment margins as reported','https://www.sec.gov/edgar/search/']]},
2:{lead:'Critical materials, refining capacity and export controls. Several figures here are third-party estimates in industries that researchers describe as extremely secretive — high-purity quartz volumes above all — and are presented to convey scale rather than precision.',
 items:[
  ['United States Geological Survey','Mineral commodity summaries: production, reserves and refining concentration','https://www.usgs.gov/centers/national-minerals-information-center'],
  ['International Energy Agency','Critical minerals outlook, refining concentration and the cost of control reimplementation','https://www.iea.org/'],
  ['International Copper Study Group','Refined copper balance, smelting capacity and treatment charges','https://icsg.org/'],
  ['Benchmark Mineral Intelligence','Rare earth, magnet and lithium pricing and capacity analysis','https://www.benchmarkminerals.com/'],
  ['Center for Strategic and International Studies','Analysis of the Chinese export control regime and its suspension','https://www.csis.org/'],
  ['Federal Register','Published text of United States export control rules and entity listings','https://www.federalregister.gov/'],
  ['Company disclosure — MP Materials, Lynas, Aurubis, Cleveland-Cliffs, Wacker','Capacity, offtake terms, treatment charges and qualification status','https://www.sec.gov/edgar/search/']]},
3:{lead:'The semiconductor equipment and materials base. Equipment share figures move with the shipment cycle; treat any single quarter with caution.',
 items:[
  ['SEMI','Wafer fab equipment billings, fab construction and materials market data','https://www.semi.org/'],
  ['TrendForce','Foundry revenue share, memory pricing and advanced packaging capacity','https://www.trendforce.com/'],
  ['United States Geological Survey','Mineral commodity summaries, including quartz, gallium and germanium','https://www.usgs.gov/centers/national-minerals-information-center'],
  ['Company disclosure — ASML, TSMC, Applied Materials, Lam, KLA','Bookings, systems shipped, capacity and capital intensity as reported','https://www.sec.gov/edgar/search/'],
  ['Reuters','Reporting on the Spruce Pine quartz district and the Hurricane Helene shutdown','https://www.reuters.com/']]},
4:{lead:'Accelerators, memory and networking. Accelerator share estimates vary widely by definition; the range is disclosed rather than averaged away.',
 items:[
  ['TrendForce','HBM supply share, DRAM and NAND pricing, CoWoS capacity allocation','https://www.trendforce.com/'],
  ['Dell\u2019Oro Group','Data centre switching, optics and network equipment share','https://www.delloro.com/'],
  ['Center for Strategic and International Studies','Analysis of semiconductor and critical mineral export controls','https://www.csis.org/'],
  ['Federal Register','The text of United States export control rules as published','https://www.federalregister.gov/'],
  ['Company disclosure — NVIDIA, AMD, Broadcom, Micron, Marvell, Arista','Segment revenue, gross margin, inventory and purchase commitments','https://www.sec.gov/edgar/search/']]},
5:{lead:'Data centre construction and economics. The 1 GW cost model is built bottom-up from the Epoch AI study; the depreciation debate is unresolved and is treated as such.',
 items:[
  ['Epoch AI','The gigawatt data centre cost study underlying the capital and TCO model','https://epoch.ai/'],
  ['Synergy Research Group','Cloud infrastructure market share and data centre capacity tracking','https://www.srgresearch.com/'],
  ['Uptime Institute','Outage data, PUE benchmarks and operational practice surveys','https://uptimeinstitute.com/'],
  ['Lawrence Berkeley National Laboratory','Data centre load, cooling and efficiency research','https://www.lbl.gov/'],
  ['Company disclosure — Alphabet, Microsoft, Amazon, Meta, Oracle, CoreWeave, Equinix','Capital expenditure, useful-life assumptions, lease and debt terms','https://www.sec.gov/edgar/search/']]},
6:{lead:'Data infrastructure, rights and annotation. The legal position is moving, so anything here about training rights is a snapshot rather than a settled fact.',
 items:[
  ['EU Artificial Intelligence Act','Training-data transparency and record-keeping obligations','https://artificialintelligenceact.eu/'],
  ['US Copyright Office','Registration guidance and reports on generative AI and training data','https://www.copyright.gov/'],
  ['NIST AI Risk Management Framework','Data governance, provenance and documentation practice','https://www.nist.gov/itl/ai-risk-management-framework'],
  ['Company disclosure — Snowflake, Elastic, Palantir, Pure Storage, Confluent, Reddit','Revenue, retention, licensing arrangements and customer concentration','https://www.sec.gov/edgar/search/'],
  ['Published cluster architectures','Storage throughput and data-pipeline design in large training systems','https://www.nist.gov/']]},
7:{lead:'Frontier models. This layer has the weakest public data in the report: capability rankings are contested, and no reliable market share series exists.',
 items:[
  ['Epoch AI','Training compute estimates, model release tracking and scaling analysis','https://epoch.ai/'],
  ['Stanford HAI AI Index','Annual measurement of capability, investment and deployment','https://hai.stanford.edu/ai-index'],
  ['LMArena','Community preference rankings across frontier models','https://lmarena.ai/'],
  ['Company and laboratory publications','Model cards, system cards and technical reports as published by each laboratory','https://epoch.ai/'],
  ['Kadoa — Anthropic prospectus figures','Revenue and operating result by quarter, 2025 and 2026','https://www.kadoa.com/companies/ipos/anthropic'],
  ['CNBC — SpaceX third quarter 2026','AI segment revenue and operating profit, October 2026','https://www.cnbc.com/2026/10/20/spacex-spcx-earnings-live-updates-q3-2026html.html']]},
8:{lead:'Enterprise software and security. Share figures here come from vendor-funded analyst research and should be read as positional rather than precise.',
 items:[
  ['Gartner','Enterprise software, security and IT services market sizing','https://www.gartner.com/'],
  ['International Data Corporation','Security, data platform and observability share estimates','https://www.idc.com/'],
  ['Canalys','Cybersecurity channel and vendor share tracking','https://www.canalys.com/'],
  ['Company disclosure — CrowdStrike, Palo Alto, Snowflake, Datadog, ServiceNow, Salesforce','ARR, net revenue retention, remaining performance obligations','https://www.sec.gov/edgar/search/']]},
9:{lead:'Connectivity, optical components and network infrastructure. Route and subsea figures are the most stable numbers in this layer; component pricing is the least.',
 items:[
  ['TeleGeography','Submarine cable systems, routes, capacity and ownership','https://www.telegeography.com/'],
  ['International Telecommunication Union','Network standards, spectrum and access statistics','https://www.itu.int/'],
  ['IEEE 802.3 Ethernet Working Group','Ethernet rate standards and the physical layers behind them','https://www.ieee802.org/3/'],
  ['3GPP','Mobile access specifications, including latency and reliability targets','https://www.3gpp.org/'],
  ['Company disclosure — Corning, Ciena, Arista, Nokia, Ericsson, Equinix, Coherent','Segment revenue, capacity, backlog and customer concentration','https://www.sec.gov/edgar/search/']]},
10:{lead:'Humanoids and precision components. The reducer capacity denominator behind the fiftyfold figure is a derivation, not a disclosed statistic, and is the number here most in need of independent verification.',
 items:[
  ['International Federation of Robotics','World robotics installation and stock statistics','https://ifr.org/'],
  ['Benchmark Mineral Intelligence','Rare earth and magnet pricing, capacity and supply chain analysis','https://www.benchmarkminerals.com/'],
  ['United States Geological Survey','Rare earth production, reserves and processing capacity','https://www.usgs.gov/centers/national-minerals-information-center'],
  ['Center for Strategic and International Studies','Analysis of Chinese rare earth and magnet export controls','https://www.csis.org/'],
  ['Federal Register','Published text of United States controls and entity listings','https://www.federalregister.gov/'],
  ['Company disclosure — Harmonic Drive Systems, Nabtesco, THK, Sony, Tesla','Order intake, segment share, capacity expansion and pricing commentary','https://www.sec.gov/edgar/search/'],
  ['International Federation of Robotics','Industrial and service robotics deployment statistics','https://ifr.org/'],
  ['California Department of Motor Vehicles','Autonomous vehicle disengagement and mileage reports','https://www.dmv.ca.gov/portal/vehicle-industry-services/autonomous-vehicles/'],
  ['Stanford HAI AI Index','Robotics, autonomy and real-world deployment measurement','https://hai.stanford.edu/ai-index'],
  ['Company disclosure — Alphabet, Tesla, Deere, Sony, Keyence','Fleet scale, autonomy revenue and sensor segment reporting','https://www.sec.gov/edgar/search/']
 ]},};

/* [display ticker, stockanalysis path, country]. Product and platform names
   resolve to the parent listing. Entities with no entry are private, generic,
   or not separately listed, and are shown without a link. */
const CT={
 'Microsoft Maia':['MSFT','stocks/msft','United States'],
 'Meta MTIA':['META','stocks/meta','United States'],
 'Tesla AI5':['TSLA','stocks/tsla','United States'],
 'BHP':['BHP','stocks/bhp','Australia'],
 'Rio Tinto':['RIO','stocks/rio','United Kingdom / Australia'],
 'Boliden':['STO:BOL','quote/sto/bol','Sweden'],
 'Aurubis':['ETR:NDA','quote/etr/nda','Germany'],
 'Wacker Chemie':['ETR:WCH','quote/etr/wch','Germany'],
 'Hemlock':[null,null,'United States'],
 'Tokuyama':['TYO:4043','quote/tyo/4043','Japan'],
 'OCI':['KRX:010060','quote/krx/010060','South Korea'],
 'Nippon Steel':['TYO:5401','quote/tyo/5401','Japan'],
 'POSCO':['PKX','stocks/pkx','South Korea'],
 'Precision Castparts':[null,null,'United States'],
 'Lynas Malaysia':['ASX:LYC','quote/asx/lyc','Australia'],
 'Transformer makers':[null,null,null],
 'Turbine OEMs':[null,null,null],
 'Wafer makers':[null,null,null],
 'Magnet motor makers':[null,null,null],
 'ABB':['SWX:ABBN','quote/swx/abbn','Switzerland'],
 'AMD':['AMD','stocks/amd','United States'],
 'ASE':['ASX','stocks/asx','Taiwan'],
 'ASML':['ASML','stocks/asml','Netherlands'],
 'Adobe':['ADBE','stocks/adbe','United States'],
 'Air Liquide':['EPA:AI','quote/epa/ai','France'],
 'Ajinomoto':['TYO:2802','quote/tyo/2802','Japan'],
 'Alfa Laval':['STO:ALFA','quote/sto/alfa','Sweden'],
 'Alibaba Qwen':['BABA','stocks/baba','China'],
 'Amazon':['AMZN','stocks/amzn','United States'],
 'AWS':['AMZN','stocks/amzn','United States'],
 'AWS Trainium':['AMZN','stocks/amzn','United States'],
 'Ambarella':['AMBA','stocks/amba','United States'],
 'Amkor':['AMKR','stocks/amkr','United States'],
 'Amphenol':['APH','stocks/aph','United States'],
 'Applied Materials':['AMAT','stocks/amat','United States'],
 'Arista':['ANET','stocks/anet','United States'],
 'Arm':['ARM','stocks/arm','United Kingdom'],
 'Astera Labs':['ALAB','stocks/alab','United States'],
 'Azure':['MSFT','stocks/msft','United States'],
 'BMW':['ETR:BMW','quote/etr/bmw','Germany'],
 'Boston Dynamics':['KRX:005380','quote/krx/005380','South Korea'],
 'Broadcom':['AVGO','stocks/avgo','United States'],
 'Cadence':['CDNS','stocks/cdns','United States'],
 'Cameco':['CCJ','stocks/ccj','Canada'],
 'Carpenter Technology':['CRS','stocks/crs','United States'],
 'Caterpillar':['CAT','stocks/cat','United States'],
 'Cleveland-Cliffs':['CLF','stocks/clf','United States'],
 'Coherent':['COHR','stocks/cohr','United States'],
 'Confluent':['CFLT','stocks/cflt','United States'],
 'Constellation':['CEG','stocks/ceg','United States'],
 'Copilot':['MSFT','stocks/msft','United States'],
 'CoreWeave':['CRWV','stocks/crwv','United States'],
 'Corning':['GLW','stocks/glw','United States'],
 'Credo':['CRDO','stocks/crdo','United States'],
 'CrowdStrike':['CRWD','stocks/crwd','United States'],
 'Cummins':['CMI','stocks/cmi','United States'],
 'Datadog':['DDOG','stocks/ddog','United States'],
 'Deere':['DE','stocks/de','United States'],
 'Dell':['DELL','stocks/dell','United States'],
 'Digital Realty':['DLR','stocks/dlr','United States'],
 'Dynatrace':['DT','stocks/dt','United States'],
 'Eaton':['ETN','stocks/etn','Ireland / United States'],
 'Equinix':['EQIX','stocks/eqix','United States'],
 'Fabrinet':['FN','stocks/fn','Thailand / United States'],
 'Foxconn':['TPE:2317','quote/tpe/2317','Taiwan'],
 'Freeport-McMoRan':['FCX','stocks/fcx','United States'],
 'GE Vernova':['GEV','stocks/gev','United States'],
 'Gemini':['GOOGL','stocks/googl','United States'],
 'GlobalFoundries':['GFS','stocks/gfs','United States'],
 'Google':['GOOGL','stocks/googl','United States'],
 'Google Cloud':['GOOGL','stocks/googl','United States'],
 'Google DeepMind':['GOOGL','stocks/googl','United States'],
 'Google TPU':['GOOGL','stocks/googl','United States'],
 'HPE':['HPE','stocks/hpe','United States'],
 'Harmonic Drive Systems':['TYO:6324','quote/tyo/6324','Japan'],
 'Hitachi Energy':['TYO:6501','quote/tyo/6501','Japan'],
 'Hiwin':['TPE:2049','quote/tpe/2049','Taiwan'],
 'Howmet':['HWM','stocks/hwm','United States'],
 'Hyundai Mobis':['KRX:012330','quote/krx/012330','South Korea'],
 'Ibiden':['TYO:4062','quote/tyo/4062','Japan'],
 'Intel Foundry':['INTC','stocks/intc','United States'],
 'Intuit':['INTU','stocks/intu','United States'],
 'KLA':['KLAC','stocks/klac','United States'],
 'Kazatomprom':['LON:KAP','quote/lon/kap','Kazakhstan'],
 'Keyence':['TYO:6861','quote/tyo/6861','Japan'],
 'Lam Research':['LRCX','stocks/lrcx','United States'],
 'Linde':['LIN','stocks/lin','United Kingdom / United States'],
 'Lumentum':['LITE','stocks/lite','United States'],
 'Lynas':['ASX:LYC','quote/asx/lyc','Australia'],
 'MP Materials':['MP','stocks/mp','United States'],
 'MYR Group':['MYRG','stocks/myrg','United States'],
 'Marvell':['MRVL','stocks/mrvl','United States'],
 'Meta':['META','stocks/meta','United States'],
 'Micron':['MU','stocks/mu','United States'],
 'Microsoft':['MSFT','stocks/msft','United States'],
 'Microsoft Entra':['MSFT','stocks/msft','United States'],
 'Mitsubishi Heavy':['TYO:7011','quote/tyo/7011','Japan'],
 'MongoDB':['MDB','stocks/mdb','United States'],
 'Motivair (Schneider)':['EPA:SU','quote/epa/su','France'],
 'NSK':['TYO:6471','quote/tyo/6471','Japan'],
 'NVIDIA':['NVDA','stocks/nvda','United States'],
 'NVIDIA Jetson':['NVDA','stocks/nvda','United States'],
 'NVIDIA NVLink':['NVDA','stocks/nvda','United States'],
 'Nabtesco':['TYO:6268','quote/tyo/6268','Japan'],
 'NextEra':['NEE','stocks/nee','United States'],
 'Nidec':['TYO:6594','quote/tyo/6594','Japan'],
 'Okta':['OKTA','stocks/okta','United States'],
 'Oracle':['ORCL','stocks/orcl','United States'],
 'Palo Alto Networks':['PANW','stocks/panw','United States'],
 'Prysmian':['BIT:PRY','quote/bit/pry','Italy'],
 'Qualcomm':['QCOM','stocks/qcom','United States'],
 'Quanta':['TPE:2382','quote/tpe/2382','Taiwan'],
 'Quanta Services':['PWR','stocks/pwr','United States'],
 'Regal Rexnord':['RRX','stocks/rrx','United States'],
 'Renishaw':['LON:RSW','quote/lon/rsw','United Kingdom'],
 'SAP':['SAP','stocks/sap','Germany'],
 'SK hynix':['KRX:000660','quote/krx/000660','South Korea'],
 'STMicroelectronics':['STM','stocks/stm','Switzerland / Netherlands'],
 'SUMCO':['TYO:3436','quote/tyo/3436','Japan'],
 'Salesforce':['CRM','stocks/crm','United States'],
 'Samsung':['KRX:005930','quote/krx/005930','South Korea'],
 'Samsung Foundry':['KRX:005930','quote/krx/005930','South Korea'],
 'Schneider':['EPA:SU','quote/epa/su','France'],
 'Schneider Electric':['EPA:SU','quote/epa/su','France'],
 'ServiceNow':['NOW','stocks/now','United States'],
 'Shin-Etsu':['TYO:4063','quote/tyo/4063','Japan'],
 'Shinko':[null,null,'Japan'],
 'Siemens':['ETR:SIE','quote/etr/sie','Germany'],
 'Siemens EDA':['ETR:SIE','quote/etr/sie','Germany'],
 'Siemens Energy':['ETR:ENR','quote/etr/enr','Germany'],
 'Snowflake':['SNOW','stocks/snow','United States'],
 'Solvay':['EBR:SOLB','quote/ebr/solb','Belgium'],
 'Sony':['SONY','stocks/sony','Japan'],
 'Splunk (Cisco)':['CSCO','stocks/csco','United States'],
 'Supermicro':['SMCI','stocks/smci','United States'],
 'Symbotic':['SYM','stocks/sym','United States'],
 'Synopsys':['SNPS','stocks/snps','United States'],
 'THK':['TYO:6481','quote/tyo/6481','Japan'],
 'TSMC':['TSM','stocks/tsm','Taiwan'],
 'TSMC CoWoS':['TSM','stocks/tsm','Taiwan'],
 'Talen':['TLN','stocks/tln','United States'],
 'Tesla':['TSLA','stocks/tsla','United States'],
 'Tesla FSD silicon':['TSLA','stocks/tsla','United States'],
 'Tokyo Electron':['TYO:8035','quote/tyo/8035','Japan'],
 'Unimicron':['TPE:3037','quote/tpe/3037','Taiwan'],
 'Vertiv':['VRT','stocks/vrt','United States'],
 'Vistra':['VST','stocks/vst','United States'],
 'Waymo':['GOOGL','stocks/googl','United States'],
 'Wistron':['TPE:3231','quote/tpe/3231','Taiwan'],
 'Zscaler':['ZS','stocks/zs','United States'],
 'ams OSRAM':['SWX:AMS','quote/swx/ams','Austria / Switzerland'],
 'ChatGPT':[null,null,'United States'],
 'Claude':['ANT','stocks/ant','United States'],
 'OpenAI':[null,null,'United States'],
 'Anthropic':['ANT','stocks/ant','United States'],
 'DeepSeek':[null,null,'China'],
 'Mistral':[null,null,'France'],
 'xAI':['SPCX','stocks/spcx','United States'],
 'Databricks':[null,null,'United States'],
 'Scale AI':[null,null,'United States'],
 'Surge':[null,null,'United States'],
 'Mercor':[null,null,'United States'],
 'Figure':[null,null,'United States'],
 'Apptronik':[null,null,'United States'],
 'Agility':['AGLT','stocks/aglt','United States'],
 'Unitree':['SHA:688836','quote/sha/688836','China'],
 'AgiBot':[null,null,'China'],
 'UBTech':['HKG:9880','quote/hkg/9880','China'],
 'JL MAG':['SHE:300748','quote/she/300748','China'],
 'Sanhua':['SHE:002050','quote/she/002050','China'],
 'Tuopu':[null,null,'China'],
 'Green Harmonic':[null,null,'China'],
 'Leader Drive':['SHA:688017','quote/sha/688017','China'],
 'China separation capacity':[null,null,'China'],
 'InnoLight':['SHE:300308','quote/she/300308','China'],
 'Neo Performance':['TSX:NEO','quote/tsx/NEO','Canada'],
 'Zeiss SMT':[null,null,'Germany'],
 'Bosch':[null,null,'Germany'],
 'Sibelco':[null,null,'Belgium'],
 'The Quartz Corp':[null,null,'Norway / United States'],
 'JSR':[null,null,'Japan'],
 'AT&S':['VIE:ATS','quote/vie/ATS','Austria'],
 'ATI Industrial':[null,null,'United States'],
 'Boyd':[null,null,'United States'],
 'LiquidStack':[null,null,'United States'],
 'Hailo':[null,null,'Israel'],
 'Turner':[null,null,'United States'],
 'DPR':[null,null,'United States'],
 'Mortenson':[null,null,'United States'],
 'Clayco':[null,null,'United States'],
 'Rosendin':[null,null,'United States'],
 'Utilities':[null,null,null],'Hyperscalers':[null,null,null],'Neoclouds':[null,null,null],
 'Model labs':[null,null,null],'Enterprises':[null,null,null],'Governments':[null,null,null],
 'Frontier labs':[null,null,null],'Layer 7':[null,null,null],'Open weights':[null,null,null],
 'Enterprise APIs':[null,null,null],'Licensed corpora':[null,null,null],
 'Synthetic generation':[null,null,null],'On-robot selection':[null,null,null],
 'Sovereign programmes':[null,null,null],'Logistics operators':[null,null,null],
 'Maintenance depots':[null,null,null],'LangChain':[null,null,'United States'],
 'Temporal':[null,null,'United States'],'Grafana':[null,null,'United States'],
 'Together':[null,null,'United States'],'Fireworks':[null,null,'United States'],
 'Baseten':[null,null,'United States'],
 "Fluence":["FLNC","stocks/flnc","United States"],
 "Infineon":["ETR:IFX","quote/etr/ifx","Germany"],
 "Monolithic Power":["MPWR","stocks/mpwr","United States"],
 "Vicor":["VICR","stocks/vicr","United States"],
 "CATL":["SHE:300750","quote/she/300750","China"],
 "LG Energy Solution":["KRX:373220","quote/krx/373220","South Korea"],
 "Intel":["INTC","stocks/intc","United States"],
 "Seagate":["STX","stocks/stx","United States"],
 "Western Digital":["WDC","stocks/wdc","United States"],
 "Kioxia":["TYO:285A","quote/tyo/285a","Japan"],
 "Cisco":["CSCO","stocks/csco","United States"],
 "Nokia":["HEL:NOKIA","quote/hel/nokia","Finland"],
 "Ericsson":["STO:ERIC-B","quote/sto/eric-b","Sweden"],
 "Ciena":["CIEN","stocks/cien","United States"],
 "Fujikura":["TYO:5803","quote/tyo/5803","Japan"],
 "Sumitomo Electric":["TYO:5802","quote/tyo/5802","Japan"],
 "NEC":["TYO:6701","quote/tyo/6701","Japan"],
 "Lumen":["LUMN","stocks/lumn","United States"],
 "Cloudflare":["NET","stocks/net","United States"],
 "Akamai":["AKAM","stocks/akam","United States"],
 "AT&T":["T","stocks/t","United States"],
 "Verizon":["VZ","stocks/vz","United States"],
 "Deutsche Telekom":["ETR:DTE","quote/etr/dte","Germany"],
 "Starlink":["SPCX","stocks/spcx","United States"],
 "Zayo":[null,null,"United States"],
 "SubCom":[null,null,"United States"],
 "Huawei":[null,null,"China"],
 "Elastic":["ESTC","stocks/estc","United States"],
 "Palantir":["PLTR","stocks/pltr","United States"],
 "Pure Storage":["PSTG","stocks/pstg","United States"],
 "NetApp":["NTAP","stocks/ntap","United States"],
 "VAST Data":[null,null,"United States / Israel"],
 "Fivetran":[null,null,"United States"],
 "Reddit":["RDDT","stocks/rddt","United States"],
 "Shutterstock":["SSTK","stocks/sstk","United States"],
 "Thomson Reuters":["TRI","stocks/tri","Canada"],
 "Appen":["ASX:APX","quote/asx/apx","Australia"],
 "Pinecone":[null,null,"United States"],
 "Collibra":[null,null,"Belgium"],
 'Doosan Enerbility':["KRX:034020", "quote/krx/034020", "South Korea"],
 'Lite-On':["TPE:2301", "quote/tpe/2301", "Taiwan"],
 'Asia Vital Components':["TPE:3017", "quote/tpe/3017", "Taiwan"],
 'Rolls-Royce Power Systems':["LON:RR", "quote/lon/rr", "United Kingdom"],
 'Hitachi High-Tech':["TYO:6501", "quote/tyo/6501", "Japan"],
 'Atlas Copco':["STO:ATCO.A", "quote/sto/atco.a", "Sweden"],
 'Ebara':["TYO:6361", "quote/tyo/6361", "Japan"],
 'Kurita Water':["TYO:6370", "quote/tyo/6370", "Japan"],
 'Exyte':[null, null, "Germany"],
 'Samsung Electro-Mechanics':["KRX:009150", "quote/krx/009150", "South Korea"],
 'Blackstone':["BX", "stocks/bx", "United States"],
 'Brookfield':["BAM", "stocks/bam", "Canada"],
 'Blue Owl':["OWL", "stocks/owl", "United States"],
 'Alcatel Submarine Networks':[null, null, "France"],
 'Samsung Electronics':["KRX:005930", "quote/krx/005930", "South Korea"],
 'Shin-Etsu Chemical':["TYO:4063", "quote/tyo/4063", "Japan"],
 'SpaceX':['SPCX','stocks/spcx','United States'], 'Starlink':['SPCX','stocks/spcx','United States'],
 'Cerebras':['CBRS','stocks/cbrs','United States'], 'Agility Robotics':['AGLT','stocks/aglt','United States'],
};

/* BEGIN generated-company-data — built by brand/build-companies.py, do not edit here */
/* The wider market map, read from the company value-chain database and
   mapped onto this report's own stages by brand/stage_map.py. Curated
   entries in CHAIN are shown first; these follow, so the chain keeps its
   argument and still names the field. Companies without a logo in
   assets/logos show a blank plate — see brand/README.md. */
const MARKET_MAP={"L1.0.0": ["BWX Technologies", "Cameco", "Centrus Energy", "Kazatomprom", "Orano", "Urenco", "Westinghouse"], "L1.0.1": ["AES", "BWX Technologies", "Ballard Power", "Bloom Energy", "Brookfield Renewable", "Canadian Solar", "Caterpillar", "Commonwealth Fusion Systems", "Constellation Energy", "Cummins", "Duke Energy", "EDF", "EDF Renewables", "Enel", "Engie", "Enphase", "Entergy", "First Solar", "FuelCell Energy", "GE Vernova", "General Fusion", "Helion", "Huawei Digital Power", "INNIO Group", "Iberdrola", "Invenergy", "JinkoSolar", "LONGi Green Energy", "Lightsource bp", "Mitsubishi Heavy Industries", "Nano Nuclear Energy", "NextEra Energy", "NuScale Power", "Oklo", "Ontario Power Generation", "PSEG", "Plug Power", "RWE", "Rolls-Royce", "Rolls-Royce Power Systems", "SMA Solar", "Siemens Energy", "SolarEdge", "Southern Company", "Sungrow", "Talen Energy", "TerraPower", "Trina Solar", "Vistra", "Wärtsilä", "X-energy", "Ørsted"], "L1.0.2": ["BYD", "CATL", "ESS Tech", "Energy Vault", "Eos Energy", "Fluence", "Form Energy", "LG Energy Solution", "Lyten", "Panasonic Holdings", "Powin", "Redwood Materials", "Samsung SDI", "Tesla"], "L1.0.4": ["American Electric Power", "Dominion Energy", "Edison International", "Eversource", "Exelon", "National Grid", "PG&E", "RTE", "Swissgrid", "TenneT", "Xcel Energy"], "L1.0.6": ["Bechtel", "Black & Veatch", "Burns & McDonnell", "Cupertino Electric", "EMCOR", "Fluor", "Jacobs Solutions", "MYR Group", "MasTec", "Quanta Services"], "L1.1.1": ["ABB", "Eaton", "Fuji Electric", "GE Vernova", "HD Hyundai Electric", "Hellenic Cables", "Hitachi Energy", "Hyosung Heavy Industries", "LS Cable via LS Corp", "LS Electric", "Mitsubishi Electric", "NKT", "Nexans", "Prolec GE", "Prysmian", "SGB-SMIT", "Schneider Electric", "Siemens Energy", "Southwire", "Sumitomo Electric"], "L1.1.3": ["ABB", "Eaton", "Hubbell", "Legrand", "Powell Industries", "Rittal", "Schneider Electric", "Socomec", "Vertiv", "nVent"], "L1.2.0": ["Boyd", "Carrier", "CoolIT Systems", "Daikin", "Delta Electronics", "Green Revolution Cooling", "Johnson Controls", "LiquidStack", "Modine", "Munters", "Schneider Electric", "Submer", "Trane Technologies", "Vertiv"], "L10.0.0": ["Harmonic Drive Systems", "NSK", "Nabtesco", "SKF", "Schaeffler", "THK", "Timken"], "L10.0.1": ["ABB", "Bosch Rexroth", "FAULHABER", "Kollmorgen", "Moog", "Nidec", "Parker-Hannifin", "SMC", "Yaskawa", "maxon"], "L10.0.3": ["ATI Industrial Automation", "Analog Devices", "Basler", "Cognex", "GelSight", "Hesai", "Infineon", "Innoviz", "Keyence", "Lumotive", "NXP", "Orbbec", "Ouster", "Prophesee", "Robert Bosch", "RoboSense", "SICK", "STMicroelectronics", "Sensata", "Sony", "TDK", "TE Connectivity", "Teledyne", "XELA Robotics", "onsemi"], "L10.0.4": ["AMD", "Ambarella", "Axelera AI", "Hailo", "Intel", "Kinara assets", "NVIDIA", "NXP", "Qualcomm", "Renesas", "SiMa.ai", "Texas Instruments"], "L10.0.5": ["BYD", "CATL", "Factorial Energy", "Infineon", "LG Energy Solution", "Panasonic", "ProLogium", "STMicro", "Samsung SDI", "StoreDot", "onsemi"], "L10.1.1": ["1X", "ABB", "AeroVironment", "Agility Robotics", "Anduril", "Apptronik", "Archer Aviation", "Aurora Innovation", "Baidu", "Boston Dynamics", "Comau", "DJI", "Denso", "EHang", "EngineAI", "FANUC", "Figure AI", "Fourier Intelligence", "Joby Aviation", "KUKA", "Kawasaki Heavy", "Kratos", "May Mobility", "Mitsubishi Electric", "Mobileye", "Motional", "NEURA Robotics", "Nuro", "Omron", "PAL Robotics", "Pony AI", "Rainbow Robotics", "Sanctuary AI", "Shield AI", "Skydio", "Stäubli", "Teradyne", "Tesla", "UBTECH Robotics", "Unitree", "Universal Robots and MiR", "Waabi", "Waymo", "Wayve", "WeRide", "Wing", "XPeng", "Xiaomi", "Yaskawa", "Zipline", "Zoox"], "L10.1.4": ["Applied Intuition", "Dassault Systèmes", "Intrinsic", "NVIDIA", "PTC", "Parallel Domain", "PhysicsX", "Siemens", "Synopsys", "Unity"], "L10.1.7": ["Addverb", "AutoStore", "Exotec", "Geek+", "GreyOrange", "Hai Robotics", "Locus Robotics", "Ocado", "SEER Robotics", "Seegrid", "Symbotic", "Zebra Technologies"], "L10.1.8": ["ABB", "FANUC", "Formic", "Freedom Robotics", "InOrbit", "RobCo", "Symbotic", "Teradyne", "Zebra"], "L2.0.2": ["Albemarle", "Anglo American", "BHP", "CMOC", "Eurasian Resources Group", "Ganfeng Lithium", "Glencore", "Huayou Cobalt", "IGO", "Lithium Americas", "Mineral Resources", "Nickel Industries", "Pilbara Minerals", "Rio Tinto", "SQM", "Tianqi Lithium", "Tsingshan Holding", "Vale", "Zijin Mining"], "L2.0.4": ["Alcoa", "Antofagasta", "Aurubis", "Boliden", "Century Aluminum", "Chalco", "China Northern Rare Earth", "Codelco", "Emirates Global Aluminium", "Energy Fuels", "Freeport-McMoRan", "Iluka Resources", "Jiangxi Copper", "KGHM", "Lynas Rare Earths", "MP Materials", "Norsk Hydro", "Rusal", "South32", "Southern Copper"], "L2.0.5": ["Air Liquide", "Air Products", "Brewer Science", "Daqo New Energy", "DuPont", "Entegris", "Ferroglobe", "Fujifilm", "Hemlock Semiconductor", "JSR", "Linde", "Merck KGaA", "OCI Holdings", "Qatar Solar Technologies", "Resonac", "Solvay", "Taiyo Nippon Sanso via Nippon Sanso", "Tokyo Ohka Kogyo", "Tongwei", "Wacker Chemie"], "L2.0.6": ["AGC", "ATI", "Arnold Magnetic Technologies", "Carpenter Technology", "Coherent", "CoorsTek", "Corning", "GlobalWafers", "Heraeus", "JL MAG Rare-Earth", "Kyocera", "Materion", "Morgan Advanced Materials", "Plansee Group", "Proterial", "SK Siltron", "SUMCO", "Saint-Gobain", "Shin-Etsu Chemical", "Siltronic", "Soitec", "TDK", "Umicore", "VACUUMSCHMELZE"], "L2.0.7": ["ArcelorMittal", "Cleveland-Cliffs", "JFE Holdings", "Nippon Steel", "Nucor", "POSCO Holdings", "Steel Dynamics", "voestalpine"], "L2.0.9": ["Ascend Elements", "Aurubis", "Boliden", "Cirba Solutions", "Li-Cycle", "Redwood Materials", "Umicore"], "L3.0.0": ["Alphawave Semi assets where integrated", "Arm", "Cadence", "Imagination Technologies", "RISC-V International", "Rambus", "SiFive", "Synopsys"], "L3.0.1": ["Cadence", "Keysight  in electronic design/test", "Siemens", "Siemens EDA", "Synopsys"], "L3.0.5": ["Dai Nippon Printing", "HOYA", "Photronics", "TOPPAN Holdings"], "L3.1.1": ["ASML", "Canon", "Carl Zeiss SMT", "Nikon"], "L3.1.2": ["ASM International", "Applied Materials", "Axcelis", "Hitachi High-Tech", "Kokusai Electric", "Lam Research", "SCREEN Holdings", "Tokyo Electron", "Veeco"], "L3.1.3": ["Camtek", "Hitachi", "KLA", "Lasertec", "Nova", "Onto Innovation"], "L3.2.0": ["DB HiTek", "GlobalFoundries", "Hua Hong Semiconductor", "Intel", "Rapidus", "SMIC", "Samsung Electronics", "TSMC", "Tower Semiconductor", "UMC"], "L3.2.1": ["CXMT", "Kioxia Holdings", "Micron", "Nanya Technology", "SK hynix", "Samsung Electronics", "Winbond", "YMTC"], "L3.2.4": ["ASE Technology", "ASMPT", "Amkor", "Applied Materials", "BE Semiconductor", "ChipMOS", "DISCO", "EV Group", "Hana Micron", "JCET", "KYEC", "Kulicke & Soffa", "Powertech Technology", "SUSS MicroTec", "Tongfu Microelectronics", "Unisem"], "L3.2.5": ["Advantest", "Chroma ATE", "Cohu", "FormFactor", "Keysight", "Teradyne"], "L3.2.6": ["Arrow Electronics", "Avnet", "Macnica Holdings", "WPG Holdings", "WT Microelectronics"], "L4.0.0": ["AMD", "Alibaba", "Alibaba T-Head", "Alphabet", "Amazon", "Ampere Computing", "Apple", "Arm", "Baidu", "Biren Technology", "ByteDance", "Cambricon", "Cerebras", "Enflame", "FuriosaAI", "Graphcore", "Groq", "Huawei", "Huawei Ascend", "IBM", "Intel", "Meta", "Microsoft", "Moore Threads", "NVIDIA", "Qualcomm", "Rebellions", "SambaNova", "SiFive", "Tenstorrent", "d-Matrix"], "L4.0.1": ["Kioxia", "Micron", "SK hynix", "SK hynix/Solidigm", "Samsung", "Samsung Electronics", "Sandisk", "Seagate", "Solidigm", "Western Digital"], "L4.0.2": ["AMD", "Astera Labs", "Broadcom", "Cornelis Networks", "Credo Technology", "Enfabrica", "Intel", "MACOM", "Marvell", "NVIDIA", "Semtech", "Xsight Labs"], "L4.0.3": ["Boyd", "CoolIT Systems", "Delta Electronics", "Eaton", "LiquidStack", "Modine", "Schneider Electric", "Vertiv", "nVent"], "L4.0.4": ["Celestica", "Fabrinet", "Flex", "Hon Hai/Foxconn", "Inventec", "Jabil", "Pegatron", "Quanta Computer", "Wistron", "Wiwynn"], "L4.1.1": ["DDN", "Dell Technologies", "Hewlett Packard Enterprise", "IBM", "Lenovo", "NetApp", "Pure Storage", "Super Micro Computer", "VAST Data", "WEKA"], "L4.1.3": ["Arista Networks", "Cisco", "DriveNets", "Extreme Networks", "HPE", "NVIDIA", "Nokia"], "L4.1.5": ["Dell", "Eviden via Atos", "HPE", "Lenovo", "NVIDIA", "Penguin Solutions", "Supermicro"], "L5.0.10": ["Bureau Veritas", "Intertek", "SGS", "Uptime Institute"], "L5.0.11": ["CBRE", "Cushman & Wakefield", "Digital Realty", "Equinix", "JLL"], "L5.0.2": ["American Tower", "Digital Realty", "Edged Energy", "Equinix", "PowerHouse Data Centers", "Prologis  where relevant", "Quantum Loophole", "Related Digital", "Rowan Digital Infrastructure", "Tract"], "L5.0.6": ["AECOM", "Arup", "Black & Veatch", "Burns & McDonnell", "Corgan", "Gensler", "Jacobs", "WSP Global"], "L5.0.7": ["Bechtel", "Comfort Systems USA", "DPR Construction", "EMCOR", "Fluor", "HITT", "Holder Construction", "Mortenson", "Skanska", "Sterling Infrastructure", "Suffolk", "Turner"], "L5.0.8": ["Bloom Energy", "Boyd", "Carrier", "Caterpillar", "Comfort Systems", "CoolIT", "Cummins", "Cupertino Electric", "Daikin", "EMCOR", "Eaton", "Faith Technologies", "GE Vernova", "GRC", "INNIO", "Johnson Controls", "LiquidStack", "MYR Group", "MasTec", "Modine", "Munters", "Quanta Services", "Rolls-Royce Power Systems", "Rosendin", "Schneider", "Schneider Electric", "Submer", "Trane", "Vertiv"], "L5.1.0": ["Alibaba", "Alphabet", "Amazon", "Baidu", "ByteDance", "Huawei Cloud", "Meta", "Microsoft", "Oracle", "Tencent"], "L5.1.2": ["Aligned Data Centers", "Compass Datacenters", "CyrusOne", "Digital Realty", "EdgeConneX", "Equinix", "GDS Holdings", "Iron Mountain", "Keppel DC REIT", "NEXTDC", "QTS", "STACK Infrastructure", "VNET", "Vantage Data Centers", "Yondr"], "L5.1.3": ["Applied Digital", "CoreWeave", "Crusoe", "Fluidstack", "Hut 8", "IREN", "Lambda", "Nebius", "Northern Data", "TeraWulf", "Together AI", "Vultr"], "L6.0.0": ["Getty Images", "News Corp", "RELX", "Reddit", "Shutterstock", "Thomson Reuters", "Wiley"], "L6.0.2": ["Airbyte", "Alphabet", "Amazon", "Confluent", "Fivetran", "IBM", "Informatica within Salesforce", "Materialize", "Matillion", "Microsoft", "Palantir", "Redpanda", "Rivery", "Salesforce", "dbt Labs"], "L6.0.3": ["Alphabet", "Amazon", "Cockroach Labs", "Couchbase", "Databricks", "IBM", "Microsoft", "MongoDB", "Neo4j", "Oracle", "Redis", "SAP", "SingleStore", "Snowflake", "Teradata"], "L6.0.5": ["Appen", "Labelbox", "Sama", "Scale AI", "Snorkel AI", "Surge AI", "TELUS Digital", "Toloka"], "L6.0.6": ["Alation", "Atlan", "BigID", "Collibra", "IBM", "Microsoft", "Oracle", "SAP", "Salesforce", "data.world"], "L6.0.7": ["Dassault Systèmes", "Gretel", "Mostly AI", "NVIDIA", "Palantir", "Parallel Domain", "Siemens", "Synthesis AI", "Unity"], "L6.0.8": ["Alphabet", "Amazon", "Chroma", "Elastic", "Microsoft", "MongoDB", "Oracle", "Pinecone", "Qdrant", "Weaviate", "Zilliz"], "L6.0.9": ["Acceldata", "Bigeye", "Cribl", "Datadog", "Dynatrace", "Elastic", "Monte Carlo", "New Relic assets within Francisco Partners/TPG"], "L6.1.2": ["Alphabet", "Coveo", "Elastic", "Glean", "Hebbia", "Microsoft", "ServiceNow", "Sinequa"], "L7.0.1": ["Alphabet", "Amazon", "Anyscale", "Databricks/Mosaic AI", "Microsoft", "NVIDIA", "Oracle", "Together AI"], "L7.0.3": ["AI21 Labs", "Abridge", "Adobe", "Aleph Alpha", "Alibaba", "Alphabet", "Amazon", "Anthropic", "Baidu", "Cohere", "DeepSeek", "Glean", "Harvey", "Hippocratic AI", "Intuit", "Meta", "Microsoft", "MiniMax", "Mistral AI", "Moonshot AI", "OpenAI", "Palantir", "PhysicsX", "Poolside", "RELX", "Reka AI", "Tencent", "Thomson Reuters", "Writer", "Zhipu AI", "xAI"], "L7.0.4": ["Anthropic", "Appen", "OpenAI", "Scale AI", "Snorkel AI", "Surge AI", "TELUS Digital"], "L7.0.5": ["Alphabet", "Arize AI", "Arthur AI", "Fiddler AI", "Galileo", "Giskard", "IBM", "Microsoft", "Palantir", "Patronus AI", "Scale AI"], "L7.0.6": ["AMD", "Arm", "Deci assets", "Intel", "Modular", "NVIDIA", "Neural Magic assets within Red Hat/IBM", "OctoAI assets", "Qualcomm"], "L7.0.7": ["Alphabet", "Amazon", "Baseten", "BentoML", "Cerebras", "Cloudflare", "CoreWeave", "Fireworks AI", "Groq", "Microsoft", "Modal", "NVIDIA", "Replicate", "Together AI"], "L7.0.8": ["Arize AI", "Datadog", "Dynatrace", "Humanloop", "IBM", "LangSmith", "MLflow within Databricks", "Microsoft", "Snowflake", "Weights & Biases", "WhyLabs"], "L7.0.9": ["Alibaba", "Alphabet", "EleutherAI", "Hugging Face", "Meta", "Mistral AI", "Stability AI"], "L8.0.0": ["Alphabet", "Amazon", "Cloudflare", "LiteLLM", "Martian", "Microsoft", "Not Diamond", "OpenRouter", "Portkey"], "L8.0.3": ["Alphabet", "CrewAI", "Dagster", "LangChain", "LlamaIndex", "Microsoft", "Prefect", "Temporal"], "L8.0.6": ["Adobe", "Aisera", "Alphabet", "Amazon", "Anthropic", "Anysphere/Cursor", "Atlassian", "Codeium/Windsurf assets", "Cognition", "DocuSign", "Dust", "GitHub", "GitLab", "Glean", "Harvey", "Hebbia", "IBM", "Intuit", "Kore.ai", "Lindy", "Magic", "Microsoft", "Moveworks", "OpenAI", "Oracle", "Palantir", "Poolside", "RELX", "Replit", "SAP", "Salesforce", "ServiceNow", "Sierra", "Thomson Reuters", "Writer", "Zoom"], "L8.0.7": ["Appian", "Automation Anywhere", "Boomi", "Celonis", "FortressIQ assets", "Make", "Microsoft", "Pegasystems", "SAP", "Salesforce", "ServiceNow", "Soroco", "Tray.ai", "UiPath", "Workato", "Zapier", "n8n"], "L8.1.0": ["Aembit", "Beyond Identity", "Broadcom", "Cisco", "CyberArk", "Microsoft", "Okta", "SPIFFE/SPIRE", "Teleport"], "L8.1.1": ["Alphabet", "Aqua Security", "Armis", "BigID", "Binarly", "Broadcom", "CalypsoAI", "CalypsoAI within F5", "Check Point", "Cisco", "Claroty", "Cloudflare", "CrowdStrike", "Cyera", "Dragos", "Eclypsium", "Exein", "F5", "Finite State", "Fortinet", "HiddenLayer", "Honeywell", "IBM", "Immuta", "Infineon", "Lacework assets", "Lakera", "Lakera within Check Point", "Microsoft", "NXP", "Nozomi Networks", "Orca Security", "Palo Alto", "Palo Alto Networks", "Privacera", "Prompt Security", "Protect AI", "Protect AI assets within Palo Alto", "Qualcomm", "Robust Intelligence", "Robust Intelligence within Cisco", "STMicro", "Schneider", "Siemens", "Snyk", "Synopsys", "Thales", "Wiz", "Zscaler"], "L8.1.3": ["AgentOps", "Arize AI", "Braintrust", "Cloudflare", "Datadog", "Dynatrace", "Elastic", "Helicone", "Humanloop", "LangSmith", "Palantir"], "L9.0.0": ["Accelink", "Applied Optoelectronics", "Broadcom", "Coherent", "Credo", "Eoptolink", "Fabrinet", "Hisense Broadband business", "Hisense Visual", "Innolight", "Lumentum", "MACOM", "Marvell", "MaxLinear", "Semtech", "Source Photonics"], "L9.0.1": ["Corning", "Furukawa Electric", "Hengtong Optic-Electric", "OFS", "Prysmian", "Sumitomo Electric", "Yangtze Optical Fibre", "ZTT"], "L9.0.2": ["Amphenol", "Belden", "CommScope", "Molex", "Rosenberger", "Samtec", "TE Connectivity"], "L9.0.3": ["Arista", "Ciena", "Cisco", "DriveNets", "Extreme", "HPE", "Huawei", "Infinera", "NVIDIA", "Nokia", "ZTE"], "L9.0.5": ["Alphabet", "Amazon", "Cogent", "Colt", "Deutsche Telekom", "GTT", "Lumen Technologies", "Meta", "Microsoft", "NEC", "NTT", "Orange", "Prysmian", "SubCom", "Tata Communications", "Zayo", "euNetworks"], "L9.0.6": ["Akamai", "Alphabet", "Amazon", "Cloudflare", "Fastly", "Microsoft"], "L9.0.7": ["AST SpaceMobile", "Airspan-related assets", "Amazon", "Celona", "Cisco", "Ericsson", "Eutelsat", "Globalstar", "Huawei", "Iridium", "Nokia", "SES", "Samsung Electronics", "SpaceX/Starlink", "ZTE"]};
Object.assign(CT,{"1X": [null, null, null], "AECOM": ["ACM", "stocks/acm", "United States"], "AES": ["AES", "stocks/aes", "United States"], "AGC": ["5201.T", "quote/tyo/5201", "Japan"], "AI21 Labs": [null, null, null], "ASE Technology": ["ASX", "stocks/asx", "United States"], "ASM International": ["ASM.AS", "quote/ams/asm", "Netherlands"], "ASMPT": ["0522.HK", "quote/hkg/0522", "Hong Kong"], "AST SpaceMobile": ["ASTS", "stocks/asts", "United States"], "ATI": ["ATI", "stocks/ati", "United States"], "ATI Industrial Automation": [null, null, null], "Abridge": [null, null, null], "Acceldata": [null, null, null], "Accelink": ["002281.SZ", "quote/she/002281", "China"], "Addverb": [null, null, null], "Advantest": ["6857.T", "quote/tyo/6857", "Japan"], "Aembit": [null, null, null], "AeroVironment": ["AVAV", "stocks/avav", "United States"], "AgentOps": [null, null, null], "Agility Robotics": [null, null, null], "Air Products": ["APD", "stocks/apd", "United States"], "Airbyte": [null, null, null], "Airspan-related assets": [null, null, null], "Aisera": [null, null, null], "Alation": [null, null, null], "Albemarle": ["ALB", "stocks/alb", "United States"], "Alcoa": ["AA", "stocks/aa", "United States"], "Aleph Alpha": [null, null, null], "Alibaba": ["BABA", "stocks/baba", "United States"], "Alibaba T-Head": [null, null, null], "Aligned Data Centers": [null, null, null], "Alphabet": ["GOOGL", "stocks/googl", "United States"], "Alphawave Semi assets where integrated": [null, null, null], "American Electric Power": ["AEP", "stocks/aep", "United States"], "American Tower": ["AMT", "stocks/amt", "United States"], "Ampere Computing": [null, null, null], "Analog Devices": ["ADI", "stocks/adi", "United States"], "Anduril": [null, null, null], "Anglo American": ["AAL.L", "quote/lon/aal", "United Kingdom"], "Antofagasta": ["ANTO.L", "quote/lon/anto", "United Kingdom"], "Anyscale": [null, null, null], "Anysphere/Cursor": [null, null, null], "Appian": ["APPN", "stocks/appn", "United States"], "Apple": ["AAPL", "stocks/aapl", "United States"], "Applied Digital": ["APLD", "stocks/apld", "United States"], "Applied Intuition": [null, null, null], "Applied Optoelectronics": ["AAOI", "stocks/aaoi", "United States"], "Aqua Security": [null, null, null], "ArcelorMittal": ["MT", "stocks/mt", "United States"], "Archer Aviation": ["ACHR", "stocks/achr", "United States"], "Arista Networks": ["ANET", "stocks/anet", "United States"], "Arize AI": [null, null, null], "Armis": [null, null, null], "Arnold Magnetic Technologies": [null, null, null], "Arrow Electronics": ["ARW", "stocks/arw", "United States"], "Arthur AI": [null, null, null], "Arup": [null, null, null], "Ascend Elements": [null, null, null], "Atlan": [null, null, null], "Atlassian": ["TEAM", "stocks/team", "United States"], "Aurora Innovation": ["AUR", "stocks/aur", "United States"], "AutoStore": ["AUTO.OL", "quote/osl/auto", "Norway"], "Automation Anywhere": [null, null, null], "Avnet": ["AVT", "stocks/avt", "United States"], "Axcelis": ["ACLS", "stocks/acls", "United States"], "Axelera AI": [null, null, null], "BE Semiconductor": ["BESI.AS", "quote/ams/besi", "Netherlands"], "BWX Technologies": ["BWXT", "stocks/bwxt", "United States"], "BYD": ["1211.HK", "quote/hkg/1211", "Hong Kong"], "Baidu": ["BIDU", "stocks/bidu", "United States"], "Ballard Power": ["BLDP", "stocks/bldp", "United States"], "Basler": ["BSL.DE", "quote/etr/bsl", "Germany"], "Bechtel": [null, null, null], "Belden": ["BDC", "stocks/bdc", "United States"], "BentoML": [null, null, null], "Beyond Identity": [null, null, null], "BigID": [null, null, null], "Bigeye": [null, null, null], "Binarly": [null, null, null], "Biren Technology": [null, null, null], "Black & Veatch": [null, null, null], "Bloom Energy": ["BE", "stocks/be", "United States"], "Boomi": [null, null, null], "Bosch Rexroth": [null, null, null], "Braintrust": [null, null, null], "Brewer Science": [null, null, null], "Brookfield Renewable": ["BEPC", "stocks/bepc", "United States"], "Bureau Veritas": ["BVI.PA", "quote/epa/bvi", "France"], "Burns & McDonnell": [null, null, null], "ByteDance": [null, null, null], "CBRE": ["CBRE", "stocks/cbre", "United States"], "CMOC": ["3993.HK", "quote/hkg/3993", "Hong Kong"], "CXMT": [null, null, null], "CalypsoAI": [null, null, null], "CalypsoAI within F5": [null, null, null], "Cambricon": ["688256.SS", "quote/sha/688256", "China"], "Camtek": ["CAMT", "stocks/camt", "United States"], "Canadian Solar": ["CSIQ", "stocks/csiq", "United States"], "Canon": ["7751.T", "quote/tyo/7751", "Japan"], "Carl Zeiss SMT": [null, null, null], "Carrier": ["CARR", "stocks/carr", "United States"], "Celestica": ["CLS", "stocks/cls", "United States"], "Celona": [null, null, null], "Celonis": [null, null, null], "Centrus Energy": ["LEU", "stocks/leu", "United States"], "Century Aluminum": ["CENX", "stocks/cenx", "United States"], "Chalco": ["2600.HK", "quote/hkg/2600", "Hong Kong"], "Check Point": ["CHKP", "stocks/chkp", "United States"], "China Northern Rare Earth": ["600111.SS", "quote/sha/600111", "China"], "ChipMOS": ["IMOS", "stocks/imos", "United States"], "Chroma": [null, null, null], "Chroma ATE": ["2360.TW", "quote/tpe/2360", "Taiwan"], "Cirba Solutions": [null, null, null], "Claroty": [null, null, null], "Cockroach Labs": [null, null, null], "Codeium/Windsurf assets": [null, null, null], "Codelco": [null, null, null], "Cogent": ["CCOI", "stocks/ccoi", "United States"], "Cognex": ["CGNX", "stocks/cgnx", "United States"], "Cognition": [null, null, null], "Cohere": [null, null, null], "Cohu": ["COHU", "stocks/cohu", "United States"], "Colt": [null, null, null], "Comau": [null, null, null], "Comfort Systems": ["FIX", "stocks/fix", "United States"], "Comfort Systems USA": ["FIX", "stocks/fix", "United States"], "CommScope": ["COMM", "stocks/comm", "United States"], "Commonwealth Fusion Systems": [null, null, null], "Compass Datacenters": [null, null, null], "Constellation Energy": ["CEG", "stocks/ceg", "United States"], "CoolIT": [null, null, null], "CoolIT Systems": [null, null, null], "CoorsTek": [null, null, null], "Corgan": [null, null, null], "Cornelis Networks": [null, null, null], "Couchbase": [null, null, null], "Coveo": ["CVO.TO", "quote/tsx/cvo", "Canada"], "Credo Technology": ["CRDO", "stocks/crdo", "United States"], "CrewAI": [null, null, null], "Cribl": [null, null, null], "Crusoe": [null, null, null], "Cupertino Electric": [null, null, null], "Cushman & Wakefield": ["CWK", "stocks/cwk", "United States"], "CyberArk": ["CYBR", "stocks/cybr", "United States"], "Cyera": [null, null, null], "CyrusOne": [null, null, null], "DB HiTek": ["000990.KS", "quote/krx/000990", "South Korea"], "DDN": [null, null, null], "DISCO": ["6146.T", "quote/tyo/6146", "Japan"], "DJI": [null, null, null], "DPR Construction": [null, null, null], "Dagster": [null, null, null], "Dai Nippon Printing": ["7912.T", "quote/tyo/7912", "Japan"], "Daikin": ["6367.T", "quote/tyo/6367", "Japan"], "Daqo New Energy": ["DQ", "stocks/dq", "United States"], "Dassault Systèmes": ["DSY.PA", "quote/epa/dsy", "France"], "Databricks/Mosaic AI": [null, null, null], "Deci assets": [null, null, null], "Dell Technologies": ["DELL", "stocks/dell", "United States"], "Delta Electronics": ["2308.TW", "quote/tpe/2308", "Taiwan"], "Denso": ["6902.T", "quote/tyo/6902", "Japan"], "DocuSign": ["DOCU", "stocks/docu", "United States"], "Dominion Energy": ["D", "stocks/d", "United States"], "Dragos": [null, null, null], "DriveNets": [null, null, null], "DuPont": ["DD", "stocks/dd", "United States"], "Duke Energy": ["DUK", "stocks/duk", "United States"], "Dust": [null, null, null], "EDF": [null, null, null], "EDF Renewables": [null, null, null], "EHang": ["EH", "stocks/eh", "United States"], "EMCOR": ["EME", "stocks/eme", "United States"], "ESS Tech": ["GWH", "stocks/gwh", "United States"], "EV Group": [null, null, null], "Eclypsium": [null, null, null], "EdgeConneX": [null, null, null], "Edged Energy": [null, null, null], "Edison International": ["EIX", "stocks/eix", "United States"], "EleutherAI": [null, null, null], "Emirates Global Aluminium": [null, null, null], "Enel": ["ENEL.MI", "quote/bit/enel", "Italy"], "Energy Fuels": ["UUUU", "stocks/uuuu", "United States"], "Energy Vault": ["NRGV", "stocks/nrgv", "United States"], "Enfabrica": [null, null, null], "Enflame": [null, null, null], "Engie": ["ENGI.PA", "quote/epa/engi", "France"], "EngineAI": [null, null, null], "Enphase": ["ENPH", "stocks/enph", "United States"], "Entegris": ["ENTG", "stocks/entg", "United States"], "Entergy": ["ETR", "stocks/etr", "United States"], "Eoptolink": ["300502.SZ", "quote/she/300502", "China"], "Eos Energy": ["EOSE", "stocks/eose", "United States"], "Eurasian Resources Group": [null, null, null], "Eutelsat": ["ETL.PA", "quote/epa/etl", "France"], "Eversource": ["ES", "stocks/es", "United States"], "Eviden via Atos": ["ATO.PA", "quote/epa/ato", "France"], "Exein": [null, null, null], "Exelon": ["EXC", "stocks/exc", "United States"], "Exotec": [null, null, null], "Extreme": ["EXTR", "stocks/extr", "United States"], "Extreme Networks": ["EXTR", "stocks/extr", "United States"], "F5": ["FFIV", "stocks/ffiv", "United States"], "FANUC": ["6954.T", "quote/tyo/6954", "Japan"], "FAULHABER": [null, null, null], "Factorial Energy": [null, null, null], "Faith Technologies": [null, null, null], "Fastly": ["FSLY", "stocks/fsly", "United States"], "Ferroglobe": ["GSM", "stocks/gsm", "United States"], "Fiddler AI": [null, null, null], "Figure AI": [null, null, null], "Finite State": [null, null, null], "Fireworks AI": [null, null, null], "First Solar": ["FSLR", "stocks/fslr", "United States"], "Flex": ["FLEX", "stocks/flex", "United States"], "Fluidstack": [null, null, null], "Fluor": ["FLR", "stocks/flr", "United States"], "Form Energy": [null, null, null], "FormFactor": ["FORM", "stocks/form", "United States"], "Formic": [null, null, null], "Fortinet": ["FTNT", "stocks/ftnt", "United States"], "FortressIQ assets": [null, null, null], "Fourier Intelligence": [null, null, null], "Freedom Robotics": [null, null, null], "FuelCell Energy": ["FCEL", "stocks/fcel", "United States"], "Fuji Electric": ["6504.T", "quote/tyo/6504", "Japan"], "Fujifilm": ["4901.T", "quote/tyo/4901", "Japan"], "FuriosaAI": [null, null, null], "Furukawa Electric": ["5801.T", "quote/tyo/5801", "Japan"], "GDS Holdings": ["GDS", "stocks/gds", "United States"], "GRC": [null, null, null], "GTT": [null, null, null], "Galileo": [null, null, null], "Ganfeng Lithium": ["1772.HK", "quote/hkg/1772", "Hong Kong"], "Geek+": ["2590.HK", "quote/hkg/2590", "Hong Kong"], "GelSight": [null, null, null], "General Fusion": [null, null, null], "Gensler": [null, null, null], "Getty Images": ["GETY", "stocks/gety", "United States"], "Giskard": [null, null, null], "GitHub": [null, null, null], "GitLab": ["GTLB", "stocks/gtlb", "United States"], "Glean": [null, null, null], "Glencore": ["GLEN.L", "quote/lon/glen", "United Kingdom"], "GlobalWafers": ["6488.TWO", "quote/tpe/6488", "Taiwan"], "Globalstar": ["GSAT", "stocks/gsat", "United States"], "Graphcore": [null, null, null], "Green Revolution Cooling": [null, null, null], "Gretel": [null, null, null], "GreyOrange": [null, null, null], "Groq": [null, null, null], "HD Hyundai Electric": ["267260.KS", "quote/krx/267260", "South Korea"], "HITT": [null, null, null], "HOYA": ["7741.T", "quote/tyo/7741", "Japan"], "Hai Robotics": [null, null, null], "Hana Micron": ["067310.KQ", "quote/krx/067310", "South Korea"], "Harvey": [null, null, null], "Hebbia": [null, null, null], "Helicone": [null, null, null], "Helion": [null, null, null], "Hellenic Cables": [null, null, null], "Hemlock Semiconductor": [null, null, null], "Hengtong Optic-Electric": ["600487.SS", "quote/sha/600487", "China"], "Heraeus": [null, null, null], "Hesai": ["HSAI", "stocks/hsai", "United States"], "Hewlett Packard Enterprise": ["HPE", "stocks/hpe", "United States"], "HiddenLayer": [null, null, null], "Hippocratic AI": [null, null, null], "Hisense Broadband business": [null, null, null], "Hisense Visual": ["600060.SS", "quote/sha/600060", "China"], "Hitachi": ["6501.T", "quote/tyo/6501", "Japan"], "Holder Construction": [null, null, null], "Hon Hai/Foxconn": ["2317.TW", "quote/tpe/2317", "Taiwan"], "Honeywell": ["HON", "stocks/hon", "United States"], "Hua Hong Semiconductor": ["1347.HK", "quote/hkg/1347", "Hong Kong"], "Huawei Ascend": [null, null, null], "Huawei Cloud": [null, null, null], "Huawei Digital Power": [null, null, null], "Huayou Cobalt": ["603799.SS", "quote/sha/603799", "China"], "Hubbell": ["HUBB", "stocks/hubb", "United States"], "Hugging Face": [null, null, null], "Humanloop": [null, null, null], "Hut 8": ["HUT", "stocks/hut", "United States"], "Hyosung Heavy Industries": ["298040.KS", "quote/krx/298040", "South Korea"], "IBM": ["IBM", "stocks/ibm", "United States"], "IGO": ["IGO.AX", "quote/asx/igo", "Australia"], "INNIO": [null, null, null], "INNIO Group": [null, null, null], "IREN": ["IREN", "stocks/iren", "United States"], "Iberdrola": ["IBE.MC", "quote/bme/ibe", "Spain"], "Iluka Resources": ["ILU.AX", "quote/asx/ilu", "Australia"], "Imagination Technologies": [null, null, null], "Immuta": [null, null, null], "InOrbit": [null, null, null], "Infinera": [null, null, null], "Informatica within Salesforce": [null, null, null], "Innolight": ["300308.SZ", "quote/she/300308", "China"], "Innoviz": ["INVZ", "stocks/invz", "United States"], "Intertek": ["ITRK.L", "quote/lon/itrk", "United Kingdom"], "Intrinsic": [null, null, null], "Invenergy": [null, null, null], "Inventec": ["2356.TW", "quote/tpe/2356", "Taiwan"], "Iridium": ["IRDM", "stocks/irdm", "United States"], "Iron Mountain": ["IRM", "stocks/irm", "United States"], "JCET": ["600584.SS", "quote/sha/600584", "China"], "JFE Holdings": ["5411.T", "quote/tyo/5411", "Japan"], "JL MAG Rare-Earth": ["300748.SZ", "quote/she/300748", "China"], "JLL": ["JLL", "stocks/jll", "United States"], "Jabil": ["JBL", "stocks/jbl", "United States"], "Jacobs": ["J", "stocks/j", "United States"], "Jacobs Solutions": ["J", "stocks/j", "United States"], "Jiangxi Copper": ["0358.HK", "quote/hkg/0358", "Hong Kong"], "JinkoSolar": ["JKS", "stocks/jks", "United States"], "Joby Aviation": ["JOBY", "stocks/joby", "United States"], "Johnson Controls": ["JCI", "stocks/jci", "United States"], "KGHM": ["KGH.WA", null, null], "KUKA": [null, null, null], "KYEC": ["2449.TW", "quote/tpe/2449", "Taiwan"], "Kawasaki Heavy": ["7012.T", "quote/tyo/7012", "Japan"], "Keppel DC REIT": ["AJBU.SI", "quote/sgx/ajbu", "Singapore"], "Keysight": ["KEYS", "stocks/keys", "United States"], "Keysight  in electronic design/test": ["KEYS", "stocks/keys", "United States"], "Kinara assets": [null, null, null], "Kioxia Holdings": ["285A.T", "quote/tyo/285a", "Japan"], "Kokusai Electric": ["6525.T", "quote/tyo/6525", "Japan"], "Kollmorgen": [null, null, null], "Kore.ai": [null, null, null], "Kratos": ["KTOS", "stocks/ktos", "United States"], "Kulicke & Soffa": ["KLIC", "stocks/klic", "United States"], "Kyocera": ["6971.T", "quote/tyo/6971", "Japan"], "LONGi Green Energy": ["601012.SS", "quote/sha/601012", "China"], "LS Cable via LS Corp": ["006260.KS", "quote/krx/006260", "South Korea"], "LS Electric": ["010120.KS", "quote/krx/010120", "South Korea"], "Labelbox": [null, null, null], "Lacework assets": [null, null, null], "Lakera": [null, null, null], "Lakera within Check Point": [null, null, null], "Lambda": [null, null, null], "LangChain": [null, null, null], "LangSmith": [null, null, null], "Lasertec": ["6920.T", "quote/tyo/6920", "Japan"], "Legrand": ["LR.PA", "quote/epa/lr", "France"], "Lenovo": ["0992.HK", "quote/hkg/0992", "Hong Kong"], "Li-Cycle": ["LICY", "stocks/licy", "United States"], "Lightsource bp": [null, null, null], "Lindy": [null, null, null], "LiteLLM": [null, null, null], "Lithium Americas": ["LAC", "stocks/lac", "United States"], "LlamaIndex": [null, null, null], "Locus Robotics": [null, null, null], "Lumen Technologies": ["LUMN", "stocks/lumn", "United States"], "Lumotive": [null, null, null], "Lynas Rare Earths": ["LYC.AX", "quote/asx/lyc", "Australia"], "Lyten": [null, null, null], "MACOM": ["MTSI", "stocks/mtsi", "United States"], "MLflow within Databricks": [null, null, null], "Macnica Holdings": ["3132.T", "quote/tyo/3132", "Japan"], "Magic": [null, null, null], "Make": [null, null, null], "Martian": [null, null, null], "MasTec": ["MTZ", "stocks/mtz", "United States"], "Materialize": [null, null, null], "Materion": ["MTRN", "stocks/mtrn", "United States"], "Matillion": [null, null, null], "MaxLinear": ["MXL", "stocks/mxl", "United States"], "May Mobility": [null, null, null], "Merck KGaA": ["MRK.DE", "quote/etr/mrk", "Germany"], "Mineral Resources": ["MIN.AX", "quote/asx/min", "Australia"], "MiniMax": ["0100.HK", "quote/hkg/0100", "Hong Kong"], "Mistral AI": [null, null, null], "Mitsubishi Electric": ["6503.T", "quote/tyo/6503", "Japan"], "Mitsubishi Heavy Industries": ["7011.T", "quote/tyo/7011", "Japan"], "Mobileye": ["MBLY", "stocks/mbly", "United States"], "Modal": [null, null, null], "Modine": ["MOD", "stocks/mod", "United States"], "Modular": [null, null, null], "Molex": [null, null, null], "Monte Carlo": [null, null, null], "Moog": ["MOG-A", "stocks/mog-a", "United States"], "Moonshot AI": [null, null, null], "Moore Threads": [null, null, null], "Morgan Advanced Materials": ["MGAM.L", "quote/lon/mgam", "United Kingdom"], "Mostly AI": [null, null, null], "Motional": [null, null, null], "Moveworks": [null, null, null], "Munters": ["MTRS.ST", "quote/sto/mtrs", "Sweden"], "NEURA Robotics": [null, null, null], "NEXTDC": ["NXT.AX", "quote/asx/nxt", "Australia"], "NKT": ["NKT.CO", "quote/cph/nkt", "Denmark"], "NTT": ["9432.T", "quote/tyo/9432", "Japan"], "NXP": ["NXPI", "stocks/nxpi", "United States"], "Nano Nuclear Energy": ["NNE", "stocks/nne", "United States"], "Nanya Technology": ["2408.TW", "quote/tpe/2408", "Taiwan"], "National Grid": ["NG.L", "quote/lon/ng", "United Kingdom"], "Nebius": ["NBIS", "stocks/nbis", "United States"], "Neo4j": [null, null, null], "Neural Magic assets within Red Hat/IBM": [null, null, null], "New Relic assets within Francisco Partners/TPG": [null, null, null], "News Corp": ["NWSA", "stocks/nwsa", "United States"], "Nexans": ["NEX.PA", "quote/epa/nex", "France"], "NextEra Energy": ["NEE", "stocks/nee", "United States"], "Nickel Industries": ["NIC.AX", "quote/asx/nic", "Australia"], "Nikon": ["7731.T", "quote/tyo/7731", "Japan"], "Norsk Hydro": ["NHY.OL", "quote/osl/nhy", "Norway"], "Northern Data": ["NB2.DE", "quote/etr/nb2", "Germany"], "Not Diamond": [null, null, null], "Nova": ["NVMI", "stocks/nvmi", "United States"], "Nozomi Networks": [null, null, null], "NuScale Power": ["SMR", "stocks/smr", "United States"], "Nucor": ["NUE", "stocks/nue", "United States"], "Nuro": [null, null, null], "OCI Holdings": ["010060.KS", "quote/krx/010060", "South Korea"], "OFS": [null, null, null], "Ocado": ["OCDO.L", "quote/lon/ocdo", "United Kingdom"], "OctoAI assets": [null, null, null], "Oklo": ["OKLO", "stocks/oklo", "United States"], "Omron": ["6645.T", "quote/tyo/6645", "Japan"], "Ontario Power Generation": [null, null, null], "Onto Innovation": ["ONTO", "stocks/onto", "United States"], "OpenRouter": [null, null, null], "Orange": ["ORA.PA", "quote/epa/ora", "France"], "Orano": [null, null, null], "Orbbec": [null, null, null], "Orca Security": [null, null, null], "Ouster": ["OUST", "stocks/oust", "United States"], "PAL Robotics": [null, null, null], "PG&E": ["PCG", "stocks/pcg", "United States"], "POSCO Holdings": ["PKX", "stocks/pkx", "United States"], "PSEG": ["PEG", "stocks/peg", "United States"], "PTC": ["PTC", "stocks/ptc", "United States"], "Palo Alto": ["PANW", "stocks/panw", "United States"], "Panasonic": ["6752.T", "quote/tyo/6752", "Japan"], "Panasonic Holdings": ["6752.T", "quote/tyo/6752", "Japan"], "Parallel Domain": [null, null, null], "Parker-Hannifin": ["PH", "stocks/ph", "United States"], "Patronus AI": [null, null, null], "Pegasystems": ["PEGA", "stocks/pega", "United States"], "Pegatron": ["4938.TW", "quote/tpe/4938", "Taiwan"], "Penguin Solutions": ["SGH", "stocks/sgh", "United States"], "Photronics": ["PLAB", "stocks/plab", "United States"], "PhysicsX": [null, null, null], "Pilbara Minerals": ["PLS.AX", "quote/asx/pls", "Australia"], "Plansee Group": [null, null, null], "Plug Power": ["PLUG", "stocks/plug", "United States"], "Pony AI": ["PONY", "stocks/pony", "United States"], "Poolside": [null, null, null], "Portkey": [null, null, null], "Powell Industries": ["POWL", "stocks/powl", "United States"], "PowerHouse Data Centers": [null, null, null], "Powertech Technology": ["6239.TW", "quote/tpe/6239", "Taiwan"], "Powin": [null, null, null], "Prefect": [null, null, null], "Privacera": [null, null, null], "ProLogium": [null, null, null], "Prolec GE": [null, null, null], "Prologis  where relevant": ["PLD", "stocks/pld", "United States"], "Prompt Security": [null, null, null], "Prophesee": [null, null, null], "Protect AI": [null, null, null], "Protect AI assets within Palo Alto": [null, null, null], "Proterial": ["5486.T", "quote/tyo/5486", "Japan"], "QTS": [null, null, null], "Qatar Solar Technologies": [null, null, null], "Qdrant": [null, null, null], "Quanta Computer": ["2382.TW", "quote/tpe/2382", "Taiwan"], "Quantum Loophole": [null, null, null], "RELX": ["RELX", "stocks/relx", "United States"], "RISC-V International": [null, null, null], "RTE": [null, null, null], "RWE": ["RWE.DE", "quote/etr/rwe", "Germany"], "Rainbow Robotics": ["277810.KQ", "quote/krx/277810", "South Korea"], "Rambus": ["RMBS", "stocks/rmbs", "United States"], "Rapidus": [null, null, null], "Rebellions": [null, null, null], "Redis": [null, null, null], "Redpanda": [null, null, null], "Redwood Materials": [null, null, null], "Reka AI": [null, null, null], "Related Digital": [null, null, null], "Renesas": ["6723.T", "quote/tyo/6723", "Japan"], "Replicate": [null, null, null], "Replit": [null, null, null], "Resonac": ["4004.T", "quote/tyo/4004", "Japan"], "Rittal": [null, null, null], "Rivery": [null, null, null], "RobCo": [null, null, null], "Robert Bosch": [null, null, null], "RoboSense": ["2498.HK", "quote/hkg/2498", "Hong Kong"], "Robust Intelligence": [null, null, null], "Robust Intelligence within Cisco": [null, null, null], "Rolls-Royce": ["RR.L", "quote/lon/rr", "United Kingdom"], "Rosenberger": [null, null, null], "Rowan Digital Infrastructure": [null, null, null], "Rusal": [null, null, null], "SCREEN Holdings": ["7735.T", "quote/tyo/7735", "Japan"], "SEER Robotics": ["6106.HK", "quote/hkg/6106", "Hong Kong"], "SES": ["SESG.PA", "quote/epa/sesg", "France"], "SGB-SMIT": [null, null, null], "SGS": ["SGSN.SW", "quote/swx/sgsn", "Switzerland"], "SICK": [null, null, null], "SK Siltron": [null, null, null], "SK hynix/Solidigm": ["000660.KS", "quote/krx/000660", "South Korea"], "SKF": ["SKF-B.ST", "quote/sto/skf-b", "Sweden"], "SMA Solar": ["S92.DE", "quote/etr/s92", "Germany"], "SMC": ["6273.T", "quote/tyo/6273", "Japan"], "SMIC": ["0981.HK", "quote/hkg/0981", "Hong Kong"], "SPIFFE/SPIRE": [null, null, null], "SQM": ["SQM", "stocks/sqm", "United States"], "STACK Infrastructure": [null, null, null], "STMicro": ["STM", "stocks/stm", "United States"], "SUSS MicroTec": ["SMHN.DE", "quote/etr/smhn", "Germany"], "Saint-Gobain": ["SGO.PA", "quote/epa/sgo", "France"], "Sama": [null, null, null], "SambaNova": [null, null, null], "Samsung SDI": ["006400.KS", "quote/krx/006400", "South Korea"], "Samtec": [null, null, null], "Sanctuary AI": [null, null, null], "Sandisk": ["SNDK", "stocks/sndk", "United States"], "Schaeffler": ["SHA.DE", "quote/etr/sha", "Germany"], "Seegrid": [null, null, null], "Semtech": ["SMTC", "stocks/smtc", "United States"], "Sensata": ["ST", "stocks/st", "United States"], "Shield AI": [null, null, null], "SiFive": [null, null, null], "SiMa.ai": [null, null, null], "Sierra": [null, null, null], "Siltronic": ["WAF.DE", "quote/etr/waf", "Germany"], "Sinequa": [null, null, null], "SingleStore": [null, null, null], "Skanska": ["SKA-B.ST", "quote/sto/ska-b", "Sweden"], "Skydio": [null, null, null], "Snorkel AI": [null, null, null], "Snyk": [null, null, null], "Socomec": [null, null, null], "Soitec": ["SOI.PA", "quote/epa/soi", "France"], "SolarEdge": ["SEDG", "stocks/sedg", "United States"], "Solidigm": [null, null, null], "Soroco": [null, null, null], "Source Photonics": [null, null, null], "South32": ["S32.AX", "quote/asx/s32", "Australia"], "Southern Company": ["SO", "stocks/so", "United States"], "Southern Copper": ["SCCO", "stocks/scco", "United States"], "Southwire": [null, null, null], "SpaceX/Starlink": [null, null, null], "Stability AI": [null, null, null], "Steel Dynamics": ["STLD", "stocks/stld", "United States"], "Sterling Infrastructure": ["STRL", "stocks/strl", "United States"], "StoreDot": [null, null, null], "Stäubli": [null, null, null], "Submer": [null, null, null], "Suffolk": [null, null, null], "Sungrow": ["300274.SZ", "quote/she/300274", "China"], "Super Micro Computer": ["SMCI", "stocks/smci", "United States"], "Surge AI": [null, null, null], "Swissgrid": [null, null, null], "Synthesis AI": [null, null, null], "TDK": ["6762.T", "quote/tyo/6762", "Japan"], "TE Connectivity": ["TEL", "stocks/tel", "United States"], "TELUS Digital": ["TIXT", "stocks/tixt", "United States"], "TOPPAN Holdings": ["7911.T", "quote/tyo/7911", "Japan"], "Taiyo Nippon Sanso via Nippon Sanso": ["4091.T", "quote/tyo/4091", "Japan"], "Talen Energy": ["TLN", "stocks/tln", "United States"], "Tata Communications": ["TATACOMM.NS", "quote/nse/tatacomm", "India"], "Teledyne": ["TDY", "stocks/tdy", "United States"], "Teleport": [null, null, null], "Tencent": ["0700.HK", "quote/hkg/0700", "Hong Kong"], "TenneT": [null, null, null], "Tenstorrent": [null, null, null], "TeraWulf": ["WULF", "stocks/wulf", "United States"], "Teradata": ["TDC", "stocks/tdc", "United States"], "Teradyne": ["TER", "stocks/ter", "United States"], "TerraPower": [null, null, null], "Texas Instruments": ["TXN", "stocks/txn", "United States"], "Thales": ["HO.PA", "quote/epa/ho", "France"], "Tianqi Lithium": ["9696.HK", "quote/hkg/9696", "Hong Kong"], "Timken": ["TKR", "stocks/tkr", "United States"], "Together AI": [null, null, null], "Tokyo Ohka Kogyo": ["4186.T", "quote/tyo/4186", "Japan"], "Toloka": [null, null, null], "Tongfu Microelectronics": ["002156.SZ", "quote/she/002156", "China"], "Tongwei": ["600438.SS", "quote/sha/600438", "China"], "Tower Semiconductor": ["TSEM", "stocks/tsem", "United States"], "Tract": [null, null, null], "Trane": ["TT", "stocks/tt", "United States"], "Trane Technologies": ["TT", "stocks/tt", "United States"], "Tray.ai": [null, null, null], "Trina Solar": ["688599.SS", "quote/sha/688599", "China"], "Tsingshan Holding": [null, null, null], "UBTECH Robotics": ["9880.HK", "quote/hkg/9880", "Hong Kong"], "UMC": ["UMC", "stocks/umc", "United States"], "UiPath": ["PATH", "stocks/path", "United States"], "Umicore": ["UMI.BR", "quote/ebr/umi", "Belgium"], "Unisem": ["5005.KL", null, null], "Unity": ["U", "stocks/u", "United States"], "Universal Robots and MiR": [null, null, null], "Uptime Institute": [null, null, null], "Urenco": [null, null, null], "VACUUMSCHMELZE": [null, null, null], "VNET": ["VNET", "stocks/vnet", "United States"], "Vale": ["VALE", "stocks/vale", "United States"], "Vantage Data Centers": [null, null, null], "Veeco": ["VECO", "stocks/veco", "United States"], "Vultr": [null, null, null], "WEKA": [null, null, null], "WPG Holdings": ["3702.TW", "quote/tpe/3702", "Taiwan"], "WSP Global": ["WSP.TO", "quote/tsx/wsp", "Canada"], "WT Microelectronics": ["3036.TW", "quote/tpe/3036", "Taiwan"], "Waabi": [null, null, null], "Wayve": [null, null, null], "WeRide": ["WRD", "stocks/wrd", "United States"], "Weaviate": [null, null, null], "Weights & Biases": [null, null, null], "Westinghouse": [null, null, null], "WhyLabs": [null, null, null], "Wiley": ["WLY", "stocks/wly", "United States"], "Winbond": ["2344.TW", "quote/tpe/2344", "Taiwan"], "Wing": [null, null, null], "Wiwynn": ["6669.TW", "quote/tpe/6669", "Taiwan"], "Wiz": [null, null, null], "Workato": [null, null, null], "Writer": [null, null, null], "Wärtsilä": ["WRT1V.HE", "quote/hel/wrt1v", "Finland"], "X-energy": [null, null, null], "XELA Robotics": [null, null, null], "XPeng": ["XPEV", "stocks/xpev", "United States"], "Xcel Energy": ["XEL", "stocks/xel", "United States"], "Xiaomi": ["1810.HK", "quote/hkg/1810", "Hong Kong"], "Xsight Labs": [null, null, null], "YMTC": [null, null, null], "Yangtze Optical Fibre": ["6869.HK", "quote/hkg/6869", "Hong Kong"], "Yaskawa": ["6506.T", "quote/tyo/6506", "Japan"], "Yondr": [null, null, null], "ZTE": ["0763.HK", "quote/hkg/0763", "Hong Kong"], "ZTT": ["600522.SS", "quote/sha/600522", "China"], "Zapier": [null, null, null], "Zebra": ["ZBRA", "stocks/zbra", "United States"], "Zebra Technologies": ["ZBRA", "stocks/zbra", "United States"], "Zhipu AI": ["2513.HK", "quote/hkg/2513", "Hong Kong"], "Zijin Mining": ["2899.HK", "quote/hkg/2899", "Hong Kong"], "Zilliz": [null, null, null], "Zipline": [null, null, null], "Zoom": ["ZM", "stocks/zm", "United States"], "Zoox": [null, null, null], "d-Matrix": [null, null, null], "data.world": [null, null, null], "dbt Labs": [null, null, null], "euNetworks": [null, null, null], "maxon": [null, null, null], "n8n": [null, null, null], "nVent": ["NVT", "stocks/nvt", "United States"], "onsemi": ["ON", "stocks/on", "United States"], "voestalpine": ["VOE.VI", "quote/vie/voe", "Austria"], "Ørsted": ["ORSTED.CO", "quote/cph/orsted", "Denmark"]});
/* END generated-company-data */

/* Where each project's numbers come from. */
const PSOURCES={
gw:{title:'Sources — one gigawatt data centre',
 lead:'The capital model is built bottom-up from the Epoch AI study. Everything downstream of it — lead times, energy scenarios, break-even prices — is assembled from the sources below and recomputed here rather than quoted. Where a figure is a derivation, the text says so at the point it appears.',
 groups:[
  ['The capital and cost model',[
   ['Epoch AI','The gigawatt data centre cost study behind the $37.9bn capital stack and the $8.51bn annualised TCO','https://epoch.ai/'],
   ['Lawrence Berkeley National Laboratory','United States data centre energy use, cooling and efficiency research','https://www.lbl.gov/'],
   ['Uptime Institute','PUE benchmarks, outage data and commissioning practice','https://uptimeinstitute.com/']]],
  ['Cooling',[
   ['NVIDIA Technical Blog — 800 V HVDC','Kyber racks and the 800 V power plan, as published in 2025','https://developer.nvidia.com/blog/nvidia-800-v-hvdc-architecture-will-power-the-next-generation-of-ai-factories/'],
   ['Vertiv investor relations','Fourth-quarter 2025 results and the year-end order backlog','https://investors.vertiv.com/'],
   ['Ecolab Form 10-Q, 30 June 2026','The CoolIT purchase price and its closing date','https://www.sec.gov/Archives/edgar/data/0000031462/000162828026053886/ecl-20260630.htm'],
   ['Trane Technologies investor relations','The LiquidStack acquisition, announced and completed in 2026','https://investors.tranetechnologies.com/'],
   ['Business Wire — Eaton and Boyd Thermal','The $9.5bn agreement of November 2025','https://www.businesswire.com/news/home/20251103856036/en'],
   ['Data Center Frontier — Microsoft microfluidics','The in-chip cooling tests with Corintis','https://www.datacenterfrontier.com/cooling/article/55326929/microsofts-in-chip-microfluidics-technology-resets-the-limits-of-ai-cooling']]],
  ['Power, generation and interconnection',[
   ['US Energy Information Administration','Generation capacity, fuel prices and capacity additions','https://www.eia.gov/'],
   ['International Energy Agency','Data centre demand projections and grid investment','https://www.iea.org/'],
   ['Federal Energy Regulatory Commission','Interconnection queue policy and large-load dockets','https://www.ferc.gov/'],
   ['North American Electric Reliability Corporation','Load growth forecasts and reliability assessments','https://www.nerc.com/'],
   ['World Nuclear Association','AP1000 and SMR capital cost and construction schedules','https://world-nuclear.org/']]],
  ['Equipment, lead times and construction',[
   ['Company disclosure — GE Vernova, Siemens Energy, Schneider, Eaton, Vertiv, Cummins','Backlog, order books, published lead times and capacity expansion','https://www.sec.gov/edgar/search/'],
   ['Reuters','Contemporaneous reporting on turbine slots, transformer lead times and site announcements','https://www.reuters.com/'],
   ['US Bureau of Labor Statistics','Electrician and construction trade wage and employment data','https://www.bls.gov/']]],
  ['Compute, memory and GPU pricing',[
   ['TrendForce','HBM supply, DRAM pricing and CoWoS capacity allocation','https://www.trendforce.com/'],
   ['Company disclosure — NVIDIA, Micron, SK hynix, Supermicro, Dell','Accelerator pricing, lead times and purchase commitments','https://www.sec.gov/edgar/search/'],
   ['Operator published rate cards','GPU-hour spot and contracted pricing as published by cloud and neocloud operators','https://www.sec.gov/edgar/search/']]],
 ['Financing and capital structure',[
   ['SEC EDGAR full-text search','Debt terms, lease structures, useful-life assumptions and covenant disclosure','https://www.sec.gov/edgar/search/'],
   ['Financial Times','Reporting on private credit, GPU-collateralised lending and neocloud financing','https://www.ft.com/'],
   ['Stock Analysis','Balance sheet, depreciation schedules and capital expenditure history','https://stockanalysis.com/']]]],
 caveat:'The single most consequential assumption in this project is the useful life of the IT equipment, and it is not a measured quantity — operators disclose a policy, not an outcome. The break-even model therefore reports 3, 5 and 7 year cases side by side rather than selecting one. GPU-hour reference prices are as at 1 September 2026 and move faster than any other input here.'},
space:{title:'Sources — 2026 1 GW space data centre',
 lead:'This project is an orbital thought experiment, not a forecast. It combines current public signals from SpaceX, xAI, NVIDIA and Starcloud with a bottom-up engineering model whose assumptions are stated in the project text. The point is to identify what has to be true before space compute competes with terrestrial compute.',
 groups:[
  ['SpaceX, Starlink and Grok infrastructure',[
   ['SpaceXAI Memphis','Colossus as the physical compute base behind Grok, including the 2026 one-million-GPU ambition','https://x.ai/memphis'],
   ['SpaceXAI Series E announcement','Colossus I and II, Grok 4 series and xAI compute expansion statements','https://x.ai/news/series-e'],
   ['Starlink Version 3 satellites','Power generation, proprietary chips, laser mesh networking and the stated Starmind AI-satellite direction','https://starlink.com/updates/starlink-version-3-satellites'],
   ['SpaceX SEC filings search','Public roadshow and offering materials mentioning Starlink, laser networking, AI compute satellites and Starship-class capacity','https://www.sec.gov/edgar/search/']]],
  ['Orbital AI compute and satellite data centres',[
   ['NVIDIA Newsroom','NVIDIA Space-1, IGX Thor and Jetson Orin platforms for orbital data centres, geospatial intelligence and autonomous space operations','https://nvidianews.nvidia.com/news/space-computing'],
   ['NVIDIA Blog — Starcloud','Starcloud orbital data-centre plan, H100 in orbit and the 2026 5 GW long-range concept','https://blogs.nvidia.com/blog/starcloud/'],
   ['Starcloud, Y Combinator profile','Company description, orbital GPU demo and Hypercluster concept tied to Starship-class launch vehicles','https://www.ycombinator.com/companies/starcloud'],
   ['FCC order DA 26-113','The conditional Starmind authorisation: altitudes, satellite count and deployment deadlines','https://docs.fcc.gov/public/attachments/DA-26-113A1.pdf'],
   ['SpaceX — Starmind AI satellite','AI1 wingspan, height and compute power as SpaceX publishes them','https://www.spacex.com/spacexai/starmind'],
   ['NVIDIA Blog — GTC Washington 2026','Kyber Galaxy, the space-qualified Vera Rubin NVL72 built with SpaceX','https://blogs.nvidia.com/blog/ian-buck-gtc-dc-26/'],
   ['Google — Project Suncatcher','The 2025 design study, the $200/kg launch threshold and the 2026 four-TPU prototype','https://blog.google/innovation-and-ai/models-and-research/google-research/project-suncatcher-prototype/']]],
  ['Independent reality checks',[
   ['Secure World Foundation','2026 review of orbital data-centre activity and unresolved feasibility questions','https://www.swfound.org/publications-and-reports/to-odc-or-not-to-odc-insight-2026'],
   ['arXiv — Orbital Data Centers','Engineering and economic feasibility constraints for orbital solar, thermal rejection, communications and replacement cadence','https://arxiv.org/abs/2604.27197']]]],
 caveat:'The largest uncertainty is not whether compute can operate in space — that is already being tested — but whether the full system closes simultaneously: launch cadence, cost per kilogram, radiator mass, radiation tolerance, autonomous servicing, laser backhaul, utilisation and replacement life. Any one of those can erase the advantage of orbital solar power.'},
hu:{title:'Sources — ten million humanoids',
 lead:'This project has the thinnest public data in the report. Humanoid production is pre-commercial, component capacity is largely undisclosed, and several key figures are derivations from adjacent industrial statistics rather than published numbers. The sources below are where the inputs come from; the derivations are flagged in the text.',
 groups:[
  ['Robotics and component industry data',[
   ['International Federation of Robotics','World robotics installations and operational stock, the denominator behind the reducer expansion estimate','https://ifr.org/'],
   ['Company disclosure — Harmonic Drive Systems, Nabtesco, THK, NSK, Nidec','Segment capacity, order intake, pricing commentary and expansion plans','https://www.sec.gov/edgar/search/'],
   ['Stock Analysis','Revenue, margin and capital expenditure history for the listed component makers','https://stockanalysis.com/']]],
  ['Rare earths, magnets and export controls',[
   ['United States Geological Survey','Rare earth production, reserves and separation capacity','https://www.usgs.gov/centers/national-minerals-information-center'],
   ['Benchmark Mineral Intelligence','Magnet and rare earth pricing, capacity and supply chain analysis','https://www.benchmarkminerals.com/'],
   ['Center for Strategic and International Studies','Analysis of Chinese export controls on rare earths and magnets','https://www.csis.org/'],
   ['Federal Register','Published text of United States controls and entity listings','https://www.federalregister.gov/'],
   ['Reuters','Reporting on the April 2025 licensing regime, the October 2025 package and the November 2025 suspension','https://www.reuters.com/']]],
  ['Cost, bill of materials and platforms',[
   ['Morgan Stanley Research','Humanoid teardown and bill-of-materials estimates','https://www.morganstanley.com/'],
   ['Goldman Sachs Research','Humanoid market sizing and cost-curve projections','https://www.goldmansachs.com/'],
   ['Company and programme disclosure — Tesla, Hyundai, UBTech, Unitree','Stated production targets, unit costs and deployment partners','https://www.sec.gov/edgar/search/']]],
  ['Compute, sensing and energy',[
   ['Company disclosure — NVIDIA, Qualcomm, Sony','Edge inference silicon specifications and image sensor segment reporting','https://www.sec.gov/edgar/search/'],
   ['US Energy Information Administration','United States electricity consumption, the denominator for the fleet energy comparison','https://www.eia.gov/'],
   ['Stanford HAI AI Index','Robotics capability, autonomy and deployment measurement','https://hai.stanford.edu/ai-index']]]],
 caveat:'Two numbers here carry more weight than the rest and both are derivations. The fiftyfold reducer expansion rests on an estimate of roughly five million units a year of world precision reducer output, inferred from industrial robot installation volumes rather than taken from a disclosed capacity statistic; it is the single figure in this report most in need of independent verification. The 2034 timeline assumes sustained 100% annual production growth from a 2026 base of about twenty thousand units, which is an assumption stated to be tested, not a forecast.'}};

/* Exchange-qualified TradingView symbols. US exchanges resolved from listing
   pages; the rest mapped from the report's own exchange prefixes to
   TradingView's codes (ETR->XETR, TYO->TSE, TPE->TWSE, EPA/EBR->EURONEXT,
   STO->OMXSTO, SWX->SIX, BIT->MIL). Entities absent here are private or
   not separately listed: their pop-up describes them without a chart. */
const TVSYM={"ABB": "SIX:ABBN","AMD": "NASDAQ:AMD","ASE": "NYSE:ASX","ASML": "NASDAQ:ASML","AWS": "NASDAQ:AMZN","AWS Trainium": "NASDAQ:AMZN","Adobe": "NASDAQ:ADBE","Air Liquide": "EURONEXT:AI","Ajinomoto": "TSE:2802","Alfa Laval": "OMXSTO:ALFA","Alibaba Qwen": "NYSE:BABA","Amazon": "NASDAQ:AMZN","Ambarella": "NASDAQ:AMBA","Amkor": "NASDAQ:AMKR","Amphenol": "NYSE:APH","Applied Materials": "NASDAQ:AMAT","Arista": "NYSE:ANET","Arm": "NASDAQ:ARM","Astera Labs": "NASDAQ:ALAB","Aurubis": "XETR:NDA","Azure": "NASDAQ:MSFT","BHP": "NYSE:BHP","BMW": "XETR:BMW","Boliden": "OMXSTO:BOL","Boston Dynamics": "KRX:005380","Broadcom": "NASDAQ:AVGO","Cadence": "NASDAQ:CDNS","Cameco": "NYSE:CCJ","Carpenter Technology": "NYSE:CRS","Caterpillar": "NYSE:CAT","Cleveland-Cliffs": "NYSE:CLF","Coherent": "NYSE:COHR","Confluent": "NASDAQ:CFLT","Constellation": "NASDAQ:CEG","Copilot": "NASDAQ:MSFT","CoreWeave": "NASDAQ:CRWV","Corning": "NYSE:GLW","Credo": "NASDAQ:CRDO","CrowdStrike": "NASDAQ:CRWD","Cummins": "NYSE:CMI","Datadog": "NASDAQ:DDOG","Deere": "NYSE:DE","Dell": "NYSE:DELL","Digital Realty": "NYSE:DLR","Dynatrace": "NYSE:DT","Eaton": "NYSE:ETN","Equinix": "NASDAQ:EQIX","Fabrinet": "NYSE:FN","Foxconn": "TWSE:2317","Freeport-McMoRan": "NYSE:FCX","GE Vernova": "NYSE:GEV","Gemini": "NASDAQ:GOOGL","GlobalFoundries": "NASDAQ:GFS","Google": "NASDAQ:GOOGL","Google Cloud": "NASDAQ:GOOGL","Google DeepMind": "NASDAQ:GOOGL","Google TPU": "NASDAQ:GOOGL","HPE": "NYSE:HPE","Harmonic Drive Systems": "TSE:6324","Hitachi Energy": "TSE:6501","Hiwin": "TWSE:2049","Howmet": "NYSE:HWM","Hyundai Mobis": "KRX:012330","Ibiden": "TSE:4062","Intel Foundry": "NASDAQ:INTC","Intuit": "NASDAQ:INTU","KLA": "NASDAQ:KLAC","Kazatomprom": "LSIN:KAP","Keyence": "TSE:6861","Lam Research": "NASDAQ:LRCX","Linde": "NASDAQ:LIN","Lumentum": "NASDAQ:LITE","Lynas": "ASX:LYC","Lynas Malaysia": "ASX:LYC","MP Materials": "NYSE:MP","MYR Group": "NASDAQ:MYRG","Marvell": "NASDAQ:MRVL","Meta": "NASDAQ:META","Meta MTIA": "NASDAQ:META","Micron": "NASDAQ:MU","Microsoft": "NASDAQ:MSFT","Microsoft Entra": "NASDAQ:MSFT","Microsoft Maia": "NASDAQ:MSFT","Mitsubishi Heavy": "TSE:7011","MongoDB": "NASDAQ:MDB","Motivair (Schneider)": "EURONEXT:SU","NSK": "TSE:6471","NVIDIA": "NASDAQ:NVDA","NVIDIA Jetson": "NASDAQ:NVDA","NVIDIA NVLink": "NASDAQ:NVDA","Nabtesco": "TSE:6268","NextEra": "NYSE:NEE","Nidec": "TSE:6594","Nippon Steel": "TSE:5401","Okta": "NASDAQ:OKTA","Oracle": "NYSE:ORCL","POSCO": "NYSE:PKX","Palo Alto Networks": "NASDAQ:PANW","Prysmian": "MIL:PRY","Qualcomm": "NASDAQ:QCOM","Quanta": "TWSE:2382","Quanta Services": "NYSE:PWR","Regal Rexnord": "NYSE:RRX","Renishaw": "LSE:RSW","Rio Tinto": "NYSE:RIO","SAP": "NYSE:SAP","SK hynix": "KRX:000660","STMicroelectronics": "NYSE:STM","SUMCO": "TSE:3436","Salesforce": "NYSE:CRM","Samsung": "KRX:005930","Samsung Foundry": "KRX:005930","Schneider": "EURONEXT:SU","Schneider Electric": "EURONEXT:SU","ServiceNow": "NYSE:NOW","Shin-Etsu": "TSE:4063","Siemens": "XETR:SIE","Siemens EDA": "XETR:SIE","Siemens Energy": "XETR:ENR","Snowflake": "NYSE:SNOW","Solvay": "EURONEXT:SOLB","Sony": "NYSE:SONY","Splunk (Cisco)": "NASDAQ:CSCO","Supermicro": "NASDAQ:SMCI","Symbotic": "NASDAQ:SYM","Synopsys": "NASDAQ:SNPS","THK": "TSE:6481","TSMC": "NYSE:TSM","TSMC CoWoS": "NYSE:TSM","Talen": "NASDAQ:TLN","Tesla": "NASDAQ:TSLA","Tesla AI5": "NASDAQ:TSLA","Tesla FSD silicon": "NASDAQ:TSLA","Tokuyama": "TSE:4043","Tokyo Electron": "TSE:8035","Unimicron": "TWSE:3037","Vertiv": "NYSE:VRT","Vistra": "NYSE:VST","Wacker Chemie": "XETR:WCH","Waymo": "NASDAQ:GOOGL","Wistron": "TWSE:3231","Zscaler": "NASDAQ:ZS","ams OSRAM": "SIX:AMS",
 "Fluence":"NASDAQ:FLNC",
 "Infineon":"XETR:IFX",
 "Monolithic Power":"NASDAQ:MPWR",
 "Vicor":"NASDAQ:VICR",
 "CATL":"SZSE:300750",
 "LG Energy Solution":"KRX:373220",
 "Intel":"NASDAQ:INTC",
 "Seagate":"NASDAQ:STX",
 "Western Digital":"NASDAQ:WDC",
 "Kioxia":"TSE:285A",
 "Cisco":"NASDAQ:CSCO",
 "Nokia":"OMXHEX:NOKIA",
 "Ericsson":"OMXSTO:ERIC_B",
 "Ciena":"NYSE:CIEN",
 "Fujikura":"TSE:5803",
 "Sumitomo Electric":"TSE:5802",
 "NEC":"TSE:6701",
 "Lumen":"NYSE:LUMN",
 "Cloudflare":"NYSE:NET",
 "Akamai":"NASDAQ:AKAM",
 "AT&T":"NYSE:T",
 "Verizon":"NYSE:VZ",
 "Deutsche Telekom":"XETR:DTE",
 "Elastic":"NYSE:ESTC",
 "Palantir":"NASDAQ:PLTR",
 "Pure Storage":"NYSE:PSTG",
 "NetApp":"NASDAQ:NTAP",
 "Reddit":"NYSE:RDDT",
 "Shutterstock":"NYSE:SSTK",
 "Thomson Reuters":"NYSE:TRI",
 "Appen":"ASX:APX"
, "Doosan Enerbility": "KRX:034020", "Sungrow": "SZSE:300274", "HD Hyundai Electric": "KRX:267260", "Rolls-Royce Power Systems": "LSE:RR.", "Delta Electronics": "TWSE:2308", "Lite-On": "TWSE:2301", "Renesas": "TSE:6723", "Texas Instruments": "NASDAQ:TXN", "Trane Technologies": "NYSE:TT", "Johnson Controls": "NYSE:JCI", "Asia Vital Components": "TWSE:3017", "nVent": "NYSE:NVT", "Hitachi High-Tech": "TSE:6501", "Lasertec": "TSE:6920", "Advantest": "TSE:6857", "Teradyne": "NASDAQ:TER", "FormFactor": "NASDAQ:FORM", "Jacobs": "NYSE:J", "ASM International": "EURONEXT:ASM", "Atlas Copco": "OMXSTO:ATCO_A", "Ebara": "TSE:6361", "Kurita Water": "TSE:6370", "SMIC": "HKEX:981", "Samsung Electro-Mechanics": "KRX:009150", "Blackstone": "NYSE:BX", "Brookfield": "NYSE:BAM", "Blue Owl": "NYSE:OWL", "Nebius": "NASDAQ:NBIS", "Eoptolink": "SZSE:300502", "FANUC": "TSE:6954", "Yaskawa": "TSE:6506", "Samsung Electronics": "KRX:005930", "Shin-Etsu Chemical": "TSE:4063",
 "SpaceX": "NASDAQ:SPCX", "Starlink": "NASDAQ:SPCX", "xAI": "NASDAQ:SPCX", "Anthropic": "NASDAQ:ANT", "Claude": "NASDAQ:ANT", "Cerebras": "NASDAQ:CBRS", "IREN": "NASDAQ:IREN", "Agility": "NASDAQ:AGLT", "Unitree": "SSE:688836", "UBTech": "HKEX:9880", "Sanhua": "SZSE:002050", "InnoLight": "SZSE:300308", "JL MAG": "SZSE:300748", "Leader Drive": "SSE:688017", "Neo Performance": "TSX:NEO", "AT&S": "VIE:ATS", "OCI": "KRX:010060"
};

/* TradingView's free charts refuse Korea, Tokyo, Taiwan, Hong Kong and London.
   For those the pop-up draws the same company's most traded listing elsewhere,
   matched by ISIN or, for depositary receipts, by an identical market value
   (checked 28 December 2026). One without such a listing gets a link instead. */
const TVALT={"HKEX:981": "GETTEX:MKN2", "HKEX:9880": "GETTEX:7US", "KRX:000660": "NASDAQ:SKHY", "KRX:005380": "OTC:HYMLF", "KRX:005930": "OTC:SSNLF", "LSE:RR.": "OTC:RYCEY", "LSE:RSW": "OTC:RNSHF", "LSIN:KAP": "OTC:NATKY", "TSE:2802": "OTC:AJNMY", "TSE:285A": "OTC:KXIAY", "TSE:3436": "OTC:SUOPY", "TSE:4043": "OTC:TKYMY", "TSE:4062": "OTC:IBIDY", "TSE:4063": "OTC:SHECY", "TSE:5401": "OTC:NPSCY", "TSE:5802": "OTC:SMTOY", "TSE:5803": "OTC:FJIKY", "TSE:6268": "OTC:NCTKY", "TSE:6324": "GETTEX:K3R", "TSE:6361": "OTC:EBCOY", "TSE:6370": "OTC:KTWIY", "TSE:6471": "OTC:NPSKY", "TSE:6481": "OTC:THKLF", "TSE:6501": "OTC:HTHIY", "TSE:6506": "OTC:YASKY", "TSE:6594": "OTC:NJDCY", "TSE:6701": "OTC:NECPY", "TSE:6723": "OTC:RNECY", "TSE:6857": "OTC:ATEYY", "TSE:6861": "OTC:KYCCF", "TSE:6920": "OTC:LSRCY", "TSE:6954": "OTC:FANUY", "TSE:7011": "OTC:MHVIY", "TSE:8035": "OTC:TELWY", "TWSE:2317": "OTC:HNHPF"
};
/* the pop-up's own words */
const CODLG={
 unlisted:'No stock chart: this company is private, or not listed under its own name.',
 blocked:'TradingView shows this share only on its own site.',
 open:'Open the chart on TradingView',
 alt:'The chart shows the listing on {x}, because TradingView does not let other sites show the home listing on {h}.'
};

/* Company marks. Listed companies from CompaniesLogo.com; private and
   unlisted ones from their own sites' icons. Both vendored into
   assets/logos/ rather than hotlinked, because their URLs carry a content
   hash that rotates whenever a logo is updated. Maps a value-chain entity to
   its logo file; product and platform names point at the parent company's
   mark, matching how the ticker links already resolve. Entities absent here
   are private, unlisted, or simply not carried by that source. */
const LOGO={
 'Samsung Electronics':'samsung',
 'Shin-Etsu Chemical':'shin-etsu-chemical',
 'Hitachi High-Tech':'hitachi',
 'Microsoft Maia':'microsoft',
 'Meta MTIA':'meta-platforms',
 'Tesla AI5':'tesla',
 'ABB':'abb',
 'AMD':'amd',
 'ASE':'ase-group',
 'ASML':'asml',
 'AWS':'amazon',
 'AWS Trainium':'amazon',
 'Adobe':'adobe',
 'Air Liquide':'air-liquide',
 'Ajinomoto':'ajinomoto',
 'Alfa Laval':'alfa-laval',
 'Alibaba Qwen':'alibaba',
 'Amazon':'amazon',
 'Ambarella':'ambarella',
 'Amkor':'amkor-technology',
 'Amphenol':'amphenol',
 'Applied Materials':'applied-materials',
 'Arista':'arista-networks',
 'Arm':'arm-holdings',
 'Astera Labs':'astera-labs',
 'Aurubis':'aurubis',
 'Azure':'microsoft',
 'BHP':'bhp-group',
 'BMW':'bmw',
 'Boliden':'boliden',
 'Broadcom':'broadcom',
 'Cadence':'cadence-design-systems',
 'Cameco':'cameco',
 'Carpenter Technology':'carpenter-technology',
 'Caterpillar':'caterpillar',
 'Cleveland-Cliffs':'cleveland-cliffs',
 'Coherent':'coherent',
 'Confluent':'confluent',
 'Constellation':'constellation-energy',
 'Copilot':'microsoft',
 'CoreWeave':'coreweave', 'SpaceX':'spacex', 'Nebius':'nebius', 'Nscale':'nscale', 'IREN':'iren', 'ByteDance':'bytedance', 'Cerebras':'cerebras', 'Fluidstack':'fluidstack',
 'Corning':'corning',
 'Credo':'credo-technology',
 'CrowdStrike':'crowdstrike',
 'Cummins':'cummins',
 'Datadog':'datadog',
 'Deere':'deere-company',
 'Dell':'dell',
 'Digital Realty':'digital-realty',
 'Dynatrace':'dynatrace',
 'Eaton':'eaton',
 'Equinix':'equinix',
 'Fabrinet':'fabrinet',
 'Foxconn':'foxconn',
 'Freeport-McMoRan':'freeport-mcmoran',
 'GE Vernova':'ge-vernova',
 'Gemini':'google',
 'GlobalFoundries':'globalfoundries',
 'Google':'google',
 'Google Cloud':'google',
 'Google DeepMind':'google',
 'Google TPU':'google',
 'HPE':'hewlett-packard-enterprise',
 'Harmonic Drive Systems':'harmonic-drive-systems',
 'Hitachi Energy':'hitachi',
 'Howmet':'howmet-aerospace',
 'Hyundai Mobis':'hyundai-mobis',
 'Ibiden':'ibiden',
 'Intel Foundry':'intel',
 'Intuit':'intuit',
 'KLA':'kla',
 'Kazatomprom':'kazatomprom',
 'Keyence':'keyence',
 'Lam Research':'lam-research',
 'Linde':'linde',
 'Lumentum':'lumentum',
 'Lynas':'lynas',
 'Lynas Malaysia':'lynas',
 'MP Materials':'mp-materials',
 'MYR Group':'myr-group',
 'Marvell':'marvell',
 'Meta':'meta-platforms',
 'Micron':'micron-technology',
 'Microsoft':'microsoft',
 'Microsoft Entra':'microsoft',
 'Mitsubishi Heavy':'mitsubishi-heavy-industries',
 'MongoDB':'mongodb',
 'Motivair (Schneider)':'schneider-electric',
 'NSK':'nsk-ltd',
 'NVIDIA':'nvidia',
 'NVIDIA Jetson':'nvidia',
 'NVIDIA NVLink':'nvidia',
 'Nabtesco':'nabtesco-corporation',
 'NextEra':'nextera-energy',
 'Nidec':'nidec',
 'Nippon Steel':'nippon-steel',
 'Okta':'okta',
 'Oracle':'oracle',
 'POSCO':'posco',
 'Palo Alto Networks':'palo-alto-networks',
 'Prysmian':'prysmian-group',
 'Qualcomm':'qualcomm',
 'Quanta':'quanta-computer',
 'Quanta Services':'quanta-services',
 'Regal Rexnord':'regal-rexnord',
 'Renishaw':'renishaw',
 'Rio Tinto':'rio-tinto',
 'SAP':'sap',
 'SK hynix':'sk-hynix',
 'STMicroelectronics':'stmicroelectronics',
 'SUMCO':'sumco-corporation',
 'Salesforce':'salesforce',
 'Samsung':'samsung',
 'Samsung Foundry':'samsung',
 'Schneider':'schneider-electric',
 'Schneider Electric':'schneider-electric',
 'Shin-Etsu':'shin-etsu-chemical',
 'Siemens':'siemens',
 'Siemens EDA':'siemens',
 'Siemens Energy':'siemens-energy',
 'Snowflake':'snowflake',
 'Solvay':'solvay',
 'Sony':'sony',
 'Splunk (Cisco)':'splunk',
 'Supermicro':'supermicro',
 'Symbotic':'symbotic',
 'Synopsys':'synopsys',
 'THK':'thk-co',
 'TSMC':'tsmc',
 'TSMC CoWoS':'tsmc',
 'Talen':'talen-energy',
 'Tesla':'tesla',
 'Tesla FSD silicon':'tesla',
 'Tokuyama':'tokuyama-corporation',
 'Tokyo Electron':'tokyo-electron',
 'Unimicron':'unimicron',
 'Vertiv':'vertiv-holdings',
 'Vistra':'vistra',
 'Wacker Chemie':'wacker-chemie',
 'Waymo':'waymo',
 'Wistron':'wistron-corporation',
 'Zscaler':'zscaler',
 'ams OSRAM':'ams-ag'
,
 'AT&S':'ats',
 'AgiBot':'agibot',
 'Agility':'agilityrobotics',
 'Anthropic':'anthropic',
 'Apptronik':'apptronik',
 'Baseten':'baseten',
 'Bosch':'bosch',
 'Boston Dynamics':'bostondynamics',
 'Boyd':'boydcorp',
 'ChatGPT':'openai',
 'Claude':'anthropic',
 'DPR':'dpr',
 'Databricks':'databricks',
 'DeepSeek':'deepseek',
 'Figure':'figure',
 'Fireworks':'fireworks',
 'Grafana':'grafana',
 'Green Harmonic':'chinaharmonicdrive',
 'Hemlock':'hscpoly',
 'Hiwin':'hiwin',
 'InnoLight':'innolight',
 'JL MAG':'jlmag',
 'JSR':'jsr',
 'LangChain':'langchain',
 'Leader Drive':'leaderdrive',
 'LiquidStack':'liquidstack',
 'Mercor':'mercor',
 'Mistral':'mistral',
 'Mortenson':'mortenson',
 'Neo Performance':'neomaterials',
 'OpenAI':'openai',
 'Precision Castparts':'precast',
 'Rosendin':'rosendin',
 'Sanhua':'sanhuaeurope',
 'Scale AI':'scale',
 'ServiceNow':'servicenow',
 'Shinko':'shinko-el',
 'Sibelco':'sibelco',
 'Surge':'surgehq',
 'Temporal':'temporal',
 'Together':'together',
 'Turner':'turnerconstruction',
 'UBTech':'ubtrobot',
 'Unitree':'unitree',
 'Zeiss SMT':'zeiss',
 'xAI':'x',
 'AT&T':'atandt',
 'Akamai':'akamai',
 'Appen':'appen',
 'CATL':'catl',
 'Ciena':'ciena',
 'Cisco':'cisco',
 'Cloudflare':'cloudflare',
 'Collibra':'collibra',
 'Deutsche Telekom':'deutsche-telekom',
 'Elastic':'elastic',
 'Ericsson':'ericsson',
 'Fivetran':'fivetran',
 'Fluence':'fluence',
 'Huawei':'huawei',
 'Infineon':'infineon',
 'Intel':'intel',
 'Kioxia':'kioxia',
 'LG Energy Solution':'lg-energy-solution',
 'Lumen':'lumen',
 'Monolithic Power':'monolithic-power',
 'NEC':'nec',
 'NetApp':'netapp',
 'Nokia':'nokia',
 'Palantir':'palantir',
 'Pinecone':'pinecone',
 'Pure Storage':'pure-storage',
 'Reddit':'reddit',
 'Seagate':'seagate',
 'Shutterstock':'shutterstock',
 'Starlink':'starlink',
 'SubCom':'subcom',
 'Sumitomo Electric':'sumitomo-electric',
 'Thomson Reuters':'thomson-reuters',
 'VAST Data':'vast-data',
 'Verizon':'verizon',
 'Vicor':'vicor',
 'Western Digital':'western-digital'
};

/* Market capitalisation in US dollars, billions. This is the fallback: where
   the scheduled job holds a figure for a company, that one is used instead and
   refreshes daily. What remains here are the listings the data plan cannot
   reach — mostly non-US — taken at one FX snapshot so the column stays
   comparable across exchanges. A point-in-time figure that will drift; the
   company dialog says which source a given figure came from. */
const MCAP_ASOF="Sat, 05 Sep 2026 00:02:32 +0000";

const MCAP={"BHP": 228.08, "Rio Tinto": 176.73, "Boliden": 16.26, "Aurubis": 8.83, "Wacker Chemie": 5.33, "Tokuyama": 1.8, "Nippon Steel": 23.18, "POSCO": 18.92, "Lynas Malaysia": 11.11, "ABB": 174.27, "AMD": 779.62, "ASE": 81.73, "ASML": 654.92, "Adobe": 105.94, "Air Liquide": 125.98, "Ajinomoto": 31.63, "Alfa Laval": 24.02, "Alibaba Qwen": 273.9, "Amazon": 2790.0, "AWS": 2790.0, "AWS Trainium": 2790.0, "Ambarella": 2.78, "Amkor": 11.87, "Amphenol": 204.13, "Applied Materials": 360.86, "Arista": 244.4, "Arm": 269.25, "Astera Labs": 53.85, "Azure": 3710.0, "BMW": 43.68, "Boston Dynamics": 65.69, "Broadcom": 1700.0, "Cadence": 80.61, "Cameco": 43.9, "Carpenter Technology": 23.56, "Caterpillar": 374.15, "Cleveland-Cliffs": 7.13, "Coherent": 55.2, "Confluent": 11.13, "Constellation": 105.92, "Copilot": 3710.0, "CoreWeave": 49.29, "Corning": 132.91, "Credo": 32.06, "CrowdStrike": 218.2, "Cummins": 77.2, "Datadog": 76.46, "Deere": 186.99, "Dell": 338.67, "Digital Realty": 71.15, "Dynatrace": 15.0, "Eaton": 159.57, "Equinix": 102.22, "Fabrinet": 14.6, "Foxconn": 113.5, "Freeport-McMoRan": 104.44, "GE Vernova": 250.87, "Gemini": 4140.0, "GlobalFoundries": 24.81, "Google": 4140.0, "Google Cloud": 4140.0, "Google DeepMind": 4140.0, "Google TPU": 4140.0, "HPE": 69.03, "Harmonic Drive Systems": 3.47, "Hitachi Energy": 154.4, "Hiwin": 4.06, "Howmet": 103.4, "Hyundai Mobis": 27.67, "Ibiden": 36.63, "Intel Foundry": 503.38, "Intuit": 91.01, "KLA": 242.5, "Kazatomprom": 19.63, "Keyence": 120.71, "Lam Research": 384.97, "Linde": 220.15, "Lumentum": 79.05, "Lynas": 11.11, "MP Materials": 9.71, "MYR Group": 4.46, "Marvell": 196.04, "Meta": 1570.0, "Micron": 1150.0, "Microsoft": 3710.0, "Microsoft Entra": 3710.0, "Mitsubishi Heavy": 80.82, "MongoDB": 29.7, "Motivair (Schneider)": 188.07, "NSK": 3.48, "NVIDIA": 5560.0, "NVIDIA Jetson": 5560.0, "NVIDIA NVLink": 5560.0, "Nabtesco": 3.35, "NextEra": 174.03, "Nidec": 19.15, "Okta": 29.82, "Oracle": 457.36, "Palo Alto Networks": 271.61, "Prysmian": 41.49, "Qualcomm": 180.22, "Quanta": 42.05, "Quanta Services": 93.88, "Regal Rexnord": 10.85, "Renishaw": 5.08, "SAP": 249.06, "SK hynix": 889.88, "STMicroelectronics": 46.45, "SUMCO": 7.24, "Salesforce": 213.35, "Samsung": 1205.91, "Samsung Foundry": 1205.91, "Schneider": 188.07, "Schneider Electric": 188.07, "ServiceNow": 146.04, "Shin-Etsu": 68.91, "Shinko": 5.11, "Siemens": 243.16, "Siemens EDA": 243.16, "Siemens Energy": 145.53, "Snowflake": 116.87, "Solvay": 3.18, "Sony": 146.19, "Splunk (Cisco)": 430.53, "Supermicro": 26.01, "Symbotic": 25.97, "Synopsys": 75.47, "THK": 4.56, "TSMC": 1980.0, "TSMC CoWoS": 1980.0, "Talen": 15.19, "Tesla": 1400.0, "Tesla FSD silicon": 1400.0, "Tokyo Electron": 155.23, "Unimicron": 46.79, "Vertiv": 108.0, "Vistra": 50.11, "Waymo": 4140.0, "Wistron": 19.91, "Zscaler": 27.69, "ams OSRAM": 2.22};

/* The layer description: `open` says what the layer is, then its value chain told
   as a story from start to finish, one chapter at a time. Same order as CHAIN. */
const STORY={
1:{open:'A data centre does not consume computation, it consumes electricity and emits heat. This layer is the machinery that turns a fuel or a natural flow into firm, conditioned, always-on power delivered at the rack, and then removes the heat that power becomes.',
 t:'The journey of a unit of electricity',
 p:[
  ['From the ground and the sky',
   'It starts with a resource: <b>uranium</b>, <b>natural gas</b>, <b>wind</b> or <b>sunlight</b>. The resource itself is rarely the problem. Uranium has to be converted and enriched before a reactor can use it, and few plants in the world do that. Wind and sun cost nothing to collect, but they arrive when they like.'],
  ['Turning it into power',
   'A <b>power station</b> turns the resource into electricity. Gas and nuclear plants do it by spinning a <b>turbine</b>, and that is where the queue is: the heavy machines are sold years ahead, because few foundries can cast the parts that sit in the hottest gas. Wind and solar have no such turbine to wait for, so <b>batteries</b> stand beside them to carry the sunny hours into the night. A training run does not stop at dusk.'],
  ['Across the country',
   '<b>Transmission lines</b> carry the power at very high voltage: the higher the voltage, the smaller the current, and the less is lost as heat in the wire. Closer to the site the local <b>distribution</b> network takes over. Then comes the hardest door to open, the <b>grid connection</b>: a study, an agreement and a date. A site without one is only land.'],
  ['Down to a fraction of a volt',
   'Inside the fence the voltage comes down in steps. <b>Transformers</b> and <b>switchgear</b> do the heavy lowering, and transformer cores need a grain-oriented steel that few mills can make. <b>UPS cabinets</b>, batteries and <b>generators</b> stand ready in case the grid fails. Busbars bring the power to each rack, and small converters on the board take the last step, down to the fraction of a volt a chip runs on.'],
  ['Every watt comes back as heat',
   'The chip does its work, and all of that electricity becomes heat. Air can no longer carry it away from the densest racks, so <b>cold plates</b> sit on the chips with liquid running through them. <b>Coolant units</b> pass the heat to the building’s own loop, and <b>chillers</b> and cooling towers give it to the air or to water. Sometimes it warms homes nearby.'],
  ['The same story inside a machine',
   'A robot repeats the whole journey inside its body: a <b>charger</b> instead of a grid, a <b>battery</b> instead of a power station, then converters, motors, and heat to lose with no cooling plant to hand it to. How long it can run is the limit it lives with.'],
  ['What it hands on',
   'Steady power, and a way out for the heat. Every layer above depends on both.']
 ]},
2:{open:'Everything above this layer is rearranged rock. This layer covers the step between a natural deposit and an input a fab, a foundry or a turbine hall will accept — mining, smelting, refining, separation and qualification.',
 t:'The journey of a piece of rock',
 p:[
  ['Finding it',
   'Geologists prove a <b>deposit</b> in enough detail that someone will lend against it. Then come the <b>permits</b>, the consent of the people who live there, and the money. In Western countries this often takes longer than building the mine.'],
  ['Out of the ground',
   'The <b>mine</b> digs the ore, and a <b>concentrator</b> throws away most of the waste rock. Some metals are never mined for themselves: gallium comes out of aluminium production and germanium out of zinc, so a higher price does not bring much more of either.'],
  ['Pulling it apart',
   'Now the hard part. <b>Smelters</b> and <b>refineries</b> separate the metal from everything it is mixed with. Rare earths are the extreme case: they are so alike that separating them takes hundreds of stages, one after another. This step, not mining, is where supply is most concentrated, and most of the rare earth separation is in China.'],
  ['Making it pure',
   'A chip factory needs more than metal; it needs purity. <b>Polysilicon</b>, <b>gases</b> and <b>chemicals</b> are cleaned until what is left of the impurities is counted in parts per billion or less. Each step cleaner is harder than the one before, so only a handful of plants reach the top grades.'],
  ['Giving it a shape',
   'The pure material becomes something useful: silicon <b>wafers</b>, <b>magnet</b> blocks, glass rods to be drawn into <b>fibre</b>, thin sheets of <b>electrical steel</b>, turbine castings, cable. Often the value lies in how the atoms are lined up, and that comes from slow heating recipes learned over decades.'],
  ['Passing the exam',
   'Before anyone buys, the material has to pass <b>qualification</b>. A chemical approved for one chip process is not approved for the next. It takes so long that customers rarely switch, and that protects a supplier better than the ore does.'],
  ['What it hands on',
   'From here the paths split. Copper and electrical steel go to the grid; quartz, silicon and gases to the chip factory; glass into fibre; steel and cement into the building; lithium and graphite into batteries; magnets and bearing steel into robots. At the end of their lives a little comes back as <b>recycled</b> metal, and the journey starts again.']
 ]},
3:{open:'Chip design, fabrication inputs, wafer processing, packaging and test, producing the devices used throughout both central and edge AI systems. It has three separable businesses that do not buy from one another: the software a chip is designed in, the machines a chip is built with, and the fabs that run those machines.',
 t:'The journey from an idea to a chip',
 p:[
  ['An idea',
   '<b>Architects</b> decide what the chip should do, how much memory sits beside it and how much power it may use. Engineers write that down as logic, using <b>design software</b> from a handful of vendors and ready-made blocks licensed from companies such as Arm. Then they check it on computers again and again, because a mistake found later costs far more. Nothing physical exists yet.'],
  ['The drawing becomes a stencil',
   'The logic is turned into a layout, and the layout into <b>masks</b>: plates that each hold the pattern for one level of the chip, much like a stencil. This moment is called tape-out, and from here the design is committed.'],
  ['The factory is made ready',
   'The <b>fab</b> gathers what it needs from suppliers who do not buy from each other: blank <b>wafers</b>, gases and chemicals, very pure water, filtered air, and machines. The best known is the <b>lithography scanner</b>, which prints the pattern with light. For the finest patterns there is one maker, ASML, and one maker of its mirrors, Zeiss.'],
  ['Printed level by level',
   'The fab adds a film to the wafer, prints a pattern, etches it and cleans, then starts again, dozens of times. <b>Inspection tools</b> look for defects all the way, because one speck can ruin a chip. <b>Memory</b> is made in factories of its own, and only three companies make the stacked kind that AI needs.'],
  ['Joining the parts',
   'Each chip is tested while it is still on the wafer, and the good ones are cut out. Then comes <b>advanced packaging</b>: the processor and its memory are set side by side on a slice of silicon and joined so closely that they work as one. For years printing was the tightest step in the chain. More recently it has often been this one.'],
  ['The last test, and the queue',
   'The finished part is heated, stressed and <b>tested</b> before it ships. When there are more buyers than chips, the makers decide who gets them, and a place on that list can matter more than the price.'],
  ['What it hands on',
   'Processors and accelerators, memory, the switch chips and optical parts that connect them, and the small sensors and controllers that go into machines.']
 ]},
4:{open:'The machines that execute everything above them. Compute, memory, storage, networking, optics and power delivery, integrated into servers, racks and clusters — and into the far smaller edge instance inside every autonomous machine. It begins with packaged devices from layer 3, not with a fab.',
 t:'The journey from a chip to a cluster',
 p:[
  ['Five kinds of parts arrive',
   '<b>Processors</b>, <b>memory</b>, <b>networking</b>, power converters with their cold plates, and the boards and metal that hold it all. They come from different suppliers at the same time, and the slowest one sets the date. Often that is memory.'],
  ['The chip gets a home',
   'The accelerator is mounted on a <b>board</b> with its power supply and its cooling. The boards slide into a <b>server</b>, next to the ordinary processors that feed them, the storage and the network cards. Contract manufacturers such as Foxconn and Quanta do much of this assembly.'],
  ['Many chips act as one',
   'One chip is too small for a large model. Inside the <b>rack</b>, very short and very fast links join dozens of them, so they can share memory almost as if they were one. This is the <b>scale-up</b> network. It is often one supplier’s own design, which makes it hard for the buyer to leave.'],
  ['Racks become a cluster',
   '<b>Switches</b> join the racks together, with copper for the shortest runs and glass fibre beyond. This is the <b>scale-out</b> network. A training run waits for its slowest path, so the shape of this network decides how much of the hardware does useful work.'],
  ['Waking it up',
   'The metal is useless without its <b>firmware</b>, <b>drivers</b> and <b>compilers</b>. This software decides how much of the chip a programmer can reach, and it is a large part of why changing supplier is so hard. The whole cluster is then run at full strain to find the weak parts before real work begins.'],
  ['What it hands on',
   'A working machine, sold, leased or rented by the hour. Most of them end up in the halls of a data centre. A small version of the same thing, one chip with its memory on a tight power budget, goes inside a car or a robot.']
 ]},
5:{open:'The powered, cooled, connected and operated environment that central AI runs inside. It physically contains the on-site part of layer 1, central layer 4, and layers 6, 7 and 8 executing on it — though containment is not ownership, and the land, the building, the plant, the hardware and the workload may belong to five different companies.',
 t:'The journey from a field to a running hall',
 p:[
  ['Choosing the place',
   'Someone looks at a map for five things: <b>power</b>, <b>fibre</b>, <b>water</b>, land, and neighbours who will accept it. Training can go almost anywhere there is power. Answering people’s questions works better close to them.'],
  ['Collecting the promises',
   'The land is the easy part. The <b>grid connection</b>, the power contract, the fibre and the water are not, and a site becomes valuable on the day they are signed. The <b>permits</b> follow, and the people living nearby increasingly have a say.'],
  ['Who pays',
   'The largest <b>cloud companies</b> build with their own cash. <b>Developers</b> build for one tenant on a long lease, or rent space to many. The newer <b>GPU clouds</b> borrow to buy chips and rent them out by the hour, which works for as long as those chips stay in demand. The buildings may look the same; the risk inside them does not.'],
  ['Raising the building',
   'The <b>shell</b> goes up quickly. What takes time is what goes in and around it: the substation, the switchgear, the generators, the pipes and chillers, and finding enough electricians to install them.'],
  ['Filling the hall',
   'Racks, storage and network go in last, and the hall is <b>tested under full load</b> before it takes real work. From then on it has one job: cold in, heat out, power always on.'],
  ['Living with it',
   '<b>Operators</b> run it day and night. The computers are replaced several times in the life of the building, and older halls made for air cooling have to be rebuilt for liquid or retired. The building costs nearly the same whether its racks are sold or empty, so the best operators are the ones who keep it full.'],
  ['What it hands on',
   'A place where everything above can run: the computers, the data, the models and the agents. The building contains them all, but the same company rarely owns them all.']
 ]},
6:{open:'The data assets and the systems that govern them: ingestion, storage, cataloguing, cleaning, annotation, provenance, curation and retention. It feeds training, evaluation, retrieval and monitoring — four products that share infrastructure and almost nothing else.',
 t:'The journey of a record',
 p:[
  ['Where it comes from',
   'It may be a web page, a photograph, a contract or what a robot’s camera saw. Before anything else, someone has to ask whose it is and what they agreed to. These <b>rights</b> come first, because once records are mixed together nobody can tell them apart again.'],
  ['Bringing it in',
   'The data is bought, licensed or collected, then <b>ingested</b>: streamed or copied from wherever it lives. It lands in <b>storage</b>, with a <b>catalogue</b> that says what it is. For training, speed matters more than space. If the storage is slow, the most expensive machines in the building wait.'],
  ['Cleaning and teaching',
   'Duplicates, errors and junk are removed. This is not housekeeping: what is repeated in the data shapes what the model learns. Then people add what a machine cannot know. <b>Annotators</b> label, rank and correct, and more and more of them are experts in their field.'],
  ['Keeping the paperwork',
   '<b>Governance</b> tools note where each item came from, who may see it and when it must be deleted. It sounds dull, and it is what lets a company prove its rights later.'],
  ['Choosing the mixture',
   '<b>Curation</b> decides what goes into a training run, and in what proportion. The labs rarely publish this choice, and it is among the most important they make.'],
  ['Four different uses',
   'The same pipes feed four products: data to <b>train</b> on, data to <b>test</b> with, company knowledge to <b>look things up</b> in, and <b>experience</b> sent back by machines at work. The test data must never leak into the training data, or the exam is worth nothing.'],
  ['What it hands on',
   'Data a model can learn from, and be checked against. What happens in use is recorded and comes back here under the same rules, old data is deleted on time, and the next round begins.']
 ]},
7:{open:'The models themselves: the training runs that produce weights, and the inference systems that serve them. This layer buys almost everything below it and sells to almost everything above it.',
 t:'The life of a model',
 p:[
  ['A plan',
   'A small team chooses the <b>architecture</b> and runs small experiments to see how it grows. It costs little next to what follows, and decides more than anything else.'],
  ['Getting ready',
   'Two things arrive together: a <b>cluster</b>, set up so that thousands of chips work as one, and the <b>data</b>, mixed to a recipe.'],
  ['The long run',
   '<b>Pre-training</b> is one enormous calculation. The model reads the data, guesses what comes next, and adjusts itself a little after every mistake. It goes on for weeks or months. Chips fail along the way, so its progress is saved again and again. If the plan was wrong, most of the money is gone.'],
  ['Learning to behave',
   'What comes out knows a great deal and is hard to use. <b>Post-training</b> teaches it to follow instructions, to reason and to use tools, through examples, human preferences and practice on tasks that can be checked. More and more of the difference between models is made here.'],
  ['The exam',
   'Before release it is <b>tested</b> for what it can do and what it might do wrong, with questions it should never have seen. <b>Red teams</b> do their best to break it.'],
  ['Put to work',
   'The model is <b>compressed</b> so that it costs less to run, and then <b>served</b>. Training is paid for once. Every answer after that costs a little more, for as long as people keep asking, so running it efficiently decides whether it earns anything.'],
  ['What it hands on',
   'A capability that others can use: through an app, an API or a licence, or as <b>open weights</b> anyone may download. It runs in the cloud or, made small enough, inside a machine. It is watched, corrected and, before long, replaced by the next one.']
 ]},
8:{open:'The frameworks, tooling and applications that turn a model into something a business uses. It owns the customer relationship and almost none of the physical stack.',
 t:'The journey of a request',
 p:[
  ['Someone asks',
   'A person types a request, or another program sends one. A <b>gateway</b> picks the model that should answer: a large one for hard work, a cheap one for the simple cases.'],
  ['Finding out what it needs to know',
   'The model knows the world, but not the company. So the software fetches the right documents and records, remembers what was said before, and uses only what this person is allowed to see. This <b>context</b> is the scarce part. Anyone can rent the model; only the company has its own records.'],
  ['Making a plan',
   'An <b>orchestrator</b> splits the job into steps and keeps track of them. Often a fixed workflow with a model at a few points works better than letting the agent decide everything.'],
  ['Doing the work',
   '<b>Connectors</b> let it act: search a database, run code, open a browser, place an order. The work runs in a closed space, and if something fails halfway it carries on from where it stopped instead of doing the same thing twice.'],
  ['Asking a person',
   'For anything serious it stops and asks. A person approves, corrects or takes over. The result then appears in the <b>application</b> people already use, such as their customer or accounting system.'],
  ['Watched all the way',
   'A second set of software runs around every step. It gives the agent its own <b>identity</b> with few permissions, guards it against <b>attacks</b>, <b>records</b> what it does and counts what it costs. The more agents there are, the more of this is needed.'],
  ['What it hands on',
   'Finished work. This layer has no factory and almost no physical limit, so competition is open, and the advantage tends to lie with whoever already holds the customer’s data.']
 ]},
9:{open:'The communications layer that moves data, model updates and control traffic between racks, buildings, continents and machines in the field. It is the only path between the two physical enclosures in this stack — the data centre and the machine — which is why the loop cannot close without it.',
 t:'The journey of a pulse of light',
 p:[
  ['A spark',
   'A tiny <b>laser</b> turns an electrical signal into flashes of light, and a <b>detector</b> at the other end turns them back. The two are packed into a <b>transceiver</b>, a plug that fits into a switch.'],
  ['A thread of glass',
   'The light travels through <b>fibre</b>, glass so clear that a signal can go tens of kilometres before it needs help. It is drawn from a glass rod and bundled into cable. For the shortest runs, inside a rack, copper is still the better choice.'],
  ['From hall to hall',
   '<b>Switches</b> and <b>routers</b> send the traffic the right way, from rack to rack and building to building. Across a city the fibre runs in pipes under the streets, to the buildings where networks meet. The glass is cheap. The right to dig there was granted once and would be very hard to get again.'],
  ['Under the sea',
   'Longer lines cross countries and oceans. <b>Subsea cables</b> are laid by specialised ships, and outside China only three companies can deliver a system across an ocean. Distance also costs time: light in glass has a speed limit, and nobody can pay to raise it.'],
  ['The last stretch',
   'What many people ask for is <b>stored close to them</b>, so it need not cross the ocean each time. The final piece is the <b>access network</b>: fibre to the building, Wi-Fi, a mobile mast or a satellite.'],
  ['What it hands on',
   'A connection between the data centre and the world. Machines send back selected parts of what they have seen; new models and updates travel the other way, signed and released in stages; and a person can watch or take over from far away. No machine should need the link to stay safe, so that part stays on board.']
 ]},
10:{open:'Machines that sense and act in the physical world — robots, vehicles, drones. A parallel destination for model capability rather than its final form: digital applications are the other. It is where the stack stops being information and starts being mechanical, and where a Western portfolio’s geographic assumptions invert.',
 t:'The life of a robot',
 p:[
  ['Made in pieces',
   'Its frame, joints, sensors, computer, battery and hands are made side by side by different suppliers. None of them waits for the others until it is time to assemble.'],
  ['Muscles',
   'A <b>motor</b> spins fast and weakly; a joint has to turn slowly and with force. A precision <b>reducer</b> sits between the two, ground so finely that only a few firms make it at volume. Many of the motors rely on strong <b>magnets</b>, and most of those are made in China. This is the hardest part of the machine to replace.'],
  ['Senses and a brain',
   '<b>Cameras</b>, <b>lidar</b>, touch and force <b>sensors</b> tell it what is around it and what its own body is doing. An <b>onboard computer</b> runs a small model and the software that plans the next move. It has to react in thousandths of a second, which leaves no time to ask a data centre.'],
  ['Put together',
   'The parts are joined and wired, and <b>real-time control</b> teaches the machine to hold its balance. It practises in <b>simulation</b>, where falling costs nothing. Then each one is <b>calibrated</b> by itself and checked for safety.'],
  ['At work',
   'It goes to a warehouse, a factory, a field or a road. They are not all at the same point: driverless cars already carry paying passengers, factory arms are an old trade, and humanoids are only beginning. What decides whether it pays is how often a person has to step in.'],
  ['Learning from the day',
   'The machine keeps the moments that surprised it and sends them back. They travel through the network, the data layer and the model, and return as an <b>update</b>. This is the loop that makes a whole fleet better, and no one can buy that experience.'],
  ['What it hands on',
   'Work done in the real world, and the data that comes with it. When a machine wears out it is repaired, given a second life, or taken apart for its magnets, cells and metals, which go back to the start of the story.']
 ]}
};

/* ══════════════════════════════════════════════════════════════════════════
   LAYER DESCRIPTION
   What the layer physically is, the engineering that governs it, and the
   economics that follow from that engineering. Written to be read before the
   thesis: the thesis argues, this explains. Figures repeated here are the
   same ones sourced elsewhere in the layer; the physics is textbook and is
   stated without citation.
   ══════════════════════════════════════════════════════════════════════════ */
const HOWTO={
1:{
 physics:[
  ['Energy is conserved, so all of it becomes heat','Essentially every watt delivered to a rack leaves as heat. A 1 GW campus is a 1 GW heater. This is why the cooling plant scales with the compute and cannot be optimised away — it is thermodynamics, not engineering slack.'],
  ['Thermal capacity of air runs out around 30 kW a rack','Air has a volumetric heat capacity roughly 3,500 times lower than water. Past about 30 kW per rack the airflow required becomes impractical, which is why accelerator racks at 100 kW and above force direct-to-chip or immersion liquid cooling. The transition is a physical threshold, not a preference.'],
  ['Transmission loss scales with the square of current','Power is moved at high voltage and low current because resistive loss goes as I²R. Every step between the generator and the chip needs a transformer, and each transformer needs a core of grain-oriented electrical steel whose magnetic domains are aligned by a days-long annealing process.'],
  ['Firmness, not energy, is the scarce product','A model training run cannot pause at dusk. What the layer sells is availability — power at three in the morning — which is why nuclear and gas command a premium over solar with the same nameplate rating, and why a 4× overbuild plus storage is the honest comparison.'],
  ['A solar cell can use only part of the light','A photon with too little energy passes straight through. One with more than enough frees a single electron, and the rest of its energy becomes heat. For a cell made of one material this caps efficiency at about a third of the sunlight, however well it is built. Stacking a second material that catches the bluer light is the way past it.','E = hν ≥ E<sub>gap</sub>','p-gap'],
  ['A wind turbine has to let some wind through','If a rotor took all the energy, the air would stop behind it and block the air coming next. The most any rotor can take is 16/27 of it, the <b>Betz limit</b>. Power also grows with the cube of the wind speed, so a site with twice the wind gives eight times the power, and with the square of blade length, which is why turbines keep growing.','P = ½ ρ A v<sup>3</sup> C<sub>p</sub>, C<sub>p</sub> ≤ 16/27','p-betz'],
  ['A heat engine is limited by its two temperatures','Gas, nuclear and geothermal plants all turn heat into motion, and part of that heat must always be thrown away on the cold side. The hotter the inlet, the smaller that part. This is why turbine makers fight for every extra degree, and why a reactor running cooler steam turns less of its heat into electricity than a gas plant does.',null,'p-carnot'],
  ['Supply and demand must match every second','A grid stores almost nothing in its wires. If demand runs ahead, every spinning generator slows and the frequency falls; heavy rotors buy a few seconds to react. Solar panels and batteries have no such rotor, so their electronics have to imitate one. A large training cluster that starts or stops at once is felt by the whole region.','2H/f<sub>0</sub> · df/dt = P<sub>supply</sub> − P<sub>demand</sub>','p-balance']
 ],
 econ:[['~60%','Of a data centre’s lifetime non-IT cost is electricity and the plant to deliver it']],
 money:'The economics are those of a regulated-ish utility bolted to a manufacturing bottleneck. Returns do not come from generating electrons, which are close to a commodity, but from owning the equipment that conditions and moves them — turbines, transformers, switchgear, UPS and cooling — where order books are years deep and pricing has been re-rated. The binding scarcity is calendar time, not capital.'},

2:{
 physics:[
  ['Separation cost rises as concentration falls','Pulling a dilute element out of a mixed ore is governed by the entropy of mixing: the more dilute the target, the more energy and the more stages are needed. This is why refining, not mining, is the concentrated step almost everywhere in this report.'],
  ['Rare earths are chemically almost identical','The lanthanides differ mainly in the filling of an inner 4f shell, which barely changes their outer chemistry. Separating neodymium from praseodymium therefore needs hundreds of sequential solvent-extraction stages, each with a separation factor barely above one. The difficulty is intrinsic, not political.'],
  ['Purity requirements are logarithmic','Electronic-grade polysilicon is specified at eleven nines — one impurity atom in 10¹¹. Each additional nine costs disproportionately more energy and process control, which is why a handful of plants worldwide can hit the top grades.'],
  ['One stray atom in a hundred billion','A chip works because a few chosen atoms are placed in very pure silicon. A single stray boron or phosphorus atom conducts in the same way as a chosen one, so it has to be kept out. Silicon smelted for aluminium alloys is about 99% pure; the silicon a chip is grown from has eleven nines, about a billion times fewer strangers.','impurity = 10<sup>−n</sup> for n nines','p-stray'],
  ['Crystal structure is the product','Grain-oriented electrical steel, single-crystal turbine blades and semiconductor wafers are all sold on the arrangement of their atoms rather than their composition. That arrangement is produced by heat treatment schedules that are process knowledge, and process knowledge does not transfer with a licence.'],
  ['Pulling oxygen off a metal has a minimum price','Most metals are found bound to oxygen or sulphur, and breaking that bond takes a fixed amount of energy that no process can avoid. Iron gives its oxygen to carbon in a furnace. Aluminium holds on so tightly that it is split with electricity instead, which is why smelters are built beside cheap power.','ΔG = ΔH − TΔS','p-oxide'],
  ['The poorer the ore, the more rock has to move','The rock to be dug, crushed and ground grows as one over the grade. At half a part of copper in a hundred, two hundred parts of rock are handled for each part of metal. As the rich deposits run out, energy, water and waste per tonne of metal all rise together.','rock moved = 1 / (grade × recovery)','p-grade'],
  ['Every magnet has a temperature where it stops','A magnet works because its atoms point the same way. Heat shakes them, and above the <b>Curie temperature</b> the order is gone: about 310 °C for neodymium magnets. They weaken well before that, so those in hot motors get a little dysprosium or terbium, the scarcest of the rare earths they use.',null,'p-curie']
 ],
 money:'Margins sit at the refining and qualification steps, not at the mine. A mine sells a commodity into a liquid market; a separation plant sells a qualified input into a supply chain that cannot switch without requalifying a whole product line. That switching cost, not the ore body, is the moat — and it is why an export ban on separation technology is far more consequential than a tariff on the metal.'},

3:{
 physics:[
  ['Resolution is set by wavelength and aperture','Printable feature size follows the Rayleigh criterion, CD = k₁·λ/NA. Getting smaller means shorter wavelength or a larger numerical aperture. The move from 193 nm deep ultraviolet to 13.5 nm extreme ultraviolet is the reason a single company sells the machine that defines the leading edge.'],
  ['Each new light source printed finer lines','Chips were first printed with a mercury lamp at 365 nm, then with lasers at 248 and 193 nm, and now with a tin plasma at 13.5 nm. That last step made the light fourteen times shorter at once. It is so short that air and glass absorb it, so the whole machine is a vacuum full of mirrors.','365 → 248 → 193 → 13.5 nm','p-shorter'],
  ['EUV is absorbed by everything, including air','At 13.5 nm there is no transmissive lens material and no atmosphere to print through. The whole optical path is mirrors — multilayer molybdenum-silicon stacks — in vacuum, with the light generated by vaporising tin droplets with a laser. Every element of that is a separate near-monopoly.'],
  ['Chips are built one layer at a time','Deposit, coat with photoresist, expose, etch, implant, clean and polish, then repeat. A leading-edge die runs this cycle upwards of eighty times. The early layers are the critical ones, needing the most advanced machines; later layers do not, which is why mature-node equipment is a different market.'],
  ['Yield falls exponentially with defect density','Die yield goes roughly as e^(−D·A) with defect density D and die area A. Since accelerators are very large dies, tiny changes in particle contamination move economics sharply — which is why process control and metrology is its own multi-billion dollar segment.'],
  ['The bottleneck has moved to packaging','Now that a single die cannot get bigger, performance comes from bonding a logic die to stacks of memory on a silicon interposer. Advanced packaging has been a binding constraint on accelerator supply, though which step binds is a dated question: leading-edge wafers, yield, HBM, substrates, test, networking, power and cooling have each bound at different points.'],
  ['Electrons leak through walls a few atoms thick','An electron is also a wave, and a wave does not stop dead at a barrier. The chance of passing through rises exponentially as the wall gets thinner. It is why the insulator under a gate could not simply go on shrinking, and why new materials and new shapes had to replace it.','T ∝ e<sup>−2κd</sup>','p-tunnel'],
  ['A transistor cannot switch off more sharply than heat allows','At room temperature a few electrons always have enough energy to hop the barrier. Cutting the leakage tenfold takes at least 60 millivolts at the gate. That is why supply voltage has stayed near one volt while everything else shrank, and why idle chips still draw power.','S ≥ (kT/q) · ln 10 ≈ 60 mV','p-switch'],
  ['Light arrives in grains','Each extreme-ultraviolet photon carries about fourteen times the energy of the light used before, so the same dose brings fourteen times fewer of them. With so few, chance decides where they land and edges come out ragged. More light smooths them, at the cost of wafers per hour.','noise / signal = 1 / √N','p-shot']
 ],
 econ:[['>90%','TSMC share of leading-edge logic']],
 money:'Every segment here is a duopoly or a monopoly, and each one sells a tool or a service that its customer cannot design around inside a decade. Equipment vendors earn on installed base and service as much as on new tools, which smooths the cycle. The fab itself is the most capital-hungry business in the stack and the one with the least pricing freedom relative to its supplier — which is exactly why its suppliers are the better businesses.',
 src:'Process sequence and equipment positions follow Generative Value, “A Primer on Semiconductor Capital Equipment” and “An Overview of the Semiconductor Industry”.'},

4:{
 physics:[
  ['Compute is now limited by data movement, not arithmetic','Moving a number from memory costs orders of magnitude more energy than the multiply it feeds. Modern accelerator design is therefore mostly memory and interconnect design; the arithmetic units are the easy part.'],
  ['The further away the number, the more energy it takes','On a 45 nm chip, by figures published in 2014, adding two small integers took 0.03 picojoules and multiplying two 32-bit numbers 3.7. Reading one number from memory on the chip took 5, and from memory off the chip 640: over a hundred times the sum itself. It is why memory is stacked millimetres from the processor, and why lower precision saves so much.','E<sub>off-chip</sub> ≈ 170 × E<sub>multiply</sub>','p-fetch'],
  ['That is what high-bandwidth memory is for','HBM stacks DRAM dies vertically and connects them to the logic die through a very wide, very short bus on a silicon interposer. Width substitutes for clock speed, which is what keeps the power per bit tolerable.'],
  ['Training does not fit on one chip','A frontier run is split across tens of thousands of accelerators, so the fabric between them sits in the critical path. This is why scale-up links inside a rack and scale-out switching between racks are part of the compute purchase rather than an afterthought.'],
  ['Power density drives the physical design','Accelerator racks now draw an order of magnitude more than a traditional server rack, which is what pulls liquid cooling, busway and on-site electrical plant into the same buying decision.'],
  ['Chips stopped getting cooler as they shrank','Every switch of a transistor charges a tiny capacitor, and the energy goes with the square of the voltage. While voltage fell with size, smaller chips were free speed. Around 2006 it stopped falling, so each generation packs more heat into the same area. That is why clocks stalled and progress moved to many slower units side by side.','P = α C V<sup>2</sup> f','p-dennard'],
  ['A wire gets slower with the square of its length','Making a wire thinner raises its resistance, and its delay grows with resistance times capacitance, both of which grow with length. Transistors became faster while the wires between them did not, so distance on a chip costs time and energy. Good designs keep the data next to the arithmetic.','delay ∝ R C ∝ length<sup>2</sup>','p-rc'],
  ['The part that cannot be shared sets the ceiling','Adding processors speeds up only the work that can be divided. If one part in twenty has to run alone, no number of machines makes the job more than twenty times faster. In a training run that part is mostly the waiting while every machine swaps results.','speed-up = 1 / ((1 − p) + p/N)','p-amdahl']
 ],
 econ:[['85–90%','Accelerator share held by the leading vendor'],['~$3–4bn','Cost of the silicon in a gigawatt-class build']],
 money:'The highest growth in the stack and the shortest moat half-life. The defensible asset is the software ecosystem rather than the transistor, because a buyer switching vendor rewrites its kernels. Memory is a genuine oligopoly with real pricing power while HBM is tight, but it is still a cyclical commodity business underneath. Custom silicon is the structural threat: every hyperscaler large enough to amortise a design team has started one.',
 src:'Market structure follows Generative Value, “A Primer on Data Centers”.'},

5:{
 physics:[
  ['A hall is a heat exchanger with a roof','The design problem is getting cold fluid to a few hundred thousand hot points and the heat back out. Everything else — floor loading, aisle layout, redundancy topology — follows from that.'],
  ['Water and power trade against each other','Evaporative cooling is efficient but consumes water; closed-loop and air-cooled designs save water and spend electricity. Siting is largely the negotiation of that trade against local constraints.'],
  ['Utilisation is the whole economic story','The asset is fixed cost. The difference between a good and a bad operator is how much of the installed capacity is sold and running, which is why lease structure and pre-leasing matter more than construction cost per megawatt.'],
  ['Latency sets geography, but training does not care','Inference wants to be near users; training only wants power and land. That split is why the map of new capacity looks nothing like the map of existing colocation.'],
  ['Every conversion keeps a little for itself','Between the grid and the chip, power passes through a transformer, a UPS, a power supply and the converters on the board. Each loses a few parts in a hundred, the losses multiply, and all of it turns into heat that has to be cooled as well. Fewer steps is the surest saving.','η = η<sub>1</sub> × η<sub>2</sub> × η<sub>3</sub> …','p-cascade'],
  ['Queues explode near full load','Requests arrive at random. At half load a new one waits about as long as one job takes. At nine tenths it waits nine times that, and the last few steps to full are worse still. A hall that has to answer people quickly cannot be run completely full.','wait ∝ ρ / (1 − ρ)','p-queue'],
  ['With enough machines, something is always broken','A part that fails once in five years sounds reliable. Put a hundred thousand of them in one hall and more than fifty fail every day. At that size, failure is not an accident to be prevented but a condition to be designed for.','time between failures = life of one / N','p-many']
 ],
 econ:[['~$30–35m','All-in capital cost per MW of critical IT load'],['~60%','Of lifetime cost that is power-related']],
 money:'Weak moats, heavy capital, and returns that depend on the contract rather than the technology. What is genuinely scarce is not the building but the interconnection agreement and the power contract behind it — a signed grid connection in a constrained market is the real asset. The operators earning best are those who secured power years before the demand arrived.',
 src:'Cost composition follows Generative Value, “A Primer on Data Centers”.'},

6:{
 physics:[
  ['Training starves on read bandwidth, not capacity','The engineering problem is sustained throughput into the cluster, so that accelerators are not idle waiting for the next batch. Storage under a training cluster is designed around a training loop’s access pattern, not a database’s.'],
  ['Deduplication changes the model, measurably','Repeated content in a corpus does not merely waste compute; it changes what the model learns and how it behaves. Curation is a capability, not a cleanup step.'],
  ['Contamination is silent and irreversible','If evaluation data reaches training, the measurement stops working and nothing in the output says so. This is why evaluation sets are handled as a separate product with separate controls.'],
  ['Lineage cannot be added afterwards','Once records from many origins are mixed into one corpus, no downstream tool can reconstruct which licence covered which record. Provenance is either recorded at ingestion or lost.'],
  ['In many dimensions, everything is far from everything','Meaning is stored as points with hundreds or thousands of coordinates. In such a space the nearest and the farthest neighbour are almost equally distant, so tidy ways of dividing the space stop helping. Search gives up exactness, and accepts neighbours that are very probably the nearest.',null,'p-dims'],
  ['Stored bits fade','A bit is a little charge or magnetism, and it leaks away. Memory has to be refreshed many times a second, flash forgets over years, disks fail outright. Keeping data means reading it, checking it and writing it again, for as long as it matters.','charge = Q<sub>0</sub> e<sup>−t/τ</sup>','p-decay']
 ],
 money:'Three businesses with different economics. Platform and storage vendors are levered to cluster build-out and cycle with it. Annotation is a labour business with real scale and modest structural margins, exposed to how much of post-training stays human. Rights holders own the one asset here that appreciates as models improve — provided the courts leave the rights intact, which is the layer’s single largest open question.'},
7:{
 physics:[
  ['Capability scales as a power law in compute','Loss falls roughly as a power of compute, data and parameters. Power laws are brutal: each increment of capability costs multiplicatively more, which is what turns model training into an infrastructure problem rather than a software one.'],
  ['A training run is one long synchronous computation','Weights must stay consistent across the whole cluster, so the slowest link and the least reliable node set the pace. At tens of thousands of accelerators, hardware failure is a routine event that the training system has to survive.'],
  ['Inference economics are the inverse of training','Training is a large fixed cost paid once; inference is a marginal cost paid per token, forever. As usage grows, serving efficiency — quantisation, batching, caching, distillation — matters more to margin than the training run did.'],
  ['Open weights put a floor under price','Once a competent model can be downloaded, the price of an equivalent API call cannot stay far above the cost of serving it. This is the single most important economic fact about the layer.'],
  ['Attention grows with the square of the text','Every token is compared with every other, so twice the text means four times the comparisons. This is what makes long documents expensive, and why so much research goes into comparing less, or comparing more cheaply.','cost ∝ N<sup>2</sup>','p-square'],
  ['A model can speak only as fast as it can be read','To produce one token, the chip has to read nearly every active weight from memory. The speed for one user is therefore memory bandwidth divided by the size of the model, however fast the arithmetic is. It is the reason inference chips are sold on memory.','tokens/s ≤ bandwidth / bytes read per token','p-pipe'],
  ['A chip runs into its memory or its arithmetic, whichever is lower','Plot speed against the work done on each byte read, and it climbs along a slope set by memory until it meets a flat roof set by arithmetic. Writing one token at a time sits on the slope; reading a whole prompt at once sits under the roof. Serving many users together moves the work to the right, towards the roof.','speed = min(compute, bandwidth × work per byte)','p-roof'],
  ['Training feels its way downhill','The error is a landscape with billions of directions, and the only thing known is the slope at the current point. Each step moves a little way down. Too large a step overshoots, too small a one wastes the cluster, and nothing guarantees the lowest valley, only a good one.','w ← w − η ∇L','p-slope']
 ],
 econ:[['~0','Marginal cost of copying a trained weight file'],['months','Useful commercial life of a frontier lead']],
 money:'The weakest durable moat in the stack relative to the capital consumed. Weights depreciate fast, switching cost for a buyer is a prompt rewrite, and the open-weight floor keeps compressing price. What is defensible is distribution, proprietary data and the integration into a workflow — none of which is the model itself. This layer is where the most money is spent and the least of it is likely to be kept.'},
8:{
 physics:[
  ['There is no physics here, and that is the point','This is the one layer with no material constraint, no lead time and no capital intensity. Its economics are therefore pure competition: nothing physical protects an incumbent.'],
  ['Context is the scarce input','A model is a commodity; the enterprise data, permissions and process knowledge fed to it are not. Value accrues to whoever owns the context, which is usually the existing system of record rather than the newcomer.'],
  ['Agents break seat-based pricing','If software does the work rather than helping a person do it, charging per person stops tracking value delivered. Every incumbent priced per seat is exposed to a repricing it does not control.'],
  ['Consumption pricing tracks the machine, not the headcount','Vendors already billing on usage — observability, data platforms, security — benefit mechanically as agent volume rises, without changing anything about how they sell.'],
  ['Small errors multiply','If each step is right 99 times in 100, a hundred steps in a row come out right only about 37 times in 100. A long task therefore needs either steps that almost never fail, or checks along the way that catch a mistake before the next step builds on it.','P(success) = p<sup>n</sup>','p-forks'],
  ['The model sees only what fits in the window','A model has no memory between calls. All it knows about the task is the text placed in front of it, and that space is limited, costs money, and is used less well the fuller it gets. Choosing what to put there is most of the engineering.',null,'p-window'],
  ['A lost answer looks the same as lost work','When an agent asks another system to act and hears nothing, it cannot know whether the action happened. No protocol removes that doubt. The remedy is to make actions safe to repeat, so that asking twice does not pay twice.',null,'p-lost'],
  ['The slowest step sets the pace','An agent works in turns, and each one waits for the last. Making the model twice as fast changes little if most of the time goes on slow tools, web pages and people. The gains come from doing independent steps side by side.','time = Σ steps in sequence','p-wait']
 ],
 money:'The layer where AI most plausibly destroys incumbent value rather than creating it. The bull case is that owning workflow and data makes an incumbent the natural agent vendor; the bear case is that agents collapse the seat count that the incumbent’s revenue is calculated from. Both can be true for different companies in the same category, which is why this layer resists a single directional view.'},
9:{
 physics:[
  ['Distance sets the medium, not fashion','Copper carries a high-rate signal for roughly a metre or two before loss and distortion make it uneconomic; optics take over beyond that. Both are current engineering, and copper has not been displaced — it owns the short reach inside a rack.'],
  ['Light does not go faster for being important','Round-trip latency is bounded by the speed of light in glass, roughly two thirds of c. A round trip to a data centre a thousand kilometres away costs about ten milliseconds before any equipment is involved, which is why a real-time control loop cannot live there.'],
  ['Glass slows light by a third','From New York to London is about 5,570 km in a straight line. Light crosses it in 18.6 milliseconds in a vacuum and in 27.3 through ordinary glass fibre. Hollow-core fibre, which carries light through air, and lasers between satellites win that third back. Real cables are longer than the straight line, and every switch adds a delay of its own.','t = n d / c, with n ≈ 1.47 in glass','p-glass'],
  ['Link rate is not application throughput','Topology, congestion, protocol overhead, retransmission and the traffic pattern of the workload all sit between the headline number and what the application sees. Collective operations in training are especially sensitive to the slowest path, not the average one.'],
  ['The route is the asset, not the glass','Fibre is a manufactured commodity. The right of way it sits in was granted once, under permitting conditions that no longer apply, and cannot be reproduced by spending more.'],
  ['Light fades by the same share every kilometre','The best glass loses about 0.2 decibels per kilometre, which means half the light is gone after some fifteen kilometres. The loss is exponential, so a stronger laser buys little extra distance. Amplifiers along the way are what let a cable cross an ocean.','P(L) = P<sub>0</sub> · 10<sup>−αL/10</sup>','p-fade'],
  ['Noise sets how much a channel can carry','Data is sent as distinguishable levels, and noise blurs them together. Shannon showed in 1948 that every channel has a hard ceiling, set by its width and by how far the signal stands above the noise. Modern fibre links already run close to it, so growth comes from more fibres and more colours.','C = B log<sub>2</sub>(1 + S/N)','p-noise'],
  ['Radio thins out with the square of the distance','A signal spreads over a growing sphere, so at twice the distance it is four times weaker. Higher frequencies have room for more data but are stopped by walls and rain. Fast wireless therefore means many small cells close to the user, each with its own fibre.','P ∝ 1 / d<sup>2</sup>','p-spread']
 ],
 money:'Two businesses wearing one name. Route and facility owners — metro conduit, interconnection sites, subsea systems — are scarce infrastructure assets with long contracts and slow growth. The component and equipment tier is a cyclical hardware business where volumes rise at every speed transition and unit prices fall just as reliably. The common error is buying the second on the story of the first.'},
10:{
 physics:[
  ['Actuation is a torque density problem','A useful humanoid joint needs high torque at low speed in a small mass. That means a motor plus a precision reducer — harmonic or cycloidal — and those reducers are ground to micron tolerances by a small number of mostly Japanese firms. This is the binding constraint, and it is mechanical.'],
  ['Permanent magnets set the performance ceiling for one class of design','Torque density in a compact motor is most easily reached with neodymium-iron-boron magnets, with dysprosium or terbium added for heat resistance. It is a design choice rather than a physical necessity — induction, reluctance, hydraulic and pneumatic actuation all avoid them, at a cost in mass, power density or control complexity. That places the most Western-facing robotics thesis directly downstream of Chinese rare earth separation.'],
  ['Sensing returns an error signal reality actually generated','Text teaches a model what people have written about physics; sensors return what physics did. That data cannot be scraped or licensed, which is why fleet-scale operating history is the one genuinely non-replicable data asset in the report.'],
  ['Control must close the loop faster than the world moves','Manipulation needs latency budgets in milliseconds, which forces inference on board rather than in a data centre. That constrains the achievable model size, and pulls edge silicon and power budget into the design.'],
  ['Reliability compounds against you','A task with many sequential steps needs per-step reliability close to one to work end to end. This is why demonstrations generalise poorly to deployment, and why pilot-to-fleet timelines keep slipping.'],
  ['Strength grows with the square, weight with the cube','Double a machine in every direction and its limbs are four times as strong but eight times as heavy. Big robots need disproportionately bigger motors, and small ones are nimble almost for free. This is one reason humanoids are built no larger than the work requires.','strength ∝ L<sup>2</sup>, weight ∝ L<sup>3</sup>','p-cube'],
  ['Standing up is a fall that is always being corrected','A two-legged machine is an upside-down pendulum. Left alone, a small lean grows exponentially, and doubles in a fraction of a second. The controller has to see it and push back before that, many times over, for as long as the machine is on its feet.','θ̈ = (g/l) sin θ','p-pendulum'],
  ['Stopping distance grows with the square of speed','Energy of motion goes with the square of speed, and the brakes have to remove all of it. At twice the speed a vehicle needs four times the road, plus the distance covered while it is still deciding. This sets how far a sensor must see.','d = v<sup>2</sup> / (2 μ g)','p-brake']
 ],
 econ:[['~2–3','Credible suppliers of precision reducers at volume']],
 money:'Structurally the most interesting and the least investable from a Western listing. The chokepoints are real — reducers, magnets, sensors — but they sit with Japanese component makers and Chinese material processors rather than with the humanoid developers attracting the capital. Treat this layer as a diagnostic for where the physical constraints bind, not as an allocation.'},
};

/* ══════════════════════════════════════════════════════════════════════════
   TAB INTROS
   Each pane opens with the same device the Materials pane already used: a
   short title and one line saying what is about to be shown, keyed to the
   layer's own colour. The wording is per-tab, not per-layer, because the
   question each tab answers is the same in every layer.
   ══════════════════════════════════════════════════════════════════════════ */
/* ══════════════════════════════════════════════════════════════════════════
   HOW EACH LAYER IS MEASURED
   From the layer metrics database. One idea runs through all ten: a layer
   converts inputs into output, and the number that matters is not gross
   output but accepted useful output per unit of cost, energy or time.

   Every ratio here is meaningless without its functional unit, system
   boundary, quality threshold, workload, geography and period. The database
   is emphatic about that and so is the pane that renders this.

   Three formulas a layer: n is the question, w what it means, f the formula, k
   its symbols, x the example's inputs and r the same formula with them put in.
   {a|b} is a fraction, drawn as one by fx() in script.js. No library: the
   report loads no remote scripts.
   ══════════════════════════════════════════════════════════════════════════ */
const METRIC_FRAME={
 lead:'Ten layers, one measurement idea. Each converts something into something else, and the honest number is accepted useful output per unit of what it consumed — never gross output, and never a ratio without the conditions it was measured under.',
 accepted:{
   t:'Accepted useful output',
   f:'U = Q<sub>rated</sub> × T × A × u × y × q',
   w:'Rated capacity, scheduled time, availability, utilisation, yield and an acceptance factor between nought and one. Use only the factors that are independent in the layer being measured — multiplying two numbers that already contain the same loss counts it twice.'},
 ratios:[
  ['Economic productivity','U / C<sub>TCO</sub>','What one dollar buys','higher'],
  ['Unit cost','C<sub>TCO</sub> / U','What one useful unit costs','lower'],
  ['Energy productivity','U / E','What one unit of energy produces','higher'],
  ['Time productivity','U / T','How fast useful output appears','higher'],
 ],
 chain:{
   t:'Why small reliability gains compound',
   f:'Y<sub>end-to-end</sub> = Π y<sub>i</sub>',
   w:'Twenty agent steps at 99% each give 81.8% end to end. At 99.9% each they give 98.0%. A layer-level improvement that looks marginal can decide whether a system works at all.'},
 bottleneck:{
   t:'Why the slowest step sets the pace',
   f:'Q<sub>system</sub> ≤ min(Q<sub>1</sub>, Q<sub>2</sub>, … Q<sub>n</sub>)',
   w:'In a serial capacity chain, throughput is the bottleneck. This is the arithmetic behind every chokepoint argument in this report.'},
 guards:['Quality — does the output meet specification?','Reliability — is it there when required, repeatably?',
         'Latency — is it delivered soon enough to be useful?','Safety and security — does it stay inside mandatory limits?',
         'Sustainability — what energy, water, material and emissions burden?','Scalability — can capacity be added at the required cost and lead time?'],
 warn:'Safety, legal compliance and minimum quality are constraints, not quantities to trade away for a better headline ratio.',
};

const LAYER_METRICS={
1:{f:[
  {n:'What one delivered kilowatt-hour costs',
   w:'Everything the project will ever cost, divided by everything it will ever deliver, both in today’s money. The word that carries the weight is <b>delivered</b>: at the required place and hour, after losses and storage.',
   f:'LCOE = {C<sub>0</sub> + Σ (O<sub>t</sub> + F<sub>t</sub>)(1 + r)<sup>−t</sup>|Σ E<sub>t</sub> (1 + r)<sup>−t</sup>}',
   k:[['C<sub>0</sub>','cost to build'],['O<sub>t</sub>, F<sub>t</sub>','running cost and fuel in year t'],['E<sub>t</sub>','energy delivered in year t'],['r','discount rate']],
   x:'Illustrative 2026: a project costing $1.0bn over its life and delivering 5.0bn kWh, both discounted.',
   r:'{$1.0bn|5.0bn kWh} = <b>$0.20 per kWh</b>'},
  {n:'How much to build for one steady gigawatt',
   w:'A source that runs a quarter of the time needs four times the capacity, and more again for what storage loses.',
   f:'P<sub>build</sub> = {P<sub>firm</sub>|CF × η<sub>storage</sub>}',
   k:[['P<sub>firm</sub>','power needed at every hour'],['CF','capacity factor, the share of the year at full output'],['η<sub>storage</sub>','share that survives storage']],
   x:'Illustrative 2026: solar at a 25% capacity factor, 90% surviving storage.',
   r:'{1 GW|0.25 × 0.90} = <b>4.4 GW of panels</b>'},
  {n:'Why power travels at high voltage',
   w:'Loss grows with the square of the current, so it falls with the square of the voltage.',
   f:'P<sub>loss</sub> = I²R = {P²R|V²}',
   k:[['I','current'],['R','resistance of the wire'],['P','power carried'],['V','voltage']],
   x:'Illustrative 2026: the same rack power and copper, moved from 54 V to 800 V.',
   r:'{54²|800²} = {1|219} <b>of the loss</b>'}],
 kpis:[['Capacity factor','Actual MWh ÷ (nameplate MW × 8,760 h)','Production against continuous nameplate output'],
  ['Availability','Available hours ÷ scheduled hours','Whether the asset can produce when asked'],
  ['Delivery efficiency','Load-point kWh ÷ generated kWh','Transmission, conversion and storage losses'],
  ['Firm-capacity cost','Annualised system cost ÷ dependable kW','Cost of capacity at the required reliability'],
  ['Time-to-power','Date usable MW arrives − project start','The binding constraint on data-centre deployment'],
  ['Carbon intensity','Lifecycle kg CO₂e ÷ delivered kWh','Environmental guardrail'],
  ['Water intensity','Water consumed ÷ delivered kWh','Location-dependent, and traded against electricity']]},

2:{f:[
  {n:'What one qualified kilogram costs',
   w:'Only material that passes the buyer’s specification counts. What fails is cost, not output.',
   f:'c = {C<sub>total</sub>|M × R × Q}',
   k:[['C<sub>total</sub>','mining, refining, conversion and qualification'],['M','target material in the feed'],['R','share recovered'],['Q','share that passes qualification']],
   x:'Illustrative 2026: 1,000 t in the feed, 80% recovered, 95% qualified, $3.8m spent.',
   r:'{$3,800,000|1,000,000 kg × 0.80 × 0.95} = <b>$5.00 per kg</b>'},
  {n:'Why separation takes so many stages',
   w:'Each stage moves the split by a small factor. The closer two elements are in chemistry, the closer that factor is to one, and the more stages are needed.',
   f:'N<sub>min</sub> = {ln [ x<sub>P</sub> (1 − x<sub>W</sub>) ÷ x<sub>W</sub> (1 − x<sub>P</sub>) ]|ln β}',
   k:[['x<sub>P</sub>','purity of the product'],['x<sub>W</sub>','share left in the other stream'],['β','separation factor of one stage']],
   x:'Illustrative 2026: 99.9% purity on both sides, a separation factor of 1.5. This is the theoretical minimum; a working plant separates many elements in turn and needs hundreds.',
   r:'{ln 998,001|ln 1.5} = <b>34 stages at the very least</b>'},
  {n:'How concentrated the supply is',
   w:'Square each supplier’s share and add them up. One supplier gives 1; many small ones approach 0.',
   f:'HHI = Σ s<sub>i</sub>²',
   k:[['s<sub>i</sub>','share of supplier i, as a decimal']],
   x:'Illustrative 2026: three suppliers with 60%, 25% and 15%. US merger guidelines (2023) call anything above 0.18 highly concentrated.',
   r:'0.60² + 0.25² + 0.15² = <b>0.45</b>'}],
 kpis:[['Recovery yield','Recovered target material ÷ target in feed','Metallurgical conversion efficiency'],
  ['Qualification yield','Accepted mass ÷ processed mass','Fraction meeting purity and form'],
  ['Energy intensity','Process energy ÷ qualified kg','Energy burden of usable output'],
  ['Recycling input rate','Recycled feed ÷ total feed','Reliance on secondary material'],
  ['Supplier concentration','HHI = Σ s<sub>i</sub>²','Concentration, using shares as decimals'],
  ['Inventory coverage','Usable inventory ÷ expected daily demand','Days of protection'],
  ['Lead time','Receipt date − order date','Responsiveness of supply']]},

3:{f:[
  {n:'What one good chip costs',
   w:'Losses multiply at every step, and a chip that fails at the last one has already paid for all the others.',
   f:'c = {C<sub>wafer</sub> + C<sub>package</sub> + C<sub>test</sub>|N × Y<sub>fab</sub> × Y<sub>sort</sub> × Y<sub>package</sub> × Y<sub>test</sub>}',
   k:[['N','dies on the wafer'],['Y','yield: the share that survives each step'],['C','cost of each step']],
   x:'Illustrative 2026: 600 dies, yields of 80%, 98%, 95% and 99%, $20,000 in total. 442 chips survive.',
   r:'{$20,000|600 × 0.80 × 0.98 × 0.95 × 0.99} = <b>$45.21 per chip</b>'},
  {n:'Why large dies are expensive',
   w:'The chance of a die having no defect falls exponentially with its area.',
   f:'Y = e<sup> −A × D₀</sup>',
   k:[['Y','share of good dies'],['A','die area'],['D₀','defects per cm²']],
   x:'Illustrative 2026: 0.1 defects per cm². A 1 cm² die yields 90%; an 8 cm² accelerator die yields half that.',
   r:'e<sup> −8 × 0.1</sup> = <b>45% good</b>'},
  {n:'The smallest line a machine can print',
   w:'Shorter light or a wider lens prints finer lines. There is no third way that does not cost extra passes.',
   f:'CD = k₁ × {λ|NA}',
   k:[['CD','smallest printable feature'],['k₁','process factor, no lower than 0.25'],['λ','wavelength of the light'],['NA','numerical aperture of the optics']],
   x:'Illustrative 2026: k₁ of 0.3. Today’s EUV has an aperture of 0.33; High-NA raises it to 0.55 and reaches 7.4 nm.',
   r:'0.3 × {13.5 nm|0.33} = <b>12.3 nm</b>'}],
 kpis:[['Die yield','Electrically good dies ÷ gross dies','Fab conversion yield'],
  ['Package yield','Good packaged devices ÷ dies entering package','Back-end conversion'],
  ['OEE','Availability × performance × quality','Overall equipment effectiveness'],
  ['Wafer cycle time','Wafer-out − wafer-start','Speed through the fab'],
  ['Defect density','Counted defects ÷ wafer area','Process-control diagnostic'],
  ['Energy and water intensity','Fab energy or water ÷ good device','Resource burden of usable output'],
  ['Time to yield maturity','Process start → target yield','Quality and speed of the commercial ramp']]},

4:{f:[
  {n:'Useful work from each joule',
   w:'Count only the output that arrives in time. The comparison holds only for the same model, precision and response time.',
   f:'η = {T × a|P}',
   k:[['T','tokens per second'],['a','share that meets the response time'],['P','power drawn, in watts']],
   x:'Illustrative 2026: 10,000 tokens per second, 92% on time, 8,000 W.',
   r:'{10,000 × 0.92|8,000 W} = <b>1.15 tokens per joule</b>'},
  {n:'How fast one chip can answer',
   w:'To write each token the chip reads the whole model from memory once. Memory speed, not arithmetic, sets the ceiling for a single reader.',
   f:'T<sub>max</sub> = {B|N × b}',
   k:[['B','memory bandwidth'],['N','weights read per token'],['b','bytes per weight']],
   x:'Illustrative 2026: 8 TB/s of memory, a model of 70bn weights at one byte each. Serving many readers at once shares that read between them.',
   r:'{8,000 GB/s|70 GB} = <b>114 tokens per second</b>'},
  {n:'Whether arithmetic or memory is the limit',
   w:'A chip runs at the lower of two ceilings: how fast it calculates, and how fast it can be fed.',
   f:'F = min ( F<sub>peak</sub> , B × I )',
   k:[['F<sub>peak</sub>','peak calculations per second'],['B','memory bandwidth'],['I','calculations done per byte read']],
   x:'Illustrative 2026: a peak of 4,500 trillion a second, 8 TB/s of memory, 100 calculations per byte.',
   r:'min (4,500 , 8 × 100) = <b>800, or 18% of peak</b>'}],
 kpis:[['System throughput','Completed benchmark units ÷ second','Aggregate capacity'],
  ['Per-user generation rate','Output tokens ÷ active-user second','Interactive speed'],
  ['Time to first token','First-token − request timestamp','Initial responsiveness'],
  ['Time per output token','Decode duration ÷ output tokens','Streaming latency'],
  ['Accelerator utilisation','Busy time ÷ available time','Asset utilisation'],
  ['Memory-bandwidth utilisation','Sustained ÷ theoretical bandwidth','The usual real bottleneck'],
  ['Interconnect efficiency','Useful payload bandwidth ÷ link capacity','Scale-up and scale-out efficiency']]},

5:{f:[
  {n:'What the building adds to the bill',
   w:'All the power the site draws, over the power that reaches the computers. One is perfect. It says nothing about whether the computers themselves are efficient.',
   f:'PUE = {E<sub>facility</sub>|E<sub>IT</sub>}',
   k:[['E<sub>facility</sub>','all energy entering the site'],['E<sub>IT</sub>','energy reaching the IT equipment']],
   x:'Illustrative 2026: 120 MW at the fence, 100 MW at the racks. A token that costs 1.0 J at the chip costs 1.2 J at the meter.',
   r:'{120 MW|100 MW} = <b>1.20</b>'},
  {n:'What an hour of capacity must earn',
   w:'The building is paid for whether it is used or not, so the price it needs rises as occupancy falls.',
   f:'c = {C<sub>0</sub> × a|8,760 h × u} &nbsp; a = {r (1 + r)<sup>n</sup>|(1 + r)<sup>n</sup> − 1}',
   k:[['C<sub>0</sub>','cost to build one megawatt'],['a','yearly repayment, as a share of that cost'],['r, n','cost of capital, and years'],['u','share of capacity sold']],
   x:'Illustrative 2026: $12m per MW for the building alone, 10% over 15 years, 80% sold.',
   r:'{$12m × 0.131|8,760 × 0.80} = <b>$225 per MWh, before power</b>'},
  {n:'What a second power path buys',
   w:'Two independent paths fail together only when both are down at once.',
   f:'A = {MTBF|MTBF + MTTR} &nbsp; A<sub>2N</sub> = 1 − (1 − A)²',
   k:[['MTBF','average time between failures'],['MTTR','average time to repair'],['A<sub>2N</sub>','availability with two independent paths']],
   x:'Illustrative 2026: each path up 99.9% of the time, nearly nine hours down a year. Two of them, if truly independent, are down about half a minute.',
   r:'1 − (0.001)² = <b>99.9999%</b>'}],
 kpis:[['PUE','Total facility energy ÷ IT equipment energy','Facility overhead; floor is 1.0'],
  ['DCiE','IT energy ÷ total facility energy = 1/PUE','Fraction reaching the equipment'],
  ['Facility availability','SLA-compliant service time ÷ scheduled time','Power, cooling and plant reliability'],
  ['Capacity utilisation','Average IT load ÷ commissioned IT capacity','Use of what was built'],
  ['WUE','Site water consumed ÷ IT energy','Water-use effectiveness'],
  ['CUE','Operational CO₂e ÷ IT energy','Carbon-use effectiveness'],
  ['Time-to-operational-MW','Commissioned MW usable − project start','Deployment speed'],
  ['Cost per commissioned MW','Facility capital ÷ commissioned IT MW','Capital intensity']]},

6:{f:[
  {n:'What one usable answer costs',
   w:'The scores multiply, they do not average. A collection with perfect search and no right to use it is worth nothing.',
   f:'c = {C<sub>total</sub>|N × S<sub>match</sub> × S<sub>quality</sub> × S<sub>rights</sub>}',
   k:[['C<sub>total</sub>','storage, ingestion, cleaning and search'],['N','retrievals attempted'],['S<sub>match</sub>','share that found the right record'],['S<sub>quality</sub>','share correct and current'],['S<sub>rights</sub>','share that may legally be used']],
   x:'Illustrative 2026: 1,000,000 retrievals at 90%, 85% and 95%, for $10,000.',
   r:'{$10,000|1,000,000 × 0.90 × 0.85 × 0.95} = <b>1.4 cents each</b>'},
  {n:'Whether search finds what matters',
   w:'Precision is how much of what came back was useful; recall is how much of what was useful came back. The score is dragged down by the worse of the two.',
   f:'F₁ = {2 × P × R|P + R}',
   k:[['P','precision'],['R','recall']],
   x:'Illustrative 2026: 90% precision, 60% recall.',
   r:'{2 × 0.90 × 0.60|0.90 + 0.60} = <b>0.72</b>'},
  {n:'How fast storage must feed a cluster',
   w:'If the data arrives slower than this, the most expensive machines in the building stand idle.',
   f:'B = N × r × s',
   k:[['N','accelerators'],['r','samples each one consumes per second'],['s','size of a sample']],
   x:'Illustrative 2026: 10,000 accelerators, five images a second each, 2 MB an image.',
   r:'10,000 × 5 × 2 MB = <b>100 GB per second</b>'}],
 kpis:[['Storage unit cost','Storage TCO ÷ retained TB-month','Capacity economics only'],
  ['Retrieval precision','Relevant retrieved ÷ all retrieved','Noise'],
  ['Retrieval recall','Relevant retrieved ÷ all relevant','Missed knowledge'],
  ['Freshness lag','Availability − source-event timestamp','Timeliness'],
  ['Accuracy','Verified correct ÷ sampled records','Correctness'],
  ['Lineage coverage','Assets with provenance ÷ governed assets','Traceability'],
  ['Rights coverage','Assets with valid rights ÷ assets used','Legal usability'],
  ['Data utilisation','Assets used in period ÷ active governed assets','Whether the data does anything']]},
7:{f:[
  {n:'What a million tokens costs to serve',
   w:'The machine is paid for by the hour. The cost of a token is that hour, shared among every token it produced.',
   f:'c = {C<sub>hour</sub> × 10⁶|T × 3,600 × u}',
   k:[['C<sub>hour</sub>','cost of the machine per hour'],['T','tokens per second, all users together'],['u','share of the hour it is busy']],
   x:'Illustrative 2026: $4 an hour, 2,500 tokens per second, busy 60% of the time.',
   r:'{$4 × 1,000,000|2,500 × 3,600 × 0.60} = <b>$0.74 per million</b>'},
  {n:'How long a training run takes',
   w:'Every weight is used about six times for every token read: two on the way forward, four on the way back.',
   f:'t = {6 × N × D|n × F × e}',
   k:[['N','weights in the model'],['D','tokens it is trained on'],['n','accelerators'],['F','calculations per second each'],['e','share of peak achieved']],
   x:'Illustrative 2026: 400bn weights, 15 trillion tokens, 16,000 accelerators at 10¹⁵ a second and 40% of peak.',
   r:'{3.6 × 10²⁵|6.4 × 10¹⁸ per second} = <b>65 days</b>'},
  {n:'What more compute buys',
   w:'Error falls as a small power of compute. Each equal step forward costs a multiple of the one before it.',
   f:'L ∝ C<sup> −α</sup>',
   k:[['L','the model’s error in training'],['C','compute spent'],['α','a small exponent, measured by experiment']],
   x:'Illustrative 2026: an exponent of 0.05, and ten times the compute.',
   r:'10<sup> −0.05</sup> = 0.89, <b>an error 11% lower</b>'}],
 kpis:[['Task acceptance rate','Accepted ÷ evaluated outputs','Quality-adjusted success'],
  ['Capability score','Benchmark score under a fixed protocol','Task capability, not general intelligence'],
  ['Error rate','Materially incorrect ÷ evaluated outputs','Reliability risk'],
  ['Robustness delta','Baseline − out-of-distribution score','Sensitivity to change'],
  ['Training efficiency','Target-quality runs ÷ kWh or dollar','Development efficiency'],
  ['Inference efficiency','Accepted tasks ÷ kWh or dollar','Serving efficiency'],
  ['Context efficiency','Accepted performance at stated context length and cost','What more context is worth']]},
8:{f:[
  {n:'What one finished piece of work costs',
   w:'Human review and the cost of mistakes belong in the bill. Work that is completed but rejected does not count.',
   f:'c = {C<sub>models</sub> + C<sub>software</sub> + C<sub>review</sub> + C<sub>errors</sub>|N × R<sub>done</sub> × R<sub>accepted</sub>}',
   k:[['N','workflows started'],['R<sub>done</sub>','share completed'],['R<sub>accepted</sub>','share of those accepted'],['C','full cost, by cause']],
   x:'Illustrative 2026: 100,000 started, 88% completed, 97% of those accepted, $60,000 in full.',
   r:'{$60,000|100,000 × 0.88 × 0.97} = <b>$0.70 per accepted workflow</b>'},
  {n:'Why long tasks fail',
   w:'Each step has to work for the next one to matter, so small errors compound.',
   f:'R = p<sup> n</sup>',
   k:[['R','chance the whole task succeeds'],['p','chance each step succeeds'],['n','number of steps that depend on each other']],
   x:'Illustrative 2026: 20 steps, each right 99% of the time. At 95% a step, only 36% of tasks finish.',
   r:'0.99<sup>20</sup> = <b>82%</b>'},
  {n:'Whether automating it saves money',
   w:'The agent is paid for every attempt; the person is saved only on the ones that succeed.',
   f:'S = R × c<sub>person</sub> − c<sub>attempt</sub>',
   k:[['S','saving per task started'],['R','share finished and accepted'],['c<sub>person</sub>','cost of a person doing it'],['c<sub>attempt</sub>','cost of one agent attempt']],
   x:'Illustrative 2026: 85% accepted, $6.00 for a person, $0.60 an attempt. Mistakes nobody notices are not in this sum.',
   r:'0.85 × $6.00 − $0.60 = <b>$4.50 a task</b>'}],
 kpis:[['Workflow completion rate','Correctly completed ÷ initiated','End-to-end success'],
  ['Straight-through automation','Completed without human action ÷ completed','True autonomy'],
  ['Human intervention rate','Requiring intervention ÷ initiated','Supervision burden'],
  ['Error escape rate','Undetected material errors ÷ completed','Downstream risk'],
  ['Cycle time','Completion − initiation','Speed'],
  ['Tool and API success','Successful calls ÷ attempted','Integration reliability'],
  ['Security incident rate','Material incidents ÷ workflows or time','A hard guardrail, not a trade']]},
9:{f:[
  {n:'Useful data moved per joule',
   w:'Count the data that arrived, not the speed on the label. Headers and repeats are not output.',
   f:'η = {B<sub>payload</sub>|P}',
   k:[['B<sub>payload</sub>','useful bits delivered per second'],['P','power drawn, in watts']],
   x:'Illustrative 2026: a 100 Gbit/s link delivering 85 Gbit/s of payload on 1,000 W.',
   r:'{85 Gbit/s|1,000 W} = <b>85 Mbit per joule</b>'},
  {n:'The shortest possible round trip',
   w:'Light in glass covers about 200,000 km a second. No equipment can improve on this; it can only add to it.',
   f:'t = {2 × d × n|c}',
   k:[['d','distance one way'],['n','refractive index of the fibre, about 1.47'],['c','speed of light in a vacuum']],
   x:'Illustrative 2026: a data centre 1,000 km away.',
   r:'{2 × 1,000 km × 1.47|299,792 km/s} = <b>9.8 ms</b>'},
  {n:'The most a channel can carry',
   w:'A wider channel helps in proportion. A stronger signal helps less and less.',
   f:'C = W × log₂ (1 + SNR)',
   k:[['C','highest error-free data rate'],['W','width of the channel'],['SNR','signal strength over noise']],
   x:'Illustrative 2026: 100 MHz of spectrum with a signal 100 times the noise.',
   r:'100 MHz × log₂ (101) = <b>666 Mbit/s</b>'}],
 kpis:[['Goodput','Delivered application payload bits ÷ second','Useful throughput'],
  ['Link utilisation','Carried traffic ÷ usable capacity','Congestion and capital use'],
  ['Packet loss','(input − output) ÷ input','Delivery failure rate'],
  ['Latency','Receive − send timestamp','Publish p50, p95 and p99, never the mean alone'],
  ['Jitter','Variation in packet delay','Timing consistency'],
  ['Cost per delivered traffic','Lifecycle cost ÷ delivered PB','Usage economics'],
  ['Recovery time','Restoration − failure timestamp','Resilience']]},
10:{f:[
  {n:'What one good task costs',
   w:'Count accepted picks, welds or deliveries, never movements. There is no general unit of robot work.',
   f:'c = {C<sub>robot</sub> + C<sub>energy</sub> + C<sub>upkeep</sub> + C<sub>supervision</sub>|r × h × S}',
   k:[['C','cost over the period, by cause'],['r','tasks attempted per hour'],['h','hours worked'],['S','share accepted']],
   x:'Illustrative 2026: 20 picks an hour for 50 hours, 92% accepted, $4,600 in total.',
   r:'{$4,600|20 × 50 × 0.92} = <b>$5.00 per good pick</b>'},
  {n:'What a joint must hold',
   w:'Holding a weight at arm’s length takes torque that grows with both. The gearbox lets a small motor supply it.',
   f:'τ<sub>motor</sub> = {m × g × L|i × η}',
   k:[['m','mass held'],['g','gravity, 9.81 m/s²'],['L','length of the arm'],['i','gear ratio'],['η','gearbox efficiency']],
   x:'Illustrative 2026: 10 kg at 0.6 m, so 59 N·m at the joint, through a 100:1 reducer at 80%.',
   r:'{10 × 9.81 × 0.6|100 × 0.80} = <b>0.74 N·m from the motor</b>'},
  {n:'How long it works on one charge',
   w:'A bigger battery also adds weight to carry, which is why run time cannot simply be bought.',
   f:'t = {m<sub>battery</sub> × e|P<sub>average</sub>}',
   k:[['m<sub>battery</sub>','mass of the battery'],['e','energy per kilogram'],['P<sub>average</sub>','average power drawn']],
   x:'Illustrative 2026: an 8 kg pack at 250 Wh/kg, drawing 500 W on average.',
   r:'{8 kg × 250 Wh/kg|500 W} = <b>4 hours</b>'}],
 kpis:[['Task success','Accepted ÷ attempted tasks','Core effectiveness'],
  ['Good-task rate','Accepted tasks ÷ operating hour','Physical productivity'],
  ['Cost per good task','Lifecycle TCO ÷ accepted tasks','Unit economics'],
  ['Energy per good task','Robot energy ÷ accepted tasks','Energy efficiency'],
  ['Availability','Ready-to-operate ÷ scheduled time','Reliability'],
  ['Autonomy rate','Completed without intervention ÷ completed','Operational autonomy'],
  ['Interventions','Human interventions ÷ operating hour','Supervision burden'],
  ['MTBF and MTTR','Operating time ÷ failures; repair time ÷ repairs','Reliability and maintainability'],
  ['Safety incident rate','Recordable events ÷ exposure hours','Non-negotiable guardrail'],
  ['Asset-life output','Lifetime accepted tasks ÷ robot','Durability and capital productivity']]},
};

const TABINTRO={
 how:['What this layer is', null],   /* filled per layer from HOWTO[n].what */
 chain:['Who supplies whom',
   'The chains from raw input to finished output, stage by stage. Most layers run several in parallel rather than one — they converge, but they do not buy from each other. Each row is one company and what it actually supplies at that stage, with its market capitalisation and position.'],
 chainparts:['How it is made, step by step',
   'The chains from raw input to finished output, one step at a time. Most layers run several at once, and they meet at the end. Each row says what happens at that step, and where there is a chokepoint, why it is one.'],
 materials:['Material foundation',null],
 thesis:['The investment argument',
   'What the layer is worth owning for, where the binding constraint sits, and the case set out in full. This is the opinionated tab — it argues rather than describes.'],
 companies:['Top companies in this layer',
   'Every company with material exposure to this layer, with its niche share, fundamentals, and the strongest case each side of the trade would make.'],
 risks:['What breaks the thesis',
   'The failure modes specific to this layer, what each would look like early, and the signals worth monitoring before they show up in a price.'],
};

/* ══════════════════════════════════════════════════════════════════════════
   Layer marks. One line-drawn icon per layer on a 44x44 artboard, in the same
   grammar as the globe on the overview map: round caps and joins, no fill, the
   stroke inherited so each mark takes its own layer colour in both themes.
   Used in three places — the overview map, the layer rail, and the layer head.
   ══════════════════════════════════════════════════════════════════════════ */
const LAYER_ICONS={
 /* not a layer: the investor page's chokepoint and moat tab, a tower over its moat */
 moat:'<path d="M15 31 V14 H13.5 V8.5 H17.5 V11.5 H20 V8.5 H24 V11.5 H26.5 V8.5 H30.5 V14 H29 V31"/><path d="M19.5 31 V26 A2.5 2.5 0 0 1 24.5 26 V31"/><path d="M9 31 H35"/><path d="M7 36 Q10.75 33.5 14.5 36 T22 36 T29.5 36 T37 36"/>',
 /* not a layer: the investor page's deployment and markets tab, a rising line */
 market:'<path d="M9 34 H35"/><path d="M9 34 V10"/><path d="M13 28 L19 21 L24 25 L33 14"/><path d="M27 14 H33 V20"/>',
 /* not a layer: the investor page's projects tab, a building drawn on a sheet with its dimension */
 projects:'<path d="M9 9 H35 V35 H9 Z"/><path d="M14 27 V18 L20 14 L26 18 V27 Z"/><path d="M18.5 27 V22.5 H21.5 V27"/><path d="M14 31 H26"/><path d="M14 29.5 V32.5"/><path d="M26 29.5 V32.5"/><path d="M30 14 V30"/>',
 /* not a layer: the investor page's how-this-breaks tab, a page torn in two */
 breaks:'<path d="M12 22 V7 H27 L32 12 V20 L28 23 L24 19 L20 23 L16 19 Z"/><path d="M27 7 V12 H32"/><path d="M16 12 H23"/><path d="M16 15.5 H26"/><path d="M14 26 L18 23 L22 27 L26 23 L30 27 L34 24 V39 H14 Z"/><path d="M18 32 H30"/><path d="M18 35.5 H26"/>',
 /* not layers: the views inside a layer, one mark per tab */
 how:'<path d="M22 12 Q15 7.5 7 9.5 V33 Q15 31 22 35.5 Q29 31 37 33 V9.5 Q29 7.5 22 12 Z"/><path d="M22 12 V35.5"/><path d="M11.5 16 Q15 15.5 18 17"/><path d="M11.5 22 Q15 21.5 18 23"/><path d="M32.5 16 Q29 15.5 26 17"/><path d="M32.5 22 Q29 21.5 26 23"/>',
 chain:'<circle cx="10" cy="11" r="4"/><circle cx="34" cy="22" r="4"/><circle cx="10" cy="33" r="4"/><path d="M14 11 H27 Q34 11 34 18"/><path d="M34 26 Q34 33 27 33 H14"/>',
 real:'<rect x="6" y="13" width="32" height="22" rx="3.5"/><path d="M15 13 L17.5 8.5 H26.5 L29 13"/><circle cx="22" cy="24" r="6.5"/><path d="M33 18 H33.4"/>',
 materials:'<path d="M22 7 L36 14.5 V29.5 L22 37 L8 29.5 V14.5 Z"/><path d="M8 14.5 L22 22 L36 14.5"/><path d="M22 22 V37"/>',
 thesis:'<circle cx="22" cy="22" r="14"/><circle cx="22" cy="22" r="7.5"/><circle cx="22" cy="22" r="1.4"/>',
 companies:'<path d="M9 36 V13 L23 8 V36"/><path d="M23 18 H35 V36"/><path d="M6 36 H38"/><path d="M14 17 H18"/><path d="M14 23 H18"/><path d="M14 29 H18"/><path d="M28 24 H30.5"/><path d="M28 30 H30.5"/>',
 risks:'<path d="M22 8 L38 35 H6 Z"/><path d="M22 18 V26"/><path d="M22 30.4 V30.8"/>',
 0:'<circle cx="22" cy="22" r="15"/><ellipse cx="22" cy="22" rx="6.6" ry="15"/><path d="M7.4 16.5 H36.6"/><path d="M7.4 27.5 H36.6"/>',
 1:'<path d="M22 7 L12 38"/><path d="M22 7 L32 38"/><path d="M9 15 H35"/><path d="M6 23 H38"/><path d="M9 15 V18.5"/><path d="M35 15 V18.5"/><path d="M6 23 V26.5"/><path d="M38 23 V26.5"/><path d="M18.6 11 L25.4 19"/><path d="M25.4 11 L18.6 19"/><path d="M15.4 26 L28.6 36"/><path d="M28.6 26 L15.4 36"/>',
 '1p':'<rect x="8" y="8" width="28" height="28" rx="7"/><path d="M24.5 13.5 L17.5 23 H22.5 L19.5 30.5 L26.5 21 H21.5 Z"/>',
 2:'<path d="M6.5 36 L11 25.5 L22 24.5 L26 36 Z"/><path d="M26.5 36 L29 26 L37.5 27.5 L37 36 Z"/><path d="M13 24 L18 13.5 L27.5 16 L25.5 24.5"/>',
 3:'<circle cx="22" cy="22" r="15"/><g clip-path="url(#waferClip)"><path d="M6 15 H38"/><path d="M6 22 H38"/><path d="M6 29 H38"/><path d="M15 6 V38"/><path d="M22 6 V38"/><path d="M29 6 V38"/></g><path d="M19.4 7.5 L22 12.2 L24.6 7.5"/>',
 4:'<rect x="12" y="12" width="20" height="20" rx="3"/><rect x="18" y="18" width="8" height="8" rx="1.5"/><path d="M17 12 V6"/><path d="M22 12 V6"/><path d="M27 12 V6"/><path d="M17 32 V38"/><path d="M22 32 V38"/><path d="M27 32 V38"/><path d="M12 17 H6"/><path d="M12 22 H6"/><path d="M12 27 H6"/><path d="M32 17 H38"/><path d="M32 22 H38"/><path d="M32 27 H38"/>',
 5:'<rect x="6" y="8" width="32" height="7.5" rx="2.2"/><rect x="6" y="18.3" width="32" height="7.5" rx="2.2"/><rect x="6" y="28.6" width="32" height="7.5" rx="2.2"/><circle cx="11" cy="11.75" r="1.4"/><circle cx="11" cy="22.05" r="1.4"/><circle cx="11" cy="32.35" r="1.4"/><path d="M30 11.75 H34"/><path d="M30 22.05 H34"/><path d="M30 32.35 H34"/>',
 6:'<ellipse cx="22" cy="12" rx="13" ry="5"/><path d="M9 12 V32 A13 5 0 0 0 35 32 V12"/><path d="M9 22 A13 5 0 0 0 35 22"/>',
 7:'<path d="M14.6 12.8 L29.4 16.2"/><path d="M14.1 14.1 L29.9 24.9"/><path d="M14.6 21.2 L29.4 17.8"/><path d="M14.6 22.8 L29.4 26.2"/><path d="M14.1 29.9 L29.9 19.1"/><path d="M14.6 31.2 L29.4 27.8"/><circle cx="11" cy="12" r="2.9"/><circle cx="11" cy="22" r="2.9"/><circle cx="11" cy="32" r="2.9"/><circle cx="33" cy="17" r="2.9"/><circle cx="33" cy="27" r="2.9"/>',
 8:'<rect x="6" y="10" width="32" height="24" rx="3.2"/><path d="M6 17 H38"/><circle cx="10.6" cy="13.5" r="1.3"/><circle cx="14.8" cy="13.5" r="1.3"/><path d="M12 22.5 L16.5 26.5 L12 30.5"/><path d="M20 30.5 H30"/>',
 9:'<circle cx="10" cy="22" r="4"/><circle cx="34" cy="22" r="4"/><path d="M14 22 H30"/><path d="M11.6 18.1 Q22 7.5 32.4 18.1"/><path d="M11.6 25.9 Q22 36.5 32.4 25.9"/>',
 10:'<rect x="16" y="4.5" width="12" height="9.5" rx="3.2"/><circle cx="19.6" cy="9.3" r="1.3"/><circle cx="24.4" cy="9.3" r="1.3"/><path d="M22 14 V16.5"/><rect x="14" y="16.5" width="16" height="12" rx="3.2"/><path d="M14 19.5 H9.5 V26.5"/><path d="M30 19.5 H34.5 V26.5"/><path d="M18.5 28.5 V30.7"/><circle cx="18.5" cy="32.2" r="1.5"/><path d="M18.5 33.7 V36.5"/><path d="M16.2 36.5 H20.8"/><path d="M25.5 28.5 V30.7"/><circle cx="25.5" cy="32.2" r="1.5"/><path d="M25.5 33.7 V36.5"/><path d="M23.2 36.5 H27.8"/>'
};

/* The per-layer content. Names are asserted against assets/taxonomy.js below,
   so the two cannot drift apart silently. */
const LAYERS=[
{n:1,t:'Energy, power and utilities',moat:'Strong moat',mk:'good',
 detail:[
 ['Why firmness, not cheapness, decides this layer',
  'US data centre electricity demand rose from roughly 23 GW in 2023 to about 42 GW in 2026, with interconnection queues running five to seven years. Gas-fired capacity in development to serve US data centres reached 189 GW in the first half of 2026 alone. Hyperscalers have committed over 9.8 GW of nuclear across thirteen deals, but as of July 2026 only 19.6% of that committed power was actually flowing, and Western SMR deployments realistically begin between 2029 and 2035 at first-of-a-kind costs of $80–150/MWh against vendor targets of $60–80. <b>The SMR narrative runs roughly five years ahead of SMR revenue.</b> The near-term winners own firm generation that already exists and is already connected — a reactor that might exist in 2032 is not the scarce good.'],
 ['The turbine oligopoly, in numbers',
  'GE Vernova\u2019s gas turbine backlog reached 116 GW at the end of Q2 2026, up from 83 GW at end-2025 — of which roughly 53 GW is firm equipment backlog and 63 GW is paid slot reservations. Siemens Energy ended its fiscal Q3 at 69 GW; Mitsubishi Heavy at 35 GW, up from 23 GW a year earlier. Wood Mackenzie puts global heavy-duty manufacturing capacity at only 60–70 GW a year against roughly 110 GW of outstanding orders. Combined-cycle lead times stretched from 3.5 years in 2023 to around five today, and up to seven for some frames. The chokepoints are hot-section castings from a limited set of specialised foundries, and skilled welders and machinists laid off during the lean 2010s who were never replaced. Fuel is almost irrelevant — Henry Hub sat around $2.79/MMBtu in mid-August 2026. <b>Discipline born of scar tissue is the most durable form of supply discipline, because it is cultural rather than contractual.</b>'],
 ['The transformer squeeze, and its consequence',
  'US power transformer lead times average 128 weeks, with generator step-up units at 144. Prices are up 77% since 2019 on 119% demand growth. Substation transformer lead times stretched from roughly 140 weeks in 2023 to more than 160 in 2026, and data-centre-specification medium-voltage switchgear approaches two to three years. Wood Mackenzie projects the US data centre electrical equipment market growing from roughly $20bn to $65bn by 2030, with annual transformer demand potentially exceeding 9,000 units against about 1,500 today. Electrical infrastructure represents 40–50% of total build cost. <b>The consequence is already visible:</b> of roughly 12 GW of US capacity slated to come online in 2026, only about a third was under active construction, with industry estimates suggesting 30–50% of planned openings will be delayed or cancelled. This cuts both ways — bullish for equipment suppliers, bearish for anyone assuming hyperscaler capex converts smoothly into deployed compute.'],
 ['Thermal management — high growth, weaker moat',
  'The data centre liquid cooling market is projected to expand from roughly $6.6bn in 2026 to $38.4bn by 2033, a 28.7% compound rate, with direct-to-chip holding about 47% of the segment because it retrofits into standard rack designs. But the top seven players — Schneider, Vertiv, Rittal, Stulz, Boyd, CoolIT and Alfa Laval — held only around 35% of the market in 2025. <b>That is a fragmented, competitive market: high growth, structurally weaker moats than turbines or transformers.</b> Both Vertiv and Schneider bought their way in, which tells you the technology was acquirable. Growth is not the same as pricing power.'],
 ['How to hold this layer',
  'Layer 1 is the diversifier within the AI theme rather than an additional bet on it. Its correlation to the semiconductor complex is high but not total, because it has a second demand driver — electrification, grid replacement and reshoring — that continues even if AI capex plateaus. Companies where that second driver is large (Eaton, ABB, Schneider, Quanta) are more defensive; companies where it is small (Vertiv, the neocloud-adjacent names) are more levered. <b>The asymmetry that defines the layer: a $2bn campus can sit idle waiting on a $40m transformer. A supplier of a 2% cost item that gates 100% of the project has extraordinary pricing power, and that is not a temporary condition.</b>']],
 watch:[
 ['Firm backlog versus slot reservations','A rising ratio of reservations to firm orders at GE Vernova and Siemens Energy is the earliest warning that the order book is softer than the headline'],
 ['Transformer and switchgear lead times','A <em>shortening</em> lead time is the first sign the shortage is resolving and pricing power is peaking'],
 ['Announced versus under-construction capacity','Currently around one third — the cleanest proxy for whether the build-out is real or aspirational'],
 ['Incremental margin on backlog conversion','Backlog booked at today\u2019s prices against rising input costs is how great order books produce mediocre returns']],
 lede:'Generation, transmission, substations, electrical distribution gear and thermal management. An AI accelerator is a machine for converting electricity into inference — that is the whole business.',
 why:'Power has replaced silicon as the practical limit on how fast the infrastructure stack can grow. It requires <b>firm</b> power, not just power: training runs and inference serving need continuous 24/7 supply, which is why hyperscalers went to nuclear and gas rather than simply buying more renewables. The cheapest-electron framework that dominated energy investing for fifteen years does not apply here.',
 choke:'The chokepoint is <b>long-lead-time electrical equipment and turbine hot-section castings</b>, not generation. Global heavy-duty turbine capacity runs 60–70 GW a year against roughly 110 GW of outstanding orders, and the constraint is specialised foundries and skilled welders laid off during the lean 2010s.',
 facts:[['116 GW','GE Vernova turbine backlog, Q2 2026','Q2 2026','Company disclosure'],['128 wks','Large power transformer lead time','2026','Wood Mackenzie'],['~1/3','Announced 2026 US capacity under construction','2026','Industry tracking'],['40–45%','Electrical plant as a share of facility cost']],
 chart:{t:'Equipment lead times, order to delivery',u:'weeks',b:[['Distribution transformers',30],['UPS above 500 kVA',33],['Pad-mount transformers',52],['Backup generators 2MW+',65],['MV switchgear',95],['HV circuit breakers',125],['Large power transformers',128],['Generator step-up units',160],['Heavy-duty gas turbine',260]],
  note:'The gas turbine figure converts GE Vernova\u2019s stated 2031 delivery slots into weeks from a mid-2026 order. A supplier of a 2% cost item that gates 100% of the project has extraordinary pricing power.'},
 co:[
 ['GE Vernova','Heavy-duty gas turbines, grid equipment, nuclear services','$176bn total backlog; capacity 20 GW/yr rising toward 30 GW by 2030','Largest gas turbine OEM','Sold out to 2031; sits at two chokepoints simultaneously; supply discipline is cultural, born of the 2018 turbine crash','63 GW of the 116 GW backlog is paid slot reservations, which can be released; backlog booked at today\u2019s prices; wind segment drag'],
 ['Siemens Energy','Turbines, grid technology, transmission','69 GW firm turbine backlog; record order book','Second turbine OEM, leading grid technology','Grid plus turbines is two bottlenecks in one company; European listing diversifies USD exposure','Legacy wind execution history; margin recovery still in progress'],
 ['Schneider Electric','Electrical distribution, DC power architecture, Motivair liquid cooling','Broadest data centre portfolio; large services annuity','Top-tier in both power and thermal','Only supplier spanning power and cooling at scale; services revenue smooths the cycle','Top seven cooling vendors hold only ~35% share — a materially weaker moat than the power business'],
 ['Vertiv','UPS, busway, coolant distribution units, cold plates','Purest listed exposure to rack density rather than floor space','Top-two in DC power and thermal','Levered to kilowatts per rack, and density is rising faster than footprint','Highest beta to the capex cycle in both directions; fragmented cooling competition'],
 ['Eaton','Switchgear, busway, electrical components','Data centre is a growth segment inside a diversified industrial','Major US electrical supplier','Diversification lowers single-cycle risk; reshoring and electrification tailwinds independent of AI','Lower purity of AI exposure; aerospace and vehicle segments dilute the story'],
 ['Constellation Energy','Largest US nuclear fleet; long-dated hyperscaler PPAs','Firm, already-interconnected, carbon-free baseload','Largest US nuclear operator','Owns the genuinely scarce good — power that already exists and is already connected to the grid','Widely understood and priced accordingly; merchant exposure on uncontracted volume'],
 ['ABB','Switchgear, breakers, medium-voltage and UPS systems, motors and drives','Electrification is its largest business; data centres are a named growth market','Global top-tier electrification supplier','Sells into the same switchgear and power-quality queue as Schneider and Eaton, with a broader footprint outside the US','Data centres are one end market among many, so the AI exposure is less pure than Vertiv'],
 ['Quanta Services','Builds and upgrades transmission lines, substations and grid connections','Backlog driven by utility grid spending and large-load interconnections','Largest US specialty contractor for electric power infrastructure','Owns the scarce input on the grid side, skilled linemen and electricians, and is paid whether the new load is AI or reshoring','Labour-intensive, with fixed-price risk on large projects; tied to utility capital plans and permitting']],
 wrong:'Backlogs are booked at today\u2019s prices, not future prices. If castings, copper, electrical steel and skilled labour rise faster than contracted prices, a record order book converts into revenue growth with margin compression — the commonest way great backlogs produce mediocre returns.'},
{n:2,t:'Raw and processed materials',moat:'Strong moat',mk:'good',
 detail:[
 ['Refining beats mining, and it is not close',
  'The instinct is to focus on the mine. That instinct is wrong almost everywhere in this stack. China holds roughly <b>8% of copper concentrate production but 48% of smelting capacity</b>. It mines a minority of the world\u2019s rare earths but processes an estimated 86–90% of them. Reserves take a decade to develop; refineries take three to five years and require process knowledge that cannot be purchased. <b>Across every material in this layer, mining is more diversified and lower-margin than refining, separation or conversion.</b> Where listed exposure to the refining step exists — Aurubis in copper, Lynas in rare earths, Wacker in polysilicon, Linde and Air Liquide in gases — it is generally the higher-quality position.'],
  ['The most concentrated dependency in the entire stack',
  'To grow a monocrystalline silicon ingot, molten polysilicon must be held in a crucible that withstands roughly 1,400°C without contaminating the melt. The only material that works is fused quartz of extraordinary purity, and BloombergNEF estimated in 2024 that the <b>Spruce Pine district in western North Carolina supplies roughly 80% of the world\u2019s high-purity quartz sand</b>, with industry estimates putting the semiconductor-grade share above 90%. Two companies mine there: Sibelco and The Quartz Corp. Hurricane Helene forced both to halt operations in September 2024 — the closest thing to a live stress test the industry has run. <b>There is no United States export control regime covering high-purity quartz</b>, while Washington has spent heavily to break Chinese control of rare earth separation. For an investor the relevant observation is not the policy critique but the asymmetry, and the fact that this chokepoint has almost no direct listed exposure at all.'],
 ['By-products cannot respond to their own price',
  'Rhenium, gallium, germanium, indium and hafnium are all recovered as by-products of an unrelated primary metal. Rhenium — 3% to 7% by weight of a third-generation single-crystal turbine blade — comes out of copper-molybdenum production, so its supply is a function of how much copper the world happens to mine, not of what turbine makers will pay. Gallium and germanium are by-products of aluminium and zinc refining, which is precisely why China dominates them and precisely why they became the first materials placed under export control in August 2023. <b>Supply that cannot respond to price is structurally prone to acute shortage, and that is exactly what makes it an attractive policy instrument.</b>'],
 ['Material chokepoints are acute in the short run and weaker in the long run',
  'This is the distinction that separates layer 2 from layer 3. ASML\u2019s monopoly is defended by accumulated engineering. A refining monopoly is defended by capital, environmental permitting and tacit process knowledge — all replicable given enough time and political will, typically three to eight years. <b>Material constraints therefore determine the near-term shape of the build-out and the timing of bottlenecks, but they are a weak basis for a decade-long thesis on their own.</b> The single exception is where the process knowledge itself is protected: China\u2019s Announcement 62 of October 2025 banned the export of rare earth mining, smelting, separation, metal production, magnet manufacturing and recycling <em>technology</em>, including the equipment and the people who carry it. Licensing the metal is a tariff. Banning the know-how is a moat.'],
 ['The scheduled risk date',
  'The April 2025 licensing requirement on seven heavy rare earths — including the dysprosium and terbium that keep magnets working at temperature — <b>was never suspended and remains active</b>, with Chinese customs data showing exports running roughly 50% below prior levels. What was suspended in November 2025 is the October 2025 package and the United States-specific bans, and that suspension expires on 10 November 2026, with the gallium, germanium and antimony arrangement running to 27 November 2026. The IEA has assessed that full reimplementation of existing controls would cost the global economy on the order of $6.5 trillion annually. <b>This is a known, dated risk event affecting layers 1, 2, 3, 4 and 8 simultaneously</b>, which is unusual — most portfolio risks are not in the diary.']],
 watch:[
 ['Copper treatment and refining charges','Spot charges reached negative $90 a tonne in March 2026, meaning smelters paid for the right to process ore. A recovery signals concentrate supply loosening; sustained negative charges signal Western smelter closures, which concentrates refining further in China'],
 ['Any disruption at Spruce Pine','The most concentrated, least monitored and least policy-protected dependency in the infrastructure stack'],
 ['November 2026 export control expiry','A scheduled, known date affecting four layers at once'],
 ['Western separation capacity coming online','Lynas, Solvay at La Rochelle and MP Materials are the test of whether the Chinese separation lead is actually replicable'],
 ['HALEU production milestones','The hard gate on the nuclear portion of the layer 1 energy thesis, and a capacity problem rather than a cost problem']],
 lede:'Ore, brine, gas and by-product streams, and the refining, separation and transformation steps that turn them into something a fab, a transformer or a magnet can actually use.',
 why:'Everything above this layer is a claim on material that has been dug up, purified and qualified. Materials sit alongside energy at the base of the infrastructure stack because they are the two things the physical world supplies directly — and because a $38bn project can be gated by an input worth a few million dollars. <b>The relevant question is never how much of a material exists. It is who can refine it, and how long it takes to qualify an alternative.</b>',
 choke:'For most of these materials the chokepoint is <b>refining, separation and qualification rather than reserves in the ground</b> — but not for all of them: high-purity quartz is geologically concentrated, and by-product metals like gallium and germanium cannot be produced to order at any price. Mining is geographically diverse; refining is not. China holds 86–90% of rare earth separation, 48% of copper smelting against 8% of copper mining, and two mines in one North Carolina district supply roughly 80% of the world\u2019s high-purity quartz.',
 facts:[['86–90%','China share of world rare earth refining','2026','USGS'],['~80%','World high-purity quartz from one US district','2026','USGS'],['48%','China copper smelting, against 44.6% refining','2026','USGS'],['3–8 yr','Time to build alternative refining capacity']],
 chart:{t:'Concentration at the single dominant node',u:'% of world capacity',b:[['Copper mining, China',8],['Copper refining, China',44.6],['Copper smelting, China',48],['Rare earth magnets, China',70],['High-purity quartz, Spruce Pine',80],['Rare earth refining, China',86],['Electronic-grade polysilicon, top four',95],['EUV optics, Zeiss SMT',100]],
  note:'Read the gap between the first and third bars. China mines 8% of the world\u2019s copper concentrate and smelts 48% of it — the same pattern repeats in almost every material in this layer, and it is why the investable position usually sits one step above the mine.'},
 co:[
 ['MP Materials','Mountain Pass mining, separation and magnet manufacturing','The most advanced integrated non-Chinese rare earth position; Department of Defense price floor agreement','US rare earth champion','Policy-supported, vertically integrating into magnets, and structurally advantaged if controls tighten','Named on China\u2019s June 2026 export control list; depends on Chinese inputs at points in its own chain; performs when the rest of an AI portfolio is being hurt, which makes it insurance rather than growth'],
 ['Lynas Rare Earths','Mining at Mount Weld, processing in Malaysia and Australia','The most established non-Chinese separation capacity outside China','The only proven Western separator at scale','Genuinely operating separation capacity, not a development story; heavy rare earth capability is the scarce part','Chinese production is genuinely lower cost; the business is structurally challenged if controls loosen; Malaysian regulatory history'],
 ['Freeport-McMoRan','Copper mining and concentrate','Roughly 4 billion pounds of copper a year; Grasberg and Morenci','Largest listed pure-play copper miner','Inelastic copper demand from data centres, grid and EVs simultaneously; grades are declining industry-wide, which supports price','Mining is the least concentrated step in the chain and the most price-taking; Indonesian political exposure'],
 ['Aurubis','European copper smelting and refining','Europe\u2019s largest copper smelter; multi-metal recycling','Western refining capacity','The structurally interesting position: squeezed by negative treatment charges while being treated as strategic infrastructure by Western governments, a combination that historically precedes policy support','Treatment and refining charges at or below zero are a direct margin problem now; policy support is a hope, not a contract'],
 ['Cleveland-Cliffs','Grain-oriented electrical steel, flat-rolled steel','The only domestic US producer of grain-oriented electrical steel','Single-point US dependency','A genuine monopoly on an input every transformer on earth requires, with transformer prices up 77% since 2019','The good asset is embedded in a difficult, heavily cyclical steel business with meaningful leverage'],
 ['Howmet Aerospace','Single-crystal superalloy castings and forgings','Hot-section castings for gas turbines and aero engines','Cleanest listed proxy for the turbine casting bottleneck','The constraint is furnace capacity and skilled labour rather than order book, which is the more durable kind of constraint','Aerospace cycle exposure; rhenium supply is a by-product of copper-molybdenum mining and cannot respond to demand'],
 ['Linde','Industrial and electronic specialty gases','On-site plants co-located with fabs on long-term contracts','Infrastructure-like, not equipment-like','Revenue scales with wafer starts rather than with equipment purchases — a materially more stable revenue shape than semiconductor capital equipment','Utility-like growth and valuation; the AI linkage is real but dilute across a very large base'],
 ['Wacker Chemie','Electronic-grade polysilicon, silicones','One of four producers of eleven-nines electronic-grade polysilicon','Purification chokepoint','Electronic grade requires several orders of magnitude more purity than solar grade and the two are not interchangeable, which insulates it from Chinese solar overcapacity','Chemicals cyclicality and European energy costs; the solar polysilicon collapse has repeatedly obscured the electronic-grade business'],
 ['Sibelco and The Quartz Corp (private)','High-purity quartz sand from the Spruce Pine district','Roughly 80% of world high-purity quartz supply between them','The infrastructure stack\u2019s most concentrated dependency','If you could own it, you would; the qualification cycle makes substitution extremely slow','Neither is listed. This is a chokepoint with almost no direct investable exposure — which is itself worth knowing'],
 ['Shin-Etsu Chemical','Silicon wafers, photoresists, synthetic quartz and silicones','The largest silicon wafer maker, and a leading photoresist supplier','Number one in semiconductor silicon','Sits under every chip, logic and memory alike, with a conservative balance sheet','PVC and chemicals dilute the semiconductor exposure; wafer pricing is cyclical'],
 ['BHP','Copper, iron ore and potash mining','The largest listed miner, with copper a growing share of earnings','Top-tier copper producer through Escondida','Copper is the metal every layer of this stack consumes, and new mine supply takes over a decade to arrive','Earnings are still dominated by iron ore and Chinese steel demand'],
 ['Rio Tinto','Iron ore, aluminium, copper and lithium','Copper growth from Oyu Tolgoi; aluminium and lithium positions','Top-tier diversified miner','Aluminium and copper both feed power and cooling equipment, from long-life assets','Iron ore dependence on China; large projects carry execution and political risk']],
 wrong:'Material chokepoints are the most reversible kind in this report. A refining monopoly can be replicated with capital, permitting and political will in three to eight years, and Western governments are actively funding exactly that. If separation capacity outside China arrives faster than expected, or if the November 2026 controls lapse quietly, the scarcity premium in this layer compresses well before the AI build-out does. Sizing this as a hedge against the rest of the thesis is defensible; sizing it as growth is not.'},
{n:3,t:'Semiconductor production ecosystem',moat:'Very strong moat',mk:'good',
 detail:[
 ['EDA — the highest-quality business model in the infrastructure stack',
  'Per TrendForce estimates, Synopsys holds roughly 32% share, Cadence 30% and Siemens EDA 13% — about three-quarters of the global market and roughly 80% of China\u2019s. Every advanced chip in the world is designed in this software, by engineers trained on it, using IP libraries qualified against specific foundry process design kits. Switching means requalifying an entire design flow with a multi-year gap in which you ship nothing. In May 2025 the US Commerce Department required licences for EDA exports to China and Synopsys suspended guidance; the controls were rescinded roughly five weeks later. Synopsys had generated approximately $989.5m from China in FY2024, about 16% of revenue. <b>That episode is the instructive one: it demonstrated both the political fragility of the China line and how quickly the risk can reverse. Neither direction should be extrapolated.</b>'],
 ['ASML — and the disclosure change nobody discussed',
  'ASML guided FY2026 revenue to €36–40bn and reported Q1 2026 sales of €8.8bn at 53% gross margin. Year-end 2025 backlog stood at €38.8bn after Q4 net bookings of €13.2bn, with orders extending through 2027 — and notably, memory orders represented 56% of bookings, surpassing logic for the first time. It plans to ship roughly 60 low-NA EUV systems in 2026, about 25% more than 2025, targeting capacity for 80 in 2027. <b>From Q1 2026 ASML stopped publishing quarterly net bookings.</b> The stated rationale — that lumpy large orders distort the read — is defensible. It is also the kind of change that is much easier to make while orders are strong than after they turn. It is not a red flag, but it is a reason to weight TSMC capex, memory groundbreakings and wafer fab equipment forecasts more heavily.'],
 ['High-NA is a 2028 story, not a 2026 one',
  'High-NA systems cost roughly $350–400m each and print at 8nm resolution, about 1.7 times smaller, with up to 2.9x density potential. But TSMC has deferred High-NA to its A14 node around 2028, using low-NA plus multi-patterning for 2nm and A16; SemiAnalysis estimates it may not adopt until A10 around 2029–2030, because low-NA double patterning can match 8nm resolution at potentially lower cost. Intel is the aggressive first mover, deploying it for 14A. <b>Anyone underwriting ASML on near-term High-NA contribution is underwriting the wrong thing.</b> The near-term case rests on low-NA volume, installed-base service revenue and the memory cycle. Wafer fab equipment spending is forecast to grow roughly 7% in 2026 and 14% in 2027, with memory outpacing logic in both.'],
 ['TSMC — where a margin decline is a bullish signal',
  'Q2 2026 revenue of $40.2bn, up 36%, at 67.7% gross margin, with full-year growth guidance raised above 40%. Capex was raised to $60–64bn from roughly $56bn guided in January, implying second-half spending 56–75% higher year on year. 3nm runs above 100% utilisation and 2nm is booked well into 2028. Q3 gross margin guidance of 65–67% came in below elevated expectations, with the 2nm ramp expected to dilute margins by three to four points before scale efficiencies arrive. <b>This is the rare company where a capex raise and a margin decline are simultaneously bullish</b> — the spend is demand-driven and the dilution is a ramp cost, not a competitive one. But a repeated pattern of margin guide-downs alongside capex raises would eventually mean pricing power is not keeping pace with capital intensity.'],
 ['CoWoS allocation is a competitive weapon',
  'TSMC controls more than 90% of global CoWoS output, with lead times of 52 to 78 weeks. NVIDIA alone is estimated to hold roughly 60% of 2026 capacity — around 595,000 wafers — and has reportedly booked more than half of the 2026–2027 expansion; the top three customers account for an estimated 85%-plus. The supply-demand gap ran around 20% in mid-2026, narrowing toward 10% by year-end as capacity arrives, with OSAT partners adding 50,000–60,000 monthly wafers toward a possible 200,000 industry total. <b>The non-obvious consequence: competitive position in layer 4 is partly determined by procurement decisions made in layer 3.</b> AMD\u2019s MI-series volumes have been held below what the demand curve would support by packaging capacity, not design competitiveness.'],
 ['Three distinct return profiles inside one layer',
  'Owning twelve semiconductor names is not diversification — it is paying twelve sets of transaction costs to own the same cycle. The separations that matter: <b>toll collectors</b> (EDA, Arm, ASML services, consumables) with recurring revenue, low capital intensity and lower cyclical amplitude, which should be the core; <b>cycle amplifiers</b> (Lam, Applied Materials, Advantest, Besi) with higher up-cycle returns and genuine drawdowns, sized accordingly; and <b>the irreplaceable manufacturers</b> (TSMC, ASML systems) carrying the highest structural quality and the highest concentration of geopolitical risk in a single geography.']],
 watch:[
 ['TSMC incremental gross margin per incremental capex dollar','The test of whether monopoly pricing is keeping pace with rising capital intensity'],
 ['The CoWoS supply-demand gap','Closing faster than 20% toward 10% means packaging scarcity rents compress sooner than expected'],
 ['ASML memory versus logic order mix','Memory crossed 56% for the first time; memory capex is more volatile, so a rising share raises backlog cyclicality even as it raises backlog size'],
 ['Export-control legislation touching servicing','The MATCH Act, introduced in the US House on 2 April 2026, would extend restrictions to DUV immersion and ban servicing installed systems in China — high-margin annuity revenue, materially worse than a systems ban']],
 lede:'Design software and IP, wafer fabrication equipment, materials and chemicals, the foundry itself, and advanced packaging and test. Everything required to turn sand into a working advanced logic or memory die.',
 why:'This is the only layer with <b>no substitute and no workaround</b>. You can cool a data centre three ways and generate power five ways. You cannot pattern a 2nm transistor without EUV lithography, and there is exactly one supplier of it. You cannot design a modern chip without EDA software, where three companies hold three-quarters of the market. It also sells into every other technology cycle simultaneously, giving it a demand base that does not vanish if AI capex disappoints.',
 choke:'The bottleneck moved. For years it was lithography; it is now <b>advanced packaging</b> — bonding a logic die to twelve stacks of HBM on a silicon interposer. TSMC controls over 90% of global CoWoS output, and CoWoS allocation is effectively the revenue ceiling for every accelerator vendor.',
 facts:[['1','Suppliers of EUV lithography, worldwide','2026','ASML disclosure'],['&gt;90%','TSMC share of global CoWoS packaging','2026','Company disclosure'],['67.7%','TSMC gross margin, on manufacturing','Q2 2026','Company disclosure'],['52–78 wks','CoWoS packaging lead time']],
 chart:{t:'Advanced packaging demand, CoWoS wafers',u:'thousand wafers',b:[['2024',370],['2025',670],['2026 estimate',1000]],
  note:'TSMC has ramped monthly capacity from roughly 35,000 wafers at end-2024 to about 75,000 at end-2025, targeting 120,000–130,000 by end-2026 — and the lines remain fully booked. NVIDIA alone is estimated to hold about 60% of 2026 capacity.'},
 co:[
 ['ASML','EUV and DUV lithography; High-NA systems at $350–400m each','€38.8bn backlog at end-2025; FY26 guide €36–40bn; Q1 26 gross margin 53%','Sole EUV supplier worldwide','No substitute exists at the leading edge; installed-base service annuity; memory crossed 56% of Q4 bookings for the first time','Top two customers ~38% of revenue; China fell from 41% to 19% of system sales; stopped publishing quarterly bookings; High-NA revenue is a 2028+ story'],
 ['TSMC','Leading-edge foundry; CoWoS and SoIC advanced packaging','Q2 26 revenue $40.2bn, up 36%; 2026 capex raised to $60–64bn; 3nm above 100% utilisation','The leading edge and the packaging gatekeeper','67.7% margins on manufacturing is the moat proven in numbers; 2nm booked into 2028','Q3 margin guided to 65–67% on 2nm ramp dilution; single-island concentration; capital intensity rising faster than revenue'],
 ['Cadence Design Systems','Digital and analog design, simulation, verification','~30% EDA share; recurring subscription model, negligible capital intensity','Half of the EDA duopoly','Arguably the highest business quality in the entire stack — recurring revenue, no manufacturing risk, total switching costs','Valuation embeds that quality; the 2025 China licensing episode showed the political beta is real'],
 ['Synopsys','EDA plus the largest silicon IP portfolio; Ansys simulation','~32% EDA share; China was roughly 16% of FY24 revenue','Largest EDA vendor','Tools plus IP plus multiphysics; every advanced chip in the world runs through it','Higher China revenue exposure than Cadence; guidance was suspended outright during the 2025 export restriction'],
 ['Applied Materials','Deposition, etch, ion implantation, inspection','Broadest process portfolio; exposed to both logic and memory cycles','Largest equipment vendor by revenue','Benefits from logic, memory and advanced packaging equipment simultaneously','Full cyclical amplitude; China revenue share and export-control exposure'],
 ['Lam Research','Etch and deposition','Disproportionately levered to 3D scaling and HBM stack heights','Leader in etch','Cleanest listed proxy for the memory capex cycle, which is now outpacing logic','Cuts both ways — memory is the most volatile capex line in semiconductors'],
 ['KLA','Process control, metrology, inspection','Inspection steps per wafer rise structurally at 2nm and in HBM stacking','Dominant in process control','As yield becomes the binding economic variable, metrology intensity rises independent of unit volumes','Concentrated customer base; fully exposed to the equipment cycle'],
 ['ASE Technology','Outsourced assembly, packaging and test','Largest OSAT; absorbing CoWoS overflow from constrained TSMC lines','Largest outsourced packager','The most direct listed way to own packaging scarcity without owning TSMC','Structurally lower margin than foundry; capacity additions are actively closing the supply gap'],
 ['Tokyo Electron','Coater and developer tracks, etch, deposition and cleaning','Near-monopoly in the tracks paired with every EUV scanner','One of the four largest wafer-fab equipment makers','Every EUV exposure passes through its track, and it sells into both logic and memory capex','A high China revenue share exposed to export controls; sensitive to the memory cycle'],
 ['Advantest','Automated test equipment for processors and memory','The leading tester supplier for AI accelerators and HBM','Largest maker of chip test equipment, ahead of Teradyne','Test time grows with chip complexity and HBM stack height, so test spend rises faster than unit volume','A concentrated customer base, and test spend is cut early in a downturn']],
 wrong:'This is still a cyclical industry wearing a secular costume. Wafer fab equipment growth of roughly 7% in 2026 and 14% in 2027 is healthy but nothing like the rates embedded in some valuations. Semiconductor equipment has had around a dozen down-cycles in forty years; the AI cycle changed the amplitude of demand, not the existence of cyclicality.'},
{n:4,t:'Compute, memory and networking',moat:'Moderate, eroding',mk:'',
 detail:[
 ['The scale, and the customer mix nobody registered',
  'Quarter ended 26 July 2026: revenue $96.2bn, up 106% year on year and 18% sequentially; data centre $89.0bn, up 117%, representing over 92% of company revenue; GAAP operating income $63.7bn and net income $59.7bn; Q3 guidance $108bn ±2% at roughly 74% gross margin, explicitly assuming no China data centre compute revenue. Vera Rubin has entered full production and is expected at roughly 20% of data centre revenue this quarter. Fourteen consecutive earnings beats. <b>The mix matters more than the headline:</b> hyperscale grew 101% to $48.7bn while AI clouds, industrial and enterprise grew 138% to $40.3bn and is on track to become the larger half. The standard bear argument — that four customers control its fate — is weakening on the evidence, not strengthening. But concentration risk is partly being exchanged for credit risk, since sovereign and neocloud buyers carry worse balance sheets than hyperscalers.'],
 ['The bifurcation into merchant and custom tracks',
  'Broadcom reported $8.4bn of AI semiconductor revenue in Q1 FY2026, up 106%, guided $10.7bn for Q2, carries roughly $73bn of AI backlog and has publicly targeted $100bn of annual AI chip revenue by 2027. It has confirmed six major XPU customers including Google, Meta, OpenAI, Anthropic and Apple; Google has been a partner since 2014 across seven TPU generations, and OpenAI signed a multi-year agreement in October 2025 for 10 gigawatts of custom accelerators. Broadcom holds an estimated 70% of custom design services with Marvell around 25% — together roughly 95%. ASIC-based AI server shipments are projected at 27.8% of the market in 2026, growing 44.6% against 16.1% for GPU systems. The accelerator TAM has grown from roughly $55bn in 2023 to about $160bn in 2025 and toward $200bn-plus in 2026, with NVIDIA\u2019s share estimated at 87% at its 2024 peak, around 80% in 2025 and about 75% in 2026. <b>The marginal dollar of accelerator spend is increasingly captured by whoever enables custom silicon, not by whoever sells the best GPU.</b>'],
 ['Memory is taxing everyone else — and carries the biggest valuation risk',
  'The DRAM market grew roughly 80% quarter on quarter and 260% year on year in Q1 2026. HBM is estimated to grow from about $38bn in 2025 to $58bn in 2026, sold out across all three suppliers. NVIDIA\u2019s Q2 commentary flagged rising memory costs creating a near-term margin trade-off, guiding Q3 gross margin down to roughly 74% from 75%. <b>Read that carefully: the most profitable semiconductor company in history is guiding margins down because its suppliers raised prices.</b> That is value transferring up the chain against the buyer\u2019s wishes — what a genuine bottleneck looks like. But Samsung, SK hynix and Micron each crossed $1tn in market capitalisation in May 2026, with 2026 share price gains of 149%, 215% and 245% through late May. A cyclical industry is being priced as a structural one, and CXMT rising from 3% to 8% DRAM share in twelve months is the visible start of the supply response.'],
 ['Networking — where incumbency proved fragile',
  'The data centre Ethernet switch market reached $15.4bn in Q1 2026 alone, up 39.8% year on year. NVIDIA\u2019s share rose from under 4% to 21.5% in a single year, making it the number one vendor — a shift IDC has described as among the most significant it has tracked in enterprise networking. Arista holds roughly 19%. InfiniBand held roughly 80% of AI back-end networking in late 2023; Ethernet has since overtaken it, driven by RoCEv2 maturity and the Ultra Ethernet Consortium. 2026 is the first year of volume 1.6 Tbps switch deployment and the initial ramp of co-packaged optics. <b>An open standard beat a proprietary one in under three years — and the company that benefited most simply built an Ethernet product. Owning the system architecture matters more than owning the protocol.</b>'],
 ['Vendor financing is the revenue-quality question',
  'NVIDIA has disclosed approximately $279bn in supply and capacity commitments, $29bn in cloud agreements, plus long-term data centre leases and equity investments — and has provided credit support of up to $105bn tied to a single OpenAI campus in Ohio. Each individual transaction is defensible. <b>The aggregate is a structure in which supplier, financier and customer are partially the same set of parties.</b> When a supplier begins financing its customers\u2019 purchases, revenue quality declines even as revenue growth accelerates. This is not yet a problem. It is the specific thing that would become a problem first if demand softened, and it deserves quarterly attention.'],
 ['Where AMD actually stands',
  'AMD\u2019s MI350X matches Blackwell\u2019s FP8 compute and exceeds it on memory capacity, but achieves roughly 45% model FLOPs utilisation against NVIDIA\u2019s 50–55%. <b>That is a software gap, not a silicon gap</b> — and software gaps close slowly when the competitor has a two-decade head start on developer training. AMD is strategically valuable to customers precisely as a second source, which is a real business but a structurally capped one. Its volumes have also been constrained by CoWoS allocation rather than by design competitiveness, which means its share is partly determined upstream in layer 3.']],
 watch:[
 ['Custom ASIC unit growth versus merchant GPU unit growth','Currently 44.6% against 16.1% — a widening gap is the share shift becoming real'],
 ['NVIDIA gross margin against memory pricing','The direct measure of who is capturing the marginal dollar in the chain'],
 ['CXMT DRAM share','The memory supply response, and the best early warning that the cycle is turning'],
 ['Supply commitments and customer financing disclosures','The revenue-quality check on an accelerating top line']],
 lede:'The accelerators, the memory that feeds them, and the networking that binds them into a single training fabric. Highest revenue growth in the infrastructure stack, and the shortest moat half-life.',
 why:'An AI accelerator is not a compute problem, it is a <b>data movement problem</b>. Modern accelerators spend much of their time waiting for data, which is why memory bandwidth and interconnect are co-equal constraints with raw FLOPs — and why the profit pool has split three ways rather than accruing to one company. The workload is also shifting from training to inference, which systematically favours custom silicon and memory bandwidth over peak compute.',
 choke:'Three separate chokepoints, and memory is currently the tightest. <b>The most profitable chip company in history is guiding margins down because its memory suppliers raised prices</b> — value transferring up the supply chain against the buyer\u2019s wishes is what a genuine bottleneck looks like.',
 facts:[['$89.0bn','NVIDIA data centre revenue, quarter to July 2026','Q2 FY27','Company disclosure'],['+117%','Year-on-year growth in that line','Q2 FY27','Company disclosure'],['58%','SK hynix share of HBM revenue','2026','Company disclosure'],['44.6%','Custom ASIC unit growth vs 16.1% for GPUs']],
 chart:{t:'HBM revenue share, Q1 2026',u:'% of market',b:[['SK hynix',58],['Samsung',21],['Micron',21]],
  note:'HBM capacity has been sold out across all three suppliers. The global HBM market is estimated to grow from about $38bn in 2025 to $58bn in 2026. All three memory makers crossed $1tn in market value in May 2026 — which is precisely why entry valuation now matters more than the bottleneck itself.'},
 co:[
 ['NVIDIA','GB200 and GB300, Vera Rubin, NVLink, Spectrum-X, CUDA','Q2 FY27 revenue $96.2bn (+106%); gross margin 75.0%; operating margin 66.2%; Q3 guide $108bn','~75–80% of merchant accelerators','CUDA lock-in is a developer-base switching cost, not a silicon lead; sells full rack-scale systems; non-hyperscaler revenue grew 138% and is diversifying the customer base','A 75% gross margin is the largest incentive in technology to disintermediate it; $279bn of supply commitments; vendor financing of customers is appearing; China written to zero in guidance'],
 ['Broadcom','Custom XPUs; Tomahawk and Jericho switching silicon','Q1 FY26 AI semiconductor revenue $8.4bn (+106%); $73bn AI backlog; targeting $100bn annual AI revenue by 2027','~70% of custom accelerator design services','Wins whether merchant GPUs or custom silicon take share — a rare both-outcomes position; six disclosed XPU customers including Google, Meta, OpenAI and Apple','Google concentration is significant, and Google may diversify TPU design work to Marvell from FY2028'],
 ['AMD','MI-series accelerators, EPYC server CPUs','~7–10% of accelerators; MI350X matches Blackwell FP8 compute at ~45% model FLOPs utilisation vs 50–55%','Credible second source','Customers structurally want a second source and will pay to sustain one; silicon is competitive','The gap is software, not silicon; CoWoS allocation caps volume regardless of design quality'],
 ['SK hynix','HBM3E and HBM4, DRAM','~58% HBM revenue share; 29% of DRAM; sold out','HBM leader and NVIDIA\u2019s primary supplier','Purest exposure to the tightest link in the whole chain; three-player DRAM structure is genuinely improved versus history','A cyclical industry priced as structural growth; CXMT moved from 3% to 8% DRAM share in twelve months'],
 ['Micron Technology','HBM, DRAM, NAND','~21% HBM; 22% of DRAM; US-domiciled production','Third HBM supplier','Reshoring policy support the Korean suppliers do not have; HBM sold out','Peak-cycle earnings configuration; memory has had roughly a dozen down-cycles in forty years'],
 ['Marvell Technology','Custom silicon for Trainium and Maia; optical DSPs','Projected up to $11bn of AI ASIC revenue in 2026','Credible number two in custom silicon','Gaining share from a smaller base; potential Google TPU work from FY2028','Distant second to Broadcom; customer concentration and programme-win volatility'],
 ['Arista Networks','Ethernet switching; EOS network operating system','~19% of data centre Ethernet switching','Leading merchant switch vendor','EOS software is a genuine moat; deep hyperscaler relationships and Ethernet is winning the fabric war','NVIDIA went from under 4% to 21.5% share in a single year and now leads — competing against the supplier of the GPUs its switches connect'],
 ['Samsung Electronics','DRAM, HBM, NAND, foundry and devices','The largest memory maker by capacity, catching up in HBM qualification','Number one in DRAM and NAND capacity','The swing supplier of HBM: full qualification at the largest accelerator buyers adds capacity the market needs','Trailed SK hynix in HBM; foundry losses; consumer devices dilute the AI exposure'],
 ['Foxconn','AI server and rack assembly, enclosures, components and contract manufacturing','AI servers are a fast-growing share of revenue','Largest assembler of NVIDIA rack-scale systems','Builds the racks hyperscalers order, with its own enclosures, cooling and power parts','Thin assembly margins, customer concentration and tariff exposure']],
 wrong:'The base case is not that NVIDIA loses share catastrophically, but that its share drifts down while the market grows — a good outcome for the business and a potentially poor one for a stock priced on share retention. Custom ASIC shipments are growing at nearly three times the GPU rate.'},
{n:5,t:'Data centres, cloud and edge',moat:'Weak, capital-driven',mk:'warn',
 detail:[
 ['Demand is not the question — financing is',
  'Google Cloud reported $24.8bn in Q2 2026, up 82% and accelerating from 63% in Q1, with $8.8bn of operating income (roughly a 35.6% margin) and a $514bn backlog, while stating it remains supply constrained. Azure grew 43% in the quarter ended June 2026 and surpassed $100bn in annual revenue, with Microsoft first-half FY2026 capex of $72.4bn against reported commercial backlog in the $625–678bn range. AWS grew 36.7% to $42.2bn, its fastest in eighteen quarters, at roughly 39% operating margin with backlog up 150%. <b>These are not the numbers of a bubble in its final stage.</b> Revenue is accelerating at three companies simultaneously, at scale, with margins expanding and demand exceeding supply. Anyone arguing AI demand is imaginary has to explain them. The bear case here is about who finances the supply, and on what terms.'],
 ['The financing structure, in detail',
  'Morgan Stanley and J.P. Morgan project the technology sector needs roughly $1.5tn of new debt over three years. Much of it flows through layered arrangements involving private credit funds, special purpose vehicles, securitisation and conditional credit guarantees rather than plain corporate balance sheets. GPU-collateralised lending is now established practice — CoreWeave\u2019s $7.5bn facility led by Blackstone used its GPUs and customer contracts as security, split across investment-grade and speculative tranches. NVIDIA has committed more than $5bn in backstop obligations through Fluidstack to former bitcoin miners pivoting to AI infrastructure. <b>The collateral behind much of this debt is a rapidly depreciating asset whose resale value depends on continuation of the very demand cycle the debt is financing. That is a procyclical structure</b> — it works beautifully while demand grows and fails quickly if it does not. CoreWeave fell 12.1% in a single session as the 30-year Treasury yield reached 5.32%, with Nebius and TeraWulf falling alongside: the market repricing the leveraged build-out as a category, not as one company.'],
 ['CoreWeave as the case study in duration mismatch',
  'Capacity scaled from 70 MW to 1.5 GW by mid-2026 with a $104bn contracted revenue backlog. Against that: roughly $35bn of debt, $640m of quarterly interest expense, debt-to-equity of 8.94x, net-debt-to-EBITDA of 10.75x, a 59% adjusted EBITDA margin on $2.575bn of quarterly revenue, but negative free cash flow and GAAP losses. Across its first five post-IPO quarters, equity issuance totalled roughly $3.5bn against debt issuance of $18.81bn — more than five times higher. A $2.6bn leveraged loan raised in July 2026 runs roughly five years, against customer contracts averaging about three, against underlying data centre leases running up to fifteen. <b>The liabilities are long, the assets depreciate fast, and the revenue contracts are short. Borrowing long and getting paid short is the oldest failure mode in finance.</b> Take-or-pay contracts mitigate usage risk, but take-or-pay is only as good as the counterparty — and the counterparties are AI labs and intermediaries rather than investment-grade enterprises.'],
 ['The depreciation debate, and the test that resolves it',
  'Hyperscalers have progressively extended server useful lives from three or four years to five or six. Meta uses five and a half; CoreWeave raised technology equipment from five to six at the start of 2023, before it went public; Amazon shortened a subset of servers to five. Michael Burry has argued real economic life is closer to two or three years given annual architecture cycles, estimating roughly $176bn of understated depreciation and profits overstated by more than 20% across 2026–2028; Chanos and Damodaran have made related arguments. Under ASC 360, changes in useful life are treated as changes in accounting estimate applied prospectively, so restatements are not the expected outcome even if the assumptions prove too long. The hyperscaler defence is a value cascade — frontier training early, high-value inference in the middle, lower-priority batch work later. <b>Both sides are partly right and talking past each other: there are genuinely two obsolescence curves and GAAP forces one estimate per asset class.</b> Ignore the fraud framing and apply a different test — look at free cash flow rather than earnings. Depreciation is non-cash; the money left the building when the GPUs were purchased. If a business generates strong free cash flow, useful life is an accounting question. If it does not, useful life is holding up the entire earnings picture. That single test separates the hyperscalers from the neoclouds more cleanly than any other metric in the layer.'],
 ['The quality filter to apply before any valuation filter',
  'One question sorts this layer: <b>does the company fund its build-out from operating cash flow, or from debt secured against depreciating assets?</b> That separates Alphabet, Microsoft and Amazon — financing an enormous programme largely out of cash generation, with fortress balance sheets and diversified revenue — from Oracle and the neocloud complex, financing the same build-out with leverage against short contracts. These are not the same investment and should not share a discount rate. It is also worth being honest that this is the layer where an investor should take the <em>least</em> AI-specific exposure, because it is the layer that pays rather than the layer that gets paid. The hyperscalers are attractive for reasons largely independent of AI; owning them as an AI bet imports capex risk to gain exposure available more directly upstream.']],
 watch:[
 ['Cloud revenue growth versus capex growth','While revenue accelerates faster than capex the loop compounds; when capex persistently outruns revenue, it is breaking'],
 ['Announced versus under-construction capacity','Around one third currently — capex guidance and delivered compute are diverging, and most investors treat them as the same thing'],
 ['Neocloud credit spreads and new facility pricing','These move before equity prices do'],
 ['Any change in stated useful-life assumptions','A shortening would be an unusually honest signal, and a significant one']],
 lede:'The physical buildings and the operating businesses that sell capacity: hyperscale cloud, colocation and GPU-rental neoclouds. Four genuinely different business models that are routinely conflated.',
 why:'Layers 1 to 4 sell into this layer; this layer pays. That makes it where demand is validated or falsified, and where balance sheet risk concentrates. Compute must be sited somewhere with land, fibre, water and — above all — a grid connection. <b>The scarce asset is not the building but the interconnection agreement</b>, which is why sites with secured hundreds of megawatts trade as options on the entire build-out.',
 choke:'This is no longer a technology sector. It is a <b>leveraged infrastructure sector wearing technology multiples</b>. Once the build-out is financed with debt, SPVs and depreciating collateral rather than operating cash flow, the right analytical toolkit is project finance, not software.',
 facts:[['+82%','Google Cloud growth, accelerating from 63%','Q2 2026','Company disclosure'],['$1.5tn','Projected new tech-sector debt over three years','2026','Estimate — see risks'],['8.94×','CoreWeave debt-to-equity ratio','2026','Company filing'],['5–7 yrs','Grid interconnection queue','2026','FERC and RTO data']],
 chart:{t:'Hyperscale cloud growth, quarter ended June 2026',u:'% year on year',b:[['Google Cloud',82],['Microsoft Azure',43],['AWS',36.7]],
  note:'Revenue is accelerating at three companies simultaneously, at scale, with margins expanding and demand exceeding supply. Anyone arguing AI demand is imaginary has to explain this. The bear case in this layer is not about demand — it is about who finances the supply and on what terms.'},
 co:[
 ['Alphabet','Google Cloud, TPU silicon, Gemini, Search and Android distribution','Q2 26 cloud revenue $24.8bn (+82%); operating income $8.8bn; $514bn backlog; supply constrained','Fastest-growing hyperscaler','The only fully vertically integrated player — own silicon, cloud, model and distribution, so it pays neither NVIDIA\u2019s margin nor anyone else\u2019s cloud margin','Search disruption risk from AI-native interfaces; rising capex intensity; regulatory overhang'],
 ['Microsoft','Azure, Copilot, Maia silicon, OpenAI partnership','Azure +43% and past $100bn annual revenue; commercial backlog reported $625–678bn; H1 FY26 capex $72.4bn','Largest enterprise distribution surface','Distribution across Windows, Office and Azure is the deepest in enterprise; demand continues to exceed available supply','The OpenAI relationship is simultaneously the largest asset and the largest single-counterparty concentration in the company'],
 ['Amazon','AWS, Trainium and Inferentia silicon, Bedrock','Q2 26 AWS revenue $42.2bn (+36.7%), fastest in 18 quarters; ~39% operating margin; backlog up 150%','Largest cloud by revenue','Reacceleration plus own silicon reducing NVIDIA dependence; Anthropic has committed over $100bn to AWS technologies','Lost share to Azure and Google Cloud over several years; retail business dilutes the multiple'],
 ['Meta Platforms','Hyperion 5 GW campus, MTIA silicon, open-weight models','Hyperion over $50bn with a Blue Owl JV; 2.6 GW of nuclear PPAs signed January 2026','Largest non-cloud AI spender','The purest test of AI return on investment — with no cloud revenue line, returns must show up in advertising performance','No cloud revenue means capex has no direct offset; the hardest of the four to evaluate on returns'],
 ['Oracle','OCI; very large contracted AI backlogs','Substantial debt raised against a concentrated set of AI counterparties','Aggressive late entrant','Enormous contracted backlog and Stargate participation give visible forward revenue','The highest-risk model among large operators — hyperscaler ambitions on a weaker balance sheet with worse customer diversification'],
 ['CoreWeave','GPU rental at scale','1.5 GW capacity; $104bn backlog; ~$35bn debt; net debt/EBITDA 10.75×; $18.8bn debt vs $3.5bn equity issued post-IPO','Largest pure-play neocloud','Genuine backlog and genuine execution; take-or-pay contracts protect against usage shortfalls','Five-year loans against three-year customer contracts and fifteen-year leases; a credit instrument with equity-like volatility, not a growth stock'],
 ['Equinix','Interconnection-focused colocation','Owns the neutral meet-me points where networks physically join','Largest interconnection REIT','Interconnection revenue is the moat, not the floor space; durable underlying assets','Slower growth; AI training workloads favour hyperscale self-build over retail colocation'],
 ['Digital Realty','Wholesale and colocation data centres','A global portfolio with powered land held for expansion','Second-largest listed data-centre owner','Owns powered capacity in markets where a new grid connection takes years','Hyperscalers increasingly self-build; the REIT structure limits retained capital']],
 wrong:'Depreciation assumptions are load-bearing for reported earnings. Hyperscalers use five to six years; critics including Burry, Chanos and Damodaran argue two to three. If useful lives compress from six years to four, the effect on hyperscaler profits is material and on neocloud viability is existential.'},
{n:6,t:'Data and knowledge infrastructure',moat:'Conditional — rights, not volume',mk:'mixed',
 detail:[
 ['Why data was understated as one card',
  'In the earlier map, data was a single box inside the model layer, positioned as a training input. That framing does three things wrong. It treats data as something consumed once, when in practice the same infrastructure serves evaluation, retrieval, monitoring, personalisation, simulation and post-incident investigation. It puts data downstream of compute, when the two are parallel inputs to model development and neither buys from the other. And it hides the part that actually decides whether a data position is worth anything, which is not the volume but <b>the rights, the lineage and the ability to use the same data repeatedly and lawfully.</b>'],
 ['Possession is not ownership, and ownership is not the right to train',
  'These are three separate states and the industry routinely collapses them into one. An enterprise can hold a customer’s records without owning them. It can own a corpus and still lack the licence to train a model on it. It can have a licence today that terminates in two years, at which point the trained weights raise a question no one has settled. <b>Origin, licence, consent, purpose and retention have to be tracked as separate fields against every record</b>, because a claim about any one of them tells you nothing about the others. Litigation across several jurisdictions is currently deciding how much of the existing corpus was ever usable, and the answers are arriving unevenly.'],
 ['Volume is the least interesting property',
  'More data is not automatically better. Deduplication changes model behaviour measurably; mixture design — what proportion of what kind of text, code, image and interaction — is a larger lever on final capability than raw token count, and it is among the least published decisions in the entire stack. The corollary matters for investors: <b>a proprietary corpus is not automatically a moat.</b> It becomes one only where it improves outcomes on tasks customers pay for, can be used repeatedly without fresh legal risk, and cannot be adequately approximated by synthetic generation or by a competitor’s different corpus. Most claimed data moats fail at least one of those three tests.'],
 ['The unglamorous constraint is read bandwidth',
  'The engineering problem in this layer is not storing the data. It is feeding it to a cluster fast enough that expensive accelerators are not idle. Large training runs starve on sustained read throughput rather than on capacity, which is why the storage tier under AI clusters looks different from ordinary enterprise storage — all-flash, high-parallelism, and designed around the access pattern of a training loop rather than of a database. <b>This is a system design constraint, not a supply shortage</b>, which means it is solved by architecture rather than relieved by lead time, and it is a genuine differentiator for the vendors who got the architecture right.'],
 ['How to hold this layer',
  'Three distinct businesses live here and they have little in common. Storage and platform vendors are infrastructure suppliers levered to cluster build-out, with the cyclicality that implies. Annotation and human feedback is a labour business with real scale and structurally modest margins, whose demand depends on post-training remaining labour-intensive. Rights holders — the owners of large, clean, licensable corpora — are the closest thing to a scarce asset in the layer, and the only part of it where the position improves rather than erodes as models get better at using data. <b>The governance tier is the one to watch</b>: it looks like a compliance cost today and is turning into the thing that determines whether a data asset can be used at all.']],
 watch:[
 ['Outcomes in the training-rights litigation','The single largest unresolved input to what the existing corpus is worth'],
 ['Licensing deals struck directly between labs and rights holders','Each one prices a corpus and sets a comparable for the rest'],
 ['Post-training labour intensity','If preference data becomes substantially more synthetic, the annotation businesses reprice'],
 ['Enterprise demand for lineage and provenance tooling','The clearest indicator that data governance is becoming a purchase rather than a policy'],
 ['Storage read-bandwidth architectures in published cluster designs','Where the genuine engineering differentiation in the storage tier shows up']],
 lede:'The data assets and the systems that govern them: ingestion, storage, cataloguing, cleaning, annotation, provenance and curation. It supports evaluation, retrieval and monitoring as much as training — and it was previously compressed into a single card inside the model layer.',
 why:'Model capability is produced by compute and data in parallel, not by compute acting on a data input. This layer is where the second of those two is manufactured, and where the question of whether it may lawfully be used at all is answered. <b>It runs on layer 4 hardware inside layer 5</b>, but its sources are outside the enclosure entirely — people, enterprises, instruments and fleets.',
 choke:'The binding constraint here is legal rather than physical. Clear, transferable rights to train on third-party content are contested across several jurisdictions simultaneously, and lineage sufficient to evidence those rights <b>cannot be retrofitted once data is already mixed into a corpus.</b> That is a chokepoint with no lead time to shorten.',
 facts:[['4','Distinct data products sharing this infrastructure'],['5','Fields that must be tracked separately per record'],['0','Evaluation data that may enter training'],['Read GB/s','The metric training clusters actually starve on']],
 chart:{t:'What decides whether a data position is a moat',u:'relative weight, 1–5',b:[['Usage rights and transferability',5],['Lineage and provenance',5],['Relevance to a paid task',4],['Mixture and curation skill',4],['Uniqueness of the corpus',3],['Raw volume',1]],
  note:'DERIVED — a judgement, not a measurement. The point of the ordering is that the property most often cited in company disclosures, raw volume, is the one that discriminates least between a data asset that is worth something and one that is not.'},
 co:[
 ['Snowflake','Cloud data warehouse and platform','The governed storage and query tier for a large share of enterprise data','Enterprise data platform','Agents need governed access to enterprise facts, and this is where they sit','Competes directly with the hyperscalers who host it'],
 ['Databricks','Lakehouse platform, ingestion and processing','Private; the main platform alternative for large-scale data engineering','Lakehouse platform','Owns the processing layer where training corpora are actually assembled','Private, and competing against both hyperscalers and Snowflake'],
 ['Palantir','Data integration and operational decision platforms','Heavily weighted to government and defence deployments','Integration and governance','Sells exactly the lineage, permissioning and audit that regulated buyers now require','Valued richly against a concentrated customer base'],
 ['Elastic','Search and vector retrieval','The index layer under a large share of enterprise retrieval','Retrieval index','Retrieval is how enterprise knowledge reaches a model without retraining','Vector search is a feature many platforms now include by default'],
 ['Reddit','Human conversation corpus, licensed for training','Licenses its corpus explicitly rather than tolerating scraping','Rights holder','One of few genuinely large corpora with a clean, transferable licence','Revenue concentration in a small number of licensees, on renewable terms'],
 ['Thomson Reuters','Professional legal, tax and news content','High-value proprietary text with unambiguous rights','Rights holder','Owns content whose provenance is not in question, in domains where errors are expensive','A publishing business first; AI licensing is incremental'],
 ['Scale AI','Data annotation and human feedback','A large supplier of post-training labour to model developers','Annotation at scale','Post-training is where capability differences are increasingly made','Labour-intensive economics, and exposed to synthetic preference data'],
 ['Pure Storage','All-flash storage arrays','Sold into the high-throughput tier feeding training clusters','High-throughput storage','Training starves on read bandwidth, and that is the product','Competes with hyperscaler-native storage and with cheaper capacity tiers'],
 ['Confluent','Streaming data ingestion','Moves event data from source systems into storage continuously','Streaming ingestion','Operational and sensor data arrives as streams, not as files','A platform component that cloud providers also offer natively'],
 ['MongoDB','Operational document database with vector search','The Atlas cloud service is most of its revenue','Leading document database','Retrieval and agent memory sit in the operational database, which favours the store already holding the data','Hyperscaler and Postgres alternatives; consumption revenue moves with customer usage']],
 wrong:'The rights position could resolve in the models’ favour. If courts broadly permit training on publicly available content, the value of a clean licensable corpus falls sharply, and the rights holders in this layer reprice down rather than up. The governance and lineage tier would survive that outcome — enterprise buyers want it regardless — but the licensing thesis would not.'},
{n:7,t:'AI models and inference',moat:'Weak moat',mk:'warn',
 detail:[
 ['The pricing data says something more precise than "commoditisation"',
  'Over the twelve months to August 2026 the BenchLM Token Price Index shows frontier model prices up 36.4% while mid-tier prices fell 35.8%. Frontier prices remain roughly 88% below their March 2023 level, and open-weight models carry a median blended API price 82% below proprietary — $0.53 against $3.00 per million tokens. OpenAI cut API prices on 30 July 2026, with GPT-5.6 Luna reported at $0.20 / $1.20 per million tokens; DeepSeek prices near $0.14 / $0.28 for near-frontier reasoning. <b>Two markets are separating. Anything a capable open-weight model can do is racing toward marginal cost; anything only a frontier model can do commands a rising premium. The dangerous place to be is the middle, not the top.</b>'],
 ['Why most reported lab financials cannot be used',
  'Before any lab was listed, published estimates for one lab\u2019s annualised run rate included roughly $6.5–7.5bn, approximately $30bn in April 2026, approximately $47bn in May 2026 and $65bn in July 2026. For another they included $18–20bn, $25bn and $33bn. <b>A five-to-tenfold dispersion for the same company in the same quarter is not a rounding difference.</b> "Annualised run rate" is not a defined accounting term, and some figures are reported gross while others are net — an enormous difference for a company reselling compute. <b>Two labs now publish filed accounts:</b> SpaceX, which bought xAI in February 2026, has traded on Nasdaq since 12 June 2026, and Anthropic since 19 November 2026. OpenAI, last valued at $852bn post-money in March 2026, filed confidentially in June 2026 and is still private. Its numbers remain estimates, and its valuation is a mark — the terms a small number of buyers accepted, not a liquid market\u2019s judgment. You cannot underwrite an investment on numbers like these.'],
 ['What actually compounds here',
  'Distribution is the strongest moat and the only one that has clearly compounded rather than eroded over three years. Alphabet reaches billions through Search and Android; Microsoft reaches essentially every enterprise desktop; Meta reaches roughly half the planet. <b>A model is a feature. A default is a business.</b> Proprietary data and workflow lock-in are real but slow, and accrue to whoever holds the customer relationship — often not the model provider. Vertical integration is the third: Alphabet alone owns accelerator, cloud, frontier model and distribution, so it pays neither NVIDIA\u2019s margin nor a cloud provider\u2019s nor depends on anyone else\u2019s user base. What is <em>not</em> a moat: benchmark leadership, parameter count, being first to a capability, or compute access alone. Every one has proved temporary, usually within twelve months.'],
 ['Training and inference are becoming different businesses',
  'Training is episodic, capital-intensive, concentrated in a handful of labs, and produces a depreciating asset. Inference is continuous, margin-bearing, and scales with usage. Inference is on track to represent roughly two-thirds of accelerator spending. <b>The market still largely values labs on training-derived capability, but the durable economics sit in inference.</b> The scarce input is also shifting — from compute toward data and evaluation. Public internet text is available to everyone, which is exactly why it produces no competitive advantage. What is not available to everyone: proprietary enterprise data, real-world interaction data, expert-labelled reasoning traces, and the evaluation infrastructure to know whether a model has actually improved.'],
 ['This layer is an indicator first, a holding second',
  'Until June 2026 you could not buy a frontier lab. Now two trade: Anthropic on its own, and xAI inside SpaceX, together with rockets and Starlink. OpenAI is still private. Buying Alphabet or Microsoft to obtain model-layer exposure means buying advertising and enterprise software businesses that happen to contain a model division — a perfectly reasonable position, but not the exposure the diagram implies. The more useful role is diagnostic. <b>Layer 7 sits at the point in the loop where cash flow either materialises or does not. Everything held in layers 1 to 5 is a derivative claim on this layer\u2019s ability to monetise.</b> Anthropic\u2019s prospectus shows an operating profit of $974m on revenue of $11.6bn in the second quarter of 2026, then an operating loss of $567m on $17.0bn in the third. SpaceX\u2019s AI segment reported an operating profit of $431m on $7.6bn in the third quarter of 2026, mostly from renting data-centre capacity to other AI developers. If frontier labs can generate operating profit at scale it falsifies the strongest bear argument on the whole stack; if they cannot, the entire capex chain below is exposed. A few quarters at two companies are not sufficient evidence either way.']],
 watch:[
 ['The frontier versus mid-tier price spread','If frontier pricing power erodes, the whole layer commoditises and the capex beneath it becomes unjustifiable'],
 ['Frontier lab funding rounds and compute contracts','The leading indicator for layers 1 to 5 capex, by roughly two to four quarters — track funding, not shipments'],
 ['Quarterly results of the listed labs, and an OpenAI listing','Filed accounts make the layer analysable rather than merely observable; watch operating profit after training costs, not run rate'],
 ['Open-weight capability relative to frontier','If the gap narrows the premium disappears; if it widens the premium is structural']],
 lede:'Frontier training, post-training and alignment, inference serving, and the data pipelines that feed all of it. Where capital expenditure is converted into capability.',
 why:'This is the transformation step in the loop, and the point at which the entire stack below either monetises or does not. But it is also the only layer with <b>no physical barrier to entry</b> — no mine, no refinery, no qualified process material, no fab. Capability leads have historically lasted months, not years, and open-weight models have repeatedly compressed the price of a given capability toward marginal cost.',
 choke:'There may not be one. <b>Model weights are a depreciating asset</b>; a fab is not. The durable assets at this layer are proprietary data and distribution, not the weights themselves — which is why the vertically integrated players look structurally stronger than the pure-play labs.',
 facts:[['+36.4%','Frontier model prices, year on year','2026','Published price lists'],['−35.8%','Mid-tier prices over the same period','2026','Published price lists'],['82%','Open-weight discount to proprietary models','2026','Published price lists'],['5×','Dispersion in estimates for one private lab']],
 chart:{t:'Token prices are diverging, not simply falling',u:'% change, 12 months to August 2026',b:[['Frontier models, up',36.4],['Mid-tier models, down',35.8]],
  note:'Frontier prices rose 36.4% while mid-tier fell 35.8%. The naive view is that models commoditise so there is no business here. The data says something more precise: the commodity tier is collapsing toward marginal cost while the genuine frontier is gaining pricing power. The dangerous place to be is the middle, not the top.'},
 co:[
 ['Alphabet','Gemini models, TPU silicon, Google Cloud, Search and Android','The only company owning accelerator, cloud, frontier model and distribution','Most vertically integrated position in the infrastructure stack','If the model layer commoditises it still owns distribution; if it does not, it owns a frontier model — an unusual asymmetry','Capex intensity; the AI interface threatens the search business that funds it'],
 ['Microsoft','Azure, Copilot, OpenAI relationship','Distribution through Windows, Office and Azure','Largest enterprise distribution','A model is a feature; a default is a business — and Microsoft owns the defaults in enterprise','The commercial terms of the OpenAI relationship deserve far more analytical attention than they receive'],
 ['Meta Platforms','Open-weight model releases','Deliberately commoditising the layer where it does not want a competitor holding a toll','Leading open-weight publisher','Strategically coherent: destroy the toll booth before someone else builds it','Hardest to evaluate — no revenue line isolates the return'],
 ['OpenAI (private)','ChatGPT, GPT-5.6 Luna, developer API','Reported ~$852bn post-money after a $122bn round, March 2026; confidential IPO filing June 2026; revenue estimates range $18–33bn, unaudited','Largest consumer AI distribution','Consumer brand and distribution at a scale no competitor has matched','Not listed yet; reported figures vary fivefold across sources and are not reported on a consistent gross-versus-net basis'],
 ['Anthropic','Claude models, enterprise API','Listed on Nasdaq since 19 November 2026, at $83 a share; 2025 revenue $4.6bn; first nine months of 2026 revenue $33.2bn, operating loss $1.3bn','Enterprise and API weighted','No assessment offered','The author of this document is produced by Anthropic and therefore withholds any view on its investment merits. Obtain that analysis elsewhere.'],
 ['DeepSeek and Alibaba Qwen','Open-weight frontier-adjacent models','Pricing near $0.14 / $0.28 per million tokens for near-frontier reasoning','Sets the global price floor','Not directly investable for most Western portfolios','The most direct competitive threat to Western API margins, and a policy variable as much as a commercial one'],
 ['xAI','Grok models and the Colossus training clusters','Part of SpaceX, listed on Nasdaq since 12 June 2026; its AI segment made $7.6bn of revenue and a $431m operating profit in Q3 2026, mostly from renting out compute','Frontier model lab','Builds training clusters unusually fast and owns its own distribution through X','Capital-hungry; governance is tied to other Musk companies'],
 ['Amazon','Nova models, Bedrock, Trainium silicon and a stake in Anthropic','Bedrock hosts first-party and third-party models side by side','Largest cloud provider','Owns the silicon, the cloud and a large stake in a frontier lab','Its own models trail the frontier labs; heavy capital intensity']],
 wrong:'The listed labs could settle the argument either way. Their filed accounts replace the estimates this layer was judged on, which differed five- to tenfold for the same company in the same quarter. If revenue keeps outgrowing the cost of training and serving, the view that model weights are a weak moat is too harsh. The record so far is only a few quarters long, and OpenAI still publishes no accounts.'},
{n:8,t:'Agentic software and applications',moat:'Contested',mk:'warn',
 detail:[
 ['The seat compression mechanism, and the pricing transition it forces',
  'The threat is not that AI replaces software; it is that AI replaces <b>the humans who generate per-seat software revenue.</b> Software price-to-sales compressed from roughly 9x to 6x during 2026 — levels not seen since the mid-2010s — with estimates of value destroyed ranging from roughly $285bn in the early-2026 selloff to over $1tn across the full year, depending on index and window. Pure per-seat pricing fell below 20% of contracts. Deloitte projects the majority of new SaaS contracts will include usage or outcome components by 2027, and Bain analysis suggests vendors failing to transition within eighteen months of first experiencing compression face permanent revenue erosion. <b>But the transition is not a neutral repricing — it transfers risk from the customer to the vendor.</b> Seat revenue is predictable and recurring; consumption revenue is volatile and correlated with the customer\u2019s own business cycle. Even vendors who navigate it successfully emerge with lower-quality revenue that deserves lower multiples than 2021 — which means the compression from 9x to 6x may be partly correct rather than entirely an overreaction.'],
 ['The margin squeeze nobody models',
  'Roughly 70% of software providers now report that the cost of delivering AI features is eroding profitability. Average enterprise SaaS spend runs approximately $8,435 per employee per year across roughly 371 applications per large enterprise, of which about 65% is shadow IT. A 2026 Databricks survey found use of multi-agent systems spiked 327% over a four-month period. <b>Software companies face revenue pressure from seat compression and gross margin pressure from GPU compute costs simultaneously.</b> The historical model — 80% gross margins, revenue scaling with customer headcount — is being attacked from the top and the bottom of the income statement at once. The 371-applications figure points to the other half of the story: enterprises are consolidating bloated portfolios, and agents make consolidation easier by abstracting away the underlying tool. The winners of consolidation are platforms; the losers are point solutions.'],
 ['Security is the clearest structural winner, for a mechanical reason',
  'Machine identities already outnumber human identities by between 40-to-1 and 82-to-1 per CyberArk, and autonomous agents multiply that further. CrowdStrike detects roughly 1,800 distinct AI applications across enterprise devices. At RSA Conference 2026, five major vendors — Cisco, CrowdStrike, Palo Alto Networks, Microsoft and Cato — all shipped agent identity frameworks; CrowdStrike announced Continuous Identity for AI Agents in June 2026, replacing static policies and standing privileges with per-action, risk-aware authorisation; Palo Alto closed its roughly $25bn CyberArk acquisition in February 2026; SailPoint re-IPO\u2019d at $1.38bn. <b>Critically, security spending is driven by agent proliferation rather than by AI monetisation — meaning it continues even if AI\u2019s return on investment disappoints.</b> That is a genuinely different risk profile from the rest of the infrastructure stack. Worth noting honestly: none of the five vendors closed the fundamental gap. No vendor ships an out-of-the-box behavioural baseline distinguishing agent from human activity, none can track delegation chains between agents, and none can confirm a decommissioned agent holds zero credentials. The problem is unsolved — bullish for spending, bearish for anyone claiming a winner has emerged.'],
 ['The debate that is genuinely unresolved',
  'Do agents <em>disintermediate</em> seat-based software, or <em>expand</em> it by making software useful to people who never used it? The bull case is that the addressable market expands enormously because agents perform tasks never worth a human\u2019s time. The bear case is the seat arithmetic. Both are internally coherent, and I distrust anyone claiming certainty. <b>What has changed is the burden of proof.</b> For two decades "software eats the world" was the default assumption for enterprise applications. In 2026 it is no longer the default, and a specific argument is now required for each holding. The most under-weighted scenario is category contraction with winner concentration: if enterprises cut from 371 applications to 100, survivors gain share even as the category shrinks — producing very different outcomes for different holdings inside the same sector.'],
 ['The one question that sorts this layer',
  '<b>Does the company\u2019s revenue scale with human headcount, or with machine activity?</b> Companies priced per seat are structurally short the AI transition. Companies priced per query, per workload, per monitored entity or per outcome are structurally long it. Snowflake, Datadog and the security platforms sit on the right side of that line largely by accident of their existing pricing models; classic per-seat application vendors sit on the wrong side and must execute a difficult transition to move. This is also the one layer where short or underweight exposure deserves consideration alongside long, because it contains genuine losers rather than merely less attractive winners. If you are unwilling to hold both sides, the safer instruction is to hold very little of the contested middle.']],
 watch:[
 ['Net revenue retention','Displacing ARR growth as the key metric — it captures seat compression directly, because a customer spending less on renewal shows up here first'],
 ['Disclosed seat versus consumption revenue mix','Vendors that stop disclosing it are telling you something'],
 ['Gross margin trajectory at application vendors','The AI compute cost pass-through problem, which compounds the revenue pressure'],
 ['Agent deployment moving from pilot to production','The trigger for the security spending thesis and the seat compression thesis simultaneously — they are the same event']],
 lede:'Orchestration frameworks, agent runtimes, vector and operational databases, observability, security, and the application software customers actually pay for.',
 why:'A model in isolation produces text. Software gives it tools, memory, permissions and a place in a business process. But <b>this is where the thesis inverts</b>: in layers 1 to 7, AI creates demand and the exposed companies benefit. In layer 8, AI is currently a net destroyer of incumbent enterprise value, because agents replace the humans who generate per-seat revenue. "Invest in the companies creating the revolution" is precisely the wrong instruction here.',
 choke:'Data gravity and systems of record. The scarce input is <b>context, not intelligence</b> — model capability is available to everyone at collapsing prices, but a company\u2019s customer records, permission structures and process knowledge are not. Whoever owns the context owns the deployment.',
 facts:[['9× → 6×','Software price-to-sales compression in 2026','2026','Market data'],['&lt;20%','Contracts still priced purely per seat','2026','Estimate'],['70%','Vendors reporting AI costs eroding gross margin','2026','Survey — positional'],['40–82:1','Machine identities per human, before agents']],
 chart:{t:'Software valuation multiples, price to sales',u:'multiple',b:[['Prior level',9],['2026',6]],
  note:'Levels not seen since the mid-2010s. J.P. Morgan and Goldman Sachs have argued the selloff went too far. But public SaaS growth has decelerated every quarter since 2021 — predating agents — and 70% of vendors report AI compute costs eroding profitability. Revenue pressure and margin pressure are arriving at once.'},
 co:[
 ['CrowdStrike','Falcon platform; Continuous Identity for AI Agents, June 2026','Detects roughly 1,800 distinct AI applications across enterprise devices','Endpoint and identity leader','Observing what agents did via process-tree lineage is a tractable problem; inferring intent is not — philosophically the strongest approach on offer','The agent-security thesis depends on agents reaching production rather than remaining in pilots'],
 ['Palo Alto Networks','Prisma AIRS runtime security; CyberArk, acquired ~$25bn February 2026','Unifies human, machine and agentic identity in one platform','Broadest security platform','The most complete offering on paper; identity is the correct control plane for agents','Integration execution risk on a $25bn acquisition; no vendor has yet closed the behavioural-baseline gap'],
 ['Microsoft','Entra ID, Defender, Copilot across the productivity stack','Already the identity provider for most enterprises','Largest incumbent on both sides','Agent identity is a natural extension of an existing near-monopoly position','Uniquely exposed to both sides — the most seats to lose and the best position to win the replacement. Owning it takes both sides of the debate rather than hedging it'],
 ['Datadog','Observability, extending to model and agent monitoring','Revenue scales with the number of monitored entities','Leading observability platform','Agents multiply the things requiring monitoring; consumption pricing aligns with the transition','Exposed to customer cost-optimisation cycles, which historically arrive with a lag'],
 ['ServiceNow','Workflow system of record; agentic automation','Repositioning toward consumption and outcome pricing','Workflow system of record','Its product is already workflow-shaped, giving one of the clearest paths to charging for outcomes rather than seats','A large per-seat revenue base still has to be defended through the transition'],
 ['Salesforce','CRM; Agentforce','The most-cited example in seat-compression analysis','Largest CRM','Deep data gravity and an installed base that is expensive to displace','The outcome is genuinely uncertain — a poor vehicle for expressing an AI view in either direction'],
 ['Palantir','Deployment layer for regulated enterprise and government workflows','Priced on outcomes rather than seats','Not a model builder; a deployment layer','Arguably the purest listed play on the thesis that context and workflow, not weights, is where value accrues','Trades at a multiple that already embeds a great deal of that thesis'],
 ['SAP','ERP system of record, with Joule agents across finance, supply chain and HR','Cloud backlog is the main growth driver','Largest enterprise application vendor','Agents that act on finance, supply chain and HR need the system that records them','Agent interfaces could commoditise the application layer that sits above the data']],
 wrong:'The bear case may be overstated and two credible banks say so; or it may be understated, since growth deceleration predates agents. The more likely outcome nobody weights properly is category contraction with winner concentration: if enterprises cut from 371 applications to 100, survivors gain share even as the category shrinks.'},
{n:9,t:'Connectivity and communications',moat:'Mixed — strong in routes, weak in boxes',mk:'mixed',
 detail:[
 ['Why this is a layer and not a footnote',
  'The earlier map had no connectivity layer. Optics and switching sat inside compute silicon, carrier networks appeared nowhere, and the link between the data centre and a machine in the field was drawn as an arrow rather than as an industry. That understated something structural: <b>the stack has two enclosures, and everything that passes between them passes through this layer.</b> Training happens in one place, acting happens in another, and the traffic between them — telemetry up, weights and policies down, supervision both ways — is the mechanism by which the loop closes at all. A layer that carries the only path between the two halves of the thesis is not a footnote.'],
 ['The boxes commoditised; the routes did not',
  'Merchant switch silicon did to networking hardware roughly what it did to servers. When one supplier sells the same switching chip to every vendor, the box converges on a similar bill of materials and the differentiation moves to software, support and scale. That is a genuine margin story, and it is why the equipment tier of this layer is the least attractive part of it. <b>The physical routes went the other way.</b> Metro fibre and conduit run on rights of way that were granted once, under permitting regimes that are markedly less permissive now than when the routes were dug. A competitor with more capital cannot simply build a second one down the same street. The asset is not the glass; it is the permission to have put the glass there.'],
 ['Subsea is the narrowest supplier list in the report',
  'Three firms outside China can build and lay a transoceanic cable system: SubCom, Alcatel Submarine Networks inside Nokia, and NEC. The constraint is not the cable but the ships and the crews who can splice and bury at depth, and that fleet is small, ageing and slow to expand. Systems run three to four years from contract to service. What changed in this cycle is who pays: hyperscalers now fund and in several cases own private systems outright, rather than buying capacity from a consortium. <b>That is vertical integration into a genuine chokepoint, and it is the clearest signal of how strategically the buyers regard this layer.</b>'],
 ['The edge cannot assume the centre',
  'The audit is emphatic on this and it is worth stating as an engineering constraint rather than a preference. A machine that needs a round trip to a data centre to decide whether to stop is not safe, because the link will degrade — coverage gaps indoors, in tunnels, at sea, in a building with metal walls. <b>Safety-critical control has to run locally with a defined safe state, and connectivity has to be treated as an enhancement rather than a dependency.</b> This is why layers 4, 7 and 8 appear inside layer 10 at all. The commercial consequence is that connectivity quality shapes which autonomy features can be sold in which environment, and that constraint is not resolvable by procurement.'],
 ['How to hold this layer',
  'The layer splits cleanly into two investment characters and they should not be held for the same reason. The route and facility owners — metro fibre, carrier-neutral interconnection, subsea systems — are infrastructure assets with genuine scarcity, long contracts and slow growth. The component and equipment tier is a cyclical hardware business levered to data-centre capital expenditure, where optics volumes rise sharply with each interconnect generation and pricing falls just as reliably. <b>The mistake is buying the second while telling yourself the story of the first.</b> Transceiver demand is real and large; it is also a component market with new entrants at every speed transition.']],
 watch:[
 ['Hyperscaler-owned subsea announcements','Private systems rather than consortium capacity signal that buyers regard the route as strategic rather than procurable'],
 ['Optical transceiver pricing at each speed transition','Volume growth with falling unit prices is the normal state; margin compression at a transition is the earlier signal'],
 ['Dark fibre versus wavelength mix in metro markets','A shift toward outright fibre purchase by hyperscalers indicates they are pricing scarcity, not bandwidth'],
 ['Private wireless and satellite coverage in industrial settings','The practical limit on which autonomy features can be deployed where'],
 ['Merchant switch silicon share of port shipments','The cleanest proxy for how much of the equipment tier is left to differentiate on']],
 lede:'The communications layer that links racks, buildings, continents and machines. It was missing from the earlier map: optics sat inside compute silicon, carrier networks appeared nowhere, and the path between the data centre and the edge was drawn as an arrow.',
 why:'The stack has two physical enclosures — the data centre and the machine — and every exchange between them crosses this layer. Sensor and experience data travels up, validated weights and policies travel down, and supervision runs both ways. <b>Without this layer the loop does not close</b>, which is why it belongs beside the others rather than inside one of them.',
 choke:'The chokepoints are geographic rather than manufactured. Metro conduit sits on rights of way that would not be granted again, and three firms outside China can lay a transoceanic system. <b>Neither constraint is relieved by capital expenditure, which is precisely what makes them durable.</b>',
 facts:[['3','Non-Chinese suppliers of transoceanic cable systems'],['3–4 yrs','Contract to service for a subsea system'],['2','Firms that can build a national mobile network alongside Huawei'],['0','Safety-critical loops that may depend on this layer']],
 chart:{t:'Where the leverage sits, by domain',u:'relative durability of position, 1–5',b:[['Subsea systems',5],['Metro fibre and conduit',5],['Carrier-neutral interconnection',4],['Coherent optical transport',3],['Access networks',3],['Transceiver modules',2],['Switching hardware',2]],
  note:'DERIVED — a judgement, not a measurement. The pattern is consistent though: durability tracks whether the asset can be rebuilt by a competitor with capital. A cable route cannot; a transceiver line can, and repeatedly has been.'},
 co:[
 ['Corning','Optical fibre, cable and the glass behind it','The dominant Western fibre and preform maker; capacity added on multi-year cycles','Fibre and preform incumbent','A step change in data-centre interconnect demand lands on a capacity base that moves slowly','Fibre is cyclical and has repriced hard before; Chinese capacity competes at volume'],
 ['Ciena','Coherent optical transport for metro, long-haul and DCI','Sells into both carriers and, increasingly, hyperscalers directly','Coherent transport specialist','Data-centre interconnect is the fastest-growing use of coherent optics','Carrier capex is lumpy and hyperscalers negotiate hard'],
 ['Arista','Data-centre Ethernet switching','Has taken share as Ethernet displaced InfiniBand in AI clusters','Cluster networking share gainer','Ethernet-based AI fabrics play directly to its software and scale','Merchant silicon means the hardware differentiation is thin; customer concentration is high'],
 ['Nokia','Radio access, optical transport and, through ASN, subsea systems','One of three credible subsea suppliers and one of three radio vendors','Subsea and radio incumbent','Owns a position in the single narrowest supplier list in the report','The group as a whole is a low-growth telecom equipment business'],
 ['Ericsson','Radio access networks','One of three vendors able to build a national mobile network','Radio access incumbent','Access coverage is the practical limit on edge autonomy','Mobile capex cycles are long, and the AI build-out reaches it only indirectly'],
 ['Equinix','Carrier-neutral interconnection facilities','Interconnection density rather than floor area is the product','Interconnection incumbent','Where networks meet is genuinely difficult to replicate','Priced as an infrastructure asset, with the growth rate that implies'],
 ['Cloudflare','Edge network, content delivery and security','Sits between users and origin infrastructure at global scale','Edge distribution','Model and software distribution to fleets is a natural extension of the network','Competes against hyperscalers who own their own edges'],
 ['Coherent','Lasers, optical components and transceivers','A component supplier levered directly to interconnect volumes','Optical component supplier','Every speed transition increases optical content per rack','Component pricing falls at every transition; the margin story is volume, not price'],
 ['Cisco','Switching, routing, Silicon One chips, security and Splunk','AI infrastructure orders from webscale customers','Largest networking vendor','Enterprise and service-provider networks must carry agent and inference traffic, and Splunk adds observability','Lost share to Arista in hyperscale data centres; slow overall growth'],
 ['Lumentum','Datacom lasers, EMLs and optical circuit switches','Indium-phosphide laser capacity is the scarce input for faster transceivers','Leading supplier of datacom lasers','Every faster transceiver needs more and better lasers, and co-packaged optics needs external light sources','The telecom side is cyclical; Chinese laser makers are catching up']],
 wrong:'The equipment tier could be commoditised faster and further than the route tier is protected. If co-packaged optics move transceiver function onto the switch package, an entire component category compresses into the silicon supplier’s margin. That would be good for Broadcom and bad for the module makers, and the timing is genuinely uncertain.'},
{n:10,t:'Embodied AI and autonomous systems',moat:'Moderate moat',mk:'mixed',
 detail:[
 ['Autonomous vehicles — the segment that actually works',
  'Waymo operates approximately 3,000 robotaxis, providing roughly 500,000 paid rides and about 4 million rider-only miles per week. It has passed 100 million fully autonomous miles, doubling that in roughly six months, and targets around 1 million paid rides weekly plus twenty-plus new cities including Tokyo and London. By contrast, independent counts of Tesla\u2019s robotaxi fleet through mid-2026 span roughly 20 to 59 vehicles, with Bloomberg putting the Texas total at 59 as of 10 June 2026; Tesla expanded to seven metros in H1 2026 with approximately 44 active vehicles. Tesla\u2019s own Q2 2026 disclosure lists the San Francisco Bay Area status as "Safety Driver" under California charter-party carrier permit TCP0046782-A — a limousine and chauffeured-transport authorisation, <em>not</em> an autonomous vehicle deployment permit. <b>Tesla\u2019s entire cumulative unsupervised mileage is less than one day of Waymo driving.</b> This is not dismissive — Tesla has real capability and a genuinely different cost structure if camera-only scales — but an investor reading only headlines would form a materially wrong picture. And the most successful embodiment programme in the world sits inside Alphabet, unavailable as a pure play.'],
 ['Humanoids — verified deployment versus announced intent',
  'Unitree shipped approximately 5,500 humanoid units in 2025 and targets 20,000 in 2026; UBTech targets 5,000 in 2026 and 10,000 in 2027; Boston Dynamics is building a 30,000-unit-per-year factory by 2028 with Hyundai Mobis as exclusive actuator supplier. Tesla began Optimus Gen 3 mass production at Fremont in January 2026 with over 1,000 units deployed internally, though analysts tracking its public communications counted eight separate Optimus production milestones delayed or revised before their original due dates. The strongest <em>verified</em> industrial deployment records belong to Figure at BMW Spartanburg and Agility at Amazon. <b>And the fact deserving most attention: Unitree — the company shipping more humanoid units than anyone in the world — saw Q1 2026 net profit fall 52% year on year. Volume is not profit.</b> This is the classic pattern of a hardware category where competition arrives before margins do, and it is a reason to be sceptical of platform makers as investments even if the category succeeds.'],
 ['The component monopolies, and the cost attack on them',
  'Harmonic Drive Systems holds over 50% of high-precision reducers globally with 18-plus month lead times; Nabtesco holds over 60% of RV reducers for the highest-stress joints; Sony supplies over 50% of global image sensors, used in roughly 80% of humanoids; ATI Industrial holds approximately 50% of high-end force and torque sensors; NVIDIA supplies an estimated 80–90% of humanoid AI compute, with Jetson Thor supply-constrained through early 2026 until additional TSMC capacity arrived. Against that, Suzhou Green Harmonic\u2019s reducers are estimated by a16z at 30–50% cheaper than Sumitomo and Harmonic Drive, and the company targets 60% share. <b>Tesla\u2019s own Optimus supply chain is substantially Chinese:</b> Sanhua Intelligent Controls as exclusive Tier 1 for linear actuator assemblies at roughly 19% of BOM on a reported $685m order, Tuopu Group as exclusive rotary actuator supplier at roughly 13%, and harmonic reducers split between Green Harmonic and Harmonic Drive Systems at roughly 7%. Tesla is reported to be seeking magnet export licences and supporting non-Chinese NdFeB supply chain development in the US and Australia.'],
 ['The geographic inversion, stated plainly',
  'Per KR-Asia\u2019s January 2026 analysis, China holds a 63% share of humanoid robot component supply and controls over 70% of global rare earth magnet production. The Yangtze River Delta hosts suppliers, robot makers, AI labs and EV manufacturers within a two-hour logistics radius; no equivalent cluster exists anywhere in the world. <b>An American humanoid platform whose two largest component categories come from single Chinese suppliers is not a hedge against Chinese technology leadership — it is exposed to it.</b> The strategic logic that made layers 3 and 4 attractive to Western investors does not carry over here. Anyone building this thesis is adding a new and largely uncorrelated political risk, not extending an existing one. Rare earth magnet export controls would halt Western humanoid production far faster than chip controls have slowed Chinese AI.'],
 ['Where the cost actually sits, and what that implies',
  'Morgan Stanley\u2019s teardown of an Optimus Gen 2-class robot put total bill of materials at roughly $55,000 with actuators at about 56% of it. Independent 2026 estimates place high-precision joint actuators at 40–55% of hardware cost. Planetary roller screws for leg actuators run $1,350–2,700 each, with around a dozen per full-size humanoid. Chinese supply-chain BOM was approximately $46,000 in 2025, projected to fall at roughly 11% compound annually to about $16,000 when annual production reaches roughly one million units around 2034. Unitree\u2019s G1 already sits near $10,000–16,000 against Boston Dynamics Atlas at roughly $300,000 — a twentyfold spread telling you these do not compete in the same market. <b>The AI is not the expensive part. The mechanical precision is.</b> A humanoid is a mechatronics problem with an AI feature, which determines where the durable profit pool sits: in components, not platforms.'],
['The digital world ran out of data',
  'Epoch AI projects the world\u2019s stock of high-quality training data will be exhausted between 2026 and 2032. With a modest 5x overtraining factor — which the economics of inference actively encourage — that timeline collapses to 2027. The total human-generated corpus is on the order of 300 trillion tokens. Meanwhile the physical world has produced roughly 500,000 hours of high-quality robotic interaction data, against an estimated 1 billion to 10 billion hours needed for baseline generalisation in embodied AI. <b>That is a gap of 2,000x to 20,000x.</b> NVIDIA identified demonstration data, not compute, as the critical bottleneck for physical AI at GTC 2026. For four years the constraint was compute, then it was power. It is now the ability to observe the physical world at scale — a problem money cannot solve the way buying GPUs can.'],
 ['Why the loop compounds rather than merely accumulating',
  'Text describes the world; it does not verify claims about it. A model trained only on text learns what humans have <em>written</em> about physics, not what physics <em>does</em>. Sensors close that gap by returning an error signal from reality itself. Actuators change the world, sensors observe the changed world, and the discrepancy between prediction and observation is exactly the training signal that improves the model. <b>Each turn of the loop generates data that could not have existed before that turn.</b> That is the structural difference between a flywheel and a pipeline — and it is the only mechanism producing a genuinely non-replicable data asset. Waymo\u2019s 100 million-plus fully autonomous miles are not merely a safety record; they are a proprietary corpus no competitor can purchase, license or scrape. Waymo leads not because Alphabet has better researchers, but because it started collecting earlier.'],
 ['The counter-argument is serious and unresolved',
  'Research teams at Carnegie Mellon and Stanford independently reported in 2026 that vision-language-action robot policies trained on just 40% synthetic data matched policies trained on 100% real-world demonstrations on held-out tasks. NVIDIA\u2019s data factories augment a single captured motion into millions of variants. <b>This directly undercuts the assumption behind billions of dollars of robotics funding — that owning a massive real-world data collection fleet is the primary competitive moat. A moat that saturates is not a moat; it is a head start.</b> The counter-counter-argument is also strong: synthetic generation <em>amplifies</em> a real corpus but cannot <em>originate</em> one. You cannot simulate contact dynamics, friction coefficients or sensor noise patterns you have never observed, and every synthetic variant traces back to a real seed. My reading, offered as opinion and genuinely uncertain: real-world data is a <b>threshold asset rather than a scaling asset</b> — you need enough to seed the simulator, and beyond that returns diminish sharply. If correct, the data-collection arms race is being over-funded, and the durable advantage sits with whoever simulates best rather than whoever collects most.'],
 ['The geopolitical dimension of data infrastructure',
  'A 6,000-square-metre robotic data collection facility opened in China in January 2026 is capable of generating three million high-quality data entries annually — comparable in scale to the entire Open X-Embodiment dataset, which aggregated the work of 22 institutions. <b>Consistent with layer 10, the data infrastructure for physical AI is being built fastest in China, and it accumulates.</b> Whatever one concludes about the synthetic data debate, this compounds the geopolitical asymmetry already flagged in the embodiment layer.'],
 ['How to actually use this layer',
  'Layer 10 is not a place to allocate capital. It is a place to check whether the thesis is still true. The infrastructure stack only compounds if the loop closes, and everything in layers 1 through 5 — the turbines, the transformers, the lithography monopolies, the memory oligopoly, the debt-financed data centres — is a derivative claim on physical-world value eventually materialising. <b>Its practical function in an investment process is diagnostic.</b> Two risks also point in opposite directions here and neither can be resolved from outside: synthetic data may substitute more completely than expected, evaporating collection moats; or model collapse from synthetic over-reliance may prove real, making real data more valuable. Sizing should reflect that genuine uncertainty rather than a view on which resolves.']
 ],
 watch:[
 ['Verified deployment counts at Figure, Agility and Unitree','The demand signal for the component suppliers — track shipped units and verified deployments, not announced targets'],
 ['Harmonic reducer lead times','Currently 18-plus months. A shortening means either demand cooling or Chinese capacity arriving; both compress pricing power'],
 ['Green Harmonic share gains against Harmonic Drive and Nabtesco','The direct test of whether the Japanese reducer oligopoly holds or is a melting ice cube'],
 ['Waymo weekly paid rides','Currently around 500,000 against a 1 million target — the cleanest measure of whether embodiment generates real revenue anywhere'],
['The synthetic-to-real ratio in published robotics research','Currently around 40% synthetic matching 100% real. Falling means collection moats erode; rising or stalling means they harden'],
 ['Waymo weekly paid rides','The cleanest single measure of embodied AI generating actual revenue anywhere in the world'],
 ['Deployment data appearing in company disclosures','When operators report interaction hours the way they report revenue, the layer has become economically real'],
 ['Evidence of model collapse from synthetic over-reliance','The opposite risk — if synthetic amplification hits a quality ceiling, real data becomes more valuable, not less']
 ],
 lede:'Robots, vehicles, drones and devices, plus the actuators, reducers, sensors and batteries beneath them. Three industries at three completely different stages of maturity, routinely conflated.',
 why:'Roughly three-quarters of global GDP involves physical work. Software AI addresses the knowledge-work portion; embodiment addresses the rest. Without this layer the thesis is a bet on the digital economy — with it, a bet on the whole economy. It is also how the loop closes, since embodied systems generate the real-world interaction data that digital corpora cannot provide.',
 choke:'<b>The geography inverts here.</b> Layers 3 and 4 concentrate in the Netherlands, Taiwan, Japan and Korea. Layer 10 concentrates in China, which holds 63% of humanoid component supply and over 70% of rare earth magnet production. Adding this layer to a semiconductor-heavy portfolio adds a second, oppositely-directed geopolitical exposure — it does not diversify the first.',
 facts:[['~50%','Actuator share of BOM for one class of humanoid — not a universal figure','2026','Vendor teardowns'],['18+ mo','Harmonic Drive reducer lead times','2026','Supplier guidance'],['63%','China share of humanoid component supply','Jan 2026','KR-Asia analysis'],['3,000 vs ~50','Waymo robotaxis versus counted Tesla units']],
 chart:{t:'Humanoid cost is dominated by actuation, not intelligence',u:'% of bill of materials',b:[['Actuators and joints',50],['Sensors and perception',33],['Hands and manipulation',17]],
  note:'Morgan Stanley\u2019s teardown put actuators at roughly 56% of a ~$55,000 bill of materials. A humanoid robot is a mechatronics problem with an AI feature, not an AI problem with a mechanical body — which determines where the durable profit pool sits.'},
 co:[
 ['Harmonic Drive Systems','Strain-wave (harmonic) precision reducers','Over 50% of global high-precision reducers; 18-plus month lead times','Dominant in strain-wave reducers','Oligopoly on the single largest cost item in a humanoid, paid regardless of which platform wins','Suzhou Green Harmonic prices 30–50% below and targets 60% share — and is already inside Tesla\u2019s own supply chain'],
 ['Nabtesco','RV (cycloidal) reducers for high-shock joints','Over 60% share in RV reducers','Dominant in cycloidal reducers','Serves the highest-stress joints where substitution is hardest; large industrial installed base','The same Chinese cost attack, plus full exposure to the industrial robot capex cycle'],
 ['Sony','CMOS image sensors','Over 50% of global image sensors, used in roughly 80% of humanoids','Dominant in image sensing','The most direct listed exposure to machine perception across robots, vehicles and devices','Embedded in a diversified entertainment and electronics business that dilutes the exposure substantially'],
 ['NVIDIA','Jetson Thor edge compute; Isaac GR00T, Cosmos, Omniverse','80–90% of humanoid AI compute; Thor achieves 19.0 Hz on a π0-class model','Dominant across four of five robotics layers','Supplies training compute, simulation, synthetic data generation and edge inference — a vertically integrated position without parallel','Chinese edge SoCs entering on system cost; Thor falls below the frame rate of most cameras on larger models'],
 ['THK and Hiwin','Linear motion, ball screws, planetary roller screws','Around twelve roller screws per humanoid at $1,350–2,700 each','Leaders in precision linear motion','The highest per-unit cost components in the legs; benefit from unit volume regardless of platform winner','Machine tool cycle exposure; Chinese competition arriving in linear motion as well as gearing'],
 ['Tesla','Optimus Gen 3; FSD and robotaxi','Mass production began at Fremont January 2026 with 1,000+ units deployed internally; robotaxi fleet independently counted at roughly 44–59 vehicles','Vertically integrated platform developer','Vertical integration plus the largest consumer fleet generating real-world driving data — the strongest form of the data-moat argument','Analysts have counted eight Optimus milestones delayed or revised; cumulative unsupervised robotaxi mileage is less than one day of Waymo driving'],
 ['Hyundai (Boston Dynamics)','Atlas humanoid; Hyundai Mobis as exclusive actuator supplier','30,000 unit per year factory targeted by 2028','Most integrated Western humanoid programme','The only Western humanoid programme attached to a company that already builds complex machines at volume','Atlas at roughly $300,000 competes against $16,000 Chinese units — a twentyfold cost gap to close'],
 ['Keyence','Machine vision and industrial sensing','Among the highest operating margins in industrial technology','Premium industrial sensing','Margin structure is itself the evidence of genuine pricing power in sensing','Japanese industrial capex cycle; a persistently premium valuation'],
 ['Alphabet (Waymo)','Autonomous driving fleet','Approximately 3,000 robotaxis; ~500,000 paid rides and ~4m rider-only miles weekly; 100m+ autonomous miles','Largest real-world autonomy corpus','Leads not because of better researchers but because it started collecting earlier — a corpus no competitor can buy or scrape','Not separately investable; buried inside an advertising business'],
 ['Deere','Agricultural autonomy and See &amp; Spray','Structured environments with clear, measurable return on investment','Leading agricultural autonomy','Real, profitable, deployed embodied AI that nobody describes as an AI company','Agricultural capex cycle; not a pure play by any measure'],
 ['Scale AI, Surge, Mercor (private)','Human demonstration collection, expert annotation, evaluation','Edge-optimised models require 3–5× more annotation iterations than cloud models','The seed-corpus business','As compute becomes abundant and data becomes the constraint, this sub-layer is structurally undervalued relative to its importance','Almost entirely private; listed proxies such as Appen carry legacy positioning and margin pressure'],
 ['FANUC','Industrial robots, CNC controls and factory automation','A very large installed base of robots and CNC systems','Largest industrial robot maker','The installed base, service network and controller software are what humanoid entrants lack','Cyclical with manufacturing capex and China; slow to move into AI-native robotics']],
 wrong:'Humanoid timelines have slipped repeatedly. Autonomous humanoids doing productive work still number in the hundreds to low thousands globally, and Unitree — which ships more units than anyone — saw net profit fall 52% year on year. A category can be inevitable and still be a decade early as an investment.'}
];

const MATS=[
{t:'Rare earths',c:C[9],big:'86–90%',d:'Share of world rare earth refining in China. Separation requires hundreds of sequential solvent-extraction stages and a multi-decade process-knowledge lead. April 2025 controls on seven heavy rare earths have never been suspended.',s:'Enters at layers 1, 4 and 8'},
{t:'Copper',c:C[2],big:'48%',d:'China holds roughly 8% of copper concentrate production but 48% of smelting. Spot treatment charges reached negative $90 a tonne in March 2026 — smelters paying for the right to process ore.',s:'Enters at layers 1, 4 and 5'},
{t:'High-purity quartz',c:C[3],big:'~80%',d:'Two mines in one North Carolina district supply most of the world. Without these crucibles there are no silicon ingots, for anyone. It has no export control regime of any kind.',s:'Enters at layer 3'},
{t:'Electrical steel',c:C[1],big:'1',d:'Number of domestic US producers of grain-oriented electrical steel. Grain orientation takes days of high-temperature annealing and decades of metallurgical know-how. Every transformer contains it.',s:'Enters at layers 1 and 5'},
{t:'Superalloy metals',c:C[1],big:'3–7%',d:'Rhenium content by weight in third-generation single-crystal turbine blades. It is recovered only as a by-product of copper-molybdenum mining, so supply cannot respond to its own price.',s:'Enters at layer 1'}];

const MATTBL={h:['Layer','Critical materials','Where the leverage sits','Severity'],r:[
['1 Energy, power and utilities','Copper, grain-oriented electrical steel, rhenium, tantalum, hafnium, uranium and HALEU','Smelting capacity, grain-orientation annealing, specialised investment-casting foundries, enrichment','<span class="hl">Very high</span>'],
['2 Raw and processed materials','The layer itself — it is where these materials are produced','Exploration, permitting, separation, high-purity processing and customer qualification','<span class="hl">Very high</span>'],
['3 Semiconductor production ecosystem','High-purity quartz, electronic-grade polysilicon, neon, helium, photoresists, fluorspar, tin','Two mines at Spruce Pine; Zeiss optics; Japanese resist chemistry; qualification cycles measured in years','<span class="hl">Extreme</span>'],
['4 Compute, memory and networking','Gallium, germanium, indium, ruthenium, ABF resin, silicon interposers','Chinese by-product refining of gallium and germanium; Ajinomoto as sole ABF resin source','<span class="hl">High</span>'],
['5 Data centres, cloud and edge','Copper, steel, concrete, lithium, water','Inherited from layer 1; water rights are a permitting constraint that behaves like a material one','Moderate'],
['6 Data and knowledge infrastructure','None direct — inherits storage media, compute and power','The binding constraint here is legal rather than material: the right to use the data, and lineage that cannot be added afterwards','None direct'],
['7 AI models and inference','None','No physical barrier to entry — which is the finding, not a gap','None'],
['8 Agentic software and applications','None','The two layers with no material chokepoint are the two with the weakest moats','None'],
['9 Connectivity and communications','High-purity silica, germanium dopant, indium phosphide and gallium arsenide, copper','Fibre draw capacity, by-product germanium — and, hardest of all, rights of way, which are not a material at all','Moderate'],
['10 Embodied AI and autonomous systems','NdFeB magnets with dysprosium and terbium, bearing steels, lithium, cobalt','Chinese separation and magnet manufacture; the export ban covers the separation technology itself. Magnet dependence is a design choice, so the exposure varies by actuator architecture','<span class="hl">Extreme</span>']]};

const RISKS=[
{t:'Monetisation lags capex',d:'The loop compounds only if cash arrives. At $600–800bn a year, increasingly debt-funded, a demand shortfall now hits balance sheets rather than income statements — and it hits the leveraged operators first.'},
{t:'Peak earnings, wrong entry',d:'Memory in particular. The three-player DRAM structure is genuinely improved, but 260% year-on-year revenue growth is a cycle condition, not a steady state. CXMT moved from 3% to 8% share in twelve months.'},
{t:'Correlation, hiding in plain sight',d:'Six holdings across six industries can be one position. If the hyperscaler capex assumption breaks, energy equipment, lithography, foundry, memory and cooling all correlate to one at the same moment.'},
{t:'Geopolitics is not a footnote',d:'Layers 3 and 4 sit in Taiwan, Korea, the Netherlands and Japan. Layer 10 sits in China. These are independent exposures that can both be realised at once — adding one does not diversify the other.'},
{t:'The depreciation assumption',d:'Whether a GPU installed today still earns revenue in six years determines whether $38bn facilities clear their cost of capital. Nobody knows, because no accelerator generation has been observed through a full life.'}];

/* Materials and failure modes now live where they belong: inside each layer. */
const LAYER_MATERIALS={
1:{severity:"Very high",summary:"The power layer is constrained less by tonnes in the ground than by the ability to refine, cast, anneal and qualify them. Copper affects volume; electrical steel and turbine castings can stop the project outright.",
 stats:[["48%","China share of copper smelting"],["1","Domestic US GOES producer"],["3–7%","Rhenium in advanced turbine blades"],["5–8 yr","HALEU capacity relief"]],
 flow:["Ore + by-products","Smelting + enrichment","Annealing + single-crystal casting","Transformer, turbine, reactor"],
 items:[
  {n:"Copper",role:"Windings, busbars, cables, motors and cooling",choke:"Concentrate scarcity and smelting economics; spot treatment charges reached negative territory.",geo:"China ~48% of smelting",time:"3–5 years"},
  {n:"Grain-oriented electrical steel",role:"Low-loss transformer and motor cores",choke:"Days-long grain-orientation annealing plus metallurgical know-how; no grid-scale substitute.",geo:"One US producer",time:"4–6 years"},
  {n:"Rhenium superalloys",role:"Single-crystal gas-turbine hot sections",choke:"Recovered only as a copper-molybdenum by-product; supply cannot respond directly to its own price.",geo:"Tens of tonnes globally",time:"Structural"},
  {n:"HALEU + zirconium",role:"Advanced-reactor fuel and cladding",choke:"Western enrichment capacity, not uranium ore, gates most SMR schedules.",geo:"Enrichment concentrated",time:"5–8 years"},
  {n:"SiC + GaN",role:"Efficient inverters and high-voltage power electronics",choke:"Qualified wafer and device capacity; silicon substitutes with an efficiency penalty.",geo:"US / EU / Asia",time:"2–4 years"},
  {n:"Aluminium + silver",role:"Transmission, heat exchangers, solar contacts",choke:"High-volume inputs; substitution exists but shifts weight, conductivity or efficiency.",geo:"Globally traded",time:"Price, not blockage"}],
 note:"The investable leverage usually sits one transformation step above the mine: Western smelting, grain-orientation annealing, investment-casting furnaces and enrichment. A low-cost material can gate a $38bn project."},
2:{severity:"Extreme",summary:"This layer is the material base itself, so the question is not which materials it consumes but which refining steps the world cannot easily replace. Mining is diverse. Separation, purification and qualification are not.",
 stats:[["86–90%","China share of rare earth refining"],["~80%","World high-purity quartz from Spruce Pine"],["48%","China copper smelting, 8% of mining"],["3–8 yr","To build alternative refining capacity"]],
 flow:["Ore, brine, by-product","Refining + separation","Purification + transformation","Qualified into every layer above"],
 items:[
  {n:"High-purity quartz",role:"Crucibles for growing silicon ingots",choke:"Two mines in one North Carolina district; synthetic alternatives are unproven at scale and requalification takes years.",geo:"~80% one district",time:"5+ years"},
  {n:"Rare earth separation",role:"Neodymium, dysprosium and terbium for magnets",choke:"Hundreds of sequential solvent-extraction stages and a multi-decade process-knowledge lead; the technology itself is export-banned.",geo:"China 86–90%",time:"5–10 years"},
  {n:"Copper smelting",role:"Windings, busbars, cabling across every layer",choke:"Concentrate scarcity; spot treatment charges went negative in March 2026, squeezing Western smelters out.",geo:"China ~48%",time:"3–5 years"},
  {n:"Electronic-grade polysilicon",role:"The wafer itself, at eleven-nines purity",choke:"Four producers worldwide; solar-grade material is not interchangeable at this purity.",geo:"DE / US / JP / KR",time:"4–6 years"},
  {n:"Gallium + germanium",role:"RF, power electronics, photonics, fibre",choke:"Recovered as by-products of aluminium and zinc refining, so supply cannot respond to their own price.",geo:"China dominant",time:"Structural"},
  {n:"Grain-oriented electrical steel",role:"Transformer and motor cores",choke:"Days-long grain-orientation annealing and metallurgical know-how; one domestic US producer.",geo:"One US producer",time:"4–6 years"}],
 note:"The pattern repeats in every row: the mine is diversified, the step above it is not. Where a listed vehicle exists at the refining step — Aurubis, Lynas, Wacker, Linde — it is generally the higher-quality position. Where it does not, as with high-purity quartz, the chokepoint is uninvestable and worth knowing about anyway."},
3:{severity:"Extreme",summary:"This layer contains the infrastructure stack's most concentrated physical dependencies: one EUV optics supplier and two mines in one North Carolina district feeding most high-purity quartz demand.",
 stats:[["~80%","High-purity quartz from Spruce Pine"],["2","Mines in one district"],["4","Major electronic-polysilicon suppliers"],["1","Supplier of EUV optics"]],
 flow:["Quartz + industrial gases","11N polysilicon + resists","Ingot, wafer + EUV patterning","Die + advanced package"],
 items:[
  {n:"High-purity quartz",role:"Crucibles for 1,400°C silicon ingot growth",choke:"Geology, complex purification and long customer qualification; synthetic supply is not proven at equivalent scale and cost.",geo:"Spruce Pine, North Carolina",time:"Extreme / multi-year"},
  {n:"Electronic-grade polysilicon",role:"The 11N-purity wafer feedstock",choke:"Several additional orders of purity versus solar grade; four established producers.",geo:"US, Germany, Japan, Korea",time:"High"},
  {n:"Photoresists + HF",role:"Patterning, etching and wafer cleaning",choke:"Japanese chemistry concentration and qualification cycles measured in years.",geo:"Japan; China/Mexico fluorspar",time:"High"},
  {n:"Neon + helium",role:"DUV lasers, purging, cooling and leak detection",choke:"Low-value gases with high disruption potential; neon diversified after the Ukraine shock.",geo:"US, Qatar, Algeria, Asia",time:"Moderate / improving"},
  {n:"Tin + ruthenium + Mo/Si",role:"EUV plasma source and multilayer mirrors",choke:"Zeiss optics are a monopoly upstream of ASML's monopoly.",geo:"Europe-centred know-how",time:"Extreme"},
  {n:"ABF resin + copper foil",role:"Advanced package substrates",choke:"Ajinomoto is the sole source of ABF resin; substrate fabrication is concentrated in four Asian suppliers.",geo:"Japan / Taiwan",time:"High"}],
 note:"Hurricane Helene's 2024 shutdown of both Spruce Pine operators was a live stress test. The unusual policy asymmetry remains: the US restricts advanced chips while its own concentrated quartz dependency has no export-control regime."},
4:{severity:"High",summary:"Compute silicon inherits every wafer dependency from layer 3, then adds politically exposed by-product metals and a packaging stack that must dissipate more than a kilowatt per package.",
 stats:[["1", "Sole source of ABF resin"],[">1 kW","Heat per accelerator package"],["52–78 wk","CoWoS lead time"],["Nov 2026","Known export-control decision window"]],
 flow:["By-product metal recovery","Substrate + interposer fabrication","HBM stacking + die bonding","Accelerator, memory, optics"],
 items:[
  {n:"Gallium + germanium",role:"Power/RF devices, SiGe, infrared and fibre optics",choke:"By-products of aluminium and zinc; Chinese refining has already been used as a policy instrument.",geo:"China-dominant refining",time:"Politically scheduled"},
  {n:"Indium + ruthenium",role:"Photonics, transceivers, interconnect and coatings",choke:"By-product supply and difficult purification; small markets magnify disruption.",geo:"Asian refining",time:"High"},
  {n:"ABF substrates",role:"Organic base beneath silicon interposers",choke:"Single resin source, with Ibiden, Shinko, Unimicron and AT&S fabricating qualified substrates.",geo:"Japan / Taiwan / Europe",time:"High"},
  {n:"Silicon interposers",role:"CoWoS 2.5D logic-to-HBM connection",choke:"Consumes TSMC wafer capacity in addition to logic dies; packaging allocation becomes a competitive weapon.",geo:"Taiwan",time:"High"},
  {n:"Copper + underfill",role:"TSVs, hybrid bonding and HBM stack integrity",choke:"Ultra-flat surfaces, thin-die handling and specialised chemistries rather than raw copper availability.",geo:"Korea / Taiwan / Japan",time:"High"},
  {n:"Indium foil + diamond composites",role:"Thermal interface and heat spreading",choke:"At 1,000W+, packaging performance is increasingly a materials problem.",geo:"Fragmented specialists",time:"Moderate"}],
 note:"Gallium, germanium, indium and several thermal metals are by-products. Their supply curve does not respond normally to price, which makes small material markets unusually effective policy weapons."},
5:{severity:"Moderate",summary:"The facility is materially conventional—copper, steel, concrete, aluminium—but deployed at extraordinary scale. Its risks are volume, delivery and local permits rather than one irreplaceable ore body.",
 stats:[["40–50kt","Copper per major facility"],["1.15 GW","Firm power for 1 GW IT"],["7.1 TWh","Annual electricity"],["Water","Can gate site permitting"]],
 flow:["Bulk materials + cells","Cables, busway + cooling loops","Shell + electrical plant","Commissioned compute hall"],
 items:[
  {n:"Copper",role:"Busbars, cabling, transformers and cold plates",choke:"AI campuses now move the global demand curve; inherited transformer and cable lead times turn volume into schedule risk.",geo:"Mine-diverse, refine-concentrated",time:"3–5 years"},
  {n:"Steel + concrete",role:"Foundations, shell, racks and enclosures",choke:"Large regional volumes and carbon-intensive production, but multiple suppliers and substitution paths.",geo:"Local / regional",time:"Price and logistics"},
  {n:"LFP cells + graphite",role:"UPS and stationary energy storage",choke:"Lithium is geographically diverse; refining, cathodes and graphite remain China-heavy.",geo:"Australia / LatAm → China",time:"High, rising"},
  {n:"Glycols + dielectric fluids",role:"Direct-to-chip and immersion cooling",choke:"Rapid qualification as rack density rises; technically specific but supplier base is fragmented.",geo:"Diversified chemicals",time:"Moderate"},
  {n:"Fibre + germanium dopant",role:"Campus and cluster interconnect",choke:"Preform and optical-component capacity matters more than silica availability.",geo:"US / Japan / China",time:"Moderate"},
  {n:"Water rights",role:"Evaporative heat rejection and construction",choke:"A social-licence and permitting constraint that behaves like a material one in arid regions.",geo:"Entirely site-specific",time:"Potentially permanent"}],
 note:"No intrinsic material here is a universal single-point failure. The layer inherits copper and electrical-steel constraints from energy, then adds water and battery supply chains that delay or relocate projects rather than stop the category."},
6:{severity:"None direct",summary:"No distinctive material base of its own. The layer inherits storage media and compute from layers 3 and 4, and electricity from layer 1. Its binding constraint is legal rather than physical — the right to use data — which behaves like a chokepoint in every respect except that no amount of lead time relieves it.",
 stats:[["0","Distinctive raw materials"],["3","Inherited inputs: storage, compute, power"],["Legal","Character of the binding constraint"],["Unresolved","Rights position"]],
 flow:["Storage media + compute + power","Ingestion and storage systems","Curation, annotation and governance","Governed data products"],
 items:[
  {n:"NAND flash and disk media",role:"The capacity and throughput tiers under training clusters",choke:"Inherited from layer 3. Read bandwidth is a design constraint rather than a supply shortage.",geo:"Korea / Japan / United States",time:"Inherited"},
  {n:"Compute",role:"Ingestion, processing, deduplication and indexing",choke:"Rented or owned; an economic dependency rather than a geological one.",geo:"Cloud / on-premises",time:"Flexible"},
  {n:"Electricity",role:"Continuous cost of holding and reprocessing large corpora",choke:"Inherited from layer 1 and usually buried inside cloud pricing.",geo:"Provider-specific",time:"Inherited"},
  {n:"Usage rights",role:"The condition on which any of the above may lawfully be used",choke:"Contested across jurisdictions, and lineage cannot be reconstructed after records are mixed. This is the layer’s real chokepoint.",geo:"US / EU / UK divergent",time:"Unresolved"}],
 note:"Treating this layer as material-free is right about the physics and wrong about the risk. The constraint that decides whether a corpus is an asset or a liability is a legal one, and it has the durability of a structural chokepoint without any of the usual relief mechanisms."},
7:{severity:"None direct",summary:"A model is information. It has no mine, refinery or qualified process material of its own—and that absence helps explain why model-layer moats are weaker than physical chokepoints below it.",
 stats:[["0","Distinctive raw materials"],["3","Inherited physical layers"],["$/token","Long-run energy exposure"],["Weak","Material barrier to entry"]],
 flow:["Electricity","Accelerator + HBM","Training / inference run","Model weights"],
 items:[
  {n:"Electricity",role:"The marginal physical input per token",choke:"Firm-power price and availability become cost of goods, not an externality.",geo:"Site-specific",time:"Inherited from layer 1"},
  {n:"Accelerators + HBM",role:"Embodied capital that produces the model",choke:"Inherits CoWoS, HBM and accelerator supply constraints from layers 3–4.",geo:"Taiwan / Korea / US",time:"Inherited"},
  {n:"Cooling + water",role:"Carries training heat out of the facility",choke:"Inherits facility thermal density and local water constraints.",geo:"Campus-specific",time:"Inherited"}],
 note:"Treat a model provider's electricity, compute and depreciation assumptions as physical inputs to gross margin. The absence of a unique material dependency is an analytical result, not a missing chapter."},
8:{severity:"None direct",summary:"Software and agents consume compute and electricity but introduce no distinctive material base. This makes distribution, workflow ownership, trust and switching cost—not scarcity—the only credible moats.",
 stats:[["0","Distinctive raw materials"],["2","Inherited inputs: compute + power"],["High","Substitution speed"],["Contested","Moat durability"]],
 flow:["Power + cloud compute","Model API / local model","Agent runtime + tools","Workflow outcome"],
 items:[
  {n:"Compute",role:"Inference and orchestration",choke:"Capacity can be rented, optimised or shifted between providers; dependency is economic rather than geological.",geo:"Cloud / local",time:"Flexible"},
  {n:"Electricity",role:"Indirect cost per completed task",choke:"Usually buried in cloud pricing, but decisive for scaled low-margin workloads.",geo:"Provider-specific",time:"Inherited"},
  {n:"Device hardware",role:"Local inference, sensors and secure credentials",choke:"Inherits semiconductors and batteries only where agents run at the edge.",geo:"Global electronics chain",time:"Inherited"}],
 note:"Layers 7 and 8 are the only layers without a material chokepoint and the two with the most contested moats. Physical scarcity is harder to compete away than software advantage."},
9:{severity:"Moderate",summary:"A real but narrow material base. Silica preforms, germanium dopant and compound semiconductors carry the optical path; copper carries the short reach. The layer’s hard constraints are geographic rather than metallurgical — rights of way and a small fleet of cable ships — which is unusual and is why it behaves differently from the layers around it.",
 stats:[["3","Non-Chinese subsea system suppliers"],["2–3 yrs","New fibre draw capacity"],["Moderate","Material severity"],["Structural","Route scarcity"]],
 flow:["Silica + germanium + III–V materials","Preform + fibre + laser die","Modules, cable, transport systems","Routes, facilities and access networks"],
 items:[
  {n:"High-purity silica",role:"Optical fibre preforms",choke:"The glass is not scarce; drawing capacity moves on a multi-year cycle and is concentrated in a handful of producers.",geo:"United States / Japan / China",time:"2–3 years"},
  {n:"Germanium",role:"Core dopant that raises the refractive index of the fibre core",choke:"Recovered as a by-product of zinc processing, so supply does not respond to its own price. Chinese export controls apply.",geo:"China / by-product streams",time:"Structural"},
  {n:"Compound semiconductors",role:"Lasers, modulators and photodetectors",choke:"Indium phosphide and gallium arsenide substrates come from a short supplier list; silicon photonics substitutes for part of the range.",geo:"Japan / United States / Germany",time:"3–5 years"},
  {n:"Copper",role:"Short-reach cable inside racks and between adjacent racks",choke:"Not scarce as a metal; the constraint is inherited from layer 2 refining and shared with layer 1.",geo:"Global",time:"Inherited"},
  {n:"Rights of way",role:"Metro conduit and terrestrial long-haul routes",choke:"Not a material at all, and the hardest constraint in the layer. Granted once under permitting regimes that no longer apply.",geo:"Per municipality",time:"Effectively permanent"}],
 note:"The unusual feature of this layer is that its most durable constraint is not a material. A competitor with unlimited capital can build a transceiver line; it cannot obtain a second conduit down the same street, and it cannot conjure a cable-laying fleet."},
10:{severity:"Extreme",summary:"Embodiment reverses the infrastructure stack's geography. Compact motors reach high torque density most easily with rare-earth magnets, though induction, switched-reluctance, hydraulic and pneumatic actuation avoid them at a cost in mass or power density; precision reducers depend on metallurgy, heat treatment and micron-scale grinding capacity.",
 stats:[["86–90%","Rare-earth refining in China"],[">70%","Rare-earth magnet output in China"],["63%","Humanoid components supplied by China"],["18+ mo","Reducer lead time"]],
 flow:["Ore + alloy steel","Separation + heat treatment","Magnet + reducer manufacture","Motor, actuator, robot"],
 items:[
  {n:"NdFeB + Dy/Tb",role:"High-torque-density permanent-magnet motors",choke:"Hundreds of solvent-extraction stages; heavy rare-earth licensing remains active and separation know-how is export-controlled.",geo:"China 86–90% refining",time:"Extreme / durable"},
  {n:"Bearing + gear steels",role:"Flexsplines, cycloidal gears and rolling elements",choke:"The steel is available; fatigue metallurgy, heat-treatment recipes and single-micron grinding are not.",geo:"Japan / China / Europe",time:"5–10 years"},
  {n:"Lithium + graphite",role:"2 kWh-class batteries and fleet spares",choke:"Per-robot energy density matters more than fleet volume; cells are only ~1.1% of global output at 10m robots.",geo:"Refining China-heavy",time:"Architectural"},
  {n:"Copper",role:"Motor windings and wiring harnesses",choke:"Four kilograms per robot is immaterial to world supply, though magnet-wire manufacturing still must scale.",geo:"Global",time:"Low"},
  {n:"InGaAs + silicon",role:"Infrared, lidar, cameras and edge compute",choke:"Inherits the semiconductor value chain and small III-V material markets.",geo:"US / EU / Asia",time:"Moderate"},
  {n:"Aluminium + carbon fibre",role:"Low-mass structure and covers",choke:"Cost, cycle time and repairability—not raw material availability—determine architecture.",geo:"Diversified",time:"Low"}],
 note:"Western rare-earth developers behave more like geopolitical insurance than ordinary growth holdings: they gain when controls tighten and face Chinese cost pressure when they loosen. The reducer volume thesis can be right while incumbent margins still collapse."}
};

const LAYER_RISKS={
1:{scores:[["Capex cycle",4],["Supply concentration",5],["Policy exposure",3],["Substitution",2]],items:[
 {t:"Backlog quality",d:"Paid turbine slot reservations can be released; headline gigawatts are not the same as firm equipment orders.",m:"Monitor reservation-to-firm-order conversion."},
 {t:"Input-cost squeeze",d:"Backlogs are priced today while copper, castings and skilled labour reprice before delivery.",m:"Monitor incremental margin as backlog converts."},
 {t:"Demand correlation",d:"Grid equipment has non-AI demand, but the marginal order wave still depends on hyperscaler capex.",m:"Track announced versus actively constructed MW."},
 {t:"Technology timing",d:"SMR stories can be five years ahead of revenue; HALEU can delay even technically ready reactors.",m:"Track fuel and interconnection milestones, not MOUs."}],verdict:"This layer breaks if equipment lead times normalise before suppliers convert backlog at attractive margins, or if hyperscaler projects are cancelled faster than grid replacement absorbs capacity."},
2:{scores:[["Capex cycle",3],["Supply concentration",5],["Policy exposure",5],["Substitution",2]],items:[
 {t:"Policy reversal",d:"This layer performs when export controls tighten and de-rates when they loosen. The November 2026 expiry cuts both ways.",m:"Track the status of the April 2025 heavy rare earth licensing, which was never suspended."},
 {t:"Cost disadvantage",d:"Chinese refining is genuinely lower cost, not merely subsidised. Western capacity needs either a price floor or sustained controls to clear its cost of capital.",m:"Monitor offtake terms and government price-floor arrangements."},
 {t:"Capacity arriving faster than expected",d:"Three to eight years is a short moat. Solvay, Lynas and MP are all building; if they succeed, scarcity premia compress.",m:"Track commissioned separation tonnes, not announced projects."},
 {t:"By-product supply shocks",d:"Rhenium, gallium, germanium and hafnium supply follows an unrelated primary metal and cannot respond to its own price.",m:"Watch primary copper, zinc and aluminium output as the true driver."},
 {t:"Single-point physical risk",d:"Spruce Pine demonstrated in September 2024 that a weather event can halt most of the world\u2019s high-purity quartz supply.",m:"Treat as an unhedgeable tail rather than a monitorable one."}],verdict:"This layer breaks if Western refining capacity arrives on schedule and controls lapse together — the scarcity that justifies the position disappears from both directions at once."},
3:{scores:[["Capex cycle",4],["Supply concentration",5],["Policy exposure",5],["Substitution",1]],items:[
 {t:"Taiwan concentration",d:"Leading-edge fabrication and most advanced packaging remain exposed to one island and one company.",m:"Track geographic yield parity, not announced fab shells."},
 {t:"Export controls",d:"Controls can remove China systems and service revenue—or reverse within weeks, as EDA licensing showed.",m:"Track servicing rules and November 2026 policy dates."},
 {t:"Packaging overbuild",d:"CoWoS scarcity rents compress if capacity closes the supply-demand gap faster than accelerator demand grows.",m:"Track lead time and customer allocation."},
 {t:"Memory cyclicality",d:"A rising memory share supports orders today but makes equipment backlog more cyclical tomorrow.",m:"Track ASML memory mix and HBM contract pricing."}],verdict:"The layer remains structurally strongest, but it combines irreplaceable engineering with maximum geopolitical concentration. Monopoly quality does not neutralise a binary location risk."},
4:{scores:[["Earnings cycle",5],["Supply concentration",4],["Policy exposure",5],["Obsolescence",5]],items:[
 {t:"Accelerator depreciation",d:"A three-year rather than seven-year useful life changes data-centre economics more than the chosen energy source.",m:"Track resale values and prior-generation utilisation."},
 {t:"Custom silicon",d:"Hyperscaler ASICs do not need to beat GPUs everywhere; they only need to take repetitive internal workloads.",m:"Track TPU, Trainium and Maia deployment, not announcements."},
 {t:"HBM peak earnings",d:"Oligopoly discipline is better, but triple-digit growth is still a cycle condition and China is gaining share.",m:"Track contract price, inventory and CXMT share."},
 {t:"Architecture shift",d:"Optical I/O, memory hierarchy or inference efficiency can move value away from today's winning component.",m:"Track dollars of system cost per useful token."}],verdict:"Layer 4 has the fastest growth and the shortest moat half-life. Underwrite performance per dollar and installed-base economics, not the permanence of one accelerator architecture."},
5:{scores:[["Demand shortfall",5],["Financial leverage",5],["Schedule",5],["Substitution",2]],items:[
 {t:"Monetisation lags capex",d:"Hundreds of billions are increasingly debt-funded before durable end-demand is proven.",m:"Track contracted revenue duration versus debt maturity."},
 {t:"Power delivery",d:"A completed shell can wait years for interconnection, transformer or turbine delivery.",m:"Require firm power and long-lead slots before land."},
 {t:"Utilisation",d:"Break-even deteriorates non-linearly below 70%; idle accelerators still depreciate.",m:"Track realised GPU-hours, not installed GPUs."},
 {t:"Refinancing mismatch",d:"Five-year hardware loans against shorter customer contracts and longer leases create a classic duration mismatch.",m:"Track covenant headroom and customer concentration."}],verdict:"The highest leverage in the infrastructure stack sits here. The building is not the asset; utilisation of rapidly depreciating compute is. Power, of all inputs, decides whether revenue starts on time."},
6:{scores:[["Legal uncertainty",5],["Commoditisation",4],["Platform capture",4],["Labour substitution",3]],items:[
 {t:"Training-rights litigation",d:"Outcomes across several jurisdictions will decide how much of the existing corpus was ever usable, and whether licensed corpora reprice up or down.",m:"Track settlements and judgments, and the licence terms struck alongside them."},
 {t:"Retrofit impossibility",d:"Lineage cannot be reconstructed once records from many origins are mixed; a governance failure is not fixable after the fact.",m:"Track whether provenance is captured at ingestion or asserted afterwards."},
 {t:"Hyperscaler absorption",d:"Storage, ingestion, cataloguing and vector search are all features the cloud providers offer natively.",m:"Track net revenue retention where the platform competes with its own host."},
 {t:"Synthetic substitution",d:"If preference and instruction data become substantially synthetic, the annotation businesses lose their demand driver.",m:"Track disclosed synthetic share in post-training pipelines."}],
 verdict:"The layer’s value turns almost entirely on a question no engineer controls. Governance tooling survives either outcome; the licensing thesis does not."},
7:{scores:[["Commoditisation",5],["Capex dependency",5],["Regulation",3],["Concentration",3]],items:[
 {t:"Capability convergence",d:"Open and closed models can converge faster than providers build differentiated distribution.",m:"Track price per benchmark-adjusted token."},
 {t:"Efficiency shock",d:"Algorithmic gains can reduce training or inference demand per task faster than usage expands.",m:"Track total compute spend per completed workflow."},
 {t:"Weak pricing power",d:"Model APIs face routing, distillation and multi-model applications that arbitrage suppliers.",m:"Track net revenue retention after price cuts."},
 {t:"Evaluation failure",d:"Benchmarks can rise without reliability improving on economically valuable work.",m:"Track task completion and human-intervention rates."}],verdict:"Models are indispensable but may be a poor standalone profit pool. The investable question is who captures the surplus created by capability—not who temporarily leads a benchmark."},
8:{scores:[["Commoditisation",5],["Platform capture",5],["Security",4],["Regulation",4]],items:[
 {t:"Feature absorption",d:"Model or cloud platforms can bundle the agent feature before an application earns distribution.",m:"Track gross retention when foundation models ship substitutes."},
 {t:"Incumbent destruction",d:"Agents can reduce seats, clicks and transaction fees in the same software companies expected to monetise them.",m:"Track revenue per completed task, not per seat."},
 {t:"Permission failure",d:"Tool access turns hallucination into an action; delegation chains create identity and audit gaps.",m:"Track irreversible-action rate and override frequency."},
 {t:"Workflow lock-in",d:"Without proprietary data or control of the system of record, switching costs may remain near zero.",m:"Track depth of write access and embedded approvals."}],verdict:"Distribution wins this layer only when it becomes workflow ownership. A thin agent wrapper is a feature; a governed system of record with proprietary feedback can be a business."},
9:{scores:[["Commoditisation",4],["Capex cyclicality",4],["Concentration",3],["Regulation",2]],items:[
 {t:"Co-packaged optics",d:"Moving transceiver function onto the switch package would compress an entire component category into the silicon supplier’s margin.",m:"Track design wins for co-packaged parts at each speed transition."},
 {t:"Transition pricing",d:"Every speed generation brings new entrants and falling unit prices; volume growth can coexist with margin compression.",m:"Track gross margin through a transition, not revenue."},
 {t:"Customer concentration",d:"A small number of hyperscalers now drive the majority of incremental demand, and they negotiate accordingly.",m:"Track disclosed customer concentration and contract duration."},
 {t:"Subsea capacity",d:"A short supplier list and a small ship fleet mean schedule slips propagate; buyers responding by building privately changes who captures the value.",m:"Track announced private systems versus consortium capacity."}],
 verdict:"The layer rewards owning routes and punishes owning boxes. Both are levered to the same build-out, which makes it easy to buy the wrong one for the right reason."},
10:{scores:[["Timeline",5],["China exposure",5],["Price deflation",5],["Safety",4]],items:[
 {t:"A decade early",d:"A category can be inevitable while productive autonomous deployments remain in the hundreds or low thousands.",m:"Track verified work hours and shipped units."},
 {t:"Chinese cost attack",d:"Green Harmonic prices reducers 30–50% below incumbents and is already inside major supply chains.",m:"Track share and reducer lead-time compression."},
 {t:"Architecture substitution",d:"Quasi-direct-drive motors can reduce or remove the harmonic reducer count per robot.",m:"Track actuator topology in production designs."},
 {t:"Maintenance and liability",d:"Hundreds of millions of wear components plus physical agency create a service and insurance stack that does not exist.",m:"Track MTBF, interventions and certified deployments."},
  {t:"Synthetic saturation",d:"If simulated data generalises with a small real seed, proprietary fleet-data moats end at a threshold.",m:"Track synthetic-to-real ratios on held-out physical tasks."},
 {t:"Model collapse",d:"The opposite risk is also real: synthetic feedback can narrow diversity and amplify errors.",m:"Track quality under repeated self-generated training."},
 {t:"Structured-task ceiling",d:"If robots only master repetitive settings, purpose-built automation remains cheaper and more reliable.",m:"Track task diversity without environment engineering."},
 {t:"No economic closure",d:"The whole stack is a derivative claim on physical-world value eventually appearing as cash flow.",m:"Track revenue-producing autonomous hours."}
 ],verdict:"Volume is not margin. Ten million robots can be built while incumbent component profits disappoint—especially if Chinese suppliers drive the learning curve and alternative actuators reduce reducer content."}
};

const GW={
/* Cooling, from the cooling landscape note (NEW/, kept outside the repository).
   Only what could be checked against a company or NVIDIA source is kept;
   each figure carries the year it is from. */
cooldens:{h:['Rack','Power per rack','What it means for cooling'],r:[
 ['Air-cooled enterprise rack','Tens of kilowatts at most','Fans and chilled air cannot move heat faster than this'],
 ['NVIDIA GB200 NVL72, 2024','About 120 kW for 72 GPUs, in 2024','Liquid to the chip is no longer optional; cold plates become standard'],
 ['NVIDIA Kyber, Rubin Ultra, shown March 2025 for 2027','Up to 600 kW, as shown in March 2025','A rack drawing what a small town does; the 2027 design may differ'],
 ['NVIDIA 800 V power, announced 2025 for 2027','Racks of 1 MW and more, from 2027','NVIDIA\u2019s 2025 figure: at 54 V, one 1 MW rack would need up to 200 kg of copper bus bar']]},
coolpath:{h:['Step','How it works','Where it stops'],r:[
 ['Single-phase direct-to-chip','Water and glycol run through a cold plate on each chip and never boil','As chips pass a few kilowatts, pressure drop and coolant warming set the limit'],
 ['Two-phase direct-to-chip','A refrigerant boils on the cold plate and carries the heat away as vapour','Boiling has a ceiling: past it a vapour film insulates the chip and its temperature runs away'],
 ['Immersion','Whole servers sit in a fluid that conducts heat but not electricity','Heavy tanks, fluid supply after 3M left PFAS, and servicing by lifting boards out of liquid'],
 ['Microfluidics in the silicon','Channels finer than a hair are etched into the chip, so the coolant touches the die itself','Still a laboratory result; in 2025 Microsoft cut peak temperature rise by up to 65% in tests']]},
coolco:{h:['Company','Move','Why it matters'],r:[
 ['Vertiv','Record order backlog of about $15bn at the end of 2025','The largest pure supplier of data-centre power and cooling, and NVIDIA\u2019s reference partner'],
 ['Ecolab','Bought CoolIT, a cold-plate and coolant-unit maker, for $4.75bn; closed July 2026','A water-treatment company paying about 29 times earnings to own liquid cooling'],
 ['Eaton','Agreed to buy Boyd Thermal for $9.5bn in November 2025','An electrical company buying cooling: power and heat are being sold as one system'],
 ['Trane Technologies','Took full ownership of LiquidStack in March 2026','The chiller makers are moving inside the rack'],
 ['Schneider Electric','Bought 75% of Motivair for $850m in 2024','Coolant units and cold plates added to switchgear and power'],
 ['Flex','Bought JetCool, which sprays coolant jets directly onto the chip, in 2024','Contract manufacturers want the cooling content of the servers they build'],
 ['Microsoft with Corintis','Microfluidic cooling inside the chip, shown in September 2025','The next step if cold plates run out of room']]},
risk:{h:['Risk','Likelihood','Impact','Mitigation'],r:[
['Power delivery delay','<span class="hl">High</span>','Extreme','Behind-the-meter generation; secure a turbine slot early'],
['Transformer or switchgear delay','<span class="hl">High</span>','Extreme','Order at month zero; pre-engineered modular skids'],
['Accelerator allocation shortfall','Moderate','Extreme','Multi-year supply agreement; CoWoS capacity is the true constraint'],
['HBM allocation','Moderate','High','Sold out across all three suppliers through 2026'],
['Cost escalation','High','High','Cost per MW rose ~7% annually since 2020; fixed-price contracts where possible'],
['Skilled labour shortage','High','High','Especially liquid-cooling commissioning; vertical integration of the workforce'],
['Financing cost rise','Moderate','High','Leveraged structures reprice directly on long yields'],
['Server life shorter than assumed','Moderate','<span class="hl">Extreme</span>','The dominant variable — see the break-even matrix'],
['Demand shortfall at commissioning','Moderate','Extreme','Phased energisation; take-or-pay contracts'],
['Water or community opposition','Moderate','Moderate','Closed-loop cooling; early local engagement'],
['Copper and materials supply','Moderate','Moderate','Refined deficit projected for 2026; early procurement']]},
gate:{h:['Gate','Test','Fail condition'],r:[
['G1 — Power','Firm 1.15 GW secured with a contractual date','No credible path inside 60 months, stop'],
['G2 — Long-lead','Transformer and turbine slots confirmed','Slots unavailable inside schedule, stop or re-site'],
['G3 — Silicon','Multi-year accelerator and HBM allocation agreed','No allocation means the building is a shell'],
['G4 — Offtake','Contracted demand covering at least 60% of capacity','Below threshold, build in phases only'],
['G5 — Financing','Full capital stack below the modelled return','Above it, do not proceed on leverage']]},
deep:[
['The value accrues upstream, not to the owner',
 'Of $38bn, roughly $21bn flows to accelerator and memory vendors, $5bn to electrical equipment makers, $2bn to cooling suppliers and $5bn to networking. <b>The owner of the asset captures none of that — the owner captures whatever margin remains after paying all of it.</b> This is the arithmetic justification for owning the suppliers rather than the operators, and it is why layers 1 and 3 deserve a higher portfolio weight than their share of industry revenue would suggest.'],
['The bottleneck is not what the capex number implies',
 'Land and interconnection are 0.9% of the budget and 100% of the schedule risk. Any monitoring framework built on capex guidance will miss the constraint entirely. <b>Watch megawatts energised, not dollars committed.</b> Only about a third of announced 2026 US capacity was under active construction, with 30–50% of planned openings expected to slip — meaning capex guidance and delivered compute are diverging while most investors treat them as the same number.'],
['Viability rests on an accounting assumption, not a technology one',
 'The AI works. The demand exists. Whether this asset earns its cost of capital depends on whether a GPU installed in 2026 is still generating revenue in 2032. <b>Nobody knows, because no AI accelerator generation has yet been observed through a full six-year life.</b> The spread between the three-year and seven-year assumption is $5bn a year — larger than the entire capital cost of the gas plant, eight times the annual energy bill, and five times every operating cost combined.'],
['The employment figure developers under-communicate',
 '$38 billion of capital creates roughly 250–350 permanent jobs, derived from the $40m annual labour line. Meta\u2019s Hyperion reports 7,500 peak construction jobs and about 1,000 permanent for 5 GW; Bloomberg estimates roughly 57 ongoing workers at Stargate Abilene. <b>Data centres are among the most capital-intensive and least labour-intensive assets in the industrial economy</b> — a fact with real consequences for permitting, local incentives and community relations.']],
facts:[['$37.9bn','Upfront capital expenditure'],['$8.5bn','Annualised total cost of ownership'],['~7.1 TWh','Annual electricity consumption'],['~500,000','Blackwell-class accelerators'],['~300','Permanent jobs created'],['48–66 mo','Time to first token']],
capex:{t:'Upfront capital by category',u:'$ millions',c:C[4],b:[['Servers',21188],['Facility',11433],['Network',4925],['Land',172],['Utility works',164]],
 note:'Land and grid interconnection together are 0.9% of the budget and 100% of the schedule risk. The scarcest input is also the cheapest — the central inversion of the project.'},
fac:{h:['Category','Share of facility','$ millions'],r:[['Electrical infrastructure','40–45%','4,600–5,150'],['Cooling systems','15–25%','1,700–2,900'],['Building shell and envelope','10–15%','1,150–1,700'],['Fire, security, controls','~10%','~1,150'],['Site works and roads','~5%','~570'],['Design, PM, contingency','remainder','1,000–2,000']]},
lead:{t:'Equipment lead times',u:'weeks',c:C[1],b:[['Distribution transformers',30],['UPS above 500 kVA',33],['Pad-mount transformers',52],['Backup generators',65],['MV switchgear',95],['HV circuit breakers',125],['Large power transformers',128],['Generator step-up units',160],['Heavy-duty gas turbine',260]],
 note:'The gas turbine figure converts GE Vernova\u2019s 2031 delivery slots into weeks from a mid-2026 order.'},
phase:[['0–12','Site selection and power strategy','Land option, utility engagement, interconnection application'],
['0–3','Long-lead equipment orders','Transformers, switchgear, turbines. Must precede everything else.'],
['6–24','Permitting and entitlement','Zoning, environmental, water, air if generation is on site'],
['12–24','Site works and foundations','Earthworks, utilities, substation civils'],
['18–36','Shell construction','Steel, envelope, roof'],
['24–42','Electrical installation','Substation, switchgear, busway, UPS'],
['26–44','Mechanical and cooling','Chillers, CDUs, piping'],
['40–52','Commissioning','Integrated systems testing, levels one to five'],
['42–60','IT fit-out','Racks, servers, network, burn-in'],
['48–66','First token','']],
bom1:{h:['Item','Quantity','Lead time'],r:[
['AI accelerators','450,000–500,000','Allocation-limited'],['Racks at 132 kW','6,300–6,900','—'],
['HBM memory installed','90–100 petabytes','Sold out'],['HBM stacks','~4 million','Sold out'],
['Main power transformers','8–12 with N+1','128 weeks'],['MV switchgear line-ups','60–120','90–100 weeks'],
['Unit substations','400–800','30–52 weeks'],['UPS modules','200–400','26–40 weeks'],
['Backup generators','300–500','52–78 weeks'],['Power distribution units','6,000–8,000','16–24 weeks'],
['Coolant distribution units','400–800','26–52 weeks'],['Cold plates','~500,000','—']]},
bom2:{h:['Material','Quantity','Context'],r:[
['Copper','40,000–50,000 t','0.2% of world annual mine output'],['Structural steel','Tens of thousands of t','—'],
['Concrete','Hundreds of thousands of m³','—'],['Grain-oriented electrical steel','Thousands of t','Single US producer'],
['Lithium-ion storage','200–500 MWh','UPS and grid firming'],['Fibre optic cable','Hundreds of km','—'],
['Land, campus','1.0–1.5 km²','250–370 acres'],['Land, if solar-supplied','+100–150 km²','~90× the campus itself']]},
energy:{h:['Scenario','Generation capex','Land added','Time to power','Firm 24/7','Annual energy cost'],r:[
['Grid','$0 (utility borne)','—','5–7 year queue','<span class="ok">Yes</span>','~$594m'],
['Gas combined cycle','~$1.0bn','0.3 km²','5–7 yrs (turbine slot)','<span class="ok">Yes</span>','$285–530m'],
['Solar plus storage','~$11–12bn','~110 km²','2–3 yrs','<span class="hl">No, not alone</span>','$330–720m'],
['Nuclear AP1000','~$9.0bn','~1.5 km²','7+ yrs','<span class="ok">Yes</span>','$570–1,280m']]},
land:{t:'Land footprint, log scale',u:'km²',c:C[1],log:true,b:[['Gas plant',0.3],['Data centre campus',1.2],['Nuclear station',1.5],['Solar plus storage',110]],
 note:'Solar sized for firm round-the-clock power needs roughly 4 GW of nameplate capacity plus overnight storage — about ninety times the land of the campus it serves.'},
be:{h:['IT life','Grid','Gas','Solar','Nuclear'],r:[
['3 years','<span class="hl">$4.36</span>','<span class="hl">$4.30</span>','<span class="hl">$4.36</span>','<span class="hl">$4.49</span>'],
['5 years','$3.19','$3.13','$3.19','$3.32'],
['7 years','<span class="ok">$2.70</span>','<span class="ok">$2.64</span>','<span class="ok">$2.70</span>','<span class="ok">$2.83</span>']]},
util:{h:['Utilisation','3-year','5-year','7-year'],r:[
['50%','$6.10','$4.45','$3.75'],['60%','$5.12','$3.74','$3.16'],
['71% base','<b>$4.36</b>','<b>$3.19</b>','<b>$2.70</b>'],['80%','$3.89','$2.85','$2.42'],['90%','$3.48','$2.56','$2.17']]},
mkt:{h:['Reference price, B200','$ per GPU-hour'],r:[
['On-demand, median','$6.52'],['Reserved, median','$5.35'],['Spot, median','$4.26'],
['Custom contract, cheapest','$3.49'],['36-month reserved, low','$2.25']]},
verdict:{h:['Case','Break-even','Assessment'],r:[
['7-year life','$2.64–2.83','<span class="ok">Comfortable.</span> Clears the $3.49 contract floor easily.'],
['5-year life','$3.13–3.32','Workable. Positive but thin at the contract floor.'],
['3-year life','$4.30–4.49','<span class="hl">Fails on long-term contracts.</span> Above the $3.49 floor and above spot median — works only at on-demand rates, meaning you carry utilisation risk on a $38bn asset.']]},
lab:{h:['Role','Peak headcount','Note'],r:[
['Electricians','1,200–2,500','<span class="hl">The binding trade</span>'],['Mechanical and pipefitters','600–1,200','Liquid cooling is a new discipline'],
['Structural and ironworkers','400–800','—'],['Concrete and civils','300–600','Front-loaded'],
['Controls and commissioning','150–400','Scarce and specialised'],['General labour','500–1,000','—'],
['<b>Peak construction total</b>','<b>3,000–7,000</b>','Sustained 12–24 months'],
['<b>Permanent operations</b>','<b>250–350</b>','Derived from the $40m labour line']]},
cap:{h:['Source','Typical share','Note'],r:[
['Corporate equity and operating cash flow','30–60%','Hyperscalers only'],['Project-level debt and SPVs','20–40%','Secured on the facility'],
['Private credit','10–30%','Blackstone, Apollo, Ares and similar'],['GPU-collateralised debt','10–30%','Neoclouds; secured on depreciating assets'],
['Vendor financing and backstops','Variable','Chip supplier credit support'],['Tax equity and incentives','5–15%','Jurisdiction dependent']]},
proj:{h:['Project','Owner','Capacity','Status'],r:[
['Meta Hyperion, Richland Parish LA','Meta with Blue Owl JV','5 GW','Under construction, over $50bn'],
['Stargate UAE','G42 and OpenAI','5 GW','Under construction'],
['Project Fairwater, Mount Pleasant WI','Microsoft and NVIDIA','3.3 GW','Bring-up reported May 2026'],
['Project Rainier, New Carlisle IN','AWS and Anthropic','2.2 GW','Operational, 500k Trainium2 chips'],
['Stargate Dona Ana, NM','OpenAI','2.2 GW','Under construction'],
['Colossus 1, Memphis TN','xAI / SpaceXAI','~340 MW IT, 2026 tracked estimate','Operational; trains and serves Grok workloads'],
['Colossus 2, Southaven MS','xAI','2 GW','Under construction'],
['Stargate Abilene, TX','OpenAI, Oracle, Crusoe','1.2 GW','Operational, 450k GB200 GPUs'],
['Prometheus, New Albany OH','Meta','1 GW','Reached 1 GW May 2026'],
['Fayetteville, NC','Microsoft','~1 GW','Reached 1 GW March 2026']]}};

const SPACE={
/* From the orbital thesis of December 2026 (NEW/, kept outside the repository).
   Physics and launch prices were checked against the sources listed; the
   reference satellite and the 100 MW cost model are that thesis's own model,
   with its arithmetic re-checked, and are marked as a model where shown. */
physics:{as_of:'Physics constants and ISS radiator data; checked December 2026',
 h:['Quantity','Value','What it means'],r:[
 ['ISS radiators','About 70 kW rejected across about 475 m², roughly 147 W/m²','A crewed station runs its cooling loops near 15 °C, so each square metre sheds little heat'],
 ['AI satellite radiator','About 1,300 W/m² from a two-sided panel at 63 °C (336 K), emissivity 0.9','Unmanned chips can run hot, and radiated heat rises with the fourth power of temperature: about nine times the ISS rate per square metre'],
 ['Sunlight in orbit','1,361 W/m² above the atmosphere','No clouds, no night in a dawn–dusk orbit, no seasons to speak of'],
 ['Solar array output','250–330 W/m² at 18–24% end-of-life efficiency','Cells degrade under radiation, so arrays are sized for year five, not day one'],
 ['Array versus radiator','The solar array is 4–5× the radiator area','Collecting power, not shedding heat, sets the size of the spacecraft']]},
sat:{as_of:'Reference design from the December 2026 orbital thesis; totals re-checked',
 h:['Subsystem','Power (kW)','Mass (kg)','What it is'],r:[
 ['AI compute payload','100.0','310','About 120–140 derated GPUs or TPUs with memory, fabric, cold plates and local shielding'],
 ['Solar array and deployment','—','340','About 380 m² of roll-out blanket array, sized at 135–140 kW new to deliver 121 kW in year five'],
 ['Thermal control and radiators','5.5','250','Pumped coolant loops and about 95 m² of two-sided radiator panels'],
 ['Power distribution and battery','9.0','125','A 270–400 V bus, conversion losses, and a 15–20 kWh pack for short eclipses'],
 ['Laser and radio links','4.5','55','Four 100–400 Gbps laser terminals and a Ka-band control link'],
 ['Structure and mechanisms','—','175','The spine and gimbals that carry the wings'],
 ['Attitude control and avionics','2.0','45','Reaction wheels strong enough to hold large wings, star trackers, flight computers'],
 ['Electric propulsion and propellant','—','50','Hall thrusters and xenon or krypton for drag make-up and a guaranteed deorbit'],
 ['<b>Total</b>','<b>121.0</b>','<b>1,350</b>','<b>About 13.5 kg launched per kilowatt of compute, for a five-year life</b>']]},
launch:{as_of:'Prices as the December 2026 orbital thesis gives them, not re-checked here',
 h:['Launch regime','Price to low orbit','What it allows'],r:[
 ['Falcon 9 rideshare','$5,000–7,000/kg','Demonstrators only: a 60 kg satellite with one GPU'],
 ['Falcon 9 dedicated','$2,300–3,600/kg','Still far above the cost of power on the ground'],
 ['<b>Starship target</b>','<b>About $200/kg</b>','<b>Roughly where orbital power costs what grid power costs in the US</b>'],
 ['Starship at high reuse','$50–100/kg','Power in orbit structurally cheaper than on Earth']]},
tco:{as_of:'Model from the December 2026 orbital thesis; arithmetic re-checked',
 h:['Five years, 100 MW of IT load','On the ground, US','In orbit, Starmind-type','Difference'],r:[
 ['Upfront capital','$5.75bn','$7.91bn','+38%'],
 ['Operating cost over five years','$1.07bn','$0.35bn','−67%'],
 ['Value left at year five','$1.38bn','None: the satellites deorbit','—'],
 ['<b>Net five-year cost</b>','<b>$5.44bn</b>','<b>$8.26bn</b>','<b>+52%</b>'],
 ['<b>Cost per GPU-hour</b>','<b>$4.46</b>','<b>$5.39</b>','<b>+21%</b>']]},
when:{h:['Phase','Workload','Condition'],r:[
 ['Now to 2029','Processing satellite imagery, radar and defence data in orbit and sending down answers instead of raw data','Viable today: the data is already in space and the downlink is the bottleneck'],
 ['2029 to 2033','Batch inference, synthetic data and simulation that can wait for a round trip','Starship below $500/kg, and terrestrial grid capacity still scarce'],
 ['Mid-2030s on','Gigawatt-scale training clusters','Starship below $200/kg, terabit laser links between satellites, and space-qualified chips under 1.5–2× the ground price']]},
risk:{h:['Risk','Likelihood','Impact','Mitigation'],r:[
['Thermal rejection mass','<span class="hl">High</span>','Extreme','Prove radiator specific power at module scale before committing to fleet scale'],
['Launch cadence and cost','<span class="hl">High</span>','Extreme','Tie the project to reusable heavy-lift capacity and phased deployment'],
['Radiation and bit errors','High','High','Error-correcting memory, redundancy, shielding and regular module replacement'],
['Servicing failure','High','Extreme','Design modules to be disposable or robotically replaceable; avoid technician-dependent architecture'],
['Optical backhaul bottleneck','Moderate','High','Use inter-satellite laser mesh and ground-station diversity; keep first workloads data-local'],
['Orbital debris and collision risk','Moderate','High','Altitude discipline, deorbit reserve and active conjunction management'],
['Regulatory and spectrum delay','Moderate','High','Secure filings before hardware lock; design for multiple jurisdictions'],
['Utilisation shortfall','Moderate','Extreme','Start with orbital inference and latency-tolerant workloads before training scale'],
['Ground economics improve faster','High','High','Use space only where it has a native advantage: space data, sovereignty, energy or permitting']]},
gate:{h:['Gate','Test','Fail condition'],r:[
['G1 — Demo node','Run data-centre-class GPU in orbit through thermal cycles','Unstable thermals, reboot rate or error correction above tolerance'],
['G2 — Power module','Demonstrate solar, battery and power conversion at megawatt-class specific mass','Mass or degradation makes launch cost non-competitive'],
['G3 — Heat rejection','Radiator panels reject sustained load at target watts per kilogram','Radiator mass dominates the constellation'],
['G4 — Network','Laser backhaul and ground segment clear contracted throughput','Useful compute cannot reach customers'],
['G5 — Service life','Module life and replacement cost support a five-plus-year economic case','Replacement cadence turns capex into consumables'],
['G6 — Customer','Premium orbital workloads cover at least 50% of early capacity','No paying use case beyond publicity']]},
deep:[
['Space changes the bottleneck, it does not remove it',
 'Moving the data centre into orbit removes land, water and some permitting pressure, but it replaces them with radiator mass, launch logistics, radiation tolerance, autonomous servicing and spectrum. <b>The constraint does not disappear; it moves from civil infrastructure to spacecraft systems engineering.</b>'],
['SpaceX is the strategic reason the question is worth asking',
 'Without Starship-class lift, satellite manufacturing scale, Starlink laser networking and operational experience, a gigawatt orbital data centre remains science fiction economics. With those pieces, the right question becomes narrower and more useful: which workloads are valuable enough in orbit to pay for the added system complexity?'],
['Grok makes the terrestrial comparison concrete',
 'xAI Colossus shows the terrestrial version of the same thesis: model capability sits on a pile of turbines, transformers, chips, cooling, water, permits and construction labour. Grok is not only a model story; it is an infrastructure story. The space case should be compared against that full terrestrial stack, not against an imaginary free-solar baseline.'],
['The first product is probably not frontier training',
 'A 1 GW orbital training cluster requires a mature replacement and communications economy. The first credible business is smaller: process satellite imagery, telecom telemetry, defence data or scientific data close to where it is generated, then send down answers instead of raw streams. That is where orbital compute has a native reason to exist.']],
facts:[['1 GW','Continuous IT target'],['~8.8 TWh','Useful compute energy per year'],['$68bn','Illustrative upfront capital'],['0 L','Terrestrial cooling water'],['Thermal','Primary physical bottleneck'],['LEO first','Most plausible early orbit']],
capex:{t:'Illustrative upfront capital by category',u:'$ billions',c:C[9],b:[['Space-rated compute modules',28],['Solar arrays and batteries',14],['Radiators and thermal loops',10],['Launch and orbital logistics',8],['Optical network and ground segment',4],['Robotic servicing and spares',4]],
 note:'The model is a scenario envelope. It is intentionally shown by category because the ranking matters more than the precise dollar value.'},
fac:{h:['Category','Role','Illustrative capex'],r:[
['Space-rated compute modules','Servers, shielding, redundancy, power conversion and enclosure','$28bn'],
['Solar arrays and batteries','Peak generation, eclipse ride-through and degradation margin','$14bn'],
['Thermal rejection','Radiators, pumps, working fluid, heat pipes and deployable structure','$10bn'],
['Launch and logistics','Starship-class launches, integration, deployment and orbit raising','$8bn'],
['Optical network','Inter-satellite lasers, ground stations and routing control','$4bn'],
['Servicing and spares','Robotic handling, replacement modules and deorbit reserve','$4bn']]},
lead:{t:'Critical path lead times',u:'months',c:C[9],b:[['Orbital GPU demo',12],['Megawatt power module',24],['Radiator qualification',30],['Laser backhaul approval',30],['Autonomous servicing demo',36],['Reusable launch cadence',48],['100 MW orbital block',60],['1 GW constellation',84]],
 note:'The dependency chain is sequential until megawatt thermal, power and servicing demos are proven. A gigawatt orbital build without those proofs is not a project; it is a bet.'},
phase:[['0–12','Orbital GPU and thermal demo','Small satellite proves restart, radiation handling, heat rejection and telemetry'],
['12–24','Megawatt-class module design','Power, battery, radiator and enclosure converge into a repeatable block'],
['18–36','Laser network and filings','Inter-satellite links, gateway locations, spectrum and deorbit plan'],
['24–48','Autonomous servicing qualification','Robotic replacement, docking, module swap and end-of-life disposal'],
['36–60','First 10–100 MW deployment','Commercial orbital inference and space-data workloads'],
['60–84','Scale to 1 GW if economics close','Only after utilisation, launch cadence and module life are measured']],
bom1:{h:['Item','Quantity / scale','Why it matters'],r:[
['Accelerators','Hundreds of thousands at full 1 GW scale','Same core silicon bottleneck as Earth'],
['Radiator panels','Millions of square metres, order-of-magnitude','Every watt of compute becomes heat'],
['Solar arrays','Gigawatt-plus nameplate with degradation margin','Power is abundant but structure is not free'],
['Batteries','Eclipse ride-through and transient load support','Cycle life becomes mission life'],
['Optical terminals','Inter-satellite mesh plus ground gateways','Compute is useless if answers cannot move'],
['Robotic servicing units','Swap, inspect, dock and deorbit modules','Replacement economics decide the model']]},
bom2:{h:['Material / system','Space-specific pressure','Terrestrial contrast'],r:[
['Aluminium and composites','Deployable structures, buses and radiator frames','Replaces much of the concrete and steel shell'],
['Copper and power electronics','High-current distribution in vacuum-rated modules','Still needed, but in different form factor'],
['Radiation shielding','Mass penalty around memory, processors and control electronics','Earth uses atmosphere and building envelope for free'],
['Thermal working fluids','Reliability across vacuum, cycling and micrometeoroid risk','No chilled-water plant, but harder leak consequences'],
['Optical glass and lasers','Space-to-space and space-to-ground communications','Connectivity becomes satellite manufacturing'],
['Propellant and deorbit hardware','Station keeping, collision avoidance and disposal','A real operating cost, not a footnote']]},
energy:{h:['Scenario','Generation source','What works','What breaks'],r:[
['LEO solar plus batteries','Large deployable arrays with eclipse ride-through','No fuel, no terrestrial water, politically cleaner siting','Battery cycling, drag, replacement, thermal swings'],
['Dawn-dusk sun-synchronous orbit','Solar exposure optimised around the terminator','Reduces eclipse burden and stabilises generation','Orbit availability, debris, radiation and launch logistics'],
['Higher orbit / MEO','Less drag and longer life','Lower maintenance cadence','Higher latency, more radiation, harder servicing'],
['Space nuclear','Compact firm power','Avoids giant solar/battery structures','Licensing, launch safety, politics and heat rejection remain']]},
land:{t:'Terrestrial land replaced by orbital area',u:'km² equivalent',c:C[9],log:true,b:[['Earth campus',1.2],['Earth firm solar support',110],['Orbital array/radiator plane',4],['Ground gateway network',0.1]],
 note:'Space removes the visible land footprint, but it creates orbital surface area: solar and radiator panels become the new acreage.'},
be:{h:['Mission life','Low launch / high utilisation','Base orbital case','Stress case'],r:[
['3 years','<span class="hl">$8.80</span>','<span class="hl">$11.40</span>','<span class="hl">$15.20</span>'],
['5 years','$5.90','<span class="hl">$7.60</span>','<span class="hl">$10.10</span>'],
['7 years','$4.70','$6.00','<span class="hl">$8.20</span>'],
['10 years','<span class="ok">$3.80</span>','$4.90','$6.70']]},
util:{h:['Utilisation','5-year base','7-year base','10-year base'],r:[
['45%','$12.00','$9.50','$7.70'],['60%','$9.00','$7.10','$5.80'],
['75% base','$7.60','$6.00','$4.90'],['85%','$6.70','$5.30','$4.30'],
['95%','$6.00','$4.80','$3.90']]},
lab:{h:['Function','Peak / ongoing role','Constraint'],r:[
['Spacecraft systems engineering','High during design','Thermal, power, structures and radiation must close together'],
['Launch and integration','Cadence-dependent','Factory rhythm matters more than one heroic launch'],
['Flight operations','Permanent','Network, collision avoidance, fault recovery and ground handoff'],
['Optical network operations','Permanent','Routing compute results through laser and gateway capacity'],
['Robotic servicing','New trade','Orbital replacement replaces data-centre technicians'],
['Cyber and mission assurance','Permanent','A compute cloud that can deorbit hardware is critical infrastructure']]},
cap:{h:['Source','Likely role','Comment'],r:[
['Strategic balance sheet','Anchor equity','Most plausible for SpaceX-scale vertical integration'],
['Government or defence contracts','Early premium workload','Sovereignty and space data justify higher price per GPU-hour'],
['Project debt','Only after measured module life','Lenders need collateral life and replacement cost data'],
['Customer prepayments','Capacity reservation','Similar logic to terrestrial AI cloud contracts'],
['Vendor financing','Compute hardware support','Harder in space because collateral recovery is weak']]},
proj:{h:['Signal','Organisation','What it says','Why it matters'],r:[
['Colossus / Grok','xAI / SpaceXAI','Grok is powered by a physical supercomputing base in Memphis','Shows the terrestrial baseline: chips plus power plus cooling plus permitting'],
['Starlink V3','SpaceX','Higher power, proprietary chips and laser mesh networking','Creates the communications substrate for orbital compute'],
['Starmind licence, 25 Nov 2026','SpaceX / FCC','Conditional, partial grant for up to one million data-centre satellites at 500–1,002 km; the first must operate by 2033 and all by 2040','The main US licensing hurdle is cleared, though the FCC left feasibility, economics and heat rejection outside its review'],
['Starmind AI1 satellite, 2026','SpaceX','A 75 m wingspan carrying 175 kW of compute on average and 250 kW at peak; first prototypes due early 2027, built at a new Bastrop, Texas factory','The company\u2019s own figures, not yet measured in orbit'],
['Kyber Galaxy, 1 Dec 2026','NVIDIA with SpaceX','A Vera Rubin NVL72, 72 GPUs and 36 CPUs, redesigned for orbit at about a third of the ground rack\u2019s mass and volume; launch targeted for 2027','The leading AI chip maker is building space-qualified packaging rather than waiting for radiation-hardened chips'],
['Starcloud-1, 2 Nov 2025','Starcloud','A 60 kg satellite carrying one H100 trained a small language model in orbit and ran Gemma','The first data-centre GPU to work in space'],
['Project Suncatcher, 1 Oct 2026','Google with Planet','A prototype with four TPUs on about 1 kW of solar power; only one chip can run at a time','Even a small node is limited by power and heat first'],
['ODC ecosystem','Axiom, Kepler, Planet, Sophia Space, Aetherflux','Multiple space operators exploring accelerated computing','Indicates category formation, not just one company story']]},
};

const HU={
deploy:{h:['Requirement','Fleet scale'],r:[
['Charging stations and docks','3–5 million, at two to three robots per dock'],
['Battery swap stations','Where hot-swap architecture is used'],
['<b>Electrical capacity for charging</b>','<b>2.3 GW average, ~5 GW peak</b>'],
['Maintenance depots','Reducers and actuators are wear items'],
['Spare parts inventory','250m reducers in service implies a large replacement flow'],
['Trained maintenance technicians','<span class="hl">A new trade, at scale</span>'],
['Safety certification and insurance','Successors to ISO 10218 and TS 15066 for mobile humanoids'],
['Facility retrofit','Flooring, clearances, charging power, network coverage']]},
deep:[
['Timelines have slipped repeatedly and may keep slipping',
 'Eight documented Optimus milestone revisions. Autonomous humanoids doing productive work still number in the hundreds to low thousands globally. <b>A category can be inevitable and still be a decade early as an investment.</b> Anyone modelling 10 million units before 2032 should be asked specifically where 250 million precision reducers come from.'],
['The component moats face a direct cost attack',
 'Green Harmonic prices 30–50% below incumbents, targets 60% share, and is already inside Tesla\u2019s supply chain. <b>If Chinese suppliers reach precision parity — and market analysis suggests they largely have for mass-produced components — the Japanese reducer oligopoly is a melting ice cube, not a fortress.</b> This is the strongest argument against the component thesis, and it belongs on the record alongside it.'],
['Volume without profit is the observed pattern',
 'Unitree ships the most units and its profits fell 52%. If humanoids follow the trajectory of solar panels or LCD panels — enormous volume growth, no durable margin — the correct exposure is zero regardless of unit forecasts. Every economic figure here also assumes robots are productive for 5,840 hours a year at human-equivalent value, while current platforms manage two to five hours of runtime with supervision. <b>The value calculation is arithmetic; the productivity assumption is a hypothesis.</b>'],
['Manipulation may simply not generalise',
 'Every quantity assumes humanoids become useful for unstructured physical work. Current verified deployments — Figure at BMW, Agility at Amazon — are structured, repetitive tasks. <b>If humanoids remain confined to structured environments, they compete with purpose-built automation that is cheaper and more reliable, and the humanoid form factor loses.</b>'],
['The reducer capacity estimate could be wrong',
 'The roughly 5 million unit global capacity figure is derived from industrial robot installation counts, not a disclosed industry statistic. If actual capacity is 20 million, the required expansion is 12x rather than 50x — still enormous, but a different conclusion. <b>This number deserves primary-source verification before it is used for anything.</b> Actuator architecture could also change: quasi-direct-drive designs using large-diameter, low-ratio motors reduce or eliminate harmonic reducers entirely, and several developers have moved that way.'],
['China may simply do this',
 '63% component supply, over 70% of magnets, and the Yangtze River Delta cluster with suppliers, robot makers, AI labs and EV manufacturers inside a two-hour logistics radius. <b>A Western investor building this thesis should be honest that the most likely operator of a 10-million-unit fleet supply chain is not Western.</b>']],
facts:[['450m','Actuators required'],['250m','Precision reducers required'],['~50×','Expansion of world reducer output needed'],['20.4 TWh','Fleet annual electricity'],['58.4bn','Robot-hours of data per year'],['~2034','Earliest plausible date']],
layers:{h:['Layer','What it contains','The constraint'],r:[
['1 Robot hardware','Actuators, reducers, sensors, battery, structure','<span class="hl">Precision reducers — 50× expansion</span>'],
['2 Edge intelligence','On-board inference at 10–30 Hz, around 130 W','Models outpace deployable hardware'],
['3 Connectivity and data','Private 5G, selective upload, fleet telemetry, storage','200 Tbps aggregate is not buildable'],
['4 Training and simulation','Foundation models, synthetic data, evaluation, 3–5 GW of compute','Demonstration data, not compute'],
['5 Deployment','Charging docks, maintenance depots, spares, technicians, certification','A maintenance trade that does not yet exist']]},
cap:{t:'Fleet demand as a share of current world output',u:'% of annual production, log scale',c:C[9],log:true,b:[['Precision reducers',5000],['NdFeB magnets',13],['Image sensors',1.2],['Battery cells',1.1],['Copper',0.2]],
 note:'Global precision reducer output is estimated at roughly 5 million units a year including all industrial robotics and machine tools. This estimate is the single figure in the analysis most in need of independent verification.'},
comp:{h:['Component','Per robot','Fleet total'],r:[
['Actuators, body and hands','45','450 million'],['Harmonic and RV reducers','25','250 million'],
['Planetary roller screws','12','120 million'],['Image sensors','8','80 million'],
['Force and torque sensors','6','60 million'],['Edge compute modules','1','10 million'],
['NdFeB magnet','3 kg','30,000 t'],['Copper','4 kg','40,000 t'],['Battery','2.0 kWh','20 GWh']]},
bom:{t:'Where the cost sits in a humanoid',u:'% of bill of materials',c:C[9],b:[['Actuators and joints',50],['Sensors and perception',33],['Hands and manipulation',17]],
 note:'A humanoid is a mechatronics problem with an AI feature, not an AI problem with a mechanical body.'},
cost:{h:['Platform','Bill of materials','Note'],r:[
['Unitree G1','$10,000–16,000','Lowest-cost commercial unit'],
['Chinese supply chain, 2025','~$46,000','Projected to $16,000 at 1m units a year around 2034'],
['Tesla Optimus teardown','~$55,000','Morgan Stanley, Gen 2 class'],
['Boston Dynamics Atlas','~$300,000','A twentyfold spread from the low end'],
['<b>Fleet cost at $17k</b>','<b>$170bn</b>','At 10m units a year scale'],
['<b>Fleet cost at $40k</b>','<b>$400bn</b>','At today\u2019s blended BOM']]},
batt:{h:['Platform','Battery','Runtime'],r:[
['Tesla Optimus Gen 2/3','2.3 kWh','~2 hrs dynamic'],['Figure F.03','2.3 kWh structural','~5 hrs, 2 kW charging'],
['Apptronik Apollo','Undisclosed','4 hrs, hot-swappable'],['Unitree H1','0.864 kWh','under 4 hrs static'],
['Unitree H2','0.972 kWh','~3 hrs'],['NEURA 4NE1','Undisclosed','6–8 hrs, hot-swap'],
['<b>Fleet demand</b>','<b>20 GWh</b>','<b>1.1% of world output</b>']]},
edge:{h:['Hardware','Latency, π0-class model','Frequency'],r:[
['Jetson Thor, 128 GB','52.57 ms','19.0 Hz'],['Jetson Thor on π0-XL, 16.7B','—','2.1 Hz'],
['Datacenter GPU class','218.8 ms measured','Camera frame rate capable'],
['<b>Requirement</b>','<b>under 200 ms action cycle</b>','<b>Cloud round trip of 50–150 ms is marginal</b>']]},
data:{t:'Robot interaction data, billions of hours',u:'log scale',c:C[10],log:true,b:[['Exists globally today',0.0005],['Needed, low estimate',1],['Needed, high estimate',10],['10M fleet, per year',58.4]],
 note:'The fleet reproduces the entire existing global corpus every 4.5 minutes and clears the low-end requirement in 6.2 days.'},
eng:{h:['Metric','Value'],r:[
['Per robot','5.6 kWh/day at 350 W over 16 hours'],['Fleet annual consumption','20.4 TWh'],
['Equivalent gigawatt data centres','2.9'],['Average charging load','2.33 GW'],
['Peak if 25% charge at once','5.0 GW'],['On-board compute, distributed','~1.3 GW'],
['Uplink if all robots streamed','200 Tbps'],['Fleet raw data volume','526 exabytes per year'],
['At 1% selective retention','5.3 exabytes per year']]},
econ:{h:['Item','Value'],r:[
['Fleet hardware at $17k BOM','$170bn'],['Fleet hardware at $40k BOM','$400bn'],
['Supporting AI infrastructure, 3–5 GW','$114–190bn'],['Charging and deployment','$20–40bn'],
['<b>Total capital</b>','<b>$300–630bn</b>'],['Fleet output at $10/hr equivalent','$584bn per year'],
['At $15/hr','$876bn per year'],['At $25/hr','$1.46tn per year']]},
ramp:{t:'Cumulative units at 100% annual production growth',u:'millions, log scale',c:C[9],log:true,b:[['2026',0.02],['2028',0.14],['2030',0.62],['2032',2.54],['2034',10.22]],
 note:'Reaching 10 million cumulative units requires doubling production every year for nine consecutive years from a 2026 base of roughly 20,000. No hardware industry has sustained that — and none faced a component needing fiftyfold expansion.'},
rank:{h:['#','Constraint','Time to relieve'],r:[
['1','<span class="hl">Precision reducers and actuators</span>','8–12 years'],['2','<span class="hl">Rare earth magnets</span>','Political, not industrial'],
['3','Manipulation and tactile sensing','Research-dependent'],['4','Real-world training data','Self-resolving above 1m units'],
['5','Edge inference performance','3–5 years'],['6','Battery runtime per robot','Architectural workarounds exist'],
['7','Maintenance workforce','5–10 years'],['8','Data bandwidth and storage','Architectural'],
['9','Fleet electricity','<span class="ok">Not a constraint</span>'],['10','Batteries, sensors, copper at fleet level','<span class="ok">Not a constraint</span>']]},
co:[
['Harmonic Drive Systems','Strain-wave precision reducers','Over 50% global share; 18-plus month lead times','Dominant in strain-wave','Oligopoly on the largest cost item; paid regardless of platform winner','Green Harmonic prices 30–50% below and targets 60% share, already inside Tesla\u2019s supply chain'],
['Nabtesco','RV cycloidal reducers','Over 60% share','Dominant in cycloidal','Highest-stress joints where substitution is hardest','Same Chinese cost attack; industrial robot cycle exposure'],
['Sony','CMOS image sensors','Over 50% globally, in ~80% of humanoids','Dominant in sensing','Most direct listed exposure to machine perception','Diversified business dilutes the exposure heavily'],
['NVIDIA','Jetson Thor; Isaac GR00T, Cosmos, Omniverse','80–90% of humanoid AI compute','Four of five robotics layers','Supplies training, simulation, synthetic data and edge inference in one stack','Chinese edge SoCs entering on system cost; Thor below most camera frame rates on larger models'],
['THK, NSK, Hiwin','Linear motion, ball screws, roller screws','~12 roller screws per robot at $1,350–2,700 each','Leaders in linear motion','Highest per-unit cost components in the legs','Machine tool cycle exposure; Chinese competition arriving'],
['Sanhua, Tuopu, Green Harmonic','Linear and rotary actuators, harmonic reducers','Sanhua ~19% of Optimus BOM on a $685m order; Tuopu ~13%','Tesla\u2019s exclusive Tier 1 suppliers','Where the cost curve is actually being driven; operationally strongest in the layer','Highest political and governance risk; accessibility differs materially from developed-market listings'],
['Tesla','Optimus Gen 3; FSD','Fremont production began January 2026, 1,000+ deployed internally','Vertically integrated platform','Vertical integration plus the largest consumer data-generating fleet','Eight documented Optimus milestone revisions; supply chain is substantially Chinese'],
['Hyundai (Boston Dynamics)','Atlas; Hyundai Mobis actuators','30,000 unit per year factory targeted for 2028','Most integrated Western programme','Attached to a company that already builds complex machines at volume','$300k Atlas against $16k Chinese units'],
['CATL, LG Energy, Panasonic','Lithium-ion and solid-state cells','Fleet demand is 20 GWh, or 1.1% of world output','Dominant in cells','Solid-state demand for humanoids projected at 74 GWh by 2035','Will not be repriced by humanoids — the fleet is a rounding error on their volumes']]};

const ELMAP={"Copper": ["Cu"], "Copper smelting": ["Cu"], "Copper + underfill": ["Cu"], "ABF resin + copper foil": ["Cu"], "Grain-oriented electrical steel": ["Fe"], "Bearing + gear steels": ["Fe"], "Steel + concrete": ["Fe"], "Rhenium superalloys": ["Re"], "High-purity quartz": ["Si"], "Electronic-grade polysilicon": ["Si"], "Silicon interposers": ["Si"], "InGaAs + silicon": ["In", "Si"], "SiC + GaN": ["Si", "Ga"], "HALEU + zirconium": ["U", "Zr"], "Gallium + germanium": ["Ga", "Ge"], "Fibre + germanium dopant": ["Ge"], "Neon + helium": ["Ne", "He"], "NdFeB + Dy/Tb": ["Nd", "Dy"], "Rare earth separation": ["Nd", "Dy"], "Lithium + graphite": ["Li", "C"], "LFP cells + graphite": ["Li", "C"], "Aluminium + carbon fibre": ["Al", "C"], "Aluminium + silver": ["Al", "Ag"], "Indium + ruthenium": ["In", "Ru"], "Indium foil + diamond composites": ["In", "C"], "Tin + ruthenium + Mo/Si": ["Sn", "Ru"], "Photoresists + HF": ["F"], "High-purity silica": ["Si"], "Germanium": ["Ge"], "Compound semiconductors": ["In", "Ga"], "ABF substrates": ["Cu"], "Glycols + dielectric fluids": ["F"], "NAND flash and disk media": ["Si"], "Accelerators + HBM": ["Si"], "Cooling + water": ["O"], "Device hardware": ["Si"]};

/* ══════════════════════════════════════════════════════════════════════════
   KEY ELEMENTS BY LAYER
   Drawn from the elements and materials database that came with the ten-layer
   brief, which set the rules this table follows.

   An element is not a material. Copper is an element; copper busway, a
   grain-oriented electrical steel core and an NdFeB magnet are materials, and
   each contains several elements. Every row below therefore names the material
   the element does its work in, not the element in the abstract.

   Applicability follows the database's four codes:
     C  core — common across most implementations of the layer
     T  technology-dependent — only for a particular architecture or chemistry
     P  process — dopant, gas, slurry or catalyst, often not in the product
     L  legacy or restricted — present in older or regulated designs

   `keep` records whether the element stays in the finished product or is
   consumed during manufacture. That distinction matters: a fab's neon does not
   end up in a chip, but it still has to be bought.

   These are selections, not inventories. The database is explicit that the
   union of a layer's elements is not a claim that every asset contains all of
   them, and that criticality is a function of geography and date rather than a
   property of an element. Nothing here is labelled critical on its own.
   ══════════════════════════════════════════════════════════════════════════ */
const LAYER_ELEMENTS={
1:{lead:'Two element families do the work here: the conductors that carry power and the alloying elements that let a turbine hot section survive its own combustion temperature. The scarcity is concentrated in the second group and in the fuel cycle, not in the first.',
 els:[
 ['Cu','Windings, busway, cable and every winding in between. The volume metal of the layer, and the one that sets copper demand from the build-out.','C','kept'],
 ['Fe','Grain-oriented electrical steel for transformer cores, plus structural steel everywhere. The annealing that aligns its magnetic domains is the narrow step, not the iron.','C','kept'],
 ['Si','Alloyed into electrical steel to cut core loss, and the substrate of the power semiconductors that convert voltage at every stage.','C','kept'],
 ['Al','Overhead conductor, busbar and enclosure. Substitutes for copper where weight or price wins over conductivity.','C','kept'],
 ['Ni','Superalloys in turbine hot sections, and stainless everywhere water and heat meet.','C','kept'],
 ['Cr','Stainless and alloy steels; corrosion resistance across the thermal plant.','C','kept'],
 ['Co','Superalloy strengthening in the hottest turbine stages.','T','kept'],
 ['Re','Single-crystal turbine blade superalloys. Tiny volumes, a very short supplier list, and no substitute at the temperatures involved.','T','kept'],
 ['U','Nuclear fuel. Abundant as an ore; the constraint is enrichment and, for advanced reactors, HALEU conversion capacity.','T','kept'],
 ['Zr','Fuel cladding alloys, chosen for a low neutron cross-section that few other metals offer.','T','kept'],
 ['Li','Cells in UPS and behind-the-meter storage. Chemistry-dependent — a sodium-ion or lead-acid installation contains none.','T','kept'],
 ['Ga','Gallium nitride power devices in high-efficiency conversion. A by-product of aluminium refining, so supply does not respond to its own price.','T','kept'],
 ['B','Amorphous metal transformer cores, and NdFeB magnets in the generator designs that use them.','T','kept'],
 ['Ag','Silver contacts and brazing in switchgear and connectors, where contact resistance over tens of thousands of operations decides service life.','T','kept'],
 ['C','The carbon in every steel here, and the silicon carbide in efficient power devices.','C','kept'],
 ['F','Sulphur hexafluoride in some switchgear, and refrigerants in the cooling plant. Both are under active regulatory substitution.','L','kept']]},
2:{lead:'This layer is where the elements themselves are produced, so the useful question is not which are present but which have a concentrated or unresponsive supply. Two patterns recur: by-product metals that cannot be produced to order at any price, and separation steps whose difficulty has nothing to do with the abundance of the ore.',
 els:[
 ['Si','From quartz to metallurgical silicon to electronic-grade polysilicon to a wafer. Four different products, four different supplier bases.','C','kept'],
 ['Cu','Mined, smelted, refined. Smelting and refining are more concentrated than mining, which is the opposite of the usual assumption.','C','kept'],
 ['Al','Bauxite to alumina to aluminium, and the source of by-product gallium.','C','kept'],
 ['Fe','Ore to steel to electrical steel. Volume is not the issue; grain-oriented grades are.','C','kept'],
 ['Nd','The magnet element. Separation, not mining, is where the concentration sits.','T','kept'],
 ['Dy','Added to NdFeB to keep coercivity at temperature. Heavy rare earth, and the most export-controlled of the group.','T','kept'],
 ['Tb','The other heavy rare earth used for magnet heat resistance, on the same control list.','T','kept'],
 ['Ga','Recovered from alumina refining. A by-product, so its supply follows aluminium, not gallium demand.','T','kept'],
 ['Ge','Recovered from zinc processing and coal fly ash. Same by-product logic; used in fibre and photodetectors.','T','kept'],
 ['In','Recovered from zinc. Photonics, solders and transparent conductors.','T','kept'],
 ['Li','Brine and hard rock, then chemical conversion to battery-grade carbonate or hydroxide. Conversion is the concentrated step.','T','kept'],
 ['Co','Largely a by-product of copper and nickel mining, with a highly concentrated mining geography.','T','kept'],
 ['Ta','Capacitors and semiconductor barrier layers. Small volumes, and a supply chain with genuine provenance problems.','T','kept'],
 ['W','Tool steels and chip contacts. Chinese production dominates, and substitution is poor at the hardness required.','T','kept'],
 ['Ce','Polishing slurries for glass and wafers. A light rare earth, produced in surplus alongside neodymium.','P','process']]},
3:{lead:'The broadest element set in the report, and the one where the retained-versus-process distinction matters most. A large part of what a fab buys never reaches the chip: gases, slurries and resists are consumed making it. Both halves have to be bought, and the process half has been the source of more supply scares than the retained half.',
 els:[
 ['Si','The substrate. Monocrystalline wafers, plus silicon dioxide and nitride as insulator and passivation.','C','kept'],
 ['O','Gate oxide, field oxide and every other oxide layer. Also the ultrapure water the process runs on.','C','kept'],
 ['Cu','Interconnect. Replaced aluminium because resistivity started to matter more than ease of etching.','C','kept'],
 ['W','Contacts and plugs down to the transistor, where copper cannot go.','C','kept'],
 ['Ta','Barrier layers that stop copper diffusing into silicon. A few atomic layers, and non-negotiable.','C','kept'],
 ['Hf','Hafnium oxide as the high-k gate dielectric. The material that let gate scaling continue past silicon dioxide.','C','kept'],
 ['Ru','Emerging interconnect metal at the tightest pitches, and part of the EUV mask stack.','T','kept'],
 ['Mo','Molybdenum-silicon multilayers are what make an EUV mask reflective at 13.5 nm. There is no alternative mirror.','T','kept'],
 ['Sn','The EUV source itself: tin droplets struck by a laser to make the plasma that emits the light. Also solder.','T','process'],
 ['B','P-type dopant, and part of borosilicate optics.','P','trace'],
 ['P','N-type dopant, delivered as phosphine.','P','trace'],
 ['As','N-type dopant for shallow junctions, and the arsenide in compound semiconductors.','P','trace'],
 ['Ne','Excimer laser gas for DUV lithography. Consumed, not retained — and the 2022 supply shock came from exactly this line.','P','process'],
 ['He','Cooling, purging and leak detection throughout the fab. Non-substitutable and non-renewable.','P','process'],
 ['F','Etch chemistry and tungsten hexafluoride precursor. Almost none of it stays in the device.','P','process'],
 ['Ce','Cerium oxide slurry for chemical-mechanical polishing.','P','process']]},
4:{lead:'Where devices become machines. The element set is dominated by what joins, cools and powers the silicon rather than the silicon itself — solder, plating, dielectric ceramics and heat spreaders. Several entries here exist in milligrams per part and still gate the build.',
 els:[
 ['Cu','Board traces, heat spreaders, cold plates, cable and every power path on the board.','C','kept'],
 ['Si','The packaged devices arriving from layer 3, and the interposers several of them sit on.','C','kept'],
 ['Sn','Solder. Tin-silver-copper alloys join essentially every component to every board.','C','kept'],
 ['Ag','Solder alloys, sintered die attach and high-conductivity thermal materials.','C','kept'],
 ['Au','Contact plating and wire bonding, where reliability matters more than the metal price.','C','kept'],
 ['Ni','Barrier plating under gold, and structural stainless in racks and chassis.','C','kept'],
 ['Ta','Tantalum capacitors, where volumetric efficiency and stability justify the cost.','T','kept'],
 ['Ba','Barium titanate in multilayer ceramic capacitors. Thousands per server board.','C','kept'],
 ['Ti','The other half of the MLCC dielectric, and a barrier metal in packaging.','C','kept'],
 ['Al','Heat sinks, chassis, electrolytic capacitors and hard disk platters.','C','kept'],
 ['Nd','Magnets in cooling fans, pumps and hard disk actuators. Small per unit; large across a fleet.','T','kept'],
 ['In','Indium phosphide lasers in optical modules, and indium thermal interface foils.','T','kept'],
 ['Ga','Gallium arsenide and gallium nitride in optical modules and power stages. A by-product of aluminium refining, and export-controlled.','T','kept'],
 ['Ge','Germanium photodetectors integrated onto silicon in optical links.','T','kept'],
 ['Ru','Ruthenium in hard disk magnetic media, alongside platinum and cobalt.','T','kept'],
 ['Be','Beryllium copper in high-cycle connectors, where fatigue life justifies a hazardous alloy.','T','kept']]},
5:{lead:'A facility is mostly concrete, steel and copper — ordinary construction materials at extraordinary volume. The interesting entries are the ones that come with regulatory exposure rather than supply risk: refrigerants, suppression agents and lead. The IT equipment inside the building belongs to layer 4 and is not counted twice here.',
 els:[
 ['Ca','Portland cement, and therefore the foundations, slabs and structure. The single largest material mass on site.','C','kept'],
 ['Fe','Reinforcing bar, structural steel, piping, enclosures and cable tray.','C','kept'],
 ['Cu','Busway, feeder cable, earthing and the cooling loop. The largest metal line in the electrical fit-out.','C','kept'],
 ['Al','Busway, cable and structural elements where weight or cost favours it over copper.','C','kept'],
 ['Si','Concrete aggregate, glass, and the sand the whole thing is built from.','C','kept'],
 ['O','Bound into concrete, glass, oxides and the water in the cooling loop.','C','kept'],
 ['C','Structural and reinforcing steel, and every polymer in the building.','C','kept'],
 ['Zn','Galvanising on structural steel, tray and enclosures. Corrosion protection with a defined service life.','C','kept'],
 ['Cr','Stainless piping and vessels in the water and coolant systems.','C','kept'],
 ['Ni','Stainless alloys, and cell chemistry in some battery installations.','C','kept'],
 ['Ge','The dopant in the fibre entering the building, and in the photodetectors terminating it.','T','kept'],
 ['H','Bound into the water and glycol in the cooling loop, and into every polymer in the building.','C','kept'],
 ['Pb','Lead-acid UPS strings. Still common, increasingly displaced by lithium, and heavily regulated at end of life.','L','kept'],
 ['Li','Lithium iron phosphate UPS, chosen for footprint and cycle life rather than cost.','T','kept'],
 ['F','Refrigerants and dielectric cooling fluids. The class under the most active regulatory substitution pressure.','T','kept'],
 ['Ar','Inert gas fire suppression, where water would destroy what it saves.','T','process']]},
6:{inherit:{from:[3,4,5,9],
 lead:'This layer has no element set of its own, and the database is emphatic about why. Data is information represented by physical states in storage and memory devices. The material belongs to those devices, not to the data — writing that a corpus is "made of silicon" would be a category error, not a shorthand.',
 note:'What the layer does consume is a share of somebody else’s hardware: NAND flash and disk media from layer 3, storage and network systems from layer 4, the facility from layer 5, and the fibre it moves across from layer 9. The honest way to account for it is allocated capacity, energy and replacement life, not a bill of materials.'}},
7:{inherit:{from:[1,3,4,5],
 lead:'Model weights are mathematical artifacts. They have no periodic-table composition, and no amount of scale gives them one.',
 note:'The material question for this layer is an allocation question: which share of a cluster’s embodied hardware, and which share of its energy, belongs to a given training run or inference workload. Assigning a whole data centre to one model is only defensible when the data centre is dedicated to it.'}},
8:{inherit:{from:[3,4,5],
 lead:'Agent code, workflows and applications are informational artifacts. Their footprint is entirely the infrastructure they execute on, plus the endpoint a person uses to reach them.',
 note:'This layer is better described by material dependency than by material content — and the endpoint device should be counted once, against the device, rather than a second time against the software running on it.'}},
9:{lead:'Almost the whole layer runs on one material — high-purity silica drawn into fibre — modified by dopants present in fractions of a percent. The elements that matter are the ones that change the refractive index and the ones that make light on the other end of the glass.',
 els:[
 ['Si','Silica glass: the preform, the fibre drawn from it, and the silicon in silicon photonics.','C','kept'],
 ['O','The other half of silica. Fibre is, physically, extremely pure sand.','C','kept'],
 ['Ge','The core dopant that raises the refractive index and makes light stay in the fibre. Also germanium photodetectors.','C','kept'],
 ['Er','Erbium-doped fibre amplifiers regenerate a signal optically, without converting it back to electricity. This is what makes long-haul and subsea transmission economic at all.','T','kept'],
 ['In','Indium phosphide: the platform most transmit lasers are built on.','T','kept'],
 ['P','The phosphide in InP, and a fibre dopant in its own right.','T','kept'],
 ['Ga','Gallium arsenide and gallium nitride in lasers and radio-frequency power amplifiers.','T','kept'],
 ['As','The arsenide half of GaAs and InGaAs detectors.','T','kept'],
 ['Cu','Short-reach copper links inside racks, and the power conductor that feeds repeaters along a subsea cable.','C','kept'],
 ['Fe','Steel armour on submarine cable, and the chassis of every switch and router.','C','kept'],
 ['Zr','Zirconia ceramic ferrules align two fibre cores to sub-micron tolerance in every connector.','C','kept'],
 ['Y','Stabilises the zirconia so the ferrule does not crack.','C','kept'],
 ['Nb','Lithium niobate modulators, still the highest-performance way to impress data onto light.','T','kept'],
 ['Li','The lithium in lithium niobate. A different use of the element from anything in a battery.','T','kept'],
 ['B','Fibre cladding dopant, lowering the refractive index where germanium raises it.','P','trace'],
 ['F','The other index-lowering dopant, and a component of cable jacketing compounds.','P','trace']]},
10:{lead:'The widest range of any layer, because a humanoid, an industrial arm, a drone and an autonomous vehicle share a category and very little else. Two rules from the database govern this list: rare-earth content follows the motor architecture, and battery elements follow the cell chemistry. Neither is universal.',
 els:[
 ['Fe','Structural steel, bearing and gear steels, and the electrical steel in every motor stator.','C','kept'],
 ['C','The carbon in those steels, carbon-fibre composite structures, and the graphite anode in the cells.','C','kept'],
 ['Cr','Bearing and tool steels, and corrosion resistance on exposed mechanism.','C','kept'],
 ['Ni','Alloy steels and stainless, plus cathode chemistry in nickel-bearing cells.','C','kept'],
 ['Mo','Alloy steels for gears and reducers, and molybdenum disulphide as a solid lubricant.','C','kept'],
 ['Al','Housings, structural frame and heat spreaders. The default where mass matters.','C','kept'],
 ['Ti','Structures and fasteners where stiffness per unit mass justifies the cost.','T','kept'],
 ['Cu','Motor windings, wiring harness and every power path in the machine.','C','kept'],
 ['Nd','NdFeB magnets in permanent-magnet motors. Present in most compact high-torque designs, absent from induction, reluctance, hydraulic and pneumatic actuation.','T','kept'],
 ['Dy','Added to those magnets so they hold coercivity at joint operating temperature. The most export-exposed element in the machine.','T','kept'],
 ['Tb','The other heavy rare earth added to magnets for heat resistance, on the same export-control list as dysprosium.','T','kept'],
 ['Sm','Samarium-cobalt magnets, for designs that need temperature stability more than peak energy product.','T','kept'],
 ['Sr','Ferrite magnets — the rare-earth-free option, at a real cost in power density.','T','kept'],
 ['Li','Cell chemistry. Which other elements come with it depends entirely on whether the pack is LFP, NMC or sodium-ion.','T','kept'],
 ['Si','Edge compute, CMOS image sensors, MEMS inertial sensors and silicon power devices.','C','kept'],
 ['Ga','Gallium nitride motor drives, and gallium arsenide lasers in lidar.','T','kept'],
 ['As','The arsenide in indium gallium arsenide detectors and gallium arsenide emitters.','T','kept'],
 ['In','Indium gallium arsenide detectors in lidar and time-of-flight sensing.','T','kept'],
 ['Zr','Lead zirconate titanate in piezoelectric force and tactile sensing.','T','kept'],
 ['Pb','The lead in that PZT ceramic. Technology-dependent, restricted in many jurisdictions, and under active substitution work.','L','kept']]}
};

/* Moat durability against material chokepoint strength.
   The scatter is the report's central heuristic, so each point explains itself
   on hover: why that moat score, why that chokepoint score, and what would
   move it. Positions are the author's assessment, not measured values. */
/* The first tab on the investor page: what a chokepoint and a moat are,
   before the chart that places every layer on both. */
/* shown under the overview's campus drawing until a layer is picked */
const DCHINT='Click a layer, in the drawing or the list, to read what it is doing on the campus.';

/* The investor page's four top tabs, in order. The ten layers keep their own
   rail inside the second tab. */
/* The project picker: name, line under it, three figures from that project's own
   facts, and its drawing in iso.js. */
const PJCARDS={
 of:'Project {n} of 3',
 gw:{t:'One gigawatt data centre',d:'The biggest class of AI campus, priced and scheduled part by part.',f:[['~500,000','accelerators'],['~300','permanent jobs'],['48–66 mo','to first token']]},
 space:{t:'One gigawatt space data centre',d:'The same computing power moved into orbit, where heat is the problem.',f:[['0 L','cooling water'],['Thermal','main bottleneck'],['LEO first','likely early orbit']]},
 hu:{t:'Ten million humanoids',d:'What the parts industry would have to supply to build that fleet.',f:[['250m','precision reducers'],['450m','actuators'],['~2034','earliest date']]}
};
const INVTABS=[['Chokepoint and moat','The two tests for every layer'],
 ['10 Layers','The case for each, one by one'],
 ['Projects','Three large builds, priced'],
 ['Deployment and Markets','Who spends, and what it earns'],
 ['How this breaks','The case against the thesis']];

const CXINTRO={
 tab:'Chokepoint and moat',
 index:'Start here',
 chip:'The two tests',
 body:[
  '<b>A chokepoint</b> is a step that everything downstream has to pass through and that very few suppliers can provide: a lithography machine, a refined material, a grid connection. Buyers cannot route around it, so whoever controls it sets the price while it lasts.',
  '<b>A moat</b> is what stops a business\u2019s profits from being competed away over time: accumulated know-how, switching costs, scale, legal rights, or a network a rival cannot copy quickly. A chokepoint is about scarcity now; a moat is about how long the advantage survives.',
  'The chart places each layer on both measures. Click a layer to read why it sits where it does.'],
};

const MOATWHY={
1:{t:'Energy, power and utilities',moat:'Strong',cp:'High',
  m:'The moat is not in generating electricity, which is close to a commodity, but in the equipment that conditions and moves it. Turbine slots are sold to 2031 and large power transformers quote at 128 weeks, and neither queue can be jumped with capital. A buyer cannot switch supplier, because there is no third supplier to switch to.',
  c:'Grain-oriented electrical steel has one domestic US producer and needs a days-long grain-orientation anneal that is process knowledge rather than equipment. Turbine hot sections need single-crystal castings with rhenium recovered only as a copper by-product. Copper constrains volume; those two can stop a project outright.',
  w:'Moat falls if transformer and turbine capacity is genuinely built out — it is being added, but the additions are years behind the order book.'},
2:{t:'Raw and processed materials',moat:'Strong',cp:'Extreme',
  m:'Lower than semiconductors, and deliberately so. A separation plant sells a qualified input into a chain that cannot requalify quickly, which is real switching cost. But the moat is replicable on a three-to-eight-year horizon, because the barrier is capital, permitting and process tuning rather than accumulated physics.',
  c:'The most concentrated point in the report. China refines 86–90% of rare earths and smelts roughly 48% of copper, and the April 2025 licensing on seven heavy rare earths was never suspended. Separation is intrinsically hard — the lanthanides differ only in an inner shell — so the concentration reflects physics as much as policy.',
  w:'The export ban on separation <em>technology</em>, not the metal, is what turns a tariff into a moat. Watch the November 2026 expiry.'},
3:{t:'Semiconductor production ecosystem',moat:'Very strong',cp:'Extreme',
  m:'The strongest position in the analysis, and the only layer with no substitute and no workaround. One company sells EUV lithography; two sell the software a chip can be designed in; one manufactures the overwhelming majority of leading-edge logic. Each sells something the customer cannot design around inside a decade, and equipment vendors earn on installed base and service as well as new tools.',
  c:'Every input is a near-monopoly of its own: high-purity quartz from essentially two producers, electronic-grade polysilicon at eleven nines from four, photoresists from a handful of qualified Japanese suppliers, and the multilayer molybdenum-silicon optics inside every EUV scanner from a single firm.',
  w:'Nothing on a five-year view. The realistic threat is political — a Taiwan disruption — not competitive.'},
4:{t:'Compute, memory and networking',moat:'Moderate, eroding',cp:'High',
  m:'The highest growth in the stack and the shortest moat half-life. What defends the incumbent is the software ecosystem, not the transistor: switching vendor means rewriting kernels. That is a real cost but a falling one, and every hyperscaler large enough to amortise a design team has started its own accelerator programme.',
  c:'Real but not absolute. High-bandwidth memory has three credible suppliers, and advanced packaging — CoWoS specifically — is the current binding constraint on accelerator supply. Both are capacity problems being solved with capital, which is why this scores below the layers beneath it.',
  w:'Custom silicon taking share is the erosion to watch; HBM supply loosening is what would drop the chokepoint score.'},
5:{t:'Data centres, cloud and edge',moat:'Weak, capital-driven',cp:'Moderate',
  m:'Heavy capital, weak differentiation. Anyone with land, a balance sheet and a contractor can build a hall. What is genuinely scarce is not the building but the signed grid connection and power contract behind it — and that is an asset the operator secured years earlier, not a durable capability.',
  c:'Steel, concrete, copper and cooling plant are ordinary industrial inputs. The constraint is the interconnection queue and the transformer lead time, which belong to layer 1 rather than here.',
  w:'A moat exists only where power was locked in early. Where it was not, this is a commodity landlord business.'},
6:{t:'Data and knowledge infrastructure',moat:'Conditional',cp:'Legal',
  m:'A data moat is conditional on three things at once: the data has to improve outcomes on a task somebody pays for, it has to be usable repeatedly without fresh legal risk, and it must not be adequately approximable by a competitor’s different corpus or by synthetic generation. Most claimed data moats fail at least one. Where all three hold — clean rights over content that is genuinely hard to substitute — the position strengthens as models improve.',
  c:'Not physical. Clear transferable rights to train on third-party content are contested in several jurisdictions simultaneously, and the lineage needed to evidence them cannot be added retrospectively. It has the durability of a structural chokepoint with none of the usual relief mechanisms.',
  w:'The property most often cited in disclosures — the size of the corpus — is the one that discriminates least between an asset and a liability.'},
7:{t:'AI models and inference',moat:'Weak',cp:'None',
  m:'The weakest durable moat relative to the capital consumed. Weights depreciate in months, switching cost for a buyer is a prompt rewrite, and open weights put a hard floor under what an equivalent API call can be priced at. What is defensible — distribution, proprietary data, workflow integration — is not the model.',
  c:'None. The layer consumes compute and electricity, both bought from below, and has no material input of its own. This is why it sits at the origin on the chokepoint axis.',
  w:'This layer spends the most and is likeliest to keep the least. Watch the gap between open-weight and frontier capability.'},
8:{t:'Agentic software and applications',moat:'Contested',cp:'None',
  m:'Higher than models despite no physical constraint, because incumbency in enterprise software is sticky: the data, permissions and process knowledge live in the system of record. But agents attack the pricing model directly — if software does the work rather than helping a person do it, per-seat pricing stops tracking value.',
  c:'None whatsoever. No material input, no lead time, no capital intensity. The layer is pure competition, which is exactly why nothing physical protects an incumbent.',
  w:'The layer where AI most plausibly destroys incumbent value rather than creating it. Vendors already billing on consumption benefit mechanically; those billing per seat do not.'},
9:{t:'Connectivity and communications',moat:'Mixed',cp:'High in routes',
  m:'Two different moats under one name. Route and facility owners hold assets a competitor cannot rebuild at any price — metro conduit, interconnection density, subsea systems — and those are among the most durable positions in the report. The equipment tier has almost no moat at all, because merchant switch silicon gave every vendor the same bill of materials.',
  c:'Geographic rather than manufactured. Three firms outside China can lay a transoceanic cable, and the ships and crews are the constraint rather than the cable. Metro rights of way were granted once under permitting conditions that no longer apply.',
  w:'Judge each holding by whether a competitor with capital could reproduce the asset. If the answer is yes, it is a hardware cycle wearing infrastructure language.'},
10:{t:'Embodied AI and autonomous systems',moat:'Moderate',cp:'High',
  m:'The chokepoints are real but they sit with the component makers, not the humanoid developers attracting the capital. Precision reducers come from two or three Japanese firms at volume; the developers assembling them have little that is hard to copy. The one non-replicable asset is fleet-scale operating data, and almost nobody has it yet.',
  c:'Neodymium-iron-boron magnets with dysprosium or terbium for heat resistance, which places the most Western-facing robotics thesis directly downstream of Chinese separation capacity. Add precision reducers ground to micron tolerances and image sensors from a single dominant supplier.',
  w:'This layer is a diagnostic for where physical constraints bind, not an allocation. The geography inverts against a Western portfolio.'}
};

/* Per-layer concentration profiles, injected into each layer's materials view */
const CONC={
1:{t:'Concentration at the power chokepoints',c:LC(1),rows:[
   {l:'China, copper smelting',v:48},{l:'China, copper refining',v:44.6},
   {l:'US producers of electrical steel',v:100,vl:'1 of 1'},
   {l:'Hyperscaler nuclear actually flowing',v:19.6}],
   note:'The single US GOES producer is shown as a share of one because the concentration is absolute, not proportional. Turbine order books stand at roughly 110 GW against 60–70 GW a year of world manufacturing capacity.'},
2:{t:'Concentration at the single dominant node',c:LC(2),rows:[
   {l:'China, rare earth refining',v:86},
   {l:'Spruce Pine, world high-purity quartz',v:80},
   {l:'China, rare earth magnet production',v:70},
   {l:'China, copper smelting',v:48},
   {l:'China, copper mining',v:8}],
   note:'The last two rows are the argument of the whole layer in one comparison. China mines 8% of the world\u2019s copper concentrate and smelts 48% of it. Reserves take a decade to develop; refineries take three to five years. The leverage is never in the ground.'},
3:{t:'Concentration in the semiconductor material base',c:LC(2),rows:[
   {l:'Spruce Pine, world high-purity quartz',v:80},
   {l:'Semiconductor-grade share, estimated',v:90},
   {l:'EUV optics, Zeiss SMT',v:100,vl:'sole'},
   {l:'ABF substrate resin, Ajinomoto',v:100,vl:'sole'}],
   note:'Two mines in one North Carolina district. Hurricane Helene shut both in September 2024 — the closest thing to a live stress test the industry has run. There is no US export-control regime covering high-purity quartz.'},
4:{t:'Concentration in the compute silicon inputs',c:LC(3),rows:[
   {l:'China, rare earth refining',v:86},
   {l:'China, gallium and germanium refining',v:90,vl:'~90%'},
   {l:'One 1 GW site, world HBM output',v:4},
   {l:'One 1 GW site, world CoWoS wafers',v:2.5}],
   note:'Gallium and germanium are recovered as by-products of aluminium and zinc refining, so their supply cannot respond to their own price — which is exactly what makes them useful policy instruments. The HBM and CoWoS figures are derived: twenty-five such facilities would absorb the world\u2019s entire high-bandwidth memory output.'},
5:{t:'Where the data centre budget and the schedule diverge',c:LC(4),rows:[
   {l:'Electrical, share of facility capex',v:42},
   {l:'Servers, share of lifetime cost',v:60},
   {l:'2026 US capacity under construction',v:33},
   {l:'Land and interconnection, of budget',v:0.9}],
   note:'The last two rows are the layer in one line: the cheapest input gates the schedule, and announced capacity is not delivered capacity.'},
10:{t:'Concentration in the embodiment supply chain',c:LC(9),rows:[
   {l:'China, rare earth magnet production',v:70},
   {l:'China, humanoid component supply',v:63},
   {l:'Nabtesco, RV reducers',v:60},
   {l:'Harmonic Drive, strain-wave reducers',v:50},
   {l:'Sony, image sensors',v:50}],
   note:'Adding this layer to a portfolio already holding ASML and TSMC does not diversify geopolitical risk. It adds a second, independent, oppositely-directed exposure — and both can be realised at once.'}
};

/* ══════════════════════════════════════════════════════════════════════════
   THE LOOP — each stage explains itself
   The four boxes are the argument the whole report rests on, so each one says
   what it actually means for an embodied system and what has to be true for
   the turn to complete.
   ══════════════════════════════════════════════════════════════════════════ */
/* The Technology and physics page: the key technologies and the governing
   physics of every layer, by sublayer, with the sources each draws on. From
   Mark's blueprint (stack_to_agi_technology_physics_blueprint.md, kept outside
   the deploy in NEW/). Equations are HTML; the page renders them as written. */
/* The comparisons of layer 4, shown in its tab In the real world, added 2026-12-21 from the custom
   silicon report in NEW/ (kept outside the repository) and checked against the
   makers' own pages. The report's gigawatt and share estimates are not used:
   they could not be checked. Where sources differ, the lower figure is charted
   and the text says so. img: a vendored product photograph, when there is one. */
const ACCEL={
groups:[
 ['Merchant GPUs','Sold to every cloud, lab and enterprise. The default choice, and the one everything else is measured against.'],
 ['Hyperscaler silicon','Designed by the clouds for their own work, usually with a partner such as Broadcom, and made by TSMC.'],
 ['Specialists','Different architectures that bet on on-chip memory instead of HBM.']],
chips:[
 {g:0,mk:'NVIDIA',tk:'NVDA',n:'B200',img:'assets/images/chips/b200-chip.jpg',cap:'A rendering of the Blackwell GPU',cr:'NVIDIA',ty:'GPU',st:'Shipping since late 2024',mem:'192 GB HBM3e',bw:'8 TB/s',fl:'About 10 PF dense FP4',use:'The first Blackwell part: HGX servers and GB200 NVL72 racks.'},
 {g:0,mk:'NVIDIA',tk:'NVDA',n:'B300 (Blackwell Ultra)',img:'assets/images/chips/b300-chip.jpg',cap:'A rendering of the Blackwell Ultra GPU',cr:'NVIDIA',ty:'GPU',st:'Shipping since late 2025',mem:'288 GB HBM3e',bw:'8 TB/s',fl:'15 PF dense NVFP4',use:'Twelve-high memory stacks for longer contexts; GB300 NVL72 racks.'},
 {g:0,mk:'NVIDIA',tk:'NVDA',n:'Rubin',img:'assets/images/chips/rubin-chip.jpg',cap:'A rendering of the Rubin GPU',cr:'NVIDIA',ty:'GPU',st:'In production 2026, in Vera Rubin NVL72 racks',mem:'288 GB HBM4',bw:'19.2–22 TB/s',fl:'50 PF NVFP4 for inference',use:'The first HBM4 part. NVIDIA first quoted 22 TB/s; reports put the shipping figure lower.'},
 {g:0,mk:'AMD',tk:'AMD',n:'Instinct MI355X',img:'assets/images/chips/mi355x-module.jpg',cap:'An Instinct MI350-series module',cr:'AMD',ty:'GPU',st:'Shipping since mid-2025',mem:'288 GB HBM3E',bw:'8 TB/s',fl:'About 5 PF FP8',use:'Matches Blackwell Ultra on memory; the volume AMD part of 2025 and 2026.'},
 {g:0,mk:'AMD',tk:'AMD',n:'Instinct MI455X',img:'assets/images/chips/mi455x-die.jpg',cap:'An MI400-series package, shown half lidded',cr:'AMD',ty:'GPU',st:'Announced, for Helios racks in 2026',mem:'432 GB HBM4',bw:'19.6–23.3 TB/s',fl:'About 40 PF FP4',use:'The most memory of any announced GPU. AMD figures for its bandwidth have differed.'},
 {g:0,mk:'Intel',tk:'INTC',n:'Gaudi 3',img:'assets/images/chips/gaudi3-module.jpg',cap:'A Gaudi 3 accelerator module',cr:'Intel',ty:'Accelerator',st:'Shipping since 2024',mem:'128 GB HBM2e',bw:'3.7 TB/s',fl:'—',use:'Made by TSMC at 5 nm, 900 W. Sold on price against the H100 generation.'},
 {g:1,mk:'Google',tk:'GOOGL',n:'TPU7x (Ironwood)',img:'assets/images/chips/ironwood-chip.jpg',cap:'An Ironwood chip',cr:'Google',ty:'TPU',st:'In service on Google Cloud',mem:'192 GB HBM',bw:'7.37 TB/s',fl:'4.6 PF FP8',use:'Pods of up to 9,216 chips in a 3D torus, linked by optical switches.'},
 {g:1,mk:'Amazon (AWS)',tk:'AMZN',n:'Trainium3',img:'assets/images/chips/trainium3-chip-dark.jpg',cap:'A Trainium3 package',cr:'Amazon',ty:'ASIC',st:'Generally available since December 2025',mem:'144 GB HBM3e',bw:'4.9 TB/s',fl:'2.52 PF FP8',use:'AWS\u2019s first 3 nm chip; up to 144 chips per Trn3 UltraServer.'},
 {g:1,mk:'Microsoft',tk:'MSFT',n:'Maia 200',img:'assets/images/chips/maia200-chip.jpg',cap:'The Maia 200 chip',cr:'Microsoft',ty:'ASIC',st:'In Azure since January 2026',mem:'216 GB HBM3e, plus 272 MB of SRAM',bw:'7 TB/s',fl:'Over 10 PF FP4, over 5 PF FP8',use:'Built for inference, at 750 W, on TSMC 3 nm.'},
 {g:1,mk:'Meta',tk:'META',n:'MTIA 300 to 500',img:'assets/images/chips/mtia-chip.jpg',cap:'An MTIA chip',cr:'Meta',ty:'ASIC',st:'Four generations announced March 2026, due by the end of 2027',mem:'Not disclosed per chip',bw:'Rises 4.5 times from the 300 to the 500',fl:'Not disclosed',use:'Co-developed with Broadcom; ranking and recommendation first, generative inference next.'},
 {g:1,mk:'OpenAI',tk:'Private',n:'First in-house accelerator',ty:'ASIC',st:'Built with Broadcom; first deployments reported for late 2026',mem:'Not disclosed',bw:'—',fl:'—',use:'The first chip of a 10 GW programme with Broadcom announced in October 2025, for inference first. NVIDIA, AMD and Cerebras supply the rest.'},
 {g:1,mk:'Anthropic',tk:'ANT',n:'No chip of its own yet',ty:'Buyer',st:'A chip design team is reported; no chip announced',mem:'—',bw:'—',fl:'—',use:'Rents all three families: Google TPUs built with Broadcom, AWS Trainium and NVIDIA GPUs. In April 2026 it agreed about 3.5 GW of new TPU capacity with Google and Broadcom, from 2027.'},
 {g:2,mk:'Cerebras',tk:'CBRS',n:'WSE-3',img:'assets/images/chips/wse3-wafer.jpg',cap:'The wafer-scale engine',cr:'Cerebras',ty:'Wafer-scale',st:'Shipping since 2024',mem:'44 GB of on-chip SRAM',bw:'21 PB/s on chip',fl:'125 PF, with sparsity',use:'One chip the size of a whole wafer: four trillion transistors and 900,000 cores.'},
 {g:2,mk:'Groq',tk:'Private',n:'LPU',img:'assets/images/chips/groq3-lpu-chip.jpg',cap:'The Groq 3 LPU, the next generation of Groq\u2019s design',cr:'NVIDIA',ty:'Inference ASIC',st:'Technology licensed to NVIDIA, December 2025',mem:'On-chip SRAM, no HBM',bw:'—',fl:'—',use:'NVIDIA licensed the design and hired its leaders in a deal reported at $20bn in December 2025; GroqCloud continues.'}],
rackgroups:[
 ['Merchant racks','NVIDIA and AMD now sell the whole rack, not only the GPU: the chips, the switches that join them and the cooling, designed together.'],
 ['Hyperscaler systems','The clouds build their own racks around their own chips, and rent them out by the instance rather than selling them.'],
 ['Specialists','Systems built around a different chip, sold or rented beside the GPU racks rather than instead of them.']],
rackspec:['Chips','Memory','Bandwidth','Headline'],
racks:[
 {g:0,mk:'NVIDIA',tk:'NVDA',n:'GB200 NVL72',img:'assets/images/chips/gb200-nvl72-rack.jpg',cap:'GB200 NVL72 racks',cr:'NVIDIA',ty:'Rack',st:'Shipping since late 2024',ch:'72 B200 GPUs, 36 Grace CPUs',mem:'13.4 TB HBM3e',bw:'576 TB/s',fl:'720 PF dense NVFP4',use:'One NVLink domain across the rack, so its 72 GPUs work as one. The design every rack below is measured against.'},
 {g:0,mk:'NVIDIA',tk:'NVDA',n:'GB300 NVL72',img:'assets/images/chips/b300-rack.jpg',cap:'A GB300 NVL72 rack',cr:'NVIDIA',ty:'Rack',st:'Shipping since late 2025',ch:'72 B300 GPUs, 36 Grace CPUs',mem:'20 TB HBM3e',bw:'Up to 576 TB/s',fl:'1,080 PF dense NVFP4',use:'The GB200 rack with Blackwell Ultra GPUs: the same layout, more memory per GPU.'},
 {g:0,mk:'NVIDIA',tk:'NVDA',n:'Vera Rubin NVL72',img:'assets/images/chips/vera-rubin-nvl72-rack.jpg',cap:'Vera Rubin NVL72 racks',cr:'NVIDIA',ty:'Rack',st:'In production 2026',ch:'72 Rubin GPUs, 36 Vera CPUs',mem:'20.7 TB HBM4',bw:'1,400 TB/s',fl:'3,600 PF NVFP4 for inference',use:'Sixth-generation NVLink at 216 TB/s across the rack; 2,520 PF NVFP4 for training.'},
 {g:0,mk:'AMD',tk:'AMD',n:'Helios',img:'assets/images/chips/helios-rack.jpg',cap:'The Helios rack',cr:'AMD',ty:'Rack',st:'Announced, for 2026',ch:'72 Instinct MI455X GPUs',mem:'31 TB HBM4',bw:'Up to 1.7 PB/s',fl:'2.9 EF MXFP4',use:'AMD\u2019s first rack-scale system and its answer to NVL72, built to the Open Rack Wide design Meta proposed.'},
 {g:1,mk:'Google',tk:'GOOGL',n:'Ironwood superpod',img:'assets/images/chips/ironwood-superpod.jpg',cap:'Part of an Ironwood superpod',cr:'Google',ty:'Pod',st:'In service on Google Cloud',ch:'9,216 Ironwood chips, in cubes of 64',mem:'192 GB HBM per chip',bw:'7.37 TB/s per chip',fl:'42.5 EF FP8 across the pod',use:'Each 64-chip cube is wired as a 3D torus; optical circuit switches join 144 cubes into one pod.'},
 {g:1,mk:'Amazon (AWS)',tk:'AMZN',n:'Trn3 UltraServer',img:'assets/images/chips/trainium-racks.jpg',cap:'Trainium hardware, a chip and two racks',cr:'Amazon',ty:'Server',st:'Generally available since December 2025',ch:'Up to 144 Trainium3 chips',mem:'Up to 20.7 TB HBM3e',bw:'706 TB/s',fl:'362 PF MXFP8',use:'Rented as EC2 instances; UltraServers are joined into larger UltraClusters.'},
 {g:1,mk:'Microsoft',tk:'MSFT',n:'Maia 200 rack',img:'assets/images/chips/maia200-rack.jpg',cap:'Maia 200 racks and their cooling unit',cr:'Microsoft',ty:'Rack',st:'In Azure since January 2026',ch:'Four Maia 200 per tray',mem:'Not disclosed per rack',bw:'2.8 TB/s scale-up per chip',fl:'Clusters of up to 6,144 chips',use:'Scale-up runs over standard Ethernet with Microsoft\u2019s own transport; a closed-loop heat exchanger beside the rack cools it.'},
 {g:2,mk:'Cerebras',tk:'CBRS',n:'CS-3',img:'assets/images/chips/cerebras-cs3.jpg',cap:'The newer CS-4 rack, which follows the CS-3',cr:'Cerebras',ty:'System',st:'Shipping since 2024',ch:'One WSE-3 wafer',mem:'44 GB of on-chip SRAM',bw:'21 PB/s on chip',fl:'125 PF, with sparsity',use:'One wafer per system rather than many chips per rack. Cerebras now also sells the rack-scale CS-4, built on WSE-3 Turbo.'},
 {g:2,mk:'NVIDIA',tk:'NVDA',n:'Groq 3 LPX',img:'assets/images/chips/groq3-lpx-rack.jpg',cap:'A Groq 3 LPX rack',cr:'NVIDIA',ty:'Rack',st:'Part of the Vera Rubin platform',ch:'256 Groq 3 LPUs',mem:'128 GB SRAM, plus 12 TB DDR5',bw:'40 PB/s from SRAM',fl:'640 TB/s chip to chip',use:'Built on Groq\u2019s design after NVIDIA licensed it; sits beside Vera Rubin NVL72 racks to answer with low latency.'}],
build:{h:['Chip','Designed by','Design partner','Made by','HBM from'],r:[
 ['NVIDIA Blackwell and Rubin','NVIDIA','None; designed in-house','TSMC','SK hynix first; Micron and Samsung also supply HBM4 for Rubin (reported)'],
 ['AMD Instinct MI355X and MI455X','AMD','None; designed in-house','TSMC','Samsung is the main HBM4 supplier for the MI455X, SK hynix second (reported, July 2026)'],
 ['Google TPU','Google','Broadcom (AVGO); MediaTek reported on some versions','TSMC','Samsung the larger share, with SK hynix (reported)'],
 ['AWS Trainium','Annapurna Labs, owned by Amazon','Marvell (MRVL) on Trainium2; Alchip reported on Trainium3','TSMC','Not disclosed'],
 ['Microsoft Maia','Microsoft','Marvell (MRVL), reported','TSMC','SK hynix, reported as sole supplier for the Maia 200 (January 2026)'],
 ['Meta MTIA','Meta','Broadcom (AVGO)','TSMC','Not disclosed'],
 ['OpenAI accelerator','OpenAI','Broadcom (AVGO)','TSMC','Not disclosed'],
 ['Anthropic','No chip of its own','Rents custom TPUs that Google designs with Broadcom','TSMC','As for Google TPU'],
 ['Arm AGI CPU','Arm, with Meta','None; Arm\u2019s own design','TSMC, 3 nm','Ordinary DRAM, no HBM'],
 ['Cerebras WSE-3','Cerebras','None; designed in-house','TSMC','None; memory is on the wafer']]},
buildnote:'Design partners turn a customer\u2019s design into a manufacturable chip: they supply the input-output circuits, the packaging and the links to HBM, and handle the foundry. Broadcom and Marvell do most of this work. Supplier names marked reported come from industry press, not from the companies.',
arm:[
 ['Arm designs the instruction set, and most of the CPUs',
  'Arm Holdings (ARM), majority-owned by SoftBank, sells no chips in volume. It licenses its instruction set and its Neoverse core designs, and takes a royalty on every chip shipped. <b>NVIDIA\u2019s Grace and Vera, AWS\u2019s Graviton, Microsoft\u2019s Cobalt and Google\u2019s Axion are all Arm CPUs.</b> Every accelerator rack built around them pays Arm.'],
 ['Since March 2026, Arm also sells its own chip',
  'The AGI CPU, launched in March 2026, has 136 Neoverse V3 cores and is made by TSMC at 3 nm. <b>Meta is its first customer, with OpenAI, Cloudflare and SAP among the seven others committed.</b> It puts Arm in competition with the licensees who pay it royalties, which is the risk investors watch.']],
flops:{h:['Chip','Headline compute','Format','Note'],r:[
 ['NVIDIA Rubin','50 PF','NVFP4, inference','NVIDIA\u2019s own four-bit format; 35 PF for training'],
 ['AMD MI455X','About 40 PF','FP4','Announced figure'],
 ['NVIDIA B300','15 PF','NVFP4, dense','Without sparsity'],
 ['Microsoft Maia 200','Over 10 PF','FP4','Over 5 PF at FP8'],
 ['NVIDIA B200','About 10 PF','FP4, dense','Without sparsity'],
 ['AMD MI355X','About 5 PF','FP8',''],
 ['Google Ironwood','4.6 PF','FP8','42.5 exaflops across a full pod'],
 ['AWS Trainium3','2.52 PF','FP8 (MXFP8)','362 PF across a 144-chip UltraServer'],
 ['Cerebras WSE-3','125 PF','With sparsity','One wafer, not one die: compare per system, not per chip']]},
mix:{h:['Buyer','What it runs on','Its own silicon'],r:[
 ['Google','Mostly its own TPUs, with NVIDIA GPUs for cloud customers','TPU, with Broadcom; also rents TPU capacity to outside labs, Anthropic among them'],
 ['Amazon','NVIDIA GPUs and its own Trainium','Trainium; Trainium2 runs Project Rainier for Anthropic'],
 ['Microsoft','Mostly NVIDIA, with AMD Instinct','Maia for inference, Cobalt CPUs'],
 ['Meta','Mostly NVIDIA, with AMD','MTIA, with Broadcom, for ranking, recommendation and inference'],
 ['OpenAI','NVIDIA through Microsoft, Oracle and CoreWeave; AMD Instinct under an October 2025 deal','Custom accelerators with Broadcom, announced October 2025'],
 ['Anthropic','Three families at once: Google TPUs, AWS Trainium and NVIDIA GPUs','None of its own; it rents all three'],
 ['xAI and SpaceX','NVIDIA only, in the Colossus clusters','Kyber Galaxy, a space-qualified NVIDIA design, for Starmind']]},
cpu:{h:['CPU','Maker','Cores','Where it sits'],r:[
 ['AGI CPU','Arm','136 Arm Neoverse V3, 3 nm','Arm\u2019s first chip of its own, launched March 2026; Meta is the first customer'],
 ['Grace','NVIDIA','72 Arm Neoverse V2','Beside two Blackwell GPUs in each GB200 and GB300 superchip'],
 ['Vera','NVIDIA','88 custom Arm cores, 176 threads','Beside Rubin in Vera Rubin racks, and sold on its own'],
 ['Graviton5','Amazon (AWS)','192 Arm Neoverse V3, 3 nm','General computing in AWS, announced December 2025'],
 ['Cobalt 200','Microsoft','132 Arm Neoverse V3, 3 nm','General computing in Azure'],
 ['Axion','Google','Arm Neoverse; count not disclosed for the current generation','General computing in Google Cloud'],
 ['EPYC','AMD','x86','The host in many servers that do not use NVIDIA\u2019s own CPU'],
 ['Xeon','Intel','x86','The host in many servers that do not use NVIDIA\u2019s own CPU']]},
deep:[
 ['NVIDIA still sets the pace, and now sells the whole rack',
  'The GPU is one part of what NVIDIA sells: NVLink switches, networking, the rack design and CUDA come with it. <b>Competitors must match a system, not a chip.</b> Licensing Groq\u2019s design shows it buying the inference ideas it did not have, rather than leaving them to rivals.'],
 ['Custom silicon is a margin decision',
  'Google, Amazon, Microsoft and Meta do not design chips because GPUs are too slow. They design them because buying everything from one supplier at its margins is expensive. <b>The beneficiaries are the design partners, Broadcom above all, behind Google\u2019s TPUs, Meta\u2019s MTIA and OpenAI\u2019s chips.</b>'],
 ['Everyone meets at the same two chokepoints',
  'Every chip on this page that carries HBM, merchant or custom, is made by TSMC and buys its memory from SK hynix, Samsung or Micron. <b>Who designs the chip is contested; who makes it and its memory is not.</b> That is why layer 3 and the memory makers hold the strongest positions in this layer.'],
 ['Memory is the new spec sheet',
  'Memory per chip now runs from 144 GB to 432 GB, and HBM4 more than doubles how fast it can be read. <b>For inference, the bandwidth column predicts real performance better than the compute column.</b>'],
 ['Quantum computers are a co-processor, not a threat',
  'Quantum processors suit simulation and search over small inputs; they cannot stream terabytes of data or run matrix arithmetic at this scale, and they need cooling near absolute zero. <b>They may generate training data for chemistry and materials models; they will not replace these chips.</b>']],
parts:{cards:['The chips','One card per product, grouped by who designs it. Status, memory and the maker\'s own headline figure; the comparisons follow below.',0],build:['Who builds them, and whose memory','A hyperscaler designs the logic of its chip; a design partner makes it manufacturable; TSMC makes it; one of three companies supplies its memory. The partners and the memory makers are where the money for custom silicon lands.',820],cpu:['The CPUs beside them','Every accelerator needs a host processor to feed it, and agents that call tools and run code lean on CPUs again. The hyperscalers now design these too, all on Arm.',680],racks:['The racks','One card per system, grouped like the chips above: how many chips it holds, its memory and the maker’s own headline figure.',0],flops:['Compute, as each maker states it','Every maker quotes its best number in its own format. NVIDIA quotes NVFP4, its own four-bit format; others quote FP8 or MX formats; some quote with sparsity. Read the column as what each company claims, not as a race.',720],mix:['Who runs on what','No large buyer depends on one chip any more. Each mixes merchant GPUs with its own or a partner\'s silicon, and the mix is the clearest signal of where pricing power is moving.',720],deep:['What it means for investors','Where the value sits when everyone, whoever designs the chip, depends on the same foundry and the same memory makers.',0]},
src:[
 ['NVIDIA Technical Blog — Inside the Vera Rubin platform','Rubin and Vera specifications','https://developer.nvidia.com/blog/inside-the-nvidia-rubin-platform-six-new-chips-one-ai-supercomputer/'],
 ['NVIDIA — GB300 NVL72','Blackwell Ultra memory and compute','https://www.nvidia.com/en-us/data-center/gb300-nvl72/'],
 ['Tom\u2019s Hardware — Blackwell Ultra B300','B200 and B300 dense FP4 compared','https://www.tomshardware.com/pc-components/gpus/nvidia-announces-blackwell-ultra-b300-1-5x-faster-than-b200-with-288gb-hbm3e-and-15-pflops-dense-fp4'],
 ['TechPowerUp — AMD Instinct MI455X','MI455X memory, bandwidth and compute','https://www.techpowerup.com/gpu-specs/instinct-mi455x.c4423'],
 ['Google Cloud — TPU7x (Ironwood)','Ironwood per-chip and pod specifications','https://docs.cloud.google.com/tpu/docs/tpu7x'],
 ['AWS — Amazon EC2 Trn3','Trainium3 and the Trn3 UltraServer','https://aws.amazon.com/ec2/instance-types/trn3/'],
 ['Microsoft — Maia 200','Maia 200 process, memory and compute','https://blogs.microsoft.com/blog/2026/01/26/maia-200-the-ai-accelerator-built-for-inference/'],
 ['StorageReview — Meta\u2019s MTIA roadmap','The four MTIA generations and Meta\u2019s stated gains','https://www.storagereview.com/news/metas-mtia-roadmap-four-chip-generations-in-two-years-put-genai-inference-first'],
 ['Cerebras — the chip','WSE-3 specifications','https://cerebras.ai/chip/'],
 ['NVIDIA — GB200 NVL72','GB200 NVL72 rack configuration, memory and compute','https://www.nvidia.com/en-us/data-center/gb200-nvl72/'],
 ['NVIDIA — Vera Rubin NVL72','Vera Rubin NVL72 rack configuration, memory and compute','https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/'],
 ['NVIDIA — Groq 3 LPX','The LPX rack: LPU count, SRAM and bandwidth','https://www.nvidia.com/en-us/data-center/lpx/'],
 ['AMD — Instinct MI400 series','The Helios rack: memory, bandwidth and compute','https://www.amd.com/en/products/accelerators/instinct/mi400.html'],
 ['Cerebras — CS-4','The rack-scale CS-4 and WSE-3 Turbo','https://www.cerebras.ai/cs4'],
 ['Intel — Gaudi 3','Gaudi 3 memory, bandwidth, process and power','https://www.intel.com/content/www/us/en/newsroom/news/vision-2024-gaudi-3-ai-accelerator.html'],
 ['TechCrunch — NVIDIA and Groq','The December 2025 licensing deal','https://techcrunch.com/2025/12/24/nvidia-acquires-ai-chip-challenger-groq-for-20b-report-says/'],
 ['CNBC — Arm launches its own CPU','The AGI CPU and its first customers','https://www.cnbc.com/2026/03/24/arm-launches-its-own-cpu-with-meta-as-first-customer.html'],
 ['Anthropic — Google and Broadcom compute deal','Anthropic\u2019s TPU capacity from 2027','https://www.anthropic.com/news/google-broadcom-partnership-compute'],
 ['TrendForce — Maia 200 and SK hynix','SK hynix as Maia 200\u2019s HBM supplier','https://www.trendforce.com/news/2026/01/27/news-microsoft-unveils-maia-200-ai-chip-on-tsmc-3nm-sk-hynix-reportedly-sole-hbm3e-supplier/'],
 ['Marvell — annual report, fiscal 2026','Marvell\u2019s custom silicon business','https://www.sec.gov/Archives/edgar/data/1835632/000183563226000011/mrvl-20260131.htm'],
 ['The Register — Graviton5','AWS\u2019s 192-core CPU','https://www.theregister.com/2025/12/04/amazon_graviton_5/'],
 ['NVIDIA Technical Blog \u2014 Vera Rubin POD','In the pictures: the pod, the trays per rack and the images','https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/'],
 ['NVIDIA Blog \u2014 Vera Rubin at partners','In the pictures: the racks at Google Cloud and CoreWeave','https://blogs.nvidia.com/blog/vera-rubin/'],
 ['AMD \u2014 Helios rackscale solution','In the pictures: the trays, the back of the rack and the chips','https://www.amd.com/en/products/rackscale-solutions/helios.html'],
 ['AMD newsroom \u2014 Helios launch','In the pictures: the hall and the row of racks','https://newsroom.amd.com/news/aai-2026-helios-update/'],
 ['Google Cloud \u2014 Ironwood general availability','In the pictures: the Ironwood superpod, cooling and network','https://cloud.google.com/blog/products/compute/ironwood-tpus-and-new-axion-based-vms-for-your-ai-workloads'],
 ['Google \u2014 Ironwood, things to know','In the pictures: the Ironwood board','https://blog.google/products/google-cloud/ironwood-google-tpu-things-to-know/'],
 ['Amazon \u2014 Project Rainier','In the pictures: the hall','https://www.aboutamazon.com/news/aws/aws-project-rainier-ai-trainium-chips-compute-cluster'],
 ['Amazon \u2014 Trainium3SR','In the pictures: the Trainium racks','https://www.aboutamazon.com/news/aws/aws-trainium3sr-ai-inference-chip'],
 ['NVIDIA Technical Blog \u2014 Inside Groq 3 LPX','In the pictures: the LPX tray, trays per rack and chips per tray','https://developer.nvidia.com/blog/?p=114202']],
srcnote:'Specifications are the makers\u2019 own, as published; they are not independent measurements. The custom silicon report of December 2026 supplied the structure of this page; its gigawatt and market-share estimates are not shown because they could not be checked.'
};

/* Race to AGI page (race.html). Rebuilt 2026-12-21 on sourced figures only:
   each row carries as_of, the date of the statement or estimate it comes
   from, and every source is listed on the page. The custom silicon report's
   own gigawatt totals, chip-mix shares and 2027-2035 curves were removed:
   none could be traced to a public source. */
const RACE={
photos:{d:'What the race looks like on the ground: finished campuses and ones still being built. Anthropic has no campus photo of its own; Amazon built Project Rainier for it.',p:[
 ['assets/images/datacenters/google-the-dalles.jpg','Google','Google’s data centre at The Dalles, Oregon, at dusk','Google'],
 ['assets/images/datacenters/meta-hyperion.jpg','Meta','Meta’s Hyperion campus in Richland Parish, Louisiana, under construction','Meta'],
 ['assets/images/datacenters/amazon-rainier-aerial.jpg','Amazon (AWS)','Project Rainier in Indiana, the Trainium campus Amazon built for Anthropic','Amazon'],
 ['assets/images/datacenters/amazon-rainier-dusk.jpg','Amazon (AWS)','Project Rainier at dusk','Amazon'],
 ['assets/images/datacenters/microsoft-fairwater-atlanta.jpg','Microsoft','Microsoft’s Fairwater AI datacenter in Atlanta, Georgia','Microsoft'],
 ['assets/images/datacenters/microsoft-fairwater-wisconsin.jpg','Microsoft','Cooling fans at Fairwater in Mount Pleasant, Wisconsin, during construction','Microsoft'],
 ['assets/images/datacenters/openai-stargate-abilene.jpg','OpenAI','Stargate in Abilene, Texas, OpenAI’s first Stargate site','OpenAI'],
 ['assets/images/datacenters/xai-colossus.jpg','SpaceX (xAI)','Colossus in Memphis, Tennessee, the xAI supercomputer','SpaceX']
]},
power:{d:'Some new campuses are planned with a power plant inside the fence or next door. Neither of these is finished, so both pictures are computer images, not photos.',p:[
 ['assets/images/power/peru-ridge-render.jpg','NVIDIA','Peru Ridge in Nevada, leased to NVIDIA: rows of gas generators in front, a switching station on the left and the data centre behind. Computer image','via Measured AI'],
 ['assets/images/power/starbase-render.jpg','SpaceX','The Starbase campus in Texas: gas turbines in front, two data halls behind them and rows of further equipment at the back. Computer image','via Measured AI']]},
est:'Every figure on this page comes from the company itself, a regulator, a filing, or a named tracker, with its date. The players count gigawatts differently: some give total data-centre power, some only AI chips, some what is under contract. And capacity is counted twice where one player hosts another: Anthropic\u2019s compute sits in Amazon\u2019s, Google\u2019s and Microsoft\u2019s data centres; OpenAI\u2019s in Microsoft\u2019s and Oracle\u2019s.',
now:{h:['Player','What it has said about its compute','2026 capex guidance','Chips it runs on'],r:[
 {as_of:'October 2026',c:['Google','Gives no gigawatt figure. Rents up to a million TPUs to Anthropic (October 2025)','$195\u2013205bn, kept in October 2026','Mostly its own TPUs; NVIDIA GPUs for cloud customers']},
 {as_of:'October 2026',c:['Meta','\u201cTens of gigawatts this decade, and hundreds of gigawatts or more over time\u201d (Zuckerberg, January 2026)','$135\u2013145bn, narrowed in October 2026','Mostly NVIDIA, with AMD; its own MTIA for ranking and inference']},
 {as_of:'October 2026',c:['Amazon (AWS)','Added 3.9 GW of power in the year to February 2026; on track to double its 2025 power by the end of 2027','About $220bn, kept in October 2026','NVIDIA GPUs and its own Trainium']},
 {as_of:'October 2026',c:['Microsoft','Added about 1 GW in the quarter to June 2026; aims to roughly double its capacity in two years','About $170bn, guided in October 2026','Mostly NVIDIA, with AMD; its own Maia for inference']},
 {as_of:'January 2026',c:['OpenAI','About 1.9 GW at the end of 2025, up from 0.6 GW in 2024 and 0.2 GW in 2023 (CFO, January 2026)','Rents; no capex of its own to report','NVIDIA, AMD, Broadcom-built chips and Cerebras, by contract']},
 {as_of:'May 2026',c:['Anthropic','Gives no total. Up to 5 GW from Amazon (nearly 1 GW by the end of 2026), over 1 GW of Google TPUs in 2026 and about 3.5 GW more from 2027, up to 1 GW on Azure, and Colossus 1 from SpaceX','Rents, and $50bn for its own US data centres with Fluidstack (November 2025)','Google TPUs, AWS Trainium and NVIDIA GPUs']},
 {as_of:'October 2026',c:['SpaceX (with xAI)','1.7 GW at the end of September 2026, up from 1.4 GW in June; 2.5\u20133 GW by the end of 2026 and about 10 GW more in 2027 (October 2026); bought xAI in February 2026','About $86bn: $48bn to September, $35\u201340bn guided for the fourth quarter','NVIDIA only']}]},
fam:[['NVIDIA','var(--l10)'],['Google TPU','var(--l5)'],['AWS Trainium','var(--l1)'],['AMD','var(--l2)'],['Broadcom-built','var(--l3)'],['Cerebras','var(--l8)'],['Huawei','var(--l4)'],['Cambricon','var(--l6)']],
own:{as_of:'December 2026',t:'AI compute owned at the end of 2026, by chip family',u:'millions of H100-equivalents, at least',
 r:[['Google',[1.24,6.35,0,0,0,0,0,0]],['Meta',[4.05,0,0,0.46,0,0,0,0]],['Microsoft',[4.01,0,0,0.27,0,0,0,0]],['Amazon',[1.51,0,1.61,0,0,0,0,0]],
  ['Oracle',[1.84,0,0,0.11,0,0,0,0]],['SpaceX (xAI)',[1.75,0,0,0,0,0,0,0]],['CoreWeave',[1.36,0,0,0,0,0,0,0]]],
 note:'Epoch AI\u2019s count of chips owned at the end of 2025, plus the compute its data-centre tracker shows coming online at each owner\u2019s sites during 2026, by the chips installed there (tracker updated 14 December 2026). A floor: the tracker covers the largest sites, about 45% of the world\u2019s AI compute, so smaller additions are missing. Meta\u2019s first AMD MI450s are not yet counted. H100-equivalents let different chips be added up.'},
labmix:{as_of:'2026',t:'Gigawatts in announced chip and capacity deals, by chip family',u:'gigawatts announced',
 r:[['OpenAI (buys)',[10,0,2,6,10,0.75,0,0]],['Anthropic (buys)',[1.3,4.5,5,0,0,0,0,0]],['Meta (buys)',[0,0,0,6,0,0,0,0]],
  ['SpaceX (builds for itself)',[2.5,0,0,0,0,0,0,0]]],
 note:'From the deals table, counting only deals stated in gigawatts; most are multi-year and several are conditional. SpaceX: 2.5\u20133 GW of its own by the end of 2026, as it said in October 2026 (1.7 GW at the end of September), with 10 GW more planned for 2027; Colossus 1 is rented to Anthropic, so 0.3 GW of it also sits in Anthropic\u2019s row. Microsoft, Google and Amazon state no gigawatts for the chips they buy for themselves; what they rent to the labs is in the next chart. Not shown because no gigawatt figure was given: Meta\u2019s order for \u201cmillions\u201d of NVIDIA chips (February 2026).'},
rent:{as_of:'December 2026',t:'Who rents compute from whom',u:'billions of US dollars of contracts',
 k:[['Microsoft','var(--l9)'],['Oracle','var(--l3)'],['Amazon','var(--l1)'],['Google','var(--l5)'],['CoreWeave','var(--l8)'],['Nebius','var(--l7)'],['Nscale','var(--l4)'],['IREN','var(--l10)'],['SpaceX','var(--l2)'],['Cerebras','var(--l6)'],['Other specialist clouds','var(--ink2)']],
 r:[['OpenAI',[250,300,138,0,22.4,0,0,0,0,10,0]],['Anthropic',[30,0,100,0,0,0,0,0,0,0,0]],['Meta',[0,0,0,10,35.2,30,0,0,0,0,0]],
  ['Microsoft',[0,0,0,0,0,17.4,23,9.7,0,0,9.9]],['Google',[0,0,0,0,0,0,0,0,30.4,0,0]]],
 note:'Contract values as announced or reported, over different terms (mostly five to ten years); several are \u201cup to\u201d figures. OpenAI: $250bn more of Azure (October 2025), Stargate with Oracle reported at $300bn, $38bn plus $100bn on AWS, $22.4bn with CoreWeave, Cerebras above $10bn. Anthropic: over $100bn on AWS in ten years, $30bn on Azure. Meta: $14.2bn and $21bn with CoreWeave, about $3bn and up to $27bn with Nebius, at least $10bn on Google Cloud. Microsoft: its specialist-cloud deals pass $60bn (Bloomberg) \u2014 Nscale about $23bn, Nebius $17.4bn, IREN $9.7bn, the rest with Lambda, CoreWeave and others. Google: $920m a month from SpaceX, October 2026 to June 2029. Not shown, because no total for the contract was given: Anthropic\u2019s TPUs from Google (well over 1 GW) and Colossus 1 from SpaceX (300 MW), and OpenAI on Google Cloud. SpaceX, Amazon and Oracle rent out; none has a large rental of its own.'},
spend:{as_of:'December 2026',t:'Announced spending',u:'billions of US dollars',rows:[
 ['OpenAI',1400,'compute commitments, about eight years from 2025 (Altman, November 2025)'],
 ['Anthropic',901,'purchase commitments and leases through 2045, from its prospectus, November 2026; about $186bn of it can still be ended'],
 ['Meta',600,'US infrastructure by 2028, announced September 2025'],
 ['Amazon',220,'2026 capital spending'],['Google (Alphabet)',200,'2026 capital spending'],
 ['Microsoft',170,'2026 capital spending'],['Oracle',93,'fiscal year to May 2027; about $70bn of it net of customer prepayments and vendor financing'],
 ['SpaceX (xAI)',86,'2026 capital spending, all of SpaceX, mostly AI: $48bn to September, $35\u201340bn guided for the last quarter'],
 ['CoreWeave',38,'2026 capital spending; $132.5bn of contracted revenue behind it']],
 note:'Different kinds of promise over different periods, as the line under each name says: the labs\u2019 figures are multi-year contracts to buy capacity, the others mostly one year of capital spending.'},
gwc:{as_of:'December 2026',t:'Announced gigawatts',u:'gigawatts',rows:[
 ['Microsoft',38,'all its data centres by 2032, from about 12 GW (Bloomberg, September 2026); also rents over $60bn from specialist clouds'],
 ['OpenAI',30,'compute by 2030, its stated goal'],
 ['SpaceX (xAI)',13,'about 13 GW by the end of 2027: 2.5\u20133 GW by the end of 2026 and 10 GW more in 2027 (Musk, October 2026); Starmind comes on top'],
 ['Meta',11,'Hyperion\u2019s 5 GW by about 2030, plus 6 GW of AMD GPUs from late 2026; \u201ctens of gigawatts this decade\u201d'],
 ['Anthropic',10.8,'contracted with Amazon, Google, Microsoft and SpaceX, 2026 to about 2031'],
 ['Amazon',7,'Trainium sold to Anthropic (5 GW) and OpenAI (2 GW); also doubling its 2025 power by the end of 2027'],
 ['CoreWeave',4.6,'contracted power at September 2026, 1.85 GW of it active by year end'],
 ['Oracle',4.5,'Stargate capacity for OpenAI, agreed July 2025'],
 ['Google',4.5,'TPUs for Anthropic, 2026 and from 2027']],
 note:'Some rows overlap: Amazon\u2019s, Google\u2019s and Oracle\u2019s gigawatts are the labs\u2019 gigawatts seen from the seller\u2019s side.'},
proj:{as_of:'2026',t:'AI computing power to 2035, by owner, with SpaceX with and without Starmind',u:'gigawatts of IT power',years:[2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033, 2034, 2035],
 s:[['Google','var(--l5)','Google',[[2026,6.2,2],[2027,7.8,0],[2028,9.7,0],[2029,11.6,0],[2030,13.9,0],[2031,16.7,0],[2032,20.0,0],[2033,24.0,0],[2034,28.8,0],[2035,34.6,0]]],
  ['Meta','var(--l4)','Meta',[[2026,4.0,2],[2027,5.6,0],[2028,7.7,0],[2029,10.8,0],[2030,15.0,0],[2031,18.0,0],[2032,21.6,0],[2033,25.9,0],[2034,31.0,0],[2035,37.2,0]]],
  ['Amazon','var(--l1)','Amazon',[[2026,3.9,2],[2027,4.9,0],[2028,6.2,0],[2029,7.8,0],[2030,9.9,0],[2031,11.9,0],[2032,14.2,0],[2033,17.1,0],[2034,20.5,0],[2035,24.5,0]]],
  ['Microsoft','var(--l9)','Microsoft',[[2026,3.9,2],[2027,4.7,0],[2028,5.7,0],[2029,7.0,0],[2030,8.4,0],[2031,10.2,0],[2032,12.4,0],[2033,14.9,0],[2034,17.8,0],[2035,21.4,0]]],
  ['Oracle','var(--l3)','Oracle',[[2026,1.6,2],[2027,2.2,0],[2028,3.1,0],[2029,4.4,0],[2030,6.1,0],[2031,7.3,0],[2032,8.8,0],[2033,10.5,0],[2034,12.6,0],[2035,15.1,0]]],
  ['CoreWeave','var(--l8)','CoreWeave',[[2026,1.85,2],[2027,2.9,0],[2028,4.6,0],[2029,5.5,0],[2030,6.6,0],[2031,7.9,0],[2032,9.5,0],[2033,11.4,0],[2034,13.7,0],[2035,16.4,0]]],
  ['SpaceX','var(--l2)','SpaceX',[[2026,2.5,2],[2027,13,0],[2028,15.6,0],[2029,18.7,0],[2030,22.4,0],[2031,26.9,0],[2032,32.2,0],[2033,38.6,0],[2034,46.3,0],[2035,55.5,0]]],
  ['SpaceX with Starmind','var(--l6)','With Starmind',[[2026,2.5,2],[2027,13,0],[2028,15.8,0],[2029,19.4,0],[2030,25.1,0],[2031,34.5,0],[2032,53.4,0],[2033,68.9,0],[2034,89.5,0],[2035,117.1,0]]]],
 note:'Solid point: the end-2026 estimate in section 2. Each line then climbs to what the owner has committed in section 3, at the year given or assumed, and after that grows about 20% a year, ABI Research\u2019s projection for hyperscaler data-centre load (24 GW in 2025 to 147 GW in 2035). Google: 9.7 GW in 2028, adding the 3.5 GW of TPUs for Anthropic from 2027. Meta: 15 GW in 2030, adding Hyperion\u2019s 5 GW and 6 GW of AMD GPUs. Amazon: 9.9 GW in 2030, adding Trainium for Anthropic (about 4 GW beyond what runs now) and OpenAI (2 GW). Microsoft: 12.4 GW in 2032, its AI share held at today\u2019s third of its data centres as they grow from 12 to 38 GW. Oracle: 6.1 GW in 2030, adding Stargate\u2019s 4.5 GW. CoreWeave: 4.6 GW in 2028, its contracted power. SpaceX: 13 GW in 2027, what Musk expects (2.5\u20133 GW by the end of 2026 and 10 GW more in 2027, October 2026); Morgan Stanley had modelled about 5 GW. SpaceX with Starmind: the SpaceX line plus Morgan Stanley\u2019s projection of compute in orbit, as reported (0.16 GW in 2028, 2.7 GW in 2030, 21.2 GW in 2032, 364 GW in 2040), 117 GW together in 2035; SpaceX expects its first compute satellites as early as 2028, and nothing has yet been measured in orbit. Where no year is stated, 2028 or 2030 is this report\u2019s assumption. A sketch of where today\u2019s commitments lead, not a forecast; rented capacity is counted with its owner, so OpenAI and Anthropic appear inside these lines.'},
used:{as_of:'December 2026',t:'How the race got here: compute each player used, end of 2024 to end of 2026',u:'millions of H100-equivalents',
 s:[['End of 2024','var(--l8)'],['End of 2025','var(--l5)'],['End of 2026','var(--l1)']],
 b:[['OpenAI',0.386,1.743,3.7],['Anthropic',0.209,1.19,2.63],['Google DeepMind',0.42,1.583,2.38],['Meta (MSL)',0.248,0.996,1.95],['SpaceX (xAI)',0.203,0.635,0.66],['Microsoft (owned)',1.237,3.416,4.28],['Amazon (owned)',0.765,2.449,3.12]],
 note:'The labs: compute used for research, training and serving, whoever owns it (Epoch AI, end of 2024 and 2025). End of 2026: the 2025 figure plus the compute Epoch\u2019s data-centre tracker shows coming online for each lab in 2026, shared evenly where a site serves several; Anthropic also took over Colossus 1 from SpaceX in May 2026. Google DeepMind and Meta\u2019s lab grow with their parent\u2019s compute. Epoch gives no usage figure for Microsoft or Amazon, so theirs is compute owned, much of it rented to the labs: do not add the bars together.'},
cum:{as_of:'December 2026',t:'Capital spending, 2022 to 2026 added up',u:'billions of US dollars',rows:[
 ['Amazon',551,'2022\u20132025 reported, 2026 guided ($220bn)'],['Google (Alphabet)',408,'2022\u20132025 reported, 2026 guided ($195\u2013205bn)'],
 ['Microsoft',369,'calendar years; 2026 about $170bn'],['Meta',305,'2022\u20132025 reported, 2026 guided ($135\u2013145bn)'],
 ['Oracle',185,'fiscal years June 2022 to May 2027, the last guided at $90\u201395bn'],
 ['SpaceX (xAI)',122,'2023\u20132025 reported in its S-1, 2026 about $86bn; rockets and Starlink included'],['CoreWeave',62,'2024\u20132026, the last guided at $37\u201339bn']],
 note:'Total capital spending, including ordinary cloud, offices and, for Amazon, warehouses, so not all of it is AI. Reported figures from company filings as compiled by Atlas and Platformonomics, and SpaceX\u2019s from its S-1; 2026 from the October to December 2026 earnings calls.'},
gw:{as_of:'December 2026',t:'AI computing power in use at the end of 2026',u:'gigawatts of IT power, estimated',rows:[
 ['Google',6.2,'TPU-heavy; 3.4 GW at its largest sites'],['Meta',4.0,'2.7 GW at its largest sites'],['Amazon',3.9,'1.9 GW at its largest sites'],['Microsoft',3.9,'1.5 GW at its largest sites'],
 ['SpaceX (xAI)',2.5,'its own year-end guidance of 2.5\u20133 GW; 1.7 GW at the end of September'],['CoreWeave',1.85,'its own year-end guidance'],['Oracle',1.6,'0.9 GW at its largest sites']],
 note:'Estimate: each owner\u2019s compute above, times the power per H100-equivalent Epoch AI measures at that owner\u2019s largest sites. CoreWeave\u2019s and SpaceX\u2019s are their own year-end guidance. AI chips only: Microsoft\u2019s data centres total about 12 GW with ordinary cloud.'},
check:{h:['What the report says','What the sources say','Verdict'],r:[
 {as_of:'December 2025',c:['Google runs about 75\u201385% on its own TPUs','76% TPU, 24% NVIDIA at the end of 2025 (Epoch AI)','Confirmed']},
 {as_of:'December 2025',c:['Meta: 80\u201385% NVIDIA plus over 1 GW of MTIA','80% NVIDIA and 20% AMD; no MTIA in volume yet (Epoch AI)','Partly: AMD is missing, MTIA overstated']},
 {as_of:'December 2025',c:['Amazon: 65\u201370% NVIDIA, 30\u201335% Trainium','58% NVIDIA, 42% Trainium (Epoch AI)','Close; Trainium larger']},
 {as_of:'December 2025',c:['Microsoft: 85\u201390% NVIDIA, 10\u201315% Maia','92% NVIDIA, 8% AMD; no Maia in volume yet (Epoch AI)','Partly: the rest is AMD, not Maia']},
 {as_of:'April 2026',c:['OpenAI: 35% NVIDIA, 35% Broadcom, 21% AMD, 7% Trainium, 3% Cerebras','35%, 35%, 21%, 7% and 3% of the gigawatts it has contracted (2025\u20132026 deals)','Confirmed']},
 {as_of:'December 2025',c:['Anthropic: 42% NVIDIA, 40% TPU, 11% Trainium','Trainium2 about half its compute at the end of 2025 (Epoch AI); of contracted gigawatts, 46% Trainium, 42% TPU, 12% NVIDIA','Not supported: Trainium is the largest share']},
 {as_of:'October 2026',c:['SpaceX 100% NVIDIA; about 2.7 GW by December 2026','100% NVIDIA confirmed; 1.7 GW at the end of September and 2.5\u20133 GW expected by year end (SpaceX, October 2026)','Consistent with SpaceX\u2019s own guidance']},
 {as_of:'January 2026',c:['OpenAI 0.2, 0.6 and 1.9 GW in 2023\u20132025','The same, from its CFO, January 2026','Confirmed']},
 {as_of:'2026',c:['OpenAI pipeline about 28.8 GW','About 30 GW, Altman (November 2025) and OpenAI\u2019s 2030 goal','Confirmed']},
 {as_of:'October 2026',c:['2026 capex: Google $195\u2013205bn, Meta $125\u2013145bn, Amazon $220bn, Microsoft $175bn','Google $195\u2013205bn, Meta $135\u2013145bn, Amazon about $220bn, Microsoft about $170bn (October 2026)','Close; Meta and Microsoft updated']},
 {as_of:'December 2026',c:['Colossus 2 about 2.4 GW; Prometheus about 471 MW live','Colossus 2 about 1.25 GW and Prometheus about 833 MW in use (Epoch AI)','Different: Colossus overstated, Prometheus understated']},
 {as_of:'December 2026',c:['Project Rainier 1.04 GW; Stargate Abilene 1.2 GW','1,037 MW in use at New Carlisle; Abilene fully delivered at 832 MW of IT load (Oracle, December 2026), of about 1.2 GW (Epoch AI)','Confirmed']},
 {as_of:'2026',c:['Microsoft 12 GW total, 38 GW by 2032','The same, as reported by Bloomberg (September 2026)','Confirmed']},
 {as_of:'November 2026',c:['Anthropic $895bn of commitments','$900.9bn of purchase commitments and leases at the end of September, in its amended prospectus (November 2026)','Confirmed, close']},
 {as_of:'2026',c:['Meta from 7 GW in 2026 to 14 GW in 2027','No source found','Not supported']},
 {as_of:'May 2026',c:['SpaceX prospectus target of 100 GW a year in orbit','The S-1 states a goal of launching 100 GW of compute to space each year','Confirmed']},
 {as_of:'2026',c:['Morgan Stanley: 364 GW in orbit by 2040','The same, as reported from its 2027 space outlook','Confirmed']},
 {as_of:'2026',c:['Starmind: up to a million satellites, 175 kW average, 250 kW peak','The same: FCC authorisation (November 2026) and the S-1','Confirmed']}]},
sites:{t:'Largest AI data centres by power in use, December 2026',u:'megawatts of IT power, Epoch AI estimates',c:'var(--l1)',b:[['Colossus 2 (SpaceX)',1246],['New Carlisle (Amazon, for Anthropic)',1037],['Prometheus (Meta)',833],['Stargate Abilene (Oracle, for OpenAI)',824],['Fairwater Atlanta (Microsoft)',636]],
 note:'Epoch AI tracks frontier sites from permits, satellite images and filings. The largest planned is Microsoft\u2019s Fairwater in Wisconsin, at 2.35 GW by 2030.',as_of:'December 2026'},
sitetbl:{h:['Site','Owner and user','Where','Planned size','Status'],r:[
 {as_of:'December 2026',c:['Colossus 1 and 2','SpaceX (xAI)','Memphis, Tennessee','Colossus 2 is the largest tracked site','About 1.25 GW in use at Colossus 2 (Epoch AI); connected to the TVA grid in December 2025']},
 {as_of:'December 2026',c:['Project Rainier, New Carlisle','Amazon, for Anthropic','Indiana','Over 1 GW','About 1.04 GW in use (Epoch AI); Trainium chips']},
 {as_of:'October 2026',c:['Prometheus','Meta','New Albany, Ohio','About 1 GW','First phase complete (Meta, October 2026); about 833 MW in use (Epoch AI)']},
 {as_of:'October 2025',c:['Hyperion','Meta, financed with Blue Owl','Richland Parish, Louisiana','5 GW target','Under construction; $27bn joint venture, 80% Blue Owl (October 2025)']},
 {as_of:'December 2026',c:['Stargate Abilene','Oracle and Crusoe, for OpenAI','Abilene, Texas','About 1.2 GW','Fully delivered: 832 MW of IT load and 455,000 GB200s (Oracle, December 2026); Epoch AI estimates 824 MW in use']},
 {as_of:'December 2026',c:['Fairwater','Microsoft','Wisconsin and Atlanta','2.35 GW planned in Wisconsin, by 2030','369 MW online in Wisconsin, 636 MW in Atlanta (Epoch AI)']},
 {as_of:'November 2026',c:['Starmind','SpaceX','Low Earth orbit','Up to a million satellites','Authorised by the FCC in November 2026; launches not begun']}]},
deals:{h:['Announced','Buyer','Supplier','What','Size'],r:[
 {as_of:'July 2025',c:['July 2025','OpenAI','Oracle','Stargate capacity in the US','4.5 GW, reported at $300bn over five years']},
 {as_of:'September 2025',c:['September 2025','OpenAI','NVIDIA','Letter of intent for NVIDIA systems, with NVIDIA investing up to $100bn','At least 10 GW']},
 {as_of:'October 2025',c:['October 2025','OpenAI','AMD','Instinct GPUs from the MI450, with warrants for up to 160 million AMD shares','6 GW']},
 {as_of:'October 2025',c:['October 2025','OpenAI','Broadcom','OpenAI-designed accelerators and networking, from late 2026','10 GW']},
 {as_of:'November 2025',c:['November 2025','OpenAI','AWS','NVIDIA GPUs on AWS over seven years','$38bn']},
 {as_of:'October 2025',c:['October 2025','OpenAI','Microsoft','More Azure capacity, agreed with OpenAI\u2019s recapitalisation','$250bn']},
 {as_of:'September 2025',c:['September 2025','OpenAI','CoreWeave','GPU cloud capacity, in three contracts since March 2025','$22.4bn in all']},
 {as_of:'January 2026',c:['January 2026','OpenAI','Cerebras','Wafer-scale inference capacity through 2028','750 MW, reported above $10bn']},
 {as_of:'October 2025',c:['October 2025','Anthropic','Google','Up to a million TPUs','Over 1 GW in 2026']},
 {as_of:'November 2025',c:['November 2025','Anthropic','Microsoft and NVIDIA','Azure capacity on NVIDIA Grace Blackwell and Vera Rubin; NVIDIA invests up to $10bn, Microsoft up to $5bn','$30bn of Azure compute, up to 1 GW']},
 {as_of:'November 2025',c:['November 2025','Anthropic','Fluidstack','Its own data centres in Texas and New York, online through 2026','$50bn']},
 {as_of:'April 2026',c:['April 2026','Anthropic','Google and Broadcom','Next-generation TPU capacity from 2027','About 3.5 GW']},
 {as_of:'February 2026',c:['February 2026','OpenAI','Amazon','Trainium3 and Trainium4 capacity over eight years, with Amazon investing $50bn','$100bn more on AWS, about 2 GW']},
 {as_of:'April 2026',c:['April 2026','Anthropic','Amazon','Trainium2 to Trainium4, nearly 1 GW of it online by the end of 2026; over $100bn on AWS in ten years','Up to 5 GW']},
 {as_of:'May 2026',c:['May 2026','Anthropic','SpaceX','All of Colossus 1 in Memphis, over 220,000 NVIDIA chips','300 MW']},
 {as_of:'June 2026',c:['June 2026','Google','SpaceX','Capacity including about 110,000 NVIDIA GPUs, October 2026 to June 2029','$920m a month']},
 {as_of:'February 2026',c:['February 2026','Meta','AMD','Instinct GPUs from the MI450, with warrants for up to 160 million AMD shares','Up to 6 GW']},
 {as_of:'February 2026',c:['February 2026','Meta','NVIDIA','Multi-year supply of \u201cmillions\u201d of NVIDIA processors','Not disclosed']},
 {as_of:'September 2025',c:['September 2025','Meta','CoreWeave','GPU cloud capacity','$14.2bn']},
 {as_of:'November 2025',c:['November 2025','Meta','Nebius','GPU cloud capacity','About $3bn']},
 {as_of:'August 2025',c:['August 2025','Meta','Google','Google Cloud capacity over six years','At least $10bn']},
 {as_of:'April 2026',c:['April 2026','Meta','CoreWeave','More GPU cloud capacity, 2027 to 2032','$21bn']},
 {as_of:'2026',c:['2026','Meta','Nebius','Dedicated capacity over five years, plus an option','$12bn, up to $27bn']},
 {as_of:'September 2025',c:['September 2025','Microsoft','Nebius','GPU capacity at Vineland, New Jersey, over five years','$17.4bn, up to $19.4bn']},
 {as_of:'October 2025',c:['October 2025','Microsoft','Nscale','About 200,000 NVIDIA GB300s in Texas, Portugal, the UK and Norway','About $23bn reported']},
 {as_of:'November 2025',c:['November 2025','Microsoft','IREN','GB300 GPU cloud over five years','$9.7bn']}],
 note:'Agreements as announced or reported at the time; most are commitments to buy capacity over several years, and several are conditional.'},
others:{h:['Player','Role in the race','Its chips'],r:[
 ['Oracle','Builds and runs Stargate sites for OpenAI','NVIDIA, and AMD MI450'],
 ['CoreWeave','The largest specialist GPU cloud; rents to Microsoft, OpenAI and Meta','NVIDIA only'],
 ['Nebius','Specialist GPU cloud in Europe and the US; rents to Microsoft and Meta','NVIDIA only'],
 ['Tesla','Trains driving and robot models at its Cortex cluster in Texas','NVIDIA, and its own AI5 inference chip'],
 ['Alibaba','China\u2019s largest cloud and the Qwen models','NVIDIA where export rules allow, and its own chips'],
 ['ByteDance','China\u2019s largest AI consumer apps (Doubao)','NVIDIA where allowed; rents capacity abroad'],
 ['Huawei','China\u2019s alternative to NVIDIA','Ascend: 950PR from early 2026 and 950DT late in 2026, 960 late in 2027, 970 late in 2028; Atlas SuperPoDs of up to 8,192 chips'],
 ['Mistral AI','Europe\u2019s frontier lab, building its own compute in France','NVIDIA']],
 note:'No gigawatt figures are given for these players: none could be traced to a source.'},
read:[
 ['Nobody discloses the number that matters most',
  'Only OpenAI and SpaceX have published how many gigawatts of AI compute they run. The clouds report capital spending and total power, which includes ordinary cloud work. <b>Third-party trackers such as Epoch AI, measuring sites one by one, are the most consistent view of the race.</b>'],
 ['Four companies will spend over $700bn in 2026',
  'Amazon, Google, Microsoft and Meta guided to between $720bn and $740bn of capital spending for 2026, most of it for AI. <b>That spending is the floor under the whole stack</b>, from power equipment in layer 1 to memory in layer 4.'],
 ['The labs rent; the clouds and SpaceX own',
  'OpenAI and Anthropic own almost none of their compute: they sign multi-year contracts with clouds and chip makers. <b>Their commitments are the largest in the race because they are promises to pay, not buildings.</b> If revenue falls short, those contracts are tested first.'],
 ['Who supplies the chips is shifting',
  'OpenAI has contracted as many gigawatts from Broadcom-built chips as from NVIDIA, and Anthropic more from Amazon\u2019s Trainium and Google\u2019s TPUs than from NVIDIA. <b>NVIDIA is still in every player\u2019s mix except Google\u2019s own training, but no longer the only supplier anyone relies on.</b>'],
 ['Orbit is the wild card',
  'SpaceX holds a licence for up to a million compute satellites, and Morgan Stanley projects hundreds of gigawatts by 2040. <b>None has launched yet; treat orbital figures as options, not capacity.</b>']],
src:[
 ['Epoch AI — Largest AI data centers by power','Site power in use and planned, December 2026','https://epoch.ai/graphs/largest-ai-data-centers-by-power-capacity'],
 ['Epoch AI — Data on AI chip owners (CC BY 4.0)','Compute owned by company and chip family, 2022–2025','https://epoch.ai/data/ai-chip-owners'],
 ['Epoch AI — Data on AI chip users (CC BY 4.0)','Compute used by each lab, 2024–2025','https://epoch.ai/data/ai-chip-users'],
 ['Epoch AI — Data on AI data centers (CC BY 4.0)','Compute, power and cost at each tracked site, updated 14 December 2026','https://epoch.ai/data/ai-data-centers'],
 ['Atlas — AI data centre spending','Capital spending by year, 2022 to 2025','https://www.atlasbig.com/technology/ai-data-center-spending'],
 ['Platformonomics — Follow the capex, 2025','Amazon\u2019s and Alphabet\u2019s 2025 capital spending','https://platformonomics.com/2026/02/follow-the-capex-2025-retrospective/'],
 ['The Next Web — Oracle\u2019s fiscal 2026 capex','$55.7bn in the year to May 2026','https://thenextweb.com/news/oracle-q4-fy2026-capex-55-billion-ai-data-center-openai'],
 ['The Motley Fool — Oracle Q2 fiscal 2027 call','$90\u201395bn capex guidance, December 2026','https://www.fool.com/earnings/call-transcripts/2026/12/15/oracle-orcl-q2-2027-earnings-call-transcript/'],
 ['Yahoo Finance — CoreWeave Q4 2025 call','CoreWeave\u2019s 2025 capital spending','https://finance.yahoo.com/news/coreweave-q4-earnings-call-highlights-030733529.html'],
 ['Data Center Feed — CoreWeave Q3 2026','Active and contracted power, 2026 capex, November 2026','https://datacenterfeed.com/article/coreweave-q3-backlog-power-capex-debt-strategy-november-2026'],
 ['Engadget — Meta\u2019s US investment plan','$600bn of US infrastructure by 2028','https://www.engadget.com/ai/meta-says-it-will-invest-600-billion-in-the-us-with-ai-data-centers-front-and-center-195000377.html'],
 ['ABI Research — Hyperscaler capacity to 2035','Hyperscaler data-centre load, 2025 to 2035','https://www.abiresearch.com/press/hyperscaler-data-center-capacity-to-surge-more-than-6x-by-2035-as-ai-and-cloud-expansion-reshape-global-infrastructure'],
 ['Microsoft — Form 10-Q, September 2025','OpenAI\u2019s incremental $250bn of Azure, October 2025','https://www.sec.gov/Archives/edgar/data/789019/000119312525256321/msft-20250930.htm'],
 ['GeekWire — Amazon and OpenAI, February 2026','$100bn more on AWS over eight years, from 2026','https://www.geekwire.com/2026/amazon-invests-50b-in-openai-deepens-aws-partnership-with-expanded-100b-cloud-deal/'],
 ['Tom\u2019s Hardware — CoreWeave and OpenAI, September 2025','$22.4bn in all','https://www.tomshardware.com/tech-industry/coreweave-deal-with-openai-now-worth-usd22-4-billion-another-usd6-4-billion-of-ai-data-center-capacity-added'],
 ['CoreWeave — Expanded agreement with Meta, April 2026','$21bn through 2032','https://investors.coreweave.com/news/news-details/2026/CoreWeave-and-Meta-Announce-21-Billion-Expanded-AI-Infrastructure-Agreement/default.aspx'],
 ['DCD — Nebius and Meta, 2026','Up to $27bn over five years, 2026','https://www.datacenterdynamics.com/en/news/nebius-secures-up-to-27bn-ai-infrastructure-contract-from-meta/'],
 ['Bloomberg — Meta and Google Cloud, August 2025','At least $10bn over six years, from 2025','https://www.bloomberg.com/news/articles/2025-08-22/meta-signs-10-billion-google-cloud-computing-deal-amid-ai-race'],
 ['Bloomberg Law — Microsoft\u2019s specialist-cloud deals, 2025','Past $60bn in all, as of 2025','https://news.bloomberglaw.com/artificial-intelligence/microsoft-neocloud-deals-cross-60-billion-in-ai-spending-frenzy'],
 ['TechCrunch — Nscale and Microsoft, October 2025','About 200,000 GB300s','https://techcrunch.com/2025/10/15/nscale-inks-massive-ai-infrastructure-deal-with-microsoft/'],
 ['Sherwood — Nebius and Microsoft, September 2025','$17.4bn over five years, from 2025','https://sherwood.news/markets/coreweave-soars-as-microsofts-deal-with-nebius-shows-unrelenting-demand-for/'],
 ['Converge Digest — IREN and Microsoft, November 2025','$9.7bn over five years, from 2025','https://convergedigest.com/the-neocloud-spending-surge/'],
 ['SpaceX — Form S-1, filed 20 May 2026','Colossus at gigawatt scale and 400 MW more in the next phase; compute satellites from as early as 2028, and a goal of 100 GW a year in orbit','https://www.sec.gov/Archives/edgar/data/1181412/000162828026036936/spaceexplorationtechnologi.htm'],
 ['Investing.com — Morgan Stanley on SpaceX, August 2026','The 10 GW internal target for 2027','https://www.investing.com/news/stock-market-news/morgan-stanley-sees-spacex-100b-louisiana-site-as-unpriced-orbital-ai-catalyst-4881283'],
 ['Epoch AI — Global AI computing capacity','Growth of world AI compute since 2022, January 2026','https://epoch.ai/data-insights/ai-chip-production'],
 ['Epoch AI — AI in 2030','600 million H100-equivalents by 2030 on current trends','https://epoch.ai/files/AI_2030.pdf'],
 ['TechTimes — Anthropic\u2019s compute commitments','$900.9bn in the amended prospectus, November 2026','https://www.techtimes.com/articles/330782/20261116/anthropic-compute-commitments-hit-9009-billion-spacex-can-cancel-deal-worth-1205-billion.htm'],
 ['Anthropic — Up to 5 GW with Amazon, 2026','Trainium capacity, April 2026','https://www.anthropic.com/news/anthropic-amazon-compute'],
 ['Tom\u2019s Hardware — Amazon invests $50bn in OpenAI, 2026','About 2 GW of Trainium, February 2026','https://www.tomshardware.com/tech-industry/amazon-invests-50-billion-in-openai'],
 ['CNBC — Meta to use 6 GW of AMD GPUs, 2026','The AMD and NVIDIA orders, February 2026','https://www.cnbc.com/2026/02/24/meta-to-use-6gw-of-amd-gpus-days-after-expanded-nvidia-ai-chip-deal.html'],
 ['The Star (Reuters) — SpaceX signs cloud deal with Google','SpaceX capacity for Google and Anthropic, June 2026','https://www.thestar.com.my/tech/tech-news/2026/06/06/spacex-signs-cloud-deal-with-google'],
 ['SiliconANGLE — OpenAI\u2019s compute tripled to 1.9 GW in 2025','OpenAI\u2019s CFO on compute by year, January 2026','https://siliconangle.com/2026/01/19/openai-reveals-data-center-capacity-tripled-1-9gw-2025/'],
 ['Android Headlines — OpenAI\u2019s 30 GW goal for 2030','OpenAI\u2019s 2030 compute goal, April 2026','https://www.androidheadlines.com/2026/04/openai-30gw-compute-power-2030-goal.html'],
 ['MLQ — Big Tech\u2019s 2026 capex range','Alphabet, Meta, Amazon and Microsoft guidance, August 2026','https://mlq.ai/news/big-techs-2026-capex-range-reaches-720-billion-to-745-billion/'],
 ['The Motley Fool — Amazon Q3 2026 call','Amazon\u2019s $220bn and its capacity plans, October 2026','https://www.fool.com/earnings/call-transcripts/2026/10/30/amazon-amzn-q3-2026-earnings-call-transcript/'],
 ['The Register — AWS to double capacity by 2027','3.9 GW added, and the doubling target, February 2026','https://www.theregister.com/off-prem/2026/02/06/aws-to-spend-200-billion-to-double-capacity-by-end-of-2027/4524861'],
 ['Microsoft — Q1 fiscal 2027 results','Microsoft\u2019s results and guidance, October 2026','https://www.sec.gov/Archives/edgar/data/0000789019/000119312526436122/msft-ex99_1.htm'],
 ['The Silicon Review — Microsoft\u2019s 38 GW plan for 2032','The 2032 capacity plan as reported, September 2026','https://thesiliconreview.com/2026/09/microsoft-data-center-expansion-38-gigawatts-demand'],
 ['TechCrunch — Meta Compute','Zuckerberg\u2019s gigawatt goal, January 2026','https://techcrunch.com/2026/01/12/mark-zuckerberg-says-meta-is-launching-its-own-ai-infrastructure-initiative'],
 ['Engineering at Meta — Inside Prometheus','Prometheus\u2019s first phase, October 2026','https://engineering.fb.com/2026/10/19/data-center-engineering/inside-prometheus-meta-gigawatt-scale-supercluster/'],
 ['DCD — Meta and Blue Owl\u2019s Hyperion joint venture','The $27bn Hyperion financing, October 2025','https://www.datacenterdynamics.com/en/news/meta-forms-27-billion-joint-venture-with-blue-owl-to-fund-gigawatt-scale-ai-data-center-campus-in-louisiana/'],
 ['PBS — FCC approves a million SpaceX compute satellites','The Starmind licence, November 2026','https://www.pbs.org/newshour/nation/fcc-says-spacex-can-deploy-1-million-satellites-for-data-centers-in-space-scientists-are-skeptical'],
 ['Futu News — Morgan Stanley\u2019s 2027 space outlook','The SpaceX compute projection','https://news.futunn.com/en/post/1007789429/morgan-stanley-s-2027-commercial-space-outlook-spacex-reshapes-the'],
 ['OpenAI — NVIDIA partnership','The 10 GW letter of intent, September 2025','https://openai.com/index/openai-nvidia-systems-partnership/'],
 ['OpenAI — AMD partnership','The 6 GW Instinct agreement, October 2025','https://openai.com/index/openai-amd-strategic-partnership/'],
 ['OpenAI — Broadcom collaboration','The 10 GW accelerator programme, October 2025','https://openai.com/index/openai-and-broadcom-announce-strategic-collaboration/'],
 ['OpenAI — Cerebras partnership','The 750 MW agreement, January 2026','https://openai.com/index/cerebras-partnership/'],
 ['Anthropic — Google Cloud TPUs','Up to a million TPUs, October 2025','https://www.anthropic.com/news/expanding-our-use-of-google-cloud-tpus-and-services'],
 ['Anthropic — Microsoft and NVIDIA','$30bn of Azure, up to 1 GW, November 2025','https://www.anthropic.com/news/microsoft-nvidia-anthropic-announce-strategic-partnerships'],
 ['DCD — Anthropic\u2019s $50bn with Fluidstack, 2025','Its own US data centres, November 2025','https://www.datacenterdynamics.com/en/news/anthropic-plans-50bn-us-data-center-spend-starting-with-fluidstack-sites-in-texas-and-new-york/'],
 ['Anthropic — Google and Broadcom compute deal','Multiple gigawatts of TPUs from 2027, April 2026','https://www.anthropic.com/news/google-broadcom-partnership-compute'],
 ['Tom\u2019s Hardware — Broadcom expands the Anthropic deal','About 3.5 GW of it through Broadcom from 2027, from Broadcom\u2019s filing, April 2026','https://www.tomshardware.com/tech-industry/broadcom-expands-anthropic-deal-to-3-5gw-of-google-tpu-capacity-from-2027'],
 ['Meta — Third quarter 2026 results','2026 capital spending of $135–145bn, narrowed from $130–145bn, October 2026','https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx'],
 ['Redmond — Microsoft\u2019s first quarter of fiscal 2027','About $170bn of capital spending in calendar 2026, October 2026','https://redmondmag.com/articles/2026/10/30/microsoft-revenue-jumps-as-azure-and-ai-demand--fuel-growth.aspx'],
 ['The Motley Fool — SpaceX Q3 2026 call','1.7 GW at the end of September, 2.5\u20133 GW by year end, 10 GW more in 2027; $19.6bn of capex in the quarter and $35\u201340bn guided for the fourth, October 2026','https://www.fool.com/earnings/call-transcripts/2026/10/20/spacex-spcx-q3-2026-earnings-call-transcript/'],
 ['The Motley Fool — SpaceX\u2019s second quarter','$18.4bn of capex in the quarter, $15.8bn of it on AI, September 2026','https://www.fool.com/investing/2026/09/04/spacex-spent-184-billion-in-a-single-quarter-158-b/'],
 ['Moomoo — Morgan Stanley on SpaceX\u2019s orbital compute','0.16 GW in orbit in 2028, 2.7 GW in 2030, 21.2 GW in 2032 and 364 GW in 2040, as reported','https://www.moomoo.com/community/feed/market-take-spacex-s-1-million-satellites-ai-s-next-117680266477574'],
 ['Tom\u2019s Hardware — Huawei\u2019s Ascend roadmap','Ascend 950 to 970 and the Atlas SuperPoD','https://www.tomshardware.com/tech-industry/artificial-intelligence/huawei-ascend-npu-roadmap-examined-company-targets-4-zettaflops-fp4-performance-by-2028-amid-manufacturing-constraints']],
srcnote:'The custom silicon report of December 2026 suggested which players, comparisons and deals to follow; section 7 checks its figures against these sources. Epoch AI\u2019s data is used under its Creative Commons Attribution licence.'
};

/* Every layer in real pictures, in the order of its value chain: branches (b) and
   stages (t) carry the names CHAIN gives them. Rows of pictures (rows), sometimes
   text cards (why), a table (tbl) or, on layer 4, the comparisons of ACCEL (acc).
   Where each picture comes from, and its licence, is in brand/README.md. */
const REAL={
tab:'In the real world',open:'Open the picture',srch:'Sources',
1:{d:'What layer 1 looks like when you stand in front of it, from the fuel in the ground to the last centimetre before a chip. A campus is only as fast as its electricity. Some of what is shown feeds AI sites, some is under contract to their owners, and some is the same equipment at work elsewhere.',s:[
  {b:'Energy resource and grid',g:[
    {t:'Resource and fuel supply',d:'Power starts with something to burn, split or catch: gas, uranium, sun, wind or falling water.',rows:[
      {t:'Fuel out of the ground',c:2,p:[
        {s:'assets/images/world/1-fuel-uranium.jpg',h:'Yellowcake',x:'Uranium ore, processed into the concentrate that nuclear fuel starts from',cr:'<a href="https://commons.wikimedia.org/wiki/File:Yellowcake_(03010301).jpg" target="_blank" rel="noopener noreferrer">IAEA Imagebank</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0" target="_blank" rel="noopener noreferrer">CC BY-SA 2.0</a>, resized'},
        {s:'assets/images/world/1-lng.jpg',h:'Natural gas, ready to ship',x:'Sabine Pass, Louisiana. Rows of fans cool the gas until it turns liquid, and the white tanks behind store it for the ships',cr:'Cheniere'},
        {s:'assets/images/world/1-enrich.jpg',h:'Gas centrifuges',x:'A cascade that enriched uranium at the plant in Piketon, Ohio, photographed in 1984',cr:'<a href="https://commons.wikimedia.org/wiki/File:Gas_centrifuge_cascade.jpg" target="_blank" rel="noopener noreferrer">U.S. Department of Energy</a>, public domain, resized'},
        {s:'assets/images/world/1-pellet.jpg',h:'A fuel pellet',x:'Uranium pressed into a pellet the size of a fingertip. Reactors burn millions of them, stacked in rods',cr:'<a href="https://commons.wikimedia.org/wiki/File:Fuel_Pellet.jpg" target="_blank" rel="noopener noreferrer">NRC</a>, public domain, resized'}]}]},
    {t:'Generation',d:'Each source has its own speed. Solar and gas engines arrive in months; a reactor takes a decade, so buyers sign up plants that already exist.',rows:[
      {t:'Sun, wind and water',d:'A solar field can be built faster than a power station, so some new campuses go up right next to one.',c:2,p:[
        {s:'assets/images/power/google-quantum-solar.jpg',h:'Google’s solar farm',x:'Quantum, a solar and battery project in Haskell County, Texas, built directly beside a Google data centre campus',cr:'Intersect',f:'2/1'},
        {s:'assets/images/world/1-vestas.jpg',h:'A wind turbine at sea',x:'A Vestas offshore turbine. The box behind the blades holds the generator and has a landing deck for helicopters on its roof',cr:'Vestas'},
        {s:'assets/images/world/1-hoover.jpg',h:'Hoover Dam',x:'Looking down the face of the dam, on the Colorado River between Nevada and Arizona. The two long buildings at the bottom hold the generators',cr:'U.S. Bureau of Reclamation'}]},
      {t:'Gas turbines on site',d:'When the grid cannot connect a campus soon enough, the builder brings its own power plant.',c:2,p:[
        {s:'assets/images/power/abilene-gas-turbines.jpg',h:'OpenAI',x:'A row of gas turbines at the Stargate campus in Abilene, Texas, each with its own exhaust stack',cr:'Crusoe, via GE Vernova'},
        {s:'assets/images/power/gas-turbine-rows.jpg',h:'GE Vernova',x:'Rows of mobile gas turbines, each built on trailers, at a reserve power plant in Birr, Switzerland',cr:'GE Vernova'},
        {s:'assets/images/power/gas-turbine-package.jpg',h:'GE',x:'A complete gas turbine power unit seen from the side: air filters on the right, exhaust stack in the middle, generator on the left. Computer image',cr:'GE'},
        {s:'assets/images/power/gas-turbine-cutaway.jpg',h:'Inside a gas turbine',x:'A large gas turbine cut open. Air enters at the front left, the long set of blades squeezes it, fuel burns in the ring of cans, and the hot gas spins the last blades. Computer image',cr:'source not confirmed'}]},
      {t:'Fuel cells',d:'Fuel cells turn natural gas into electricity without burning it. They come as boxes that can be set out in rows, as many as the site needs.',c:2,p:[
        {s:'assets/images/power/bloom-korea.jpg',h:'Bloom Energy',x:'A field of Bloom Energy fuel cells in South Korea',cr:'Bloom Energy'},
        {s:'assets/images/power/bloom-row.jpg',h:'Bloom Energy',x:'A row of Bloom Energy fuel cells up close, at an office site',cr:'Bloom Energy'}]},
      {t:'Nuclear plants',d:'Reactors run day and night, which suits a data centre. The big buyers are signing up plants that already exist.',c:2,p:[
        {s:'assets/images/power/susquehanna-campus.jpg',h:'Amazon (AWS)',x:'The data centre campus, front left, beside the Susquehanna nuclear plant in Pennsylvania. Amazon bought the campus in 2024',cr:'via Measured AI',f:'16/9'},
        {s:'assets/images/power/crane-nuclear.jpg',h:'Microsoft',x:'The Crane plant in Pennsylvania, formerly Three Mile Island Unit 1, being restarted under a contract with Microsoft',cr:'Constellation'},
        {s:'assets/images/world/1-vogtle-ring.jpg',h:'A reactor under construction',x:'A steel ring of the containment vessel is lifted into place at Vogtle Unit 4, Georgia',cr:'Bechtel'}]},
      {t:'Inside a nuclear plant',d:'Splitting uranium heats water. The steam spins a turbine, and the turbine spins the generator.',c:2,p:[
        {s:'assets/images/world/1-reactor.jpg',h:'Looking into the reactor',x:'The last fuel assembly goes into the reactor of Vogtle Unit 3, Georgia, in October 2022. Each square is the top of one assembly. The water shields the people above from radiation',cr:'<a href="https://vogtlegallery.georgiapower.com/" target="_blank" rel="noopener noreferrer">Georgia Power</a>',f:'16/9'},
        {s:'assets/images/world/1-turbine-hall.jpg',h:'The turbine hall',x:'The steam turbine and generator of Vogtle Unit 3. The person on the left shows the scale',cr:'<a href="https://vogtlegallery.georgiapower.com/" target="_blank" rel="noopener noreferrer">Georgia Power</a>'},
        {s:'assets/images/world/1-arabelle.jpg',h:'The blades of a steam turbine',x:'An Arabelle rotor, made for nuclear plants. The steam pushes on every row of blades, and the rows get longer as it expands',cr:'GE'}]}]},
    {t:'Storage and firming',d:'Training runs make a campus’s power use jump up and down in seconds. Batteries smooth that out, and carry solar power into the evening.',rows:[
      {t:'Battery fields',c:2,p:[
        {s:'assets/images/power/megapack-field.jpg',h:'Tesla',x:'A field of Megapacks at a grid storage project. xAI uses Megapacks to steady the power at Colossus in Memphis',cr:'Tesla'},
        {s:'assets/images/power/megapack-solar.jpg',h:'Tesla',x:'Megapacks next to the solar field that charges them',cr:'Tesla'}]}]},
    {t:'Transmission',d:'High voltage carries bulk power over long distances with little loss. New lines take years of permits before the first pylon stands.',rows:[
      {t:'Across the country',c:2,p:[
        {s:'assets/images/world/1-lines.jpg',h:'High-voltage lines',x:'Crossing the fields east of Mannheim, Germany',cr:'<a href="https://commons.wikimedia.org/wiki/File:Stromtrasse_bei_Mannheim-Seckenheim.jpg" target="_blank" rel="noopener noreferrer">Hubert Berberich (HubiB)</a>, <a href="https://creativecommons.org/licenses/by/3.0" target="_blank" rel="noopener noreferrer">CC BY 3.0</a>, resized'},
        {s:'assets/images/world/1-hvdc.jpg',h:'A direct-current converter hall',x:'Thyristor valves at Haywards, New Zealand, where the link between the two islands joins the ordinary grid',cr:'<a href="https://commons.wikimedia.org/wiki/File:Pole_2_Thyristor_Valve.jpg" target="_blank" rel="noopener noreferrer">Marshelec</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'}]}]},
    {t:'Distribution',d:'Closer to the user the voltage comes down and the lines get smaller. This is the part of the grid most people see.',rows:[
      {t:'The last kilometres',c:2,p:[
        {s:'assets/images/world/1-dc-transformer.jpg',h:'A data centre’s own transformers',x:'The substation built for the second phase of a data centre in Abilene, Texas. The transformers stand left and centre, below the steel frames that carry the lines in',cr:'Mortenson',f:'3/1'}]}]}]},
  {b:'Electrical equipment',g:[
    {t:'Transformers, switchgear and cable',d:'Power arrives at very high voltage and has to be stepped down before any chip can use it. The transformers that do it are among the hardest parts to get.',rows:[
      {t:'Where voltage changes',c:2,p:[
        {s:'assets/images/power/zaya-transformer.jpg',h:'Austrian Power Grid',x:'A transformer of about 300 tonnes arrives at the Zaya substation in Austria (July 2024). Behind it, installed units stand between concrete fire walls',cr:'APG'},
        {s:'assets/images/power/transformer-closeup.jpg',h:'A large transformer up close',x:'The three tall insulators carry the high-voltage lines in, and the ribbed panels on the right cool the oil inside',cr:'source not confirmed'},
        {s:'assets/images/world/1-xfmr-factory.jpg',h:'What is inside the tank',x:'A power transformer lifted out of its grey tank for scrapping: three columns of windings around a steel core',cr:'<a href="https://commons.wikimedia.org/wiki/File:Leistungstrafo_Wicklungen.jpg" target="_blank" rel="noopener noreferrer">Faruku</a>, public domain, resized'},
        {s:'assets/images/world/1-gis.jpg',h:'Circuit breakers',x:'Gas-filled breakers in a high-voltage switchyard. They cut a fault in a fraction of a second',cr:'<a href="https://commons.wikimedia.org/wiki/File:GIS_420kV.jpg" target="_blank" rel="noopener noreferrer">Dingy</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'}]}]},
    {t:'Utility substation',d:'The point where the grid ends and the campus begins.',rows:[
      {t:'Next to the data halls',c:2,p:[
        {s:'assets/images/power/substation-illustration.jpg',h:'Data centre substation',x:'How it fits together: transformers and switchgear in front, the data halls right behind. Computer image',cr:'source not confirmed'},
        {s:'assets/images/world/1-dc-substation.jpg',h:'Abilene, Texas',x:'The substation of a data centre from the air: two transformers at the back, and the bars that collect their power in front',cr:'Mortenson'}]}]},
    {t:'On-site medium-voltage distribution',d:'Inside the fence, cabinets of switches split the power and cut off a fault before it spreads.',rows:[
      {t:'Switch rooms',c:2,p:[
        {s:'assets/images/world/1-switchgear.jpg',h:'Medium-voltage switchgear',x:'A family of Schneider Electric cabinets. Each one switches a circuit and cuts it off when something goes wrong. Computer image',cr:'Schneider Electric'}]}]},
    {t:'UPS and backup',d:'If the power fails, batteries carry the load for a few minutes while the generators start.',rows:[
      {t:'When the grid fails',c:2,p:[
        {s:'assets/images/power/backup-generators.jpg',h:'Mesa, Arizona',x:'Rows of backup generators beside a data centre, with their electrical gear',cr:'<a href="https://commons.wikimedia.org/wiki/File:Data_center_backup_generators.jpg">Rsparks3</a>, CC0'}]}]},
    {t:'Rack power',d:'Power reaches the servers through strips and bars at the back of the rack.',rows:[
      {t:'At the rack',c:2,p:[
        {s:'assets/images/world/1-busbar.jpg',h:'The back of an AI rack',x:'A LITEON rack for NVIDIA’s GB200 NVL72, shown in 2024. The upright bar in the middle feeds power to every server, between the hoses of the cooling water',cr:'<a href="https://www.servethehome.com/liteon-shows-nvidia-gb200-nvl72-rack-at-ocp-summit-2024/" target="_blank" rel="noopener noreferrer">ServeTheHome</a>'}]}]},
    {t:'Board and chip power conversion',d:'The last step happens beside the chip: small converters bring the voltage down to about one volt, at hundreds of amperes.',rows:[
      {t:'On the board',c:2,p:[
        {s:'assets/images/world/1-power-module.jpg',h:'Power modules for AI chips',x:'Infineon OptiMOS modules, made to sit right at the processor and feed it. Shown here in front of server racks. Computer image',cr:'Infineon, via Electronic Design'}]}]}]},
  {b:'Thermal',g:[
    {t:'Heat capture at chip and server',d:'Almost all the electricity a chip uses turns into heat. Air can no longer carry it away from the newest chips, so liquid runs right over them.',rows:[
      {t:'Liquid on the chip',c:2,p:[
        {s:'assets/images/world/1-blackwell-tray.jpg',h:'A liquid-cooled AI server',x:'An NVIDIA Blackwell compute tray from above. The copper blocks sit on the chips, and the black hoses bring cold water in and take warm water out',cr:'NVIDIA',f:'16/9'},
        {s:'assets/images/world/1-microchannels.jpg',h:'Cooling inside the chip',x:'A Microsoft test chip with channels cut into its back, so the liquid runs through the silicon itself',cr:'Dan DeLong for Microsoft'},
        {s:'assets/images/world/1-colossus-hoses.jpg',h:'Behind the servers at xAI',x:'Liquid-cooled servers at Colossus in Memphis. The thick black hoses carry the water, the thin blue and green cables the data',cr:'<a href="https://www.servethehome.com/inside-100000-nvidia-gpu-xai-colossus-cluster-supermicro-helped-build-for-elon-musk/" target="_blank" rel="noopener noreferrer">ServeTheHome</a>'}]}]},
    {t:'Facility loop',d:'Chilled water travels through the building in large pipes, and warm water comes back.',rows:[
      {t:'Pipes and chillers',c:2,p:[
        {s:'assets/images/world/1-york-chiller.jpg',h:'An air-cooled chiller for data centres',x:'The YORK YDAM from Johnson Controls. It makes cold water and gives the heat to the air through the fans on top. Computer image',cr:'Johnson Controls',f:'16/9'},
        {s:'assets/images/world/1-colossus-pipes.jpg',h:'The water mains of a data hall',x:'Pipes at xAI’s Colossus in Memphis carry cold water in and warm water out',cr:'<a href="https://www.servethehome.com/inside-100000-nvidia-gpu-xai-colossus-cluster-supermicro-helped-build-for-elon-musk/" target="_blank" rel="noopener noreferrer">ServeTheHome</a>'},
        {s:'assets/images/world/1-colossus-cdu.jpg',h:'The pump at the foot of the rack',x:'A coolant distribution unit at Colossus. It pushes liquid through the servers above and hands their heat to the water of the building',cr:'<a href="https://www.servethehome.com/inside-100000-nvidia-gpu-xai-colossus-cluster-supermicro-helped-build-for-elon-musk/" target="_blank" rel="noopener noreferrer">ServeTheHome</a>'}]}]},
    {t:'Heat rejection or reuse',d:'In the end the heat leaves through the roof or the yard, or warms homes nearby.',rows:[
      {t:'Out into the air',c:2,p:[
        {s:'assets/images/world/1-fairwater.jpg',h:'Microsoft Fairwater, Wisconsin',x:'The long rows of fans on both sides of the data centre cool the water that comes back from the chips. The same water goes round again',cr:'Microsoft',f:'16/9'},
        {s:'assets/images/world/1-fairwater-fans.jpg',h:'The fans from above',x:'Part of the cooling plant at Fairwater, with the pipes that connect it to the halls',cr:'Microsoft'},
        {s:'assets/images/world/1-dalles-steam.jpg',h:'Google, The Dalles, Oregon',x:'Vapour rises from the cooling towers of the data centre at dusk',cr:'Google'}]}]}]},
  {b:'Energy inside the machine',g:[
    {t:'Energy source or charger',d:'Cars and robots carry their power with them and have to come back for more.',rows:[
      {t:'Refilling the machine',c:2,p:[
        {s:'assets/images/world/1-supercharger.jpg',h:'Tesla Superchargers',x:'Cars charging at a row of the newest posts',cr:'Tesla',f:'16/9'},
        {s:'assets/images/world/1-lost-hills.jpg',h:'Lost Hills, California',x:'A Supercharger station under roofs of solar panels',cr:'Tesla, via Electrek'},
        {s:'assets/images/world/1-lost-hills-solar.jpg',h:'The same station from the air',x:'Its own solar field stands beside the chargers, at the top right',cr:'Tesla, via CleanTechnica'}]}]},
    {t:'Power electronics',d:'An inverter turns the battery’s direct current into the current a motor needs, thousands of times a second.',rows:[
      {t:'Between battery and motor',c:2,p:[
        {s:'assets/images/world/1-tesla-inverter.jpg',h:'The inverter of a Tesla Model 3',x:'The black blocks in two rows are the switches, made of silicon carbide. The copper bars carry the current',cr:'<a href="https://www.automoto.it/news/auto-del-futuro-andranno-tutte-col-sic-il-quasi-diamante-scoperto-per-caso.html" target="_blank" rel="noopener noreferrer">via Automoto.it</a>'},
        {s:'assets/images/world/1-tesla-drive.jpg',h:'Where it sits in the car',x:'The rear axle of a Model 3. Motor, gears and inverter share one housing, and the orange cables bring power from the battery',cr:'<a href="https://electrek.co/2018/07/26/tesla-model-3-teardown-electric-powertrain/" target="_blank" rel="noopener noreferrer">via Electrek</a>'}]}]}]}]},
2:{d:'Before there is a chip, a cable or a motor, there is a hole in the ground. These pictures follow a material from the rock to the finished part, and then to where it is used.',s:[
  {b:'Resource to qualified material',g:[
    {t:'Exploration and resource definition',d:'A mine starts as a guess, tested by drilling.',rows:[
      {t:'Reading the rock',c:2,p:[
        {s:'assets/images/world/2-drillcore.jpg',h:'Drill core',x:'Rock cut out of the ground in long cylinders and boxed in order of depth. This is how a deposit is measured',cr:'<a href="https://commons.wikimedia.org/wiki/File:Diamond_Core.jpeg" target="_blank" rel="noopener noreferrer">Blastcube</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'}]}]},
    {t:'Extraction and recovery',d:'Rock is blasted and carried out of open pits, or salty water is pumped up and left to dry in the sun.',rows:[
      {t:'Out of the ground',c:2,p:[
        {s:'assets/images/world/2-copperpit.jpg',h:'Bingham Canyon, Utah',x:'One of the largest open pits in the world, from the air in 2018. It is mined mainly for copper',cr:'<a href="https://commons.wikimedia.org/wiki/File:Bingham_Canyon_Mine,_2018.jpg" target="_blank" rel="noopener noreferrer">Eric.Prado</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'},
        {s:'assets/images/world/2-haul.jpg',h:'A haul truck',x:'At the Chuquicamata copper mine in Chile, in 2016',cr:'<a href="https://commons.wikimedia.org/wiki/File:Mina_de_Chuquicamata,_Calama,_Chile,_2016-02-01,_DD_115.JPG" target="_blank" rel="noopener noreferrer">Diego Delso</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'},
        {s:'assets/images/world/2-rareearth.jpg',h:'Mountain Pass, California',x:'The rare-earth mine and processing plant of MP Materials, in 2022',cr:'<a href="https://commons.wikimedia.org/wiki/File:Mountain_Pass_Rare_Earth_Mine_%26_Processing_Facility.jpg" target="_blank" rel="noopener noreferrer">Tmy350</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'},
        {s:'assets/images/world/2-lithium.jpg',h:'Lithium from brine',x:'Evaporation ponds in the Salar de Uyuni, Bolivia, seen from space in January 2023',cr:'<a href="https://commons.wikimedia.org/wiki/File:Lithium_brine_extraction_in_the_Salar_de_Uyuni_salt_flat,_Potos%C3%AD,_Bolivia_-_3_January_2023_(52616752619).jpg" target="_blank" rel="noopener noreferrer">Pierre Markuse, contains modified Copernicus Sentinel data 2023</a>, <a href="https://creativecommons.org/licenses/by/2.0" target="_blank" rel="noopener noreferrer">CC BY 2.0</a>, resized'}]}]},
    {t:'Beneficiation and concentration',d:'Most of the rock is waste. The first plant beside the mine keeps the small part that holds the metal.',rows:[
      {t:'Leaving the waste behind',c:2,p:[
        {s:'assets/images/world/2-flotation.jpg',h:'Copper in the foam',x:'Copper minerals cling to bubbles and float off the waste rock, at Prominent Hill in South Australia',cr:'<a href="https://commons.wikimedia.org/wiki/File:Prominenthill-flotation.jpg" target="_blank" rel="noopener noreferrer">Geomartin</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'}]}]},
    {t:'Refining and separation',d:'This is the step that few countries still do, and where the control of many materials really sits.',rows:[
      {t:'Heat, acid and electricity',c:2,p:[
        {s:'assets/images/world/2-smelter.jpg',h:'A copper smelter',x:'Karabash in Russia, in 2007. The town is known for the pollution that the smelter caused',cr:'<a href="https://commons.wikimedia.org/wiki/File:Karabash_copper_smelter.jpg" target="_blank" rel="noopener noreferrer">andrijbulba</a>, <a href="https://creativecommons.org/licenses/by/2.0" target="_blank" rel="noopener noreferrer">CC BY 2.0</a>, resized'},
        {s:'assets/images/world/2-anode.jpg',h:'Copper anodes',x:'Copper after fire refining and casting. The last impurities come out in an electrolytic bath',cr:'<a href="https://commons.wikimedia.org/wiki/File:CopperAnodeRejects.jpg" target="_blank" rel="noopener noreferrer">PennyBrowns23651</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'},
        {s:'assets/images/world/2-potline.jpg',h:'An aluminium potline',x:'Rows of electric cells at Saint-Jean-de-Maurienne, France. Aluminium is made with electricity more than with heat',cr:'<a href="https://commons.wikimedia.org/wiki/File:S%C3%A9rie_de_cuves_d%27%C3%A9lectrolyse.jpg" target="_blank" rel="noopener noreferrer">CHABERT Louis</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'},
        {s:'assets/images/world/2-oxides.jpg',h:'Rare-earth oxides',x:'Six of the separated elements: praseodymium, cerium, lanthanum, neodymium, samarium and gadolinium',cr:'<a href="https://commons.wikimedia.org/wiki/File:Rareearthoxides.jpg" target="_blank" rel="noopener noreferrer">Peggy Greb, US department of agriculture</a>, public domain, resized'}]}]},
    {t:'High-purity processing',d:'Chips need metals with almost nothing else in them.',rows:[
      {t:'A metal for chips',c:2,p:[
        {s:'assets/images/world/2-gallium.jpg',h:'Gallium',x:'A broken bar of the metal behind gallium nitride and gallium arsenide chips',cr:'<a href="https://commons.wikimedia.org/wiki/File:Gallium_bar_cracked_open_to_show_crystal_structure_with_scale_1.png" target="_blank" rel="noopener noreferrer">Arònel123</a>, <a href="https://creativecommons.org/licenses/by/4.0" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>, resized'}]}]},
    {t:'Usable product form',d:'The pure material is cast, rolled or pressed into shapes that a factory can buy.',rows:[
      {t:'Ready for the factory',c:2,p:[
        {s:'assets/images/world/2-billets.jpg',h:'Aluminium billets',x:'Round blanks, ready to be pressed into profiles',cr:'<a href="https://commons.wikimedia.org/wiki/File:Al_extrusion_blanks.jpg" target="_blank" rel="noopener noreferrer">Swoolverton</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'},
        {s:'assets/images/world/2-magnets.jpg',h:'A neodymium magnet',x:'An alloy of neodymium, iron and boron, plated with nickel so that it does not rust',cr:'<a href="https://commons.wikimedia.org/wiki/File:Big_neodymium_magnet.jpg" target="_blank" rel="noopener noreferrer">Saimon (Researcher)</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'}]}]},
    {t:'Customer and process qualification',d:'A buyer tests every batch before it goes near a product, and does not change supplier easily.',rows:[
      {t:'In the laboratory',c:2,p:[
        {s:'assets/images/world/2-assay.jpg',h:'Measuring purity',x:'A spectrometer that finds traces of metal by the light they absorb in a flame',cr:'<a href="https://commons.wikimedia.org/wiki/File:FlammenAAS.jpg" target="_blank" rel="noopener noreferrer">Talos at German Wikipedia</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'}]}]},
    {t:'Recycling and recovery',d:'Old machines are a mine of their own, but collecting them is the hard part.',rows:[
      {t:'What comes back',c:2,p:[
        {s:'assets/images/world/2-recycle.jpg',h:'Electronic waste',x:'Boards and cases at Agbogbloshie, Ghana, in 2018. Much of the world’s waste ends up in places like this',cr:'<a href="https://commons.wikimedia.org/wiki/File:Electronic_waste_at_Agbogbloshie,_Ghana.jpg" target="_blank" rel="noopener noreferrer">Muntaka Chasant</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'},
        {s:'assets/images/world/2-cpus.jpg',h:'Old processors',x:'Waiting to be recycled. The gold and copper in them can be used again',cr:'<a href="https://commons.wikimedia.org/wiki/File:RetiredCPUs.jpg" target="_blank" rel="noopener noreferrer">Ondřej Martin Mach</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'}]}]}]},
  {b:'Where the material ends up',g:[
    {t:'Energy and grid materials',d:'Copper and aluminium carry the electricity.',rows:[
      {t:'Cable',c:2,p:[
        {s:'assets/images/world/2-cable.jpg',h:'High-voltage cable',x:'Two cables cut open: a copper core and a thick wall of insulation around it',cr:'<a href="https://commons.wikimedia.org/wiki/File:Hochspannungskabel_110kV_400kV.JPG" target="_blank" rel="noopener noreferrer">Wdwd</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'}]}]},
    {t:'Construction and cooling materials',d:'Steel and concrete hold up every hall.',rows:[
      {t:'Steel',c:2,p:[
        {s:'assets/images/world/2-steel.jpg',h:'An electric steel furnace',x:'White-hot steel poured in Brackenridge, Pennsylvania, around 1941. The process is the same today',cr:'<a href="https://commons.wikimedia.org/wiki/File:White-hot_steel_pours_like_water_from_a_35-ton_electric_furnace,_Allegheny_Ludlum_Steel_cropped_high_contrast.jpg" target="_blank" rel="noopener noreferrer">Alfred T. Palmer</a>, public domain, resized'}]}]},
    {t:'Battery and power-electronics materials',d:'Lithium, graphite and a few other elements store the energy.',rows:[
      {t:'Inside the battery',c:2,p:[
        {s:'assets/images/world/2-graphite.jpg',h:'Graphite crystals',x:'From Baffin Island, Canada. Graphite is the negative side of almost every lithium battery',cr:'<a href="https://commons.wikimedia.org/wiki/File:Kimmirut_Graphite.jpg" target="_blank" rel="noopener noreferrer">Mike Beauregard</a>, <a href="https://creativecommons.org/licenses/by/2.0" target="_blank" rel="noopener noreferrer">CC BY 2.0</a>, resized'}]}]},
    {t:'Robot structure, joint and sensor materials',d:'A strong small magnet makes a strong small motor.',rows:[
      {t:'Magnets in use',c:2,p:[
        {s:'assets/images/world/2-diskmagnets.jpg',h:'Magnets at work',x:'Four neodymium magnets taken out of hard disks',cr:'<a href="https://commons.wikimedia.org/wiki/File:4_Neodymium_magnets_from_hard_disks-6175.jpg" target="_blank" rel="noopener noreferrer">Raimond Spekking</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'}]}]}]}]},
3:{d:'Layer 3 in pictures, from the first drawing to the finished chip. A chip begins as a design on a screen and a bucket of very pure silicon. It ends as the most complicated object that people make in volume. This tab follows it through every step, and stops longest at the machines that print with light. Click any picture to see it full size.',s:[
  {b:'Design',g:[
    {t:'Physical design',d:'Engineers describe what the chip must do, and software turns that into billions of transistors and the wires between them. The result is a drawing, one sheet for every layer.',rows:[
      {t:'From a floor plan to a finished layout',d:'Three stages of one kind of work, shown in OpenROAD, an open-source tool that lays out small processors. The commercial tools from Synopsys, Cadence and Siemens do the same job for chips thousands of times larger.',c:3,p:[
        {s:'assets/images/fab/layout-floorplan.jpg',h:'The floor plan',x:'The area of the chip, filled with rows where the logic will sit and a grid that carries the power',cr:'OpenROAD project, BSD 3-Clause licence'},
        {s:'assets/images/fab/layout-clock.jpg',h:'The clock',x:'The network that delivers one timing signal to every part of the chip at almost the same moment. Each star is one branch',cr:'OpenROAD project, BSD 3-Clause licence'},
        {s:'assets/images/fab/layout-routed.jpg',h:'The wiring',x:'Metal wires join the cells, layer over layer. Each colour is a different layer, and each layer becomes at least one mask',cr:'OpenROAD project, BSD 3-Clause licence'}]}]},
    {t:'Tape-out and masks',d:'The design leaves the computer and becomes a physical object.',rows:[
      {t:'From the layout to the mask',d:'The finished layout is written onto masks, also called reticles: plates that carry the pattern of one layer. A modern chip needs a whole set. From here on the design is a physical object, and a mistake means making a new mask.',c:2,p:[
        {s:'assets/images/fab/masks.jpg',h:'A set of masks',x:'Each plate holds the pattern for one layer, drawn four times larger than it will be printed',cr:'ASML'},
        {s:'assets/images/fab/mask-wafer.jpg',h:'Mask and wafer',x:'The mask on the left, and on the right a wafer where a pattern has been printed again and again',cr:'ASML'}]}]}]},
  {b:'Manufacturing inputs',g:[
    {t:'Wafers, chemicals and gases',d:'Every chip is printed on a wafer, a thin disc cut from one perfect crystal of silicon. Making it is an industry of its own, and it happens long before the fab.',tbl:{h:['Step','What happens','What it takes'],r:[
       ['Purify','Quartz is reduced to silicon, turned into a gas, cleaned, and grown back into solid rods of polysilicon','Electricity, and chemistry that removes almost everything that is not silicon'],
       ['Melt','The polysilicon is melted in a quartz crucible, with a trace of boron or phosphorus to set how it conducts','About 1,420 °C'],
       ['Pull the crystal','A thin seed crystal touches the melt and is drawn up slowly while it turns. The silicon freezes onto it as one single crystal, the ingot','Five to seven days for a 300 mm crystal, which weighs several hundred kilograms'],
       ['Grind and slice','The ingot is ground to an exact diameter, notched to mark its direction, and cut by a wire saw','Slices about 1 mm thick'],
       ['Lap, etch and polish','Saw damage is ground and etched away, then the surface is polished to a mirror','Chemical and mechanical polishing together'],
       ['Grow a top layer','Many wafers get one more thin, perfect layer of silicon, grown from gas','About 1,200 °C'],
       ['Clean and inspect','Each wafer is washed, measured and packed in a sealed box','A clean room, before the wafer has ever seen a fab']]},rows:[
      {t:'From silicon to ingot',c:3,p:[
        {s:'assets/images/fab/polysilicon.jpg',h:'Polysilicon',x:'A rod of very pure silicon made of many small crystals. This is what gets melted',cr:'<a href="https://commons.wikimedia.org/wiki/File:Polycrystalline_silicon_rod.jpg" target="_blank" rel="noopener noreferrer">Warut Roonguthai</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'},
        {s:'assets/images/fab/float-zone.jpg',h:'Molten silicon',x:'A crystal growing by the float-zone method, where only a narrow ring is melted. It gives purer silicon, used mostly for power chips; computer chips use the crucible method',cr:'<a href="https://commons.wikimedia.org/wiki/File:Si-crystal_floatingzone_growing.jpg" target="_blank" rel="noopener noreferrer">Matthias Renner</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, cropped'},
        {s:'assets/images/fab/ingot.jpg',h:'The ingot',x:'One single crystal. The thin neck at the top is where it began, on the seed',cr:'Siltronic'}]},
      {t:'From ingot to wafer',c:3,p:[
        {s:'assets/images/fab/wafers-sliced.jpg',h:'Sliced and polished',x:'Wafers standing in a row, polished until they reflect like mirrors',cr:'Siltronic'},
        {s:'assets/images/fab/wafers-notch.jpg',h:'The notch',x:'A small cut in the edge tells every machine which way the crystal points',cr:'Siltronic'},
        {s:'assets/images/fab/wafer-polished.jpg',h:'Ready to ship',x:'Blank wafers. The chipmaker buys them like this and prints everything else on top',cr:'Siltronic'}]},
      {t:'Where wafers are made',c:3,p:[
        {s:'assets/images/fab/freiberg.jpg',h:'Freiberg, Germany',x:'A Siltronic plant where 300 mm crystals are pulled',cr:'Siltronic'},
        {s:'assets/images/fab/burghausen.jpg',h:'Burghausen, Germany',x:'Siltronic’s site inside a large chemical park',cr:'Siltronic'},
        {s:'assets/images/fab/singapore.jpg',h:'Singapore',x:'Siltronic’s plant in Asia',cr:'Siltronic'}]},
      {t:'Everything that feeds the fab',c:2,p:[
        {s:'assets/images/fab/gas-plant.jpg',h:'Everything that feeds it',x:'A fab needs very pure water, steady power and dozens of gases, all day and all night. Large ones have a plant next door that makes nitrogen from air. Shown: a small Linde plant of this kind',cr:'Linde'},
        {s:'assets/images/world/3-water.jpg',h:'Ultrapure water',x:'A reverse-osmosis tube cut open. Water is pushed through the rolled membrane to take out the salts',cr:'<a href="https://commons.wikimedia.org/wiki/File:Cutaway_of_a_16%22_reverse_osmosis_tube.jpg" target="_blank" rel="noopener noreferrer">Z22</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'}]}]},
    {t:'Lithography and patterning equipment',d:'This is the step that decides how small a chip can be. A machine projects the pattern of the mask onto the wafer with light, and the finest patterns need a machine that only one company in the world can build.',why:[
      ['What the machine does','It works like a slide projector that shrinks. Light passes the mask, picks up its pattern, and is focused onto a wafer coated with a light-sensitive film, the resist. The machine prints one small field, moves, and prints the next, almost a hundred times on every wafer. A chip repeats this for each layer, up to a hundred layers, and each must land on the one below with nanometre precision.'],
      ['Why the light matters','A finer brush paints a finer line. The industry went from 365 nm light to 248, then 193, and then jumped to <b>13.5 nm, extreme ultraviolet or EUV</b>. Air and glass absorb that light, so the whole path runs in a vacuum and uses mirrors in place of lenses. This is why the machine is so hard to build, and why only ASML makes it.'],
      ['The other lever: how wide the lens opens','Resolution also improves when the optics gather light from a wider angle, a number called NA. Putting water between lens and wafer raised it to 1.35 for deep ultraviolet. For EUV it was 0.33, and the newest machines, called <b>High-NA</b>, reach 0.55. They print features 1.7 times smaller in one pass.']],rows:[
      {t:'The EUV machine, opened up',c:2,p:[
        {f:2.36,s:'assets/images/fab/nxe-cutaway.jpg',h:'Inside an EUV scanner',x:'ASML’s NXE:3400 with its side removed. Purple marks the path of the light, which is invisible in reality. Wafers enter on the left; the light is made at the lower right. Computer image',cr:'ASML'}]},
      {t:'One exposure, step by step',d:'Follow the light. These are ASML’s computer images of the inside of an EUV machine, because in reality it is a dark vacuum.',c:3,p:[
        {s:'assets/images/fab/euv-tin.jpg',h:'1 · Make the light',x:'Droplets of molten tin, about 25 thousandths of a millimetre wide, fly past. A laser hits each one twice and turns it into a plasma that glows in EUV, 50,000 times a second',cr:'ASML'},
        {s:'assets/images/fab/euv-collector.jpg',h:'2 · Collect it',x:'A curved mirror around the plasma gathers the light and sends it into the scanner',cr:'ASML'},
        {s:'assets/images/fab/euv-mask.jpg',h:'3 · Pick up the pattern',x:'The light bounces off the mask, which hangs upside down and moves back and forth. In EUV the mask is a mirror too',cr:'ASML'},
        {s:'assets/images/fab/euv-mirrors.jpg',h:'4 · Shrink it',x:'A chain of mirrors makes the pattern four times smaller. Each is polished until its bumps are smaller than an atom',cr:'ASML'},
        {s:'assets/images/fab/euv-stage.jpg',h:'5 · Print it',x:'The light lands on the wafer, which moves in step with the mask. A second table measures the next wafer meanwhile',cr:'ASML'},
        {s:'assets/images/fab/euv-handler.jpg',h:'6 · Next wafer',x:'A robot takes the printed wafer out and brings in a new one. The current EUV model prints 220 or more an hour',cr:'ASML'}]},
      {t:'High-NA, the newest generation',c:2,p:[
        {f:1.907,s:'assets/images/fab/highna-full.jpg',h:'The EXE:5000',x:'The first High-NA machine, without its covers. ASML sent the first modules to Intel in December 2023',cr:'ASML'},
        {s:'assets/images/fab/highna-intel.jpg',h:'At a chipmaker',x:'Workers beside the High-NA machine in Intel’s fab in Oregon. Intel said in April 2024 that it came in more than 250 crates and weighs 165 tons',cr:'Intel'},
        {s:'assets/images/fab/highna-lift.jpg',h:'Putting it together',x:'A crane lowers the top module into place in ASML’s clean room in Veldhoven, the Netherlands',cr:'ASML'},
        {s:'assets/images/fab/zeiss-mirror.jpg',h:'The mirrors',x:'A High-NA mirror about to be measured at ZEISS in Germany, which makes the optics for every ASML machine. The chamber behind it holds the vacuum',cr:'ZEISS, via ASML'},
        {s:'assets/images/fab/euv-source-team.jpg',h:'The light source',x:'Engineers working on the part of an EUV machine that makes the light. The laser that drives it comes from TRUMPF',cr:'ASML'}]},
      {t:'Deep ultraviolet, which still prints most layers',c:2,p:[
        {s:'assets/images/fab/duv-machine.jpg',h:'An immersion scanner',x:'ASML’s NXT:2150i. EUV is kept for the few finest layers; machines like this print the rest, and faster. Computer image',cr:'ASML'},
        {s:'assets/images/fab/duv-immersion.jpg',h:'Printing through water',x:'The last lens of an immersion machine. A thin film of water between lens and wafer sharpens the image',cr:'ASML'}]}],tbl:{h:['Machine','Light','NA','Smallest line, one pass','Wafers an hour','Where it is used'],r:[
       ['NXT:2150i, DUV immersion','193 nm','1.35','38 nm','310 or more','Most layers of an advanced chip'],
       ['NXE:3800E, EUV','13.5 nm','0.33','13 nm','220 or more','The finest layers in volume production'],
       ['EXE:5000, High-NA EUV','13.5 nm','0.55','8 nm','110 or more','Development, and the first production layers'],
       ['EXE:5200B, High-NA EUV','13.5 nm','0.55','8 nm','175 or more','Built for volume production']],w:820},note:'Specifications from ASML’s product pages, read in December 2026. The wafer rates are measured at different light doses, so compare them loosely. In 2025 ASML booked €11.6bn for 48 EUV systems, about €240m each on average by our arithmetic. In September 2026 Intel and ASML said that more than one million wafers had been processed on High-NA machines, and that Intel uses them for some layers of its Panther Lake processor.'},
    {t:'Deposition, etch, implant and clean',d:'Light only draws. Other machines lay down material, cut it, change it and wash it, and then the wafer goes back for the next layer.',rows:[
      {t:'One layer, one loop',d:'A wafer goes round this loop once for every layer, for up to four months. Lithography only draws the pattern; these machines turn it into material. The pictures show one maker’s model of each kind.',c:3,p:[
        {s:'assets/images/fab/tel-deposition.jpg',h:'Deposition',x:'Lays down a thin film, sometimes one layer of atoms at a time. Applied Materials leads this market. Shown: Tokyo Electron Episode 1',cr:'Tokyo Electron'},
        {s:'assets/images/fab/tel-track.jpg',h:'Coat and develop',x:'Spins on the light-sensitive resist, and after the exposure washes away the part the light changed. It stands joined to the scanner. Shown: Tokyo Electron LITHIUS Pro DICE',cr:'Tokyo Electron'},
        {s:'assets/images/fab/tel-etch.jpg',h:'Etch',x:'A plasma cuts the pattern into the film below. Lam Research is the largest maker. Shown: Tokyo Electron Episode UL',cr:'Tokyo Electron'},
        {s:'assets/images/fab/implant.jpg',h:'Ion implantation',x:'Shoots charged atoms into the silicon to set where it conducts. Shown: wafers inside an Axcelis Purion H6',cr:'Axcelis'},
        {s:'assets/images/fab/tel-clean.jpg',h:'Cleaning',x:'Washes the wafer between steps, because one particle can ruin a chip. Shown: Tokyo Electron CELLESTA-i',cr:'Tokyo Electron'}]}]},
    {t:'Process control, metrology and inspection',d:'Every layer is checked before the next one goes on top.',rows:[
      {t:'Checking the result',c:3,p:[
        {s:'assets/images/fab/yieldstar.jpg',h:'Measuring with light',x:'Checks that each layer sits exactly on the one below. KLA leads measuring and inspection. Shown: ASML YieldStar',cr:'ASML'},
        {s:'assets/images/fab/ebeam.jpg',h:'Looking with electrons',x:'An electron beam sees defects too small for light. It is slow, so it checks samples. Shown: ASML’s HMI eP5',cr:'ASML'},
        {s:'assets/images/fab/wafer-close.jpg',h:'A patterned wafer',x:'Close up, each repeated block is a chip. The colours come from light splitting on structures finer than its wavelength',cr:'ASML'}]}]},
    {t:'Cleanroom, water and abatement',d:'A fab is a factory built around clean air. Its best rooms hold no more than ten tiny particles in a cubic metre of air, about 10,000 times cleaner than outside.',rows:[
      {t:'The clean room',c:2,p:[
        {s:'assets/images/fab/clean-room.jpg',h:'Machines in a row',x:'The dark boxes at the front hold wafers. The machine opens them itself, so the wafers almost never touch the air of the room',cr:'source not confirmed'},
        {s:'assets/images/fab/suit.jpg',h:'Dressed for the clean room',x:'People are the dirtiest thing in the building, so they cover up completely. This hood gets clean air from a pack on the belt',cr:'source not confirmed'}]}]}]},
  {b:'Production',g:[
    {t:'Front-end fabrication',d:'The building where it all comes together. A wafer spends months here, going from machine to machine.',rows:[
      {t:'The building',c:2,p:[
        {s:'assets/images/fab/fab52.jpg',h:'A leading-edge fab',x:'Intel’s Fab 52 in Chandler, Arizona, in September 2025. The clean room is one floor of it; the rest moves air, water, gas and power',cr:'Intel'}]},
      {t:'TSMC’s fabs',d:'TSMC makes chips that other companies design, among them NVIDIA, AMD and Apple.',c:2,p:[
        {f:1.9,s:'assets/images/fab/tsmc-arizona.jpg',h:'Phoenix, Arizona',x:'Fab 21, TSMC’s site in the United States, seen from the air while it was being built in November 2023',cr:'<a href="https://commons.wikimedia.org/wiki/File:231105-1_TSMC_Fab_21_construction.jpg" target="_blank" rel="noopener noreferrer">Hunter Trick</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, cropped'},
        {s:'assets/images/fab/tsmc-arizona-front.jpg',h:'Arizona, finished',x:'The entrance of TSMC’s site in Phoenix',cr:'Okland and SmithGroup'},
        {s:'assets/images/fab/tsmc-arizona-side.jpg',h:'Arizona, from the side',x:'The glass front, with the fab behind it on the right',cr:'Okland and SmithGroup'},
        {f:1.777,s:'assets/images/fab/tsmc-fab16-day.jpg',h:'Fab 16, Nanjing',x:'The gate and the main building of TSMC’s fab in Nanjing, China',cr:'Taiwan Semiconductor Manufacturing Co., Ltd.'},
        {a:1.537,s:'assets/images/fab/tsmc-fab16-dusk.jpg',h:'Fab 16 at dusk',x:'The end of the main building, mirrored in the lake in front of it',cr:'Taiwan Semiconductor Manufacturing Co., Ltd.'},
        {a:1.537,s:'assets/images/fab/tsmc-rd.jpg',h:'The research centre, Hsinchu',x:'The Global R&amp;D Center, where TSMC develops the next generations of its process (August 2023)',cr:'<a href="https://commons.wikimedia.org/wiki/File:TSMC_Global_R%EF%BC%86D_Center_at_night.jpg" target="_blank" rel="noopener noreferrer">曾 成訓</a>, <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener noreferrer">CC BY 2.0</a>'},
        {a:1.5,s:'assets/images/fab/tsmc-fab14-aisle.jpg',h:'Inside Fab 14, Tainan',x:'Machines on both sides of the aisle. The light is yellow because the light-sensitive coating on the wafers reacts to blue',cr:'Taiwan Semiconductor Manufacturing Co., Ltd.'},
        {a:1.5,s:'assets/images/fab/tsmc-fab14-rails.jpg',h:'Above the machines',x:'Rails under the ceiling of Fab 14. Carriers bring the wafers from one machine to the next',cr:'Taiwan Semiconductor Manufacturing Co., Ltd.'}]},
      {t:'How a wafer travels',c:2,p:[
        {f:2.928,s:'assets/images/fab/rails-white.jpg',h:'Traffic under the ceiling',x:'Carriers run on rails above the machines and lower each box to where it is needed',cr:'source not confirmed'},
        {s:'assets/images/fab/foup-open.jpg',h:'The box',x:'A sealed box called a FOUP holds up to 25 wafers, each in its own slot. The black plate on top is where the carrier grips it',cr:'source not confirmed'},
        {s:'assets/images/fab/rails-yellow.jpg',h:'Carriers waiting',x:'Each one has a number, and software decides which box goes where',cr:'source not confirmed'}]}]},
    {t:'Wafer probe and sort',d:'The finished wafer is tested before anyone pays to package it.',rows:[
      {t:'Finding the good chips',c:2,p:[
        {s:'assets/images/fab/pack-frame.jpg',h:'Test and sort',x:'Chips are tested while still on the wafer, and only good ones go on. Here a wafer sits in its frame at Intel’s packaging plant in Rio Rancho, New Mexico',cr:'Intel'},
        {s:'assets/images/fab/tel-prober.jpg',h:'Wafer prober',x:'Presses fine needles onto every chip to find the bad ones before they are packaged. Shown: Tokyo Electron Prexa',cr:'Tokyo Electron'}]}]},
    {t:'Die stacking, bonding and advanced packaging',d:'The wafer is cut into chips, and the good ones are joined with memory in one package. Packaging used to be the cheap last step. For AI chips it is one of the hardest, and one of the scarcest.',why:[
      ['Why chips are now assembled from pieces','One exposure covers a field of 26 by 33 millimetres, so no single chip can be larger. High-NA halves that field. AI accelerators need more silicon than fits, so several chips, called chiplets, are joined in one package with memory beside them, close enough to act as one.'],
      ['CoWoS, from TSMC','The compute chips and stacks of memory sit side by side on an <b>interposer</b>, a layer with wiring much finer than a circuit board can carry. The interposer then sits on a normal substrate. Most AI accelerators are built this way, and the lack of it has limited how many could be made.'],
      ['Foveros and EMIB, from Intel','Foveros stacks chiplets on top of a silicon base. EMIB puts small silicon bridges into the substrate, only where two chiplets meet, and so avoids one large interposer. In July 2026 Intel said its packages reach eight times the size of one exposure field, and more than twelve by 2028.'],
      ['HBM, memory built upwards','High-bandwidth memory is a stack of DRAM chips joined by copper that runs through thousands of tiny holes in each one. SK hynix made each chip 40% thinner in 2024 so that twelve fit in the height of eight. Micron’s HBM4 moves more than 2.8 terabytes a second per stack, as of December 2026.']],rows:[
      {t:'Cut, place and join',c:3,p:[
        {s:'assets/images/fab/pack-wafer.jpg',h:'Into the machine',x:'A patterned wafer enters a tool on an Intel packaging line',cr:'Intel'},
        {s:'assets/images/fab/pack-place.jpg',h:'Pick and place',x:'Suction heads lift chips and set them down on their packages',cr:'Intel'},
        {s:'assets/images/fab/pack-attach.jpg',h:'Attach',x:'Packages in a tray, with one lit under the working head',cr:'Intel'},
        {s:'assets/images/fab/pack-robot.jpg',h:'Move on',x:'A robot arm tends trays of packages at the end of the line',cr:'Intel'},
        {s:'assets/images/fab/pack-emib.jpg',h:'Check by eye',x:'A technician holds a wafer up to the light at Intel’s packaging plant',cr:'Intel'},
        {s:'assets/images/fab/tel-bonder.jpg',h:'Wafer bonder',x:'Joins two wafers face to face, copper to copper, with no solder between. Shown: Tokyo Electron Synapse Si',cr:'Tokyo Electron'}]}]}]},
  {b:'What comes out',g:[
    {t:'Accelerators and custom ASICs',d:'After packaging, each chip is tested again under power and heat, then shipped to the companies that build servers. This is where layer 3 ends and layer 4 begins.',rows:[
      {t:'Chips for AI',c:2,p:[
        {s:'assets/images/chips/rubin-chip.jpg',h:'An AI accelerator',x:'NVIDIA’s Rubin: two compute dies in the middle, HBM4 stacks above and below, all in one package made by TSMC',cr:'NVIDIA'},
        {s:'assets/images/chips/wse3-wafer.jpg',h:'A whole wafer as one chip',x:'Cerebras does not cut the wafer up. The WSE-3 is a single chip as large as the square that fits inside it',cr:'Cerebras'}]}]},
    {t:'Host CPUs and control processors',d:'The processors that feed the accelerators come from the same kind of factory.',rows:[
      {t:'A server processor',c:2,p:[
        {s:'assets/images/fab/xeon-hand.jpg',h:'A server processor',x:'Intel’s Clearwater Forest, many chiplets in one package, held in Fab 52 where its compute tiles are made',cr:'Intel'}]}]},
    {t:'HBM, DRAM and NAND',d:'Memory is made in fabs of its own, then stacked.',rows:[
      {t:'Stacks of memory',c:2,p:[
        {s:'assets/images/fab/hbm4.jpg',h:'Memory',x:'Micron’s HBM4, front and back. The gold side carries the connections',cr:'Micron'},
        {s:'assets/images/fab/hbm3e.jpg',h:'A stack of memory',x:'Twelve DRAM chips in one block: HBM3E, shown from both sides',cr:'SK hynix'}]}]}]},
  {b:'Who makes the machines',g:[
    {t:'The makers, step by step',d:'Almost every step has a different owner, and several have only one. That is why no country and no company can build a leading-edge chip alone.',tbl:{h:['Step','Leading makers','How easy they are to replace'],r:[
       ['Design software','Synopsys, Cadence, Siemens EDA','Very hard: a design is tied to its tools and to the fab’s own rules'],
       ['Wafers','Shin-Etsu, SUMCO, GlobalWafers, Siltronic, SK Siltron','Possible, but each new supplier must be qualified for months'],
       ['EUV lithography','ASML','Not possible: there is no second maker'],
       ['Optics and laser for EUV','ZEISS, TRUMPF','Not possible: ASML depends on both'],
       ['Coat and develop','Tokyo Electron','Very hard at the leading edge'],
       ['Deposition','Applied Materials, Tokyo Electron, ASM International','Depends on the film; a tuned process is rarely changed'],
       ['Etch','Lam Research, Tokyo Electron','Hard, above all for deep, narrow holes'],
       ['Measuring and inspection','KLA, ASML, Hitachi High-Tech','Hard: years of defect data sit in the tools'],
       ['Making the chip','TSMC, Samsung, Intel','Very hard: a design must be reworked to change foundry'],
       ['Advanced packaging','TSMC, ASE, Amkor, Intel','Becoming possible as more plants qualify']],co:[1]}}]}],src:[
  ['ASML, light and lasers','Wavelengths, tin droplets, EUV source','https://www.asml.com/en/technology/lithography-principles/light-and-lasers'],
  ['ASML, lenses and mirrors','Mirror smoothness, vacuum, numerical aperture, ZEISS optics','https://www.asml.com/en/technology/lithography-principles/lenses-and-mirrors'],
  ['ASML, mechanics and mechatronics','Exposures per wafer, moving tables','https://www.asml.com/en/technology/lithography-principles/mechanics-and-mechatronics'],
  ['ASML, measuring accuracy','Overlay, optical and electron-beam measurement','https://www.asml.com/en/technology/lithography-principles/measuring-accuracy'],
  ['ASML, how microchips are made','Number of layers, time from design to production, cleanliness','https://www.asml.com/en/technology/all-about-microchips/how-microchips-are-made'],
  ['ASML, TWINSCAN NXT:2150i','DUV immersion specifications','https://www.asml.com/en/products/duv-lithography-systems/twinscan-nxt-2150i'],
  ['ASML, TWINSCAN NXE:3800E','EUV specifications','https://www.asml.com/en/products/euv-lithography-systems/twinscan-nxe-3800e'],
  ['ASML, TWINSCAN EXE:5000','High-NA specifications','https://www.asml.com/en/products/euv-lithography-systems/twinscan-exe-5000'],
  ['ASML, TWINSCAN EXE:5200B','High-NA specifications','https://www.asml.com/en/products/euv-lithography-systems/twinscan-exe-5200b'],
  ['ASML, results for 2025','EUV systems and sales','https://ourbrand.asml.com/m/1a5a2a9d0491701c/original/2026_01_28-Presentation-ASML-Press-Conference-Q4FY2025_FINAL.pdf'],
  ['Intel, High-NA with ASML, September 2026','Wafers processed on High-NA, use in Panther Lake','https://www.intel.com/content/www/us/en/newsroom/news/intel-foundry/intel-foundry-asml-accelerate-industry-readiness-for-high-na-euv.html'],
  ['Intel, first High-NA machine','Crates and weight of the first machine','https://newsroom.intel.com/intel-foundry/intel-foundry-opens-new-frontier-chipmaking'],
  ['Intel, advanced packaging, July 2026','Foveros, EMIB, package sizes, New Mexico plant','https://www.intel.com/content/www/us/en/newsroom/news/intel-foundry/intels-us-advanced-packaging-enables-next-generation-ai-semiconductors.html'],
  ['Intel, Technology Tour 2025','Fab 52 and its products','https://www.intel.com/content/www/us/en/newsroom/press-hub/press-kit/client-computing/press-kit-intel-technology-tour-2025.html'],
  ['SUMCO, how wafers are made','Melting, pulling, slicing, polishing, top layer','https://www.sumcosi.com/english/products/process/step_01.html'],
  ['Siltronic, Freiberg pulling hall','Days per crystal, size and weight of an ingot','https://www.siltronic.com/en/press/press-releases/siltronic-inaugurates-extension-to-crystal-pulling-hall-at-freiberg-site.html'],
  ['TSMC, CoWoS','Interposers with compute and memory side by side','https://3dfabric.tsmc.com/english/dedicatedFoundry/technology/cowos.htm'],
  ['SK hynix, 12-layer HBM3E','Thinner chips and the holes through them','https://news.skhynix.com/en/sk-hynix-begins-volume-production-of-the-world-first-12-layer-hbm3e/'],
  ['Micron, HBM4','Bandwidth of one stack','https://www.micron.com/products/memory/hbm/hbm4'],
  ['Tokyo Electron, products','What each of its machines does','https://www.tel.com/product/'],
  ['OpenROAD','The open-source layout tool in the pictures','https://github.com/The-OpenROAD-Project/OpenROAD']],srcnote:'Read in December 2026. Machine specifications are the makers’ own. Every picture is stored on this site and credited beside it.'},
4:{d:'The chips and machines that do the work of layer 4, from a single processor to a hall that runs as one computer. NVIDIA and AMD sell to everyone; Google, Amazon, Microsoft and Meta design their own; a few specialists try something different. Click any picture to see it full size.',s:[
  {b:'Component families',g:[
    {t:'Compute processors',d:'The accelerator does the arithmetic. A host processor beside it feeds it data and runs the code around it.',rows:[
      {t:'Accelerators',c:3,p:[
        {s:'assets/images/racks/rubin-gpu.jpg',h:'NVIDIA · Rubin GPU',x:'Does the arithmetic. Two compute dies ringed by HBM4 memory',cr:'NVIDIA'},
        {s:'assets/images/racks/mi455x-in-tray.jpg',h:'AMD · Instinct MI455X',x:'The GPU, seated in its tray with the lid off',cr:'AMD'},
        {s:'assets/images/chips/ironwood-chip.jpg',h:'Google · Ironwood TPU',x:'The chip itself, Google’s seventh-generation TPU',cr:'Google'},
        {s:'assets/images/chips/trainium3-chip-dark.jpg',h:'Amazon · Trainium3',x:'The chip, designed by Amazon’s own Annapurna Labs',cr:'Amazon'},
        {s:'assets/images/chips/maia200-chip.jpg',h:'Microsoft · Maia 200',x:'The chip, made for running models',cr:'Microsoft'},
        {s:'assets/images/chips/wse3-wafer-hand.jpg',h:'Cerebras · The wafer',x:'The wafer-scale engine: one chip as wide as a dinner plate',cr:'Cerebras'},
        {s:'assets/images/racks/groq3-lpu.jpg',h:'Groq 3 LPU',x:'The chip, with its memory on the same piece of silicon. Rendering',cr:'NVIDIA'}]},
      {t:'Host processors',c:2,p:[
        {s:'assets/images/racks/vera-cpu.jpg',h:'NVIDIA · Vera CPU',x:'Feeds the GPUs and runs the code around them',cr:'NVIDIA'},
        {s:'assets/images/racks/epyc-venice.jpg',h:'AMD · EPYC “Venice”',x:'The CPU, from AMD’s sixth EPYC generation',cr:'AMD'}]}],acc:['cards','build','cpu']},
    {t:'Memory and storage',d:'The fastest memory sits in the same package as the chip. Ordinary modules and flash drives hold the rest.',rows:[
      {t:'Memory modules and drives',c:2,p:[
        {s:'assets/images/world/4-dimm.jpg',h:'Memory modules',x:'Two sticks of DDR4. Servers use the same shape for the memory beside the processor',cr:'<a href="https://commons.wikimedia.org/wiki/File:2*8Go_DDR4_Corsair_-_2018-05-08.jpg" target="_blank" rel="noopener noreferrer">Bretwa</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'},
        {s:'assets/images/world/4-ssd.jpg',h:'A data-centre flash drive',x:'An OCZ drive with the U.2 connector that servers use',cr:'<a href="https://commons.wikimedia.org/wiki/File:OCZ_Z6300_NVMe_flash_SSD,_U.2_(SFF-8639)_form-factor.jpg" target="_blank" rel="noopener noreferrer">Dmitry Nosachev</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'}]}]},
    {t:'Networking and optics',d:'Chips that work as one machine need chips that only talk.',rows:[
      {t:'Chips that connect',c:3,p:[
        {s:'assets/images/racks/nvlink6-switch-chip.jpg',h:'NVIDIA · NVLink 6 switch',x:'Connects every GPU in the rack to every other',cr:'NVIDIA'},
        {s:'assets/images/racks/connectx9-chip.jpg',h:'NVIDIA · ConnectX-9',x:'Carries traffic from one rack to the next',cr:'NVIDIA'},
        {s:'assets/images/racks/bluefield4-chip.jpg',h:'NVIDIA · BlueField-4',x:'Handles storage, security and the network, so the CPU does not have to',cr:'NVIDIA'},
        {s:'assets/images/racks/spectrum6-switch.jpg',h:'NVIDIA · Spectrum-6 switch',x:'The Ethernet switch between racks, with its optics built in beside the chip',cr:'NVIDIA'},
        {s:'assets/images/racks/pensando.jpg',h:'AMD · Pensando',x:'The networking family. Helios uses its Vulcano cards between racks and its Salina chip for storage and security',cr:'AMD'}]}]},
    {t:'Mechanical, PCB and manufacturing integration',d:'Every chip ends up soldered to a board.',rows:[
      {t:'Boards on the line',c:2,p:[
        {s:'assets/images/world/4-pcb.jpg',h:'Placing the parts',x:'A Juki machine takes components from the reels and sets them on the board',cr:'<a href="https://commons.wikimedia.org/wiki/File:Juki_KE-2080L_by_Megger.jpg" target="_blank" rel="noopener noreferrer">Megger Ltd.</a>, <a href="https://creativecommons.org/licenses/by/3.0" target="_blank" rel="noopener noreferrer">CC BY 3.0</a>, resized'},
        {s:'assets/images/world/4-plating.jpg',h:'Copper plating',x:'Circuit boards hang in a bath that grows the copper of their wiring',cr:'<a href="https://commons.wikimedia.org/wiki/File:PCBs_hanging_in_electroplating_machine.jpg" target="_blank" rel="noopener noreferrer">Swoolverton</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'}]}]}]},
  {b:'Integration to operating cluster',g:[
    {t:'Compute modules and accelerator boards',d:'Chips, memory and power parts come together on one board.',rows:[
      {t:'Boards',c:3,p:[
        {s:'assets/images/racks/vera-rubin-superchip.jpg',h:'NVIDIA · The Vera Rubin board',x:'The superchip: two Rubin GPUs and one Vera CPU on a single circuit board, with the CPU’s memory modules beside it. Rendering',cr:'NVIDIA'},
        {s:'assets/images/racks/vera-cpu-board.jpg',h:'NVIDIA · Vera CPU board',x:'Two Vera CPUs on one board, the part behind the CPU-only rack. Rendering',cr:'NVIDIA'},
        {s:'assets/images/racks/ironwood-board.jpg',h:'Google · Ironwood board',x:'Four Ironwood chips side by side on one board',cr:'Google'},
        {s:'assets/images/racks/ironwood-cold-plates.jpg',h:'Google · Under liquid cooling',x:'The same kind of board with cold plates and water lines fitted over the chips',cr:'Google'},
        {s:'assets/images/chips/trainium3-board.jpg',h:'Amazon · Trainium3 on its board',x:'Two compute dies in one package, soldered to the board',cr:'Amazon'},
        {s:'assets/images/racks/maia200-in-place.jpg',h:'Microsoft · On the board',x:'Maia 200 shown among its connectors. Rendering',cr:'Microsoft'},
        {s:'assets/images/racks/cerebras-exploded.jpg',h:'Cerebras · Inside one module',x:'Cold plate, wafer and power supply stacked in layers, with a data board on each side. Rendering',cr:'Cerebras'}]}]},
    {t:'Server, storage and network equipment',d:'A board becomes a tray that slides into a rack.',rows:[
      {t:'Trays',c:2,p:[
        {s:'assets/images/racks/vera-rubin-compute-tray.jpg',h:'NVIDIA · Compute tray',x:'Two superchips, a BlueField-4 and the ConnectX-9 network cards. No cables, hoses or fans; an NVL72 holds 18 of these. Rendering',cr:'NVIDIA'},
        {s:'assets/images/racks/helios-compute-tray.jpg',h:'AMD · Compute tray',x:'Four Instinct GPUs along the top and one EPYC CPU below. A Helios rack holds 18 of these',cr:'AMD'},
        {s:'assets/images/racks/maia200-tray.jpg',h:'Microsoft · Server tray',x:'The tray from above, under its cooling pipes. Each holds four Maia 200 chips',cr:'Microsoft'},
        {f:2.05,s:'assets/images/racks/groq3-lpx-tray.jpg',h:'Groq 3 · Compute tray',x:'Sixteen LPUs in one tray, eight of them under the board. Sixteen trays fill the rack. Rendering',cr:'NVIDIA'}]}]},
    {t:'Scale-up interconnect',d:'Inside the rack, switch trays let every accelerator reach every other as if they were one chip.',rows:[
      {t:'Switch trays',c:3,p:[
        {s:'assets/images/racks/nvlink6-switch-tray.jpg',h:'NVIDIA · NVLink switch tray',x:'Four NVLink 6 switch chips in an open tray. Nine trays let all 72 GPUs talk as one. Rendering',cr:'NVIDIA'},
        {s:'assets/images/racks/helios-switch-tray.jpg',h:'AMD · Switch tray',x:'Two switch chips under cold plates, with copper cables running to the back. Six trays join all 72 GPUs',cr:'AMD'},
        {s:'assets/images/racks/helios-rear.jpg',h:'AMD · The back of the rack',x:'Coolant pipes down both sides, the power busbar in the centre and four cartridges that link the GPUs',cr:'AMD'}]}]},
    {t:'Scale-out network',d:'Between racks, a second network joins thousands of machines.',rows:[
      {t:'From rack to rack',c:2,p:[
        {s:'assets/images/racks/ironwood-network.jpg',h:'Google · The network',x:'Google’s Jupiter network, which joins several superpods into one larger cluster',cr:'Google'},
        {s:'assets/images/world/4-switch.jpg',h:'Inside an optical plug',x:'A pluggable transceiver taken apart. It turns electrical signals into light for the fibre',cr:'<a href="https://commons.wikimedia.org/wiki/File:Disassembled_QSFP_transciever.jpg" target="_blank" rel="noopener noreferrer">Dragon Sully</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en" target="_blank" rel="noopener noreferrer">CC0</a>, resized'}]}]},
    {t:'Rack integration',d:'A chip is bought as part of a rack, and the rack is now the product.',rows:[
      {t:'Racks',c:2,p:[
        {s:'assets/images/racks/vera-rubin-coreweave.jpg',h:'NVIDIA · Running at CoreWeave',x:'One Vera Rubin NVL72 rack. The copper-coloured band in the middle is the NVLink switch trays, with compute trays above and below',cr:'CoreWeave, via NVIDIA'},
        {s:'assets/images/racks/helios-row.jpg',h:'AMD · A row of racks',x:'Three Helios racks from the front, with compute trays above and below the switch trays',cr:'AMD'},
        {s:'assets/images/racks/trainium3-racks.jpg',h:'Amazon · Trainium racks',x:'Amazon’s picture for Trainium3SR, which pairs Trainium3 with a second chip for faster answers',cr:'Amazon'},
        {s:'assets/images/racks/trainium-chip-to-rack.jpg',h:'Amazon · From chip to rack',x:'A Trainium chip beside a single rack and a double one',cr:'Amazon'},
        {s:'assets/images/racks/maia200-racks.jpg',h:'Microsoft · Maia 200 racks',x:'The open racks with the liquid cooling unit that serves them',cr:'Microsoft'},
        {s:'assets/images/racks/cerebras-cs4-racks.jpg',h:'Cerebras · Front and side',x:'Power comes in at the front; the wafers sit in modules along the back',cr:'Cerebras'},
        {s:'assets/images/racks/cerebras-cs4-open.jpg',h:'Cerebras · Pulled apart',x:'Power modules slide out of the front and three wafer modules hang on the back. Rendering',cr:'Cerebras'},
        {s:'assets/images/racks/groq3-lpx-open.jpg',h:'Groq 3 · LPX rack',x:'The front of the rack, with the spine that links its 256 LPUs behind. Rendering',cr:'NVIDIA'}]}],acc:['racks','flops']},
    {t:'Cluster integration',d:'Repeat the rack and a hall becomes one computer.',rows:[
      {t:'Halls',c:2,p:[
        {f:6.286,s:'assets/images/racks/vera-rubin-pod.jpg',h:'NVIDIA · The whole pod',x:'A full Vera Rubin pod, end to end: 40 racks working as one computer. Rendering',cr:'NVIDIA'},
        {f:2.101,s:'assets/images/racks/vera-rubin-rows.jpg',h:'NVIDIA · Two rows of racks',x:'Vera Rubin racks standing back to back in two rows. Rendering',cr:'NVIDIA'},
        {s:'assets/images/racks/vera-rubin-google.jpg',h:'NVIDIA · Running at Google Cloud',x:'Vera Rubin NVL72 racks behind Google’s A5X service, wired into its Virgo network',cr:'Google Cloud, via NVIDIA'},
        {f:2.099,s:'assets/images/racks/helios-hall.jpg',h:'AMD · A hall of Helios',x:'Rows of Helios racks facing each other across the aisles',cr:'AMD'},
        {f:2.05,s:'assets/images/racks/ironwood-superpod-hall.jpg',h:'Google · Part of a superpod',x:'A wall of Ironwood racks. A full superpod joins 9,216 chips as one',cr:'Google'},
        {s:'assets/images/racks/ironwood-cooling.jpg',h:'Google · The cooling aisle',x:'Cooling units feeding water to an Ironwood superpod through copper pipes',cr:'Google'},
        {f:2.049,s:'assets/images/racks/trainium-hall.jpg',h:'Amazon · Inside Project Rainier',x:'The Indiana hall Amazon built for Anthropic. It runs Trainium2, the generation before Trainium3',cr:'Amazon'},
        {s:'assets/images/world/4-cluster.jpg',h:'MareNostrum 5',x:'The machine at the Barcelona Supercomputing Center, in 2025',cr:'<a href="https://commons.wikimedia.org/wiki/File:BSC_MareNostrum_5_(54686085845).jpg" target="_blank" rel="noopener noreferrer">Steve Jurvetson</a>, <a href="https://creativecommons.org/licenses/by/4.0" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>, resized'},
        {s:'assets/images/world/4-summit.jpg',h:'Summit',x:'At Oak Ridge National Laboratory in 2018, built from IBM processors and NVIDIA GPUs',cr:'<a href="https://commons.wikimedia.org/wiki/File:Summit_(supercomputer).jpg" target="_blank" rel="noopener noreferrer">Carlos Jones/ORNL</a>, <a href="https://creativecommons.org/licenses/by/2.0" target="_blank" rel="noopener noreferrer">CC BY 2.0</a>, resized'},
        {s:'assets/images/world/4-cabling.jpg',h:'Blue Gene/P',x:'An IBM supercomputer at Argonne National Laboratory, in 2007',cr:'<a href="https://commons.wikimedia.org/wiki/File:IBM_Blue_Gene_P_supercomputer.jpg" target="_blank" rel="noopener noreferrer">Argonne National Laboratory</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0" target="_blank" rel="noopener noreferrer">CC BY-SA 2.0</a>, resized'}]}]},
    {t:'Sale, lease or operated compute',d:'Most of this hardware is never sold to the people who use it. It is rented by the hour.',acc:['mix','deep']}]},
  {b:'Where it is installed',g:[
    {t:'Edge — inside layer 10',d:'The same kind of computer, small enough to ride in a robot.',rows:[
      {t:'A computer for a machine',c:2,p:[
        {s:'assets/images/world/4-edge.jpg',h:'NVIDIA Jetson TK1',x:'The first of NVIDIA’s small computers for robots and machines, from 2014',cr:'<a href="https://commons.wikimedia.org/wiki/File:Nvidia_Jetson_TK1_-_Full_Board_(14672953894).png" target="_blank" rel="noopener noreferrer">Gareth Halfacree</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0" target="_blank" rel="noopener noreferrer">CC BY-SA 2.0</a>, resized'}]}]}]}],src:1},
5:{d:'A data centre is a building, a power plant and a computer at once. These pictures follow one from the empty site to daily work, and then show the different kinds that companies build.',s:[
  {b:'Site to operating facility',g:[
    {t:'Market and site selection',d:'A site is chosen for its power first, then for land, fibre and water.',rows:[
      {t:'A campus and its surroundings',c:2,p:[
        {s:'assets/images/datacenters/google-the-dalles.jpg',h:'Google, The Dalles',x:'Beside the Columbia River in Oregon, at dusk',cr:'Google'},
        {s:'assets/images/world/5-google.jpg',h:'Google, The Dalles',x:'The entrance of the campus in Oregon, in 2020',cr:'<a href="https://commons.wikimedia.org/wiki/File:Google_data_center.jpg" target="_blank" rel="noopener noreferrer">Lambtron</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'}]}]},
    {t:'Civil construction and powered shell',d:'Thousands of people work on the largest sites. The building is the quick part; the power is the slow one.',rows:[
      {t:'Building the halls',c:2,p:[
        {s:'assets/images/world/5-frame.jpg',h:'A steel frame',x:'A large hall before its roof and walls. Data centres go up the same way',cr:'<a href="https://commons.wikimedia.org/wiki/File:Steel_frame_structure.jpg" target="_blank" rel="noopener noreferrer">Wikideas1</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en" target="_blank" rel="noopener noreferrer">CC0</a>, resized'},
        {s:'assets/images/datacenters/meta-hyperion.jpg',h:'Meta Hyperion',x:'The campus in Richland Parish, Louisiana, under construction',cr:'Meta'}]}]},
    {t:'Electrical and mechanical installation',d:'Behind the walls, a data centre is mostly electrical and cooling equipment.',rows:[
      {t:'Cooling and safety',c:2,p:[
        {s:'assets/images/datacenters/microsoft-fairwater-wisconsin.jpg',h:'Microsoft Fairwater',x:'Cooling fans in Mount Pleasant, Wisconsin, during construction',cr:'Microsoft'},
        {s:'assets/images/world/5-fire.jpg',h:'Fire suppression',x:'Tanks of gas that put out a fire without water',cr:'<a href="https://commons.wikimedia.org/wiki/File:FM200_Three.jpg" target="_blank" rel="noopener noreferrer">Robert.Harker</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'}]}]},
    {t:'Network and IT fit-out',d:'The racks arrive last, and are wired by hand.',rows:[
      {t:'Racks and cables',c:2,p:[
        {s:'assets/images/world/5-aisle.jpg',h:'A cold aisle',x:'Cool air goes into the racks from this side and leaves hot from the other. Písek, Czech Republic, in 2013',cr:'<a href="https://commons.wikimedia.org/wiki/File:Datove_centrum_TCP.jpg" target="_blank" rel="noopener noreferrer">Eclipse55</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'},
        {s:'assets/images/world/5-racks.jpg',h:'Cables behind the servers',x:'The machines of the Wikimedia Foundation, which runs Wikipedia, in 2012',cr:'<a href="https://commons.wikimedia.org/wiki/File:Wikimedia_Foundation_Servers-8055_23.jpg" target="_blank" rel="noopener noreferrer">Victorgrigas</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'}]}]},
    {t:'Operations, maintenance and security',d:'A finished site needs few people, but it needs them at every hour.',rows:[
      {t:'Watching the systems',c:2,p:[
        {s:'assets/images/world/5-noc.jpg',h:'A network operations centre',x:'Technicians watch the systems day and night, at Architel in 2007',cr:'<a href="https://commons.wikimedia.org/wiki/File:NOC-Architel.jpg" target="_blank" rel="noopener noreferrer">Mike Reyher</a>, <a href="https://creativecommons.org/licenses/by/2.0" target="_blank" rel="noopener noreferrer">CC BY 2.0</a>, resized'}]}]},
    {t:'Repowering, retrofit and decommissioning',d:'Some data centres move into buildings made for something else.',rows:[
      {t:'A second life for a building',c:2,p:[
        {s:'assets/images/world/5-pionen.jpg',h:'Pionen, Stockholm',x:'A shelter cut into the rock, in 2006, just before the internet provider Bahnhof turned it into a data centre',cr:'<a href="https://commons.wikimedia.org/wiki/File:Pionen.jpg" target="_blank" rel="noopener noreferrer">Jonas Krantz</a>, public domain, resized'},
        {s:'assets/images/world/5-chapel.jpg',h:'A computer in a chapel',x:'MareNostrum 4 in Barcelona, in 2017, installed inside a former chapel',cr:'<a href="https://commons.wikimedia.org/wiki/File:MareNostrum_4_supercomputer_at_Barcelona_Supercomputing_Center_1.jpg" target="_blank" rel="noopener noreferrer">Gemmaribasmaspoch</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'}]}]}]},
  {b:'Commercial structures',g:[
    {t:'Hyperscale self-build',d:'The largest cloud companies build for themselves, one campus after another.',rows:[
      {t:'Built for one owner',c:2,p:[
        {s:'assets/images/world/5-aws.jpg',h:'Amazon Web Services',x:'Three data centres of its Oregon region in 2023, with a fourth being built',cr:'<a href="https://commons.wikimedia.org/wiki/File:Amazon_AWS_us-west-2_morrow_east_AZ_01.jpg" target="_blank" rel="noopener noreferrer">Tedder</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'},
        {s:'assets/images/datacenters/amazon-rainier-aerial.jpg',h:'Amazon Project Rainier',x:'The campus in Indiana that Amazon built for Anthropic',cr:'Amazon'},
        {s:'assets/images/datacenters/microsoft-fairwater-atlanta.jpg',h:'Microsoft Fairwater',x:'The AI data centre in Atlanta, Georgia',cr:'Microsoft'},
        {s:'assets/images/datacenters/xai-colossus.jpg',h:'xAI Colossus',x:'The supercomputer site in Memphis, Tennessee',cr:'SpaceX'}]}]},
    {t:'Build-to-suit and wholesale',d:'A developer builds the campus and one tenant takes all of it.',rows:[
      {t:'Built for a tenant',c:2,p:[
        {s:'assets/images/datacenters/openai-stargate-abilene.jpg',h:'Stargate, Abilene',x:'OpenAI’s first Stargate site, in Texas',cr:'OpenAI'}]}]},
    {t:'Colocation',d:'Many customers rent space in one building and bring their own machines.',rows:[
      {t:'Shared by many',c:2,p:[
        {s:'assets/images/world/5-equinix.jpg',h:'Equinix, Silicon Valley',x:'A building shared by many customers, in 2026',cr:'<a href="https://commons.wikimedia.org/wiki/File:Equinix_-_Silicon_Valley_Data_Center_(2026).jpg" target="_blank" rel="noopener noreferrer">Equinix</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'}]}]},
    {t:'Sovereign and public-private',d:'Governments pay for national computers so that research does not depend on a foreign cloud.',rows:[
      {t:'Owned by a country',c:2,p:[
        {s:'assets/images/world/5-cscs.jpg',h:'A national centre',x:'The Swiss National Supercomputing Centre in Lugano, in 2012',cr:'<a href="https://commons.wikimedia.org/wiki/File:Outside_View_of_the_Swiss_National_Supercomputing_Centre.JPG" target="_blank" rel="noopener noreferrer">CSCS</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'}]}]},
    {t:'Edge and telecom facilities',d:'Small sites stand close to the people or machines they serve.',rows:[
      {t:'Small and close',c:2,p:[
        {s:'assets/images/world/5-edge.jpg',h:'A data centre in a container',x:'IBM’s portable model, delivered by truck',cr:'<a href="https://commons.wikimedia.org/wiki/File:IBMPortableModularDataCenter.jpg" target="_blank" rel="noopener noreferrer">Raysonho @ Open Grid Scheduler / Grid Engine</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'}]}]}]}]},
6:{d:'Data looks like nothing, but it is collected, stored and destroyed in real places. These pictures follow it from the source to the shredder, and then to the world outside the office.',s:[
  {b:'Origin to governed data product',g:[
    {t:'Source discovery and rights',d:'The first question is what exists and who owns it. A great deal is still on paper.',rows:[
      {t:'What is not online yet',c:2,p:[
        {s:'assets/images/world/6-library.jpg',h:'The Beinecke Library',x:'Rare books behind glass at Yale University. Much of what people know has never been put online',cr:'<a href="https://commons.wikimedia.org/wiki/File:20170420_Beinecke_Rare_Book_Library_Interior_Yale_University_New_Haven_Connecticut.jpg" target="_blank" rel="noopener noreferrer">Michael Kastelic</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'},
        {s:'assets/images/world/6-microfilm.jpg',h:'Microfilm',x:'Reels waiting to be digitised, in 2011',cr:'<a href="https://commons.wikimedia.org/wiki/File:Unrelated_Microfilm.jpg" target="_blank" rel="noopener noreferrer">Jason "Textfiles" Scott</a>, <a href="https://creativecommons.org/licenses/by/2.0" target="_blank" rel="noopener noreferrer">CC BY 2.0</a>, resized'}]}]},
    {t:'Ingestion',d:'Paper, film and sound have to be turned into files before a model can read them.',rows:[
      {t:'From page to file',c:2,p:[
        {s:'assets/images/world/6-scan.jpg',h:'A book scanner',x:'At the Internet Archive in San Francisco, in 2008. Two cameras photograph the open pages',cr:'<a href="https://commons.wikimedia.org/wiki/File:Internet_Archive_book_scanner_1.jpg" target="_blank" rel="noopener noreferrer">Dvortygirl</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'},
        {s:'assets/images/world/6-liege.jpg',h:'Digitising an old book',x:'The scanning laboratory of the University of Liège, in 2016',cr:'<a href="https://commons.wikimedia.org/wiki/File:Book_scanner_digitization_lab_university_of_Li%C3%A8ge_(2).jpg" target="_blank" rel="noopener noreferrer">Sam.Donvil</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'}]}]},
    {t:'Storage and catalogue',d:'Data that is used often sits on fast drives. The rest waits on disks and tape, which cost far less.',rows:[
      {t:'Where it is kept',c:2,p:[
        {s:'assets/images/world/6-servers.jpg',h:'The Internet Archive',x:'Servers at its headquarters in San Francisco, in 2013. They hold saved copies of the web',cr:'<a href="https://commons.wikimedia.org/wiki/File:Internet_Archive_servers_5034_-_Jason_Scott.jpg" target="_blank" rel="noopener noreferrer">Jason "Textfiles" Scott</a>, <a href="https://creativecommons.org/licenses/by/2.0" target="_blank" rel="noopener noreferrer">CC BY 2.0</a>, resized'},
        {s:'assets/images/world/6-hdd.jpg',h:'Hard disks, opened',x:'A desktop disk and a laptop disk. Most stored data in the world still sits on platters like these',cr:'<a href="https://commons.wikimedia.org/wiki/File:2019_Rozebrane_dyski_twarde.jpg" target="_blank" rel="noopener noreferrer">Jacek Halicki</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'},
        {s:'assets/images/world/6-storage.jpg',h:'A storage array',x:'Shelves of disks that a whole company shares, from HP',cr:'<a href="https://commons.wikimedia.org/wiki/File:HP_EVA4400-1.jpg" target="_blank" rel="noopener noreferrer">Redline</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'},
        {s:'assets/images/world/6-cern.jpg',h:'The CERN computer centre',x:'Racks of the grid that shares the measurements of the Large Hadron Collider, in 2018',cr:'<a href="https://commons.wikimedia.org/wiki/File:Rack_of_Worldwide_LHC_Computing_Grid.jpg" target="_blank" rel="noopener noreferrer">Marián Hubinský</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'}]},
      {t:'Tape, then and now',c:2,p:[
        {s:'assets/images/world/6-tape.jpg',h:'A tape library, 1980',x:'Every reel had to be fetched by hand',cr:'<a href="https://commons.wikimedia.org/wiki/File:Computer_tapes.jpg" target="_blank" rel="noopener noreferrer">Linda Bartlett</a>, public domain, resized'},
        {s:'assets/images/world/6-silo.jpg',h:'A tape library with a robot',x:'A StorageTek silo in 2004. A robot arm inside finds the tape and loads it',cr:'<a href="https://commons.wikimedia.org/wiki/File:Silo_STK.jpg" target="_blank" rel="noopener noreferrer">Speculos</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'}]}]},
    {t:'Annotation and human feedback',d:'People show the model what is in the picture, or which answer is better.',rows:[
      {t:'Teaching by example',c:2,p:[
        {s:'assets/images/world/6-label.jpg',h:'What a label looks like',x:'A model has drawn a box around each object it knows. People draw boxes like these by hand to teach it',cr:'<a href="https://commons.wikimedia.org/wiki/File:Detected-with-YOLO--Schreibtisch-mit-Objekten.jpg" target="_blank" rel="noopener noreferrer">MTheiler</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'}]}]},
    {t:'Retention, deletion and incident response',d:'Some data must be destroyed on time, and someone must be able to prove it.',rows:[
      {t:'The end of a disk',c:2,p:[
        {s:'assets/images/world/6-shred.jpg',h:'A destroyed hard disk',x:'Shredding is the only deletion that nobody can undo',cr:'<a href="https://commons.wikimedia.org/wiki/File:Destroyed_Hard_Drive.jpg" target="_blank" rel="noopener noreferrer">IT Liquidators</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'}]}]}]},
  {b:'Four data products',g:[
    {t:'Operational sensor and experience data',d:'The web has been read already. The next data comes from machines that look at the world.',rows:[
      {t:'Machines that collect',c:2,p:[
        {s:'assets/images/world/6-streetcar.jpg',h:'A Street View car',x:'Google’s camera car in Steveston, Canada, in 2014',cr:'<a href="https://commons.wikimedia.org/wiki/File:2014-04-29_Google_Maps_Streetview_car.jpg" target="_blank" rel="noopener noreferrer">Gordon Leggett</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'},
        {s:'assets/images/world/6-weather.jpg',h:'A weather station',x:'Being installed near the Rothera base, Antarctica, in 2005. It reports without anyone there',cr:'<a href="https://commons.wikimedia.org/wiki/File:IMG_0430-aws-rothera_1200x900.jpg" target="_blank" rel="noopener noreferrer">William M. Connolley</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'},
        {s:'assets/images/world/6-sentinel.jpg',h:'Sentinel-2A',x:'Engineers set the European satellite on its rocket adapter in 2015',cr:'<a href="https://commons.wikimedia.org/wiki/File:Sentinel-2A_satellite_-_CSG_-_Carefully_aligning_the_satellite_to_the_adapter.jpg" target="_blank" rel="noopener noreferrer">ESA/M. Pédoussaut</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0" target="_blank" rel="noopener noreferrer">CC BY-SA 2.0</a>, resized'},
        {s:'assets/images/world/6-lava.jpg',h:'What the satellite saw',x:'Lava from the volcano on La Palma reaching the sea, taken by Sentinel-2 in 2021',cr:'<a href="https://commons.wikimedia.org/wiki/File:La_Palma_lava_flows_into_the_sea_(51564701938).jpg" target="_blank" rel="noopener noreferrer">European Space Agency, contains modified Copernicus Sentinel data 2021</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0" target="_blank" rel="noopener noreferrer">CC BY-SA 2.0</a>, resized'}]}]}]}]},
7:{d:'A model is only a file, so there is little to photograph. What can be seen is where it is made, what it runs on, and where people meet it.',s:[
  {b:'Research to deployed capability',g:[
    {t:'Research and architecture',d:'Ideas still travel through papers and meetings, and people move with them.',rows:[
      {t:'Sharing the work',c:2,p:[
        {s:'assets/images/world/7-conference.jpg',h:'Where results are shared',x:'A computational science symposium in Silver Spring, Maryland, in 2016',cr:'<a href="https://commons.wikimedia.org/wiki/File:PhUSE_Computational_Science_Symposium_2016_C_1089_(26340497691).jpg" target="_blank" rel="noopener noreferrer">The U.S. Food and Drug Administration</a>, public domain, resized'}]}]},
    {t:'Compute preparation',d:'Before a training run, the machines have to be found, joined and tested.',rows:[
      {t:'From a few chips to a cluster',c:2,p:[
        {s:'assets/images/world/7-p100.jpg',h:'A GPU up close',x:'NVIDIA’s Tesla P100: one large chip in the middle and four stacks of memory beside it',cr:'<a href="https://commons.wikimedia.org/wiki/File:Nvidia@16nm@Pascal@GP100@Tesla_P100@T_Taiwan_1912A1_PN9G70.S6W_GP100-897-A1_DSCx01@SWIR.jpg" target="_blank" rel="noopener noreferrer">FritzchensFritz</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en" target="_blank" rel="noopener noreferrer">CC0</a>, resized'},
        {s:'assets/images/world/7-gpu.jpg',h:'An early GPU cluster',x:'Installed by CSIRO, the Australian research agency, around 2010',cr:'<a href="https://commons.wikimedia.org/wiki/File:CSIRO_ScienceImage_11313_The_CSIRO_GPU_cluster_at_the_data_centre.jpg" target="_blank" rel="noopener noreferrer">CSIRO</a>, <a href="https://creativecommons.org/licenses/by/3.0" target="_blank" rel="noopener noreferrer">CC BY 3.0</a>, resized'}]}]},
    {t:'Pre-training',d:'The longest and most expensive step: one job on a whole hall of computers, for weeks or months.',rows:[
      {t:'Machines that train models',c:2,p:[
        {s:'assets/images/world/7-frontier.jpg',h:'Frontier',x:'The supercomputer at Oak Ridge National Laboratory, in 2022. Laboratories train scientific models on it',cr:'<a href="https://commons.wikimedia.org/wiki/File:Frontier_Supercomputer_(2).jpg" target="_blank" rel="noopener noreferrer">OLCF at ORNL</a>, <a href="https://creativecommons.org/licenses/by/2.0" target="_blank" rel="noopener noreferrer">CC BY 2.0</a>, resized'},
        {s:'assets/images/world/7-alps.jpg',h:'Alps',x:'The Swiss national supercomputer in Lugano, built for AI as well as simulation',cr:'<a href="https://commons.wikimedia.org/wiki/File:CSCS_Supercomputer_Alps_1.jpg" target="_blank" rel="noopener noreferrer">Marco Abram, CSCS</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'},
        {s:'assets/images/world/7-water.jpg',h:'The cooling plant',x:'Pumps and pipes carry the cooling water of the Swiss centre',cr:'<a href="https://commons.wikimedia.org/wiki/File:CSCS_Raffreddamento_Watercooling1.jpg" target="_blank" rel="noopener noreferrer">CSCS</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'},
        {s:'assets/images/world/7-tpu.jpg',h:'A Google TPU board',x:'The third generation, with cooling pipes over its four chips',cr:'<a href="https://commons.wikimedia.org/wiki/File:Tensor_Processing_Unit_3.0.jpg" target="_blank" rel="noopener noreferrer">Zinskauf</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'}]}]},
    {t:'Evaluation, red-teaming and safety validation',d:'A model has to be measured against something. For a long time, that was a game.',rows:[
      {t:'A famous test',d:'In 2016 AlphaGo beat Lee Sedol, one of the best Go players in the world.',c:2,p:[
        {s:'assets/images/world/7-go.jpg',h:'The computer behind AlphaGo',x:'The rack that ran Google DeepMind’s Go program, now retired',cr:'<a href="https://commons.wikimedia.org/wiki/File:AlphaGo_computer_rack.jpg" target="_blank" rel="noopener noreferrer">Immigrant laborer</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en" target="_blank" rel="noopener noreferrer">CC0</a>, resized'}]}]},
    {t:'Distribution and licensing',d:'A model reaches people as an app, inside another product or as a file to download.',rows:[
      {t:'Known to everyone',c:2,p:[
        {s:'assets/images/world/7-books.jpg',h:'ChatGPT in a bookshop',x:'Shelves of guides in Osaka, Japan, in 2024',cr:'<a href="https://commons.wikimedia.org/wiki/File:Books_about_ChatGPT_in_Osaka_bookstore.jpg" target="_blank" rel="noopener noreferrer">Artem.G</a>, <a href="https://creativecommons.org/licenses/by/4.0" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>, resized'}]}]}]},
  {b:'Three deployment modes',g:[
    {t:'Edge inference',d:'Some models have to run where they are used, because the answer cannot wait for a data centre.',rows:[
      {t:'In a car and on a face',c:3,p:[
        {s:'assets/images/world/7-waymo.jpg',h:'A Waymo in San Francisco',x:'Driving with nobody in the driver’s seat, in 2023',cr:'<a href="https://commons.wikimedia.org/wiki/File:Waymo_Jaguar_I-Pace_in_San_Francisco_2023_dllu.jpg" target="_blank" rel="noopener noreferrer">Dllu</a>, <a href="https://creativecommons.org/licenses/by/4.0" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>, resized'},
        {s:'assets/images/world/7-waymoin.jpg',h:'The view from the back seat',x:'A Waymo on the road in San Francisco in 2025. The wheel turns by itself',cr:'<a href="https://commons.wikimedia.org/wiki/File:Waymo_Jaguar_I-Pace_Interior_In_Motion.jpg" target="_blank" rel="noopener noreferrer">9yz</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'},
        {s:'assets/images/world/7-glasses.jpg',h:'Smart glasses',x:'Ray-Ban Meta glasses with their charging case. They listen, look and answer',cr:'<a href="https://commons.wikimedia.org/wiki/File:Ray-Ban_Meta_Gen_1_smart_glasses_with_charging_case.jpg" target="_blank" rel="noopener noreferrer">CCadio</a>, <a href="https://creativecommons.org/licenses/by/4.0" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>, resized'}]}]}]}]},
8:{d:'Agents are software, and they have no factory to visit. What can be photographed is the work they are joining: the desks, counters and control rooms where people still decide.',s:[
  {b:'From model access to operated work',g:[
    {t:'Connectors and tools',d:'An agent is useful when it can read and change the systems that a company already runs on.',rows:[
      {t:'Systems of record',c:2,p:[
        {s:'assets/images/world/8-scanner.jpg',h:'A handheld scanner',x:'Each parcel is recorded as it moves, at a GE Healthcare site in England in 2011',cr:'<a href="https://commons.wikimedia.org/wiki/File:Package_tracking_barcode_scanner_3.jpg" target="_blank" rel="noopener noreferrer">IAEA 3</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0" target="_blank" rel="noopener noreferrer">CC BY-SA 2.0</a>, resized'}]}]},
    {t:'Human oversight',d:'In work that matters, the agent prepares and a person decides.',rows:[
      {t:'The person who signs',c:2,p:[
        {s:'assets/images/world/8-radiology.jpg',h:'A radiologist at work',x:'Reading scans in San Diego in 2010. Software may point; the doctor signs',cr:'<a href="https://commons.wikimedia.org/wiki/File:Radiologist_in_San_Diego_CA_2010.jpg" target="_blank" rel="noopener noreferrer">Zackstarr</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'},
        {s:'assets/images/world/8-water.jpg',h:'Running a water plant',x:'A manager in Freer, Texas, checks the filters on a screen in 2013',cr:'<a href="https://commons.wikimedia.org/wiki/File:Freer_Water_Control_and_Improvement_District_-_Diana_Adame.jpg" target="_blank" rel="noopener noreferrer">U.S. Department of Agriculture</a>, public domain, resized'}]}]},
    {t:'Application and interface',d:'People meet software through a counter, a screen or a call.',rows:[
      {t:'Where people meet it',c:2,p:[
        {s:'assets/images/world/8-kiosk.jpg',h:'Self check-out',x:'At the Fullerton Public Library, California, in 2011',cr:'<a href="https://commons.wikimedia.org/wiki/File:Self_check_out_machines.jpg" target="_blank" rel="noopener noreferrer">Shirley Ku</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'},
        {s:'assets/images/world/8-meeting.jpg',h:'A video meeting room',x:'TANDBERG’s telepresence system, around 2008',cr:'<a href="https://commons.wikimedia.org/wiki/File:Tandberg_Image_Gallery_-_telepresence-t3-side-view-hires.jpg" target="_blank" rel="noopener noreferrer">TANDBERG Corporation</a>, Attribution, resized'},
        {s:'assets/images/world/8-pair.jpg',h:'Two people, one screen',x:'Pair programming in 2007. A coding agent now often takes the second chair',cr:'<a href="https://commons.wikimedia.org/wiki/File:Pair_programming_1.jpg" target="_blank" rel="noopener noreferrer">Lisamarie Babik</a>, <a href="https://creativecommons.org/licenses/by/2.0" target="_blank" rel="noopener noreferrer">CC BY 2.0</a>, resized'},
        {s:'assets/images/world/8-code.jpg',h:'An editor that completes code',x:'Suggestions in Vim, in 2020, before language models wrote the next line',cr:'<a href="https://commons.wikimedia.org/wiki/File:Vim8-autocompletion-go-syntastic.png" target="_blank" rel="noopener noreferrer">Vitaly Zdanevich</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en" target="_blank" rel="noopener noreferrer">CC0</a>, resized'}]}]},
    {t:'Enterprise integration',d:'These are the rooms that agents are being brought into.',rows:[
      {t:'Rooms full of routine work',c:3,p:[
        {s:'assets/images/world/8-callcentre.jpg',h:'A call centre',x:'In Lakeland, Florida, in 2006. Customer service was one of the first jobs given to agents',cr:'<a href="https://commons.wikimedia.org/wiki/File:Callcentre.jpg" target="_blank" rel="noopener noreferrer">Petiatil</a>, public domain, resized'},
        {s:'assets/images/world/8-office.jpg',h:'An office floor',x:'TradeMe in Wellington, New Zealand, in 2006. Work like this is what agents are sold to help with',cr:'<a href="https://commons.wikimedia.org/wiki/File:TradeMe_offices.jpg" target="_blank" rel="noopener noreferrer">Benn</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0" target="_blank" rel="noopener noreferrer">CC BY-SA 2.0</a>, resized'},
        {s:'assets/images/world/8-trading.jpg',h:'The Frankfurt Stock Exchange',x:'The trading floor in 2008, when most orders already went through computers',cr:'<a href="https://commons.wikimedia.org/wiki/File:Deutsche-boerse-parkett-ffm008.jpg" target="_blank" rel="noopener noreferrer">Dontworry</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'}]}]}]},
  {b:'Control plane',g:[
    {t:'Identity and permissions',d:'Every person needs a key before a door opens. An agent that acts for someone needs one as well, with limits.',rows:[
      {t:'Who is allowed in',c:3,p:[
        {s:'assets/images/world/8-key.jpg',h:'Security keys',x:'Two YubiKeys. A person proves who they are with something they hold',cr:'<a href="https://commons.wikimedia.org/wiki/File:YubiKey_4_and_4C.jpg" target="_blank" rel="noopener noreferrer">Tony Webster, cropped by SUM1</a>, <a href="https://creativecommons.org/licenses/by/2.0" target="_blank" rel="noopener noreferrer">CC BY 2.0</a>, resized'},
        {s:'assets/images/world/8-finger.jpg',h:'A fingerprint reader',x:'At a government building in Brazil',cr:'<a href="https://commons.wikimedia.org/wiki/File:Fingerprint_scanner_identification.jpg" target="_blank" rel="noopener noreferrer">Rachmaninoff</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'},
        {s:'assets/images/world/8-gates.jpg',h:'Access gates',x:'They open only for a known badge. An agent needs the same kind of rule',cr:'<a href="https://commons.wikimedia.org/wiki/File:Q-Lane_Turnstiles.jpg" target="_blank" rel="noopener noreferrer">Fabtron</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'}]}]}]}]},
9:{d:'The network is made of glass, light and a lot of digging. These pictures follow a signal from the laser that makes it, under streets and seas, to the machine that receives it.',s:[
  {b:'Component to endpoint',g:[
    {t:'Optical and electronic components',d:'Every message starts as light from a very small laser.',rows:[
      {t:'The source of the light',c:2,p:[
        {s:'assets/images/world/9-laserchip.jpg',h:'A laser chip',x:'In the eye of a needle. NASA’s Jet Propulsion Laboratory made this one to sense gases; the lasers that send data are just as small',cr:'<a href="https://commons.wikimedia.org/wiki/File:Laser_diode_chip.jpg" target="_blank" rel="noopener noreferrer">NASA/JPL</a>, public domain, resized'},
        {s:'assets/images/world/9-laser.jpg',h:'A packaged laser',x:'A laser diode in its metal case, beside a one-cent coin. Also from NASA’s Jet Propulsion Laboratory',cr:'<a href="https://commons.wikimedia.org/wiki/File:Diode_laser.jpg" target="_blank" rel="noopener noreferrer">NASA/JPL</a>, public domain, resized'}]}]},
    {t:'Fibre, preforms and cable',d:'A fibre is a thread of very pure glass. Hundreds of them share one cable.',rows:[
      {t:'Glass and its protection',c:3,p:[
        {s:'assets/images/world/9-light.jpg',h:'Light through a fibre',x:'A laser shines into one end of the cable and comes out of the other',cr:'<a href="https://commons.wikimedia.org/wiki/File:Fiber_optic_illuminated.jpg" target="_blank" rel="noopener noreferrer">Hustvedt</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'},
        {s:'assets/images/world/9-ribbon.jpg',h:'Inside a cable',x:'Glass fibres packed in ribbons, cut across',cr:'<a href="https://commons.wikimedia.org/wiki/File:RibbonCutout2.jpg" target="_blank" rel="noopener noreferrer">Infestor</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'},
        {s:'assets/images/world/9-reels.jpg',h:'Duct for fibre',x:'Reels of the orange pipe that protects cable under the road',cr:'<a href="https://commons.wikimedia.org/wiki/File:Reels_of_orange_HDPE_innerduct_-_Flickr_-_joncutrer.jpg" target="_blank" rel="noopener noreferrer">Jonathan Cutrer</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en" target="_blank" rel="noopener noreferrer">CC0</a>, resized'}]}]},
    {t:'Modules, transceivers and cables',d:'A plug at each end turns electricity into light and back.',rows:[
      {t:'The plug',c:2,p:[
        {s:'assets/images/world/9-plug.jpg',h:'A plug in its socket',x:'A small pluggable module on a circuit board, with fibre connected',cr:'<a href="https://commons.wikimedia.org/wiki/File:SFP_board_2.jpg" target="_blank" rel="noopener noreferrer">Christophe.Finot</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'}]}]},
    {t:'Switching, routing and transport equipment',d:'Boxes that read where each packet is going and send it on.',rows:[
      {t:'Sending it on',c:2,p:[
        {s:'assets/images/world/9-router.jpg',h:'A carrier router',x:'A Cisco ASR 9006, the kind that sends traffic between networks',cr:'<a href="https://commons.wikimedia.org/wiki/File:ASR9006.jpg" target="_blank" rel="noopener noreferrer">Redfox hq at Romanian Wikipedia</a>, <a href="https://creativecommons.org/licenses/by/3.0" target="_blank" rel="noopener noreferrer">CC BY 3.0</a>, resized'},
        {s:'assets/images/world/9-switches.jpg',h:'Switches and patch panels',x:'The ordinary wiring of an office network, in 2009',cr:'<a href="https://commons.wikimedia.org/wiki/File:19-inch_rackmount_Ethernet_switches_and_patch_panels.jpg" target="_blank" rel="noopener noreferrer">Dsimic</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'}]}]},
    {t:'Data-centre and metro networks',d:'Inside a city, new fibre goes under the street, and each joint is made one at a time.',rows:[
      {t:'Under the city',c:3,p:[
        {s:'assets/images/world/9-street.jpg',h:'New cable under Manhattan',x:'A Stealth Communications crew in Midtown, New York, in 2013',cr:'<a href="https://commons.wikimedia.org/wiki/File:Stealth_Fiber_Crew_installing_fiber_cable_underneath_the_streets_of_Manhattan.jpg" target="_blank" rel="noopener noreferrer">Stealth Communications</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'},
        {s:'assets/images/world/9-drill.jpg',h:'Drilling under the road',x:'A small rig pulls pipe through the ground without digging a trench',cr:'<a href="https://commons.wikimedia.org/wiki/File:Small_HDD_Rig.jpg" target="_blank" rel="noopener noreferrer">LKyle89</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'},
        {s:'assets/images/world/9-splice.jpg',h:'Joining two fibres',x:'Two ends melted together in a fusion splicer, in 2013',cr:'<a href="https://commons.wikimedia.org/wiki/File:Optical_fiber_fusion_splicing.jpg" target="_blank" rel="noopener noreferrer">Jérôme Nicolle</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'},
        {s:'assets/images/world/9-splicer.jpg',h:'The same job in the field',x:'A technician works with a fusion splicer outdoors, in 2020',cr:'<a href="https://commons.wikimedia.org/wiki/File:Fusion_splicer_working.jpg" target="_blank" rel="noopener noreferrer">Yifangzheng</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'},
        {s:'assets/images/world/9-frame.jpg',h:'A fibre distribution frame',x:'Where the fibres of a cable are sorted and joined to the equipment, in 2007',cr:'<a href="https://commons.wikimedia.org/wiki/File:Optical-fiber-distribution-frame-0a.jpg" target="_blank" rel="noopener noreferrer">Adamantios</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'}]}]},
    {t:'Long-haul and subsea backbone',d:'Almost all traffic between continents runs through cables on the sea floor, laid by a small number of ships.',rows:[
      {t:'Across the sea',c:3,p:[
        {s:'assets/images/world/9-decisive.jpg',h:'CS Decisive',x:'A cable-laying ship leaves Charleston, South Carolina, in 2025',cr:'<a href="https://commons.wikimedia.org/wiki/File:CS_Decisive_departing_Charleston.jpg" target="_blank" rel="noopener noreferrer">Pburka</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'},
        {s:'assets/images/world/9-innovator.jpg',h:'CS Cable Innovator',x:'Few ships in the world can lay or repair a cable on the sea floor',cr:'<a href="https://commons.wikimedia.org/wiki/File:Port_Side_of_CS_Cable_Innovator.jpg" target="_blank" rel="noopener noreferrer">DeVos Max</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'},
        {s:'assets/images/world/9-landing.jpg',h:'A landing station',x:'Where the SEA-ME-WE 4 cable comes ashore in Bangladesh',cr:'<a href="https://commons.wikimedia.org/wiki/File:Submarine_Landed_in_BD.JPG" target="_blank" rel="noopener noreferrer">Mak</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'}]},
      {t:'Through space',c:3,p:[
        {s:'assets/images/world/9-launch.jpg',h:'A satellite launch',x:'A SpaceX Falcon 9 carries Bangladesh’s first communications satellite from Florida, in May 2018',cr:'<a href="https://commons.wikimedia.org/wiki/File:Bangabandhu_Satellite-1_Mission_(42025498972).jpg" target="_blank" rel="noopener noreferrer">SpaceX</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en" target="_blank" rel="noopener noreferrer">CC0</a>, resized'},
        {s:'assets/images/world/9-satellite.jpg',h:'A Starlink satellite',x:'Without its solar panels, at the California Science Center in 2026',cr:'<a href="https://commons.wikimedia.org/wiki/File:Starlink_v1.5_satellite_California_Science_Center.jpg" target="_blank" rel="noopener noreferrer">Blervis</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en" target="_blank" rel="noopener noreferrer">CC0</a>, resized'},
        {s:'assets/images/world/9-radome.jpg',h:'A ground station',x:'The radome at Raisting, Germany, in 2011. It protects one of the first big satellite antennas',cr:'<a href="https://commons.wikimedia.org/wiki/File:Radom_2011_mit_neuer_H%C3%BClle-2.jpg" target="_blank" rel="noopener noreferrer">Stevie39, edited by AxelHH</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'}]}]},
    {t:'Peering, exchange and content delivery',d:'Networks meet in ordinary-looking rooms and pass traffic to each other.',rows:[
      {t:'Where networks meet',c:2,p:[
        {s:'assets/images/world/9-amsix.jpg',h:'AMS-IX, Amsterdam',x:'An optical patch panel of the internet exchange, in 2008. Each yellow fibre is a connection between networks',cr:'<a href="https://commons.wikimedia.org/wiki/File:AMS-IX_optical_patch_panel.jpg" target="_blank" rel="noopener noreferrer">Fabienne Serriere</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'},
        {s:'assets/images/world/9-decix.jpg',h:'DE-CIX, Frankfurt',x:'Switch racks of the exchange, in 2011',cr:'<a href="https://commons.wikimedia.org/wiki/File:DE-CIX_GERMANY_-_Switch_Rack_(6218137120).jpg" target="_blank" rel="noopener noreferrer">Stefan Funke</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0" target="_blank" rel="noopener noreferrer">CC BY-SA 2.0</a>, resized'}]}]},
    {t:'Access network',d:'The last step to the user is often by radio.',rows:[
      {t:'Through the air',c:3,p:[
        {s:'assets/images/world/9-tower.jpg',h:'A cell tower',x:'A lattice mast from above, in 2023',cr:'<a href="https://commons.wikimedia.org/wiki/File:Lattice_cell_tower-2.jpg" target="_blank" rel="noopener noreferrer">Wikideas1</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en" target="_blank" rel="noopener noreferrer">CC0</a>, resized'},
        {s:'assets/images/world/9-cell.jpg',h:'A small cell',x:'The white disc on the ceiling is a mobile antenna, in a German shopping centre in 2019',cr:'<a href="https://commons.wikimedia.org/wiki/File:Small_Cell.jpg" target="_blank" rel="noopener noreferrer">IToms</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'},
        {s:'assets/images/world/9-dish.jpg',h:'A Starlink antenna',x:'In the Ternopil region of Ukraine in November 2022, where it kept people online during power cuts',cr:'<a href="https://commons.wikimedia.org/wiki/File:Starlink_antenna_on_the_ground.jpg" target="_blank" rel="noopener noreferrer">Odapresste</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'}]}]}]}]},
10:{d:'This is where the other nine layers touch the world. These pictures start with the parts of a robot, go on to the factory and the test, and end with machines already at work.',s:[
  {b:'Component branches',g:[
    {t:'Structure and precision mechanics',d:'Gears and screws decide how strong and how exact a movement is.',rows:[
      {t:'Gears and screws',c:2,p:[
        {s:'assets/images/world/10-gear.jpg',h:'Planet gears',x:'Inside a car transmission. Robots use small gearboxes built on the same idea',cr:'<a href="https://commons.wikimedia.org/wiki/File:Ford_transmission_planet_gears.JPG" target="_blank" rel="noopener noreferrer">Elacy</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'},
        {s:'assets/images/world/10-screw.jpg',h:'Ball screws',x:'They turn rotation into a straight push, with steel balls rolling in the thread',cr:'<a href="https://commons.wikimedia.org/wiki/File:BallScrews-with-detail-insets.jpg" target="_blank" rel="noopener noreferrer">Graibeard</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'}]}]},
    {t:'Actuation, transmission and power electronics',d:'Every joint needs a motor.',rows:[
      {t:'What makes it move',c:2,p:[
        {s:'assets/images/world/10-motor.jpg',h:'A motor, opened',x:'The part that turns and the copper coils that make it turn',cr:'<a href="https://commons.wikimedia.org/wiki/File:Stator_and_rotor_by_Zureks.JPG" target="_blank" rel="noopener noreferrer">Zureks</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'}]}]},
    {t:'Sensors and perception modules',d:'A machine has to know where things are before it moves.',rows:[
      {t:'Eyes',c:3,p:[
        {s:'assets/images/world/10-lidar.jpg',h:'Lidar sensors',x:'Three models from Velodyne, in 2019. They measure distance with laser light',cr:'<a href="https://commons.wikimedia.org/wiki/File:Velodyne_AlphaPuck_W_Velarray_VelaDome_Family_BlueLens.png" target="_blank" rel="noopener noreferrer">APJarvis</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'},
        {s:'assets/images/world/10-cloud.jpg',h:'What a lidar sees',x:'A street crossing in San Francisco, measured from a moving car in 2019',cr:'<a href="https://commons.wikimedia.org/wiki/File:Ouster_OS1-64_lidar_point_cloud_of_intersection_of_Folsom_and_Dore_St,_San_Francisco.png" target="_blank" rel="noopener noreferrer">Daniel L. Lu</a>, <a href="https://creativecommons.org/licenses/by/4.0" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>, resized'},
        {s:'assets/images/world/10-camera.jpg',h:'A camera sensor and its board',x:'From a small Nikon camera. Robots see through sensors of the same kind',cr:'<a href="https://commons.wikimedia.org/wiki/File:Image_sensor_and_motherbord_nikon_coolpix_l2.JPG" target="_blank" rel="noopener noreferrer">Feudiable</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'}]}]},
    {t:'Battery, power and thermal',d:'The battery sets how long the machine can work, and adds a good part of its weight.',rows:[
      {t:'What it carries',c:2,p:[
        {s:'assets/images/world/10-battery.jpg',h:'A battery in the floor',x:'The Nissan Leaf, cut open at the Tokyo Motor Show in 2009',cr:'<a href="https://commons.wikimedia.org/wiki/File:Nissan_Leaf_012.JPG" target="_blank" rel="noopener noreferrer">Tennen-Gas</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'}]}]},
    {t:'End effectors and application tools',d:'The hand is still the hardest part to copy.',rows:[
      {t:'The hand',c:2,p:[
        {s:'assets/images/world/10-gripper.jpg',h:'A robot hand',x:'Shown at the Futur en Seine festival in Paris, in 2012',cr:'<a href="https://commons.wikimedia.org/wiki/File:Futur_en_Seine_2012_51.jpg" target="_blank" rel="noopener noreferrer">Lionel Allorge</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'}]}]}]},
  {b:'Integration and lifecycle',g:[
    {t:'Mechanical and electrical integration',d:'Robots are built where cars and machines are built, often by other robots.',rows:[
      {t:'On the line',c:2,p:[
        {s:'assets/images/world/10-carline.jpg',h:'A car assembly line',x:'The Opel factory in Gliwice, Poland, in 2015',cr:'<a href="https://commons.wikimedia.org/wiki/File:002_Production_line_-_car_assembly_line_in_General_Motors_Manufacturing_Poland_-_Gliwice,_Poland.jpg" target="_blank" rel="noopener noreferrer">Marek Ślusarczyk (Tupungato)</a>, <a href="https://creativecommons.org/licenses/by/3.0" target="_blank" rel="noopener noreferrer">CC BY 3.0</a>, resized'},
        {s:'assets/images/world/10-weld.jpg',h:'Welding robots',x:'FANUC arms with six joints each, in 2009',cr:'<a href="https://commons.wikimedia.org/wiki/File:FANUC_6-axis_welding_robots.jpg" target="_blank" rel="noopener noreferrer">Phasmatisnox</a>, <a href="https://creativecommons.org/licenses/by/3.0" target="_blank" rel="noopener noreferrer">CC BY 3.0</a>, resized'}]}]},
    {t:'Simulation and digital twins',d:'A robot can practise in a computer for years before it takes one real step.',rows:[
      {t:'From people to simulation',c:2,p:[
        {s:'assets/images/world/10-mocap.jpg',h:'Recording how people move',x:'A motion-capture studio in 2011. The same recordings now teach robots in simulation',cr:'<a href="https://commons.wikimedia.org/wiki/File:Body_Motion_Capture.jpg" target="_blank" rel="noopener noreferrer">Raíssa Ruschel</a>, <a href="https://creativecommons.org/licenses/by/2.0" target="_blank" rel="noopener noreferrer">CC BY 2.0</a>, resized'}]}]},
    {t:'Safety validation and certification',d:'A machine that works beside people has to be shown to be safe near them.',rows:[
      {t:'Close to people',c:2,p:[
        {s:'assets/images/world/10-cobot.jpg',h:'Sawing together',x:'A person and a robot arm share one saw at the Italian Institute of Technology, in 2016',cr:'<a href="https://commons.wikimedia.org/wiki/File:Human-Robot-Collaboration-Sawing-2016-Luka-Peternel.jpg" target="_blank" rel="noopener noreferrer">Luka Peternel</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'},
        {s:'assets/images/world/10-robonaut.jpg',h:'Robonaut 2',x:'Built by NASA and General Motors, in 2009',cr:'<a href="https://commons.wikimedia.org/wiki/File:Robonaut_2_working.jpg" target="_blank" rel="noopener noreferrer">Robert Markowitz</a>, public domain, resized'}]}]},
    {t:'Application deployment',d:'Robots spread first where the place is known and the task repeats, and reach streets, farms and hospitals later.',rows:[
      {t:'On the factory and warehouse floor',c:3,p:[
        {s:'assets/images/world/10-amazon.jpg',h:'An Amazon warehouse robot',x:'It slides under a shelf, lifts it and carries it to the worker',cr:'<a href="https://commons.wikimedia.org/wiki/File:Amazon_warehouse_robot_2020.JPG" target="_blank" rel="noopener noreferrer">Geni</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'},
        {s:'assets/images/world/10-agv.jpg',h:'A driverless carrier',x:'It moves a trolley across the factory floor, in 2016',cr:'<a href="https://commons.wikimedia.org/wiki/File:AGV_con_carro.jpg" target="_blank" rel="noopener noreferrer">MakoGomez90</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'},
        {s:'assets/images/world/10-roll.jpg',h:'A driverless lift truck',x:'It grips and stacks rolls of paper, built by Egemin Automation',cr:'<a href="https://commons.wikimedia.org/wiki/File:Roll_Clamp_AGV,_Egemin_Automation_Inc.png" target="_blank" rel="noopener noreferrer">AGVExpertJS</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'}]},
      {t:'On the road and in the air',c:3,p:[
        {s:'assets/images/world/10-zoox.jpg',h:'A Zoox robotaxi',x:'With passengers in San Francisco, in May 2025. It has no steering wheel',cr:'<a href="https://commons.wikimedia.org/wiki/File:Zoox_Autonomous_Robotaxi_-_San_Francisco_May_2025_(5).jpg" target="_blank" rel="noopener noreferrer">9yz</a>, <a href="https://creativecommons.org/licenses/by/4.0" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>, resized'},
        {s:'assets/images/world/10-wingcopter.jpg',h:'A delivery drone',x:'Wingcopter carried medical test kits in Scotland in 2020',cr:'<a href="https://commons.wikimedia.org/wiki/File:Wingcopter_Drone_in_Scotland.png" target="_blank" rel="noopener noreferrer">Akash 1997</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'},
        {s:'assets/images/world/10-zipline.jpg',h:'A parcel by parachute',x:'A Zipline drone drops its delivery, in 2022',cr:'<a href="https://commons.wikimedia.org/wiki/File:Zipline-package-drop.jpg" target="_blank" rel="noopener noreferrer">Roksenhorn</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, resized'}]},
      {t:'In the field, in hospital and on show',c:2,p:[
        {s:'assets/images/world/10-tractor.jpg',h:'Tractors without drivers',x:'Two of them spray a vineyard in Texas, watched from one station',cr:'<a href="https://commons.wikimedia.org/wiki/File:Autonomous_compact_tractors_in_a_Texas_vineyard,_Nov_2012.jpg" target="_blank" rel="noopener noreferrer">ASIrobots</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'},
        {s:'assets/images/world/10-surgical.jpg',h:'A surgical robot',x:'The da Vinci system at a hospital in Cambridge, England, in 2015. The surgeon controls every move',cr:'<a href="https://commons.wikimedia.org/wiki/File:Cmglee_Cambridge_Science_Festival_2015_da_Vinci.jpg" target="_blank" rel="noopener noreferrer">Cmglee</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>, resized'},
        {s:'assets/images/world/10-spot.jpg',h:'Spot',x:'Boston Dynamics’ four-legged robot with a Royal Air Force team, in 2021',cr:'<a href="https://commons.wikimedia.org/wiki/File:Spot_robot_Royal_Air_Force.jpg" target="_blank" rel="noopener noreferrer">Senior Airman John Ennis</a>, public domain, resized'},
        {s:'assets/images/world/10-humanoids.jpg',h:'Robots on show',x:'At the Japan Mobility Show in Tokyo, in 2025',cr:'<a href="https://commons.wikimedia.org/wiki/File:Japan-Mobility-Show-2025-RuinDig_0538.jpg" target="_blank" rel="noopener noreferrer">RuinDig/Yuki Uchida</a>, <a href="https://creativecommons.org/licenses/by/4.0" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>, resized'}]}]}]}]}
};

const TECH={
jump:'Go to a layer',
law:'Governing physics',
sources:'Key sources',
open:'Open the layer',
layers:[
{n:1,
law:'Conservation of energy and thermodynamics. An AI accelerator is fundamentally a machine that converts electrical potential energy into low-grade heat while performing irreversible bit erasures (Landauer’s principle).',eq:'η ≤ 1 − T<sub>C</sub> / T<sub>H</sub>',
subs:[
 {t:'Generation',items:[
  {h:'Combined-cycle gas turbines (CCGT)',p:'Operates on the <b>Brayton cycle</b> (gas combustion expanding across a turbine) coupled with a <b>Rankine cycle</b> (exhaust heat boiling water to drive a steam turbine). Achieving &gt;60% thermal efficiency requires turbine inlet temperatures exceeding 1,600 °C — above the melting point of nickel superalloys — necessitating single-crystal cast blades with internal film-cooling channels.'},
  {h:'Nuclear fission (LWR and SMRs)',p:'Splitting <sup>235</sup>U releases about 200 MeV per fission event via mass-energy conversion. Heat is transferred from fuel rods to a primary coolant loop to drive steam turbines. Its primary advantage for AI is a &gt;90% capacity factor (zero intermittency).',eq:'E = Δm c<sup>2</sup>'},
  {h:'Photovoltaics',p:'Light frees electrons in a thin slice of silicon, and a built-in electric field at the junction pushes them one way, so current flows with no moving parts. Ordinary panels turn a little over a fifth of the sunlight into electricity. <b>Tandem cells</b> add a layer of perovskite on top to use the blue light better. A panel yields nothing at night, so it is planned together with storage.',f:'pvcell'},
  {h:'Wind turbines',p:'Long blades fly like wings and turn a generator high above the ground, where the wind is steadier. Many large machines, mostly offshore, drop the gearbox and use a slow generator full of <b>neodymium magnets</b>: less to repair, more rare earths. The limits today are the length of a blade that can be made and moved, and the cable to shore.',f:'windgen'},
  {h:'Hydropower and pumped storage',p:'Falling water turns a turbine that can start in minutes and run for a century. With two lakes the same machine works backwards: it pumps water up when power is plentiful and lets it down when it is short, returning roughly four fifths of what it took. It needs a mountain, and most of the easy sites are taken.',eq:'E = m g h',f:'water'},
  {h:'Enhanced geothermal',p:'A few kilometres down the rock is hot everywhere. Two wells are drilled, the rock between them is cracked open, and water sent down one comes back hot through the other. It borrows its drilling from shale gas and gives steady power day and night. The open questions are the cost of deep wells and how long the rock stays hot.',f:'geothermal'}]},
 {t:'Storage and firm supply',items:[
  {h:'Grid batteries',p:'Containers of <b>lithium iron phosphate</b> cells, a chemistry with no nickel or cobalt that is heavier but lasts longer and burns less readily. They react in a fraction of a second and usually hold two to four hours. That smooths an evening, not a week without wind.',f:'gridbattery'},
  {h:'UPS and standby generators',p:'When the grid fails, batteries on the same line carry the hall without a blink for a few minutes, while <b>diesel or gas generators</b> start and take over. AI halls add fast storage near the racks for a second reason: thousands of chips change their draw at the same instant, and something has to absorb the swing.',f:'ups'},
  {h:'Fuel cells on site',p:'Gas and air meet across a hot ceramic plate and combine without a flame, giving electricity directly. There is no turbine to queue for and little noise, and units can be added one by one. Campuses use them to start before the grid connection arrives. The plates wear out and have to be replaced after some years.',f:'fuelcell'}]},
 {t:'Transmission, substations and distribution gear',items:[
  {h:'High-voltage AC/DC transmission',p:'Resistive line losses scale with the square of current. Stepping voltage up to 345–765 kV via <b>Faraday’s law of induction</b> cuts current proportionally, reducing resistive heat loss quadratically.',eq:'P<sub>loss</sub> = I<sup>2</sup>R · V<sub>p</sub>/V<sub>s</sub> = N<sub>p</sub>/N<sub>s</sub>'},
  {h:'Step-down transformers and switchgear',p:'Grain-oriented electrical steel (GOES) cores minimise magnetic hysteresis and eddy-current losses as alternating magnetic flux transfers power from grid voltage down to 480 V / 415 V data-centre distribution, and finally to 48 V / 12 V DC (or emerging 800 V HVDC) at the server rack.'},
  {h:'800-volt direct current at the rack',p:'Racks today are fed at 54 volts. At the power an AI rack now draws, that means thousands of amps and a thick slab of copper. Raising it to <b>800 volts</b> cuts the current about fifteen times and the heat lost in the same copper about two hundred times. The first racks built this way are planned for 2027.',eq:'I = P / V',f:'dc800'}]},
 {t:'Thermal management',items:[
  {h:'Heat rejection physics',p:'Heat transfer is governed by Fourier’s law (conduction) and Newton’s law of cooling. Air has a low volumetric heat capacity (about 1.2 kJ/m³·K), hitting a practical cooling wall around 30–50 kW per rack.',eq:'Q̇ = h A ΔT'},
  {h:'Direct-to-chip liquid cooling and two-phase immersion',p:'Water has about 3,500× the volumetric heat capacity of air. Cold plates mounted directly on silicon dies circulate coolant to carry away &gt;1,000 W per package, while two-phase cooling uses the <b>latent heat of vaporisation</b> of dielectric fluids to maintain isothermal chip surfaces.'},
  {h:'Chillers',p:'A fluid boils at low pressure and takes in heat; a <b>compressor</b> squeezes it until it is hotter than the air outside, and it gives the heat away. One unit of electricity moves several units of heat. Chips that accept warm water, at 40 °C or more, let a site leave its chillers off for much of the year.',eq:'COP = heat moved / work in',f:'chiller'},
  {h:'Cooling towers',p:'Warm water runs down through moving air and a small part evaporates, taking a great deal of heat with it: about 0.7 kWh for every litre. It is the cheapest way to cool in electricity and the most expensive in water, which is why dry regions push for closed loops.',eq:'Q = m L<sub>v</sub>',f:'evaptower'}]}],
src:['U.S. Department of Energy (Lawrence Berkeley National Laboratory) — <i>United States Data Center Energy Usage Report</i>','International Energy Agency — <i>Electricity 2025</i> and <i>Energy and AI</i> special report','ASHRAE TC 9.9 — <i>Thermal Guidelines for Data Processing Environments</i>']},

{n:2,
law:'Solid-state chemistry, crystal lattice thermodynamics and electromagnetic band structure.',
subs:[
 {t:'Ore, brine, gas and by-product streams',items:[
  {h:'High-purity quartz (HPQ)',p:'Silicon wafers and the crucibles used to grow them require SiO<sub>2</sub> with &gt;99.998% purity. Trace boron or phosphorus impurities alter semiconductor conductivity; trace alkali metals cause quartz crucibles to devitrify (crystallise and crack) at 1,450 °C.'},
  {h:'By-product metals (gallium, germanium, indium)',p:'These elements do not exist in concentrated primary ores; they are recovered as trace fractions from bauxite (aluminium) and sphalerite (zinc) refining.'},
  {h:'Froth flotation',p:'Ore is ground to powder and stirred into water with a chemical that makes the wanted mineral shed water. Air bubbles pick those grains up and carry them to the surface, and the rest sinks. It turns copper ore with half a part of metal in a hundred into a concentrate with about a quarter.',f:'flotation'},
  {h:'Lithium from brine',p:'Salty water is pumped into ponds, and the sun does the work for a year or more. <b>Direct extraction</b> passes the brine through a material that holds on to lithium alone, and takes hours. It uses far less land, but every brine is different, and the material has to survive thousands of cycles.',f:'brine'}]},
 {t:'Refining, separation and transformation',items:[
  {h:'Siemens process and Czochralski (Cz) growth',p:'Metallurgical-grade silicon (98%) is reacted with HCl to form trichlorosilane (SiHCl<sub>3</sub>), fractionally distilled to <b>11N purity</b> (99.999999999% — one impurity atom per 100 billion silicon atoms), and pulled into a defect-free monocrystalline ingot via a rotating seed crystal.'},
  {h:'Rare-earth solvent extraction',p:'Lanthanides (neodymium and dysprosium for permanent magnets in robotics and turbines) have nearly identical outer electron shells, differing only in inner 4f orbitals. Separating them requires hundreds of sequential counter-current liquid-liquid extraction stages exploiting tiny differences in ionic radii (the lanthanide contraction).'},
  {h:'Electrolytic copper refining',p:'Impure copper plates and thin pure ones hang side by side in acid. A current dissolves copper from the first and lays it down on the second, atom by atom. Gold, silver and the rest fall to the bottom as a mud worth selling. The result is four nines pure, good enough for wire.',f:'electrorefine'}]},
 {t:'Engineered materials',items:[
  {h:'Grain-oriented electrical steel',p:'Iron with a little silicon is rolled to about a quarter of a millimetre and heated for days, until crystals centimetres wide all lie the same way. Magnetism then flows along the sheet with little loss. The recipe took decades to learn, few mills master it, and every large transformer needs it.',f:'goes'},
  {h:'Sintered neodymium magnets',p:'The alloy is milled to grains a few thousandths of a millimetre across, lined up in a strong magnetic field, pressed, and baked at about 1,050 °C. A little dysprosium is then soaked in along the grain edges, where it protects against heat and where less of it is needed.',f:'sinter'},
  {h:'Single-crystal turbine blades',p:'Metal is weakest where crystals meet, so these blades have no such places. The mould is drawn slowly out of the furnace, and a spiral at its foot lets just one crystal grow through. The blade then works in gas hotter than its own melting point, kept alive by air channels and a ceramic coat.',f:'blade'},
  {h:'Optical fibre drawing',p:'A rod of very pure glass, with a core slightly different from its skin, is heated to about 2,000 °C and pulled into a thread 125 thousandths of a millimetre wide. One rod gives thousands of kilometres. Water left in the glass would swallow the light, so everything is done dry.',f:'fibredraw'}]}],
src:['U.S. Geological Survey — <i>Mineral Commodity Summaries</i>','International Energy Agency — <i>Global Critical Minerals Outlook</i>','SEMI — <i>Silicon Wafer and Electronic Materials Standards</i>']},

{n:3,
law:'Quantum tunnelling, optical diffraction limits (the Rayleigh criterion), plasma physics and thermomechanical stress.',eq:'CD = k<sub>1</sub> λ / NA',
subs:[
 {t:'Design software (EDA) and IP',items:[
  {h:'Electronic design automation (EDA)',p:'Translates register-transfer level (RTL) code into billions of physical polygons. Solves NP-hard placement and routing problems while running SPICE circuit simulations and optical proximity correction (OPC) — pre-distorting photomask shapes to compensate for light diffraction at the wafer.'}]},
 {t:'Wafer fabrication equipment (WFE)',items:[
  {h:'EUV lithography',p:'Resolution is governed by the <b>Rayleigh criterion</b>. To print features below 10 nm, EUV uses λ = 13.5 nm light generated by blasting 50,000 molten tin droplets per second with a high-power CO<sub>2</sub> laser to create plasma. Because 13.5 nm light is absorbed by air and glass, the entire chamber operates under vacuum and uses <b>Bragg reflectors</b> (alternating Mo/Si multilayers) instead of refractive lenses.',eq:'CD = k<sub>1</sub> λ / NA'},
  {h:'Atomic layer deposition (ALD) and reactive ion etching (RIE)',p:'ALD deposits films one atomic monolayer at a time using self-limiting surface chemical reactions. RIE uses anisotropic plasma ions accelerated by an electric field to carve vertical trenches with aspect ratios exceeding 100:1.'},
  {h:'Ion implantation and annealing',p:'Pure silicon hardly conducts. Atoms of boron or phosphorus are charged, accelerated and shot into it to a chosen depth. The impact damages the crystal, so a flash of heat lasting thousandths of a second repairs it before the atoms can wander.',f:'implant'},
  {h:'Chemical-mechanical polishing',p:'After each level the surface is uneven, and the next pattern would be out of focus. The wafer is pressed face down on a turning pad with a fine slurry, until it is flat to a few nanometres across thirty centimetres.',f:'cmp'},
  {h:'Inspection and metrology',p:'Light scans every wafer quickly for anything unusual. An <b>electron beam</b> then looks closely, because the smallest defects are smaller than the wavelength of light. It sees more but works slowly, so where to look is a decision in itself.',f:'inspect'}]},
 {t:'Materials and chemicals',items:[
  {h:'Photoresists and ultra-pure gases',p:'Chemically amplified photoresists undergo a photochemical solubility shift when struck by EUV photons. Shot noise (stochastic photon arrival) at 13.5 nm requires metal-oxide resists for higher photon absorption cross-sections.'},
  {h:'Photomasks and pellicles',p:'The mask holds the pattern at four times its final size, and one flaw on it is printed on every chip. An <b>EUV mask</b> is a mirror rather than a window. A film thinner than a soap bubble keeps dust away from it, and has to survive the full beam.',f:'mask'}]},
 {t:'Foundry (logic and memory fabrication)',items:[
  {h:'Gate-all-around (GAA) nanosheet transistors',p:'As transistors shrank, electrons began quantum-tunnelling through the channel even in the “off” state. GAA wraps the gate completely around stacked horizontal silicon nanosheets, maximising electrostatic control over the channel.'},
  {h:'Memory fabrication (DRAM and HBM)',p:'Each DRAM bit is a <b>1T1C cell</b> (one transistor and one microscopic capacitor). Storing charge reliably requires ultra-deep high-aspect-ratio trench or pillar capacitors using high-κ dielectrics (ZrO<sub>2</sub>/Al<sub>2</sub>O<sub>3</sub>) to prevent charge leakage.'},
  {h:'Backside power delivery',p:'Power and signals used to share the wires above the transistors and got in each other’s way. The wafer is now thinned from behind and power is brought in from below. The voltage arrives with less loss and the wires on top have more room. The price is a wafer thinned until little silicon is left, which is hard to cool and hard to test.',f:'backside'},
  {h:'3D NAND flash',p:'Flash memory stopped shrinking sideways and started to grow upwards. Hundreds of layers are laid down, holes are etched through all of them at once, and each crossing stores a few bits as trapped charge. The hard part is a straight hole that deep.',f:'nand'}]},
 {t:'Advanced packaging and test',items:[
  {h:'CoWoS (chip-on-wafer-on-substrate)',p:'A lithography scanner’s maximum exposure field (the reticle limit) is about 858 mm² (26 × 33 mm). To surpass this and wire thousands of parallel data lines to HBM, CoWoS bonds known-good logic dies and HBM stacks onto a <b>silicon interposer</b> (CoWoS-S) or an organic redistribution layer with embedded local silicon bridges (CoWoS-L), using micro-bumps and <b>through-silicon vias (TSVs)</b>.'},
  {h:'Thermomechanical physics',p:'Silicon (CTE ≈ 2.6 ppm/K) and organic substrates (CTE ≈ 15–17 ppm/K) expand at different rates when heated. Managing warpage and solder-joint fatigue across 3.3× to 5.5× reticle-sized packages is a primary yield bottleneck.'},
  {h:'Hybrid bonding',p:'Two chips are polished until they are almost atomically flat and pressed together. The copper pads grow into one another with no solder, so connections can sit less than ten thousandths of a millimetre apart. A single grain of dust ruins the bond.',f:'hybrid'},
  {h:'Probing, test and burn-in',p:'A card with thousands of fine needles touches each chip while it is still on the wafer, so bad ones are not packaged at great cost. Finished parts then run hot for hours, to make the weak ones fail in the factory and not in the rack.',f:'probe'}]}],
src:['ASML — <i>EUV lithography technical documentation</i>','TSMC — <i>3DFabric and CoWoS technology white papers</i>','IEEE — <i>International Roadmap for Devices and Systems (IRDS)</i>','SemiAnalysis — <i>advanced packaging and lithography deep dives</i>']},

{n:4,
law:'RC signal delay, capacitive switching energy and Shannon–Hartley channel capacity.',eq:'E = ½ C V<sup>2</sup>',
subs:[
 {t:'Accelerators (GPUs, TPUs, ASICs)',items:[
  {h:'Systolic arrays and tensor cores',p:'Deep learning is dominated by general matrix multiplication (GEMM). Instead of fetching every operand from registers (the von Neumann bottleneck), systolic arrays pass weights and activations rhythmically across a 2D grid of multiply-accumulate (MAC) units.'},
  {h:'Low-precision arithmetic (FP8 and FP4)',p:'Multiplier area and energy grow roughly with the square of operand width. Quantising from FP32 to FP8/FP4 shrinks silicon area and power per FLOP by an order of magnitude while preserving model convergence via per-block scaling factors.'},
  {h:'Chiplets',p:'A large die is more likely to contain a flaw, so designers make several small ones and join them. Each part can use the process that suits it best. The cost is the traffic between them: crossing from die to die takes more energy than staying at home.',f:'chiplets'},
  {h:'Wafer-scale processors',p:'Instead of cutting the wafer into chips and wiring them back together, the whole wafer stays one processor. Data never leaves the silicon, which makes it very fast. It has to work around its own flaws with spare cores, and needs its own way of delivering power and cooling.',f:'waferscale'}]},
 {t:'Memory (HBM and SRAM)',items:[
  {h:'The memory wall',p:'Moving a 64-bit word from off-chip DRAM consumes roughly 100–1,000× more energy than performing an FP8 multiply-add.'},
  {h:'High-bandwidth memory (HBM)',p:'Stacks 8 to 16 thinned DRAM dies vertically using TSVs and hybrid bonding, creating a <b>1,024-bit (HBM3E) to 2,048-bit (HBM4)</b> wide bus per stack. Running wide buses at moderate clock speeds maximises bandwidth (TB/s) while keeping dynamic power manageable.',eq:'P ∝ C V<sup>2</sup> f'},
  {h:'Flash storage near the accelerator',p:'Drives hold the training data, the saved checkpoints and, more and more, the memory of long conversations. Flash answers about a thousand times more slowly than main memory, but holds far more per dollar. Many drives read side by side make up for the wait.',f:'flash'}]},
 {t:'Networking (scale-up and scale-out)',items:[
  {h:'Copper SerDes and silicon photonics',p:'At &gt;100 Gbps per lane, copper traces suffer severe skin-effect and dielectric attenuation, limiting reach to about 1–2 metres (ideal for intra-rack NVLink or UALink). Beyond the rack, <b>optical transceivers</b> modulate laser light (via Mach-Zehnder or ring modulators) through single-mode fibre, where attenuation is about 0.2 dB/km.'},
  {h:'RDMA (InfiniBand and RoCEv2)',p:'Remote direct memory access bypasses the OS kernel and CPU, allowing one GPU to write directly into another GPU’s memory across the fabric with microsecond-level latency.'},
  {h:'Switch fabrics and the fat tree',p:'No switch is large enough for a whole cluster, so switches are stacked in levels, with as many links going up as going down. Any machine can then talk to any other at full speed. Each extra level adds delay, cables and power, so a switch with more ports is worth a great deal.',f:'fattree'},
  {h:'Co-packaged optics',p:'At today’s speeds, a signal loses much of its strength just crossing the board to a plug at the edge. Putting the optics beside the switch chip shortens that trip to millimetres and saves a large part of the power. In exchange, a failed laser can no longer be swapped by hand, unless it is kept outside.',f:'cpo'}]},
 {t:'Power and rack integration',items:[
  {h:'Vertical power delivery',p:'A modern accelerator runs at under one volt and draws over a thousand amps. Sideways across a board, such a current wastes a lot of heat, so the converters move directly beneath the chip and feed it from below, over a few millimetres.',eq:'P<sub>loss</sub> = I<sup>2</sup> R',f:'vpd'},
  {h:'The rack as one computer',p:'Dozens of accelerators share one copper backbone at the back of the rack and address each other’s memory as if it were their own. Copper forces them close together, which concentrates the heat, which makes liquid cooling necessary. The unit of sale is no longer the chip.',f:'rackscale'}]}],
src:['NVIDIA — <i>Blackwell and Hopper architecture technical white papers</i>','JEDEC — <i>HBM3 and HBM4 standards</i>','Mark Horowitz — <i>Computing’s Energy Problem</i> (ISSCC)']},

{n:5,
law:'Queueing theory, distributed-systems consensus and facility-level thermodynamics (PUE).',eq:'PUE = total facility power / IT equipment power',
subs:[
 {t:'Physical buildings and power and cooling architecture',items:[
  {h:'Power usage effectiveness (PUE)',p:'The ratio of everything the site draws to what reaches the IT equipment. Modern hyperscale AI facilities push PUE toward 1.05–1.15 using free-air economisers, adiabatic cooling and high-voltage DC busbars that eliminate redundant AC-DC conversion losses. At a PUE of 1.1, a tenth of a watt goes to fans, chillers, conversion and lights for every watt of computing; at 2.0, a full watt does.',eq:'PUE = P<sub>facility</sub> / P<sub>IT</sub>'},
  {h:'Aisle containment',p:'Racks stand front to front and back to back, and the lane where the hot air comes out is closed off. Cold and warm air never mix, so the air can be supplied warmer and the fans can turn more slowly. It is the cheapest large saving in an air-cooled hall.',f:'aisle'},
  {h:'Coolant distribution units',p:'The clean fluid that touches the chips runs in a small loop of its own and passes its heat to the building’s water through a stack of thin plates. A leak or some dirt on one side stays there. The unit also keeps pressure and temperature steady while the load jumps.',f:'cdu'},
  {h:'Redundant power paths',p:'With <b>N+1</b> there is one spare for a group of machines. With <b>2N</b> there are two complete paths, and either can carry everything. Halls that only train models often accept less, because a run can restart from its last checkpoint, and the money buys more chips.',f:'redundant'},
  {h:'Prefabricated modules',p:'Electrical rooms, cooling plant and whole halls are built and tested in a factory and arrive on trucks. Work that used to happen in sequence happens at the same time, with fewer electricians on site. The size of a truck becomes a design rule.',f:'prefab'}]},
 {t:'Hyperscale cloud, colocation and neoclouds',items:[
  {h:'Cluster orchestration and fault tolerance',p:'At 100,000+ GPUs, hardware failures (HBM ECC errors, optical transceiver flaps) occur hourly. Technologies like <b>Slurm</b>, <b>Kubernetes with GPU operators</b> and <b>in-memory checkpointing</b> detect silent data corruption (SDC) and reroute collective communications (AllReduce) around dead nodes without stalling training.'},
  {h:'Sharing an accelerator',p:'Many jobs are too small for a whole accelerator. The hardware can be divided into sealed slices, each with its own memory and its own share of the cores, so that several customers use one chip without seeing each other. Better filling is what pays for the machine.',f:'slices'},
  {h:'Halls that follow the grid',p:'Training can slow down for an hour without harm. If a site agrees to ease off, or to run from its batteries when the grid is short, the utility can connect it sooner, because it no longer has to plan for that load at the worst hour of the year.',f:'flex'}]},
 {t:'Edge infrastructure',items:[
  {h:'Thermal and latency envelopes',p:'Edge devices operate under strict SWaP (size, weight and power) constraints — typically 5 W to 100 W. They rely on unified memory architectures (LPDDR5X) and NPU quantisation to run inference locally when round-trip network latency to a cloud data centre is unacceptable.'}]}],
src:['Meta Engineering — <i>Building Meta’s GenAI Infrastructure</i> (the Llama 3 cluster paper)','Uptime Institute — <i>Global Data Center Survey</i> and Tier Standards','Open Compute Project — <i>rack and power specifications</i>']},

{n:6,
law:'Information theory (Shannon entropy, Kolmogorov complexity) and the algorithmic scaling of search.',eq:'H = −Σ p log<sub>2</sub> p',
subs:[
 {t:'Ingestion, storage and cataloguing',items:[
  {h:'Object storage and erasure coding',p:'Petabyte-scale training corpora are stored in distributed object stores using <b>Reed-Solomon erasure coding</b>, splitting data into k data chunks and m parity chunks so any m drives can fail without data loss — at a fraction of the storage overhead of 3× replication. With ten data chunks and four of parity, the system stores 1.4 times the data and survives losing any four; three full copies store three times and survive losing two.'},
  {h:'Columnar tables and the lakehouse',p:'A question usually needs two columns out of hundreds. Storing each column together means reading only those, and similar values side by side compress well. An open table format on top adds versions and safe updates, so several engines can work on the same files.',f:'columns'},
  {h:'Event streams',p:'Everything that happens is added to the end of an ordered log and never changed. Each reader keeps its own place, so a slow one holds nobody up, and a new one can start again from the beginning. It is how live data reaches many systems without a tangle of connections.',f:'log'}]},
 {t:'Cleaning, deduplication and provenance',items:[
  {h:'MinHash and locality-sensitive hashing (LSH)',p:'Exact deduplication misses near-duplicates. MinHash approximates Jaccard similarity across trillions of tokens in linear time, preventing models from memorising repeated text and wasting compute.'},
  {h:'Cryptographic provenance',p:'Content credentials (C2PA) use public-key cryptography and hash chains to bind metadata and licensing lineage to raw data assets.'}]},
 {t:'Preparing data for models',items:[
  {h:'Tokenisation',p:'A model does not read letters. Text is cut into common pieces, about four characters each in English, and every piece gets a number. The cut is learned mostly from the languages in the data, so others come out in more pieces and cost more to process.',f:'tokens'},
  {h:'Labelling and human preference',p:'People mark what is in a picture, write model answers, or choose the better of two. As models improve, the simple work disappears and the experts remain: doctors, lawyers, programmers. Agreement between them is measured, because a label nobody agrees on teaches nothing.',f:'label'},
  {h:'Synthetic data',p:'A model writes new examples and something stricter checks them: a test suite, a proof checker, a simulator. It works well where answers can be verified. Where they cannot, a model that learns from its own output slowly loses variety.',f:'synth'}]},
 {t:'Retrieval and vector infrastructure',items:[
  {h:'Embeddings',p:'A model turns a sentence, a picture or a product into a list of numbers, placed so that similar meanings lie close together. Search then compares positions and not words, and finds the right page even when it uses none of the same terms. Change the model and every item has to be placed again.',eq:'similarity = cos θ',f:'embed'},
  {h:'Approximate nearest neighbour (ANN) search',p:'Searching exact cosine similarity across billions of high-dimensional embeddings is O(N). <b>HNSW (hierarchical navigable small world)</b> graphs create multi-layered skip-list networks that achieve O(log N) retrieval latency.'}]}],
src:['Hugging Face — <i>FineWeb and FineWeb-Edu technical reports</i>','Malkov and Yashunin — <i>Efficient and Robust Approximate Nearest Neighbor Search Using Hierarchical Navigable Small World Graphs</i>','C2PA (Coalition for Content Provenance and Authenticity) — <i>technical specification</i>']},

{n:7,
law:'High-dimensional non-convex optimisation, the statistical mechanics of loss landscapes and roofline hardware modelling.',eq:'softmax(QK<sup>T</sup> / √d<sub>k</sub>) V',
subs:[
 {t:'Frontier training',items:[
  {h:'The transformer and self-attention',p:'Computes contextual relationships between every pair of tokens. Standard attention scales quadratically, O(N²), with sequence length; <b>FlashAttention</b> tiles the computation into on-chip SRAM to avoid HBM reads and writes, turning a memory-bound operation into a compute-bound one.',eq:'Attention(Q,K,V) = softmax(QK<sup>T</sup> / √d<sub>k</sub>) V'},
  {h:'3D parallelism and scaling laws',p:'Training splits models across data, tensor and pipeline parallelism. <b>Chinchilla scaling laws</b> show that for a fixed compute budget C, loss scales as a power law in parameters N and tokens D, dictating the optimal compute allocation.'},
  {h:'Mixture of experts',p:'The model is divided into many specialists, and a small router picks a few for each token. It can hold a great deal of knowledge while using only a part of itself at a time, so it is cheap to run for its size. All of it still has to sit in memory, and the experts must be kept evenly busy.',f:'moe'},
  {h:'Diffusion models',p:'These start from pure noise and remove a little of it at each step until a picture, a sound or a video remains. The whole result is refined at once, rather than word by word. The same idea is used for robot movements and for models that imagine how a scene will continue.',f:'diffuse'}]},
 {t:'Post-training and reasoning',items:[
  {h:'Reinforcement learning with verifiable rewards (RLVR) and RLHF',p:'Shifts models from next-token imitation to goal-directed search. Algorithms like <b>GRPO and PPO</b> optimise a policy to maximise reward signals (unit-test pass rates in code, or mathematical proofs) while KL-divergence penalties keep the model from drifting off its linguistic manifold.'},
  {h:'Thinking before answering',p:'A reasoning model writes out its steps, tries several lines and checks them before it replies. More computing at the moment of the question buys a better answer without a larger model. It also moves the cost from training, paid once, to every single question.',f:'think'},
  {h:'Distillation',p:'A small model is trained on the answers of a large one, and sometimes on how sure it was about each. It ends up much better than if it had learned from the raw data alone, and cheap enough to run on a phone or a robot. It is also how rivals can copy ability without copying weights.',f:'distil'}]},
 {t:'Inference mechanics',items:[
  {h:'Prefill and decode (the roofline model)',p:'<b>Prefill</b> processes the input prompt in parallel and is compute-bound. <b>Decode</b> generates one token at a time, reading the entire model weights from HBM for each token, and is strictly memory-bandwidth bound.'},
  {h:'KV caching, PagedAttention and speculative decoding',p:'Caching key and value tensors avoids recomputing past tokens. <b>PagedAttention</b> eliminates GPU memory fragmentation the way OS virtual memory does. <b>Speculative decoding</b> uses a tiny draft model to propose several tokens that the large model verifies in a single parallel forward pass.'},
  {h:'Quantisation',p:'Weights are stored in 8 or 4 bits where training used 16. The model takes a fraction of the memory, and because reading memory is the limit, it also answers faster. A few sensitive values keep their precision; below four bits, quality starts to suffer.',f:'quant'},
  {h:'Continuous batching',p:'Answers have different lengths. If a group had to finish together, most of the chip would sit waiting for the longest. Here a new request takes a place as soon as one is free, at every step, and the same hardware serves many times more people.',f:'batch'}]}],
src:['Vaswani et al. — <i>Attention Is All You Need</i> (2017)','Dao et al. — <i>FlashAttention-2</i> and <i>FlashAttention-3</i>','Hoffmann et al. (DeepMind) — <i>Training Compute-Optimal Large Language Models</i>','Kwon et al. — <i>Efficient Memory Management for Large Language Model Serving with PagedAttention</i> (vLLM)']},

{n:8,
law:'Control theory (closed-loop feedback), formal verification and distributed state machines.',eq:'plan → act → observe → reflect',
subs:[
 {t:'Orchestration frameworks and agent runtimes',items:[
  {h:'State-graph execution and sandboxing',p:'Agents operate as directed cyclic graphs (plan → act → observe → reflect). Because LLMs are probabilistic, safe execution requires <b>microVM sandboxes</b> (Firecracker, WebAssembly) that isolate code execution and tool calls from host kernels in milliseconds. Only the act step touches the world, so that is the step to fence.'},
  {h:'Tool calling and the Model Context Protocol',p:'The model does not act by itself. It writes a structured request, and ordinary software checks it and carries it out. A shared protocol means a tool is connected once and works with any model, instead of once for every pair.',f:'tools'},
  {h:'Durable execution',p:'A task may run for hours or days, and machines fail in that time. Every finished step is written down, so after a crash the work goes on from there. Steps that touch the outside world carry a key, so that repeating one does not send the payment twice.',f:'durable'},
  {h:'Teams of agents',p:'A lead agent divides the work and gives each part to a helper with a clean window of its own. It is quick for research and reading, where the parts are independent. It uses many times more tokens, and works badly when every part depends on the others.',f:'crew'},
  {h:'Agents that use a computer',p:'Many programs have no interface for software. The agent looks at the screen, moves the pointer and types, as a person would. It works almost everywhere and is slower and less certain than a proper connection, so it is the last choice where one exists.',f:'screen'}]},
 {t:'Memory, databases and observability',items:[
  {h:'Hybrid retrieval and state persistence',p:'Combines dense vector search (semantic meaning) with sparse BM25 (exact keywords) and relational or graph databases to maintain long-horizon episodic memory.'},
  {h:'Tracing and evals',p:'Treats prompts and tool calls as distributed traces, using deterministic assertions and LLM-as-a-judge rubrics to measure hallucination rates, latency and token cost per task.'}]},
 {t:'Security and guardrails',items:[
  {h:'Prompt injection defence',p:'Because LLMs process instructions and untrusted data in the same token stream (no hardware-level separation like the Harvard architecture), security relies on privilege separation, strict schema validation and human-in-the-loop approval gates for irreversible actions.'},
  {h:'An identity of its own',p:'An agent should not borrow its owner’s password. It gets its own identity, short-lived keys and only the rights this task needs. If it is tricked, the damage stops at those doors, and the log shows which agent did what.',f:'badge'},
  {h:'Approval gates',p:'Reading is free, writing is logged, and anything that cannot be undone waits for a person. The skill lies in asking rarely enough that people still read what they approve. A gate everybody clicks through protects nothing.',f:'approve'}]}],
src:['Anthropic — <i>Building Effective Agents</i>','Yao et al. — <i>ReAct: Synergizing Reasoning and Acting in Language Models</i>','OWASP — <i>Top 10 for Large Language Model Applications</i>']},

{n:9,
law:'Maxwell’s equations, wave propagation, and the speed of light in glass against the speed of light in vacuum.',eq:'v = c / n ≈ 200,000 km/s',
subs:[
 {t:'Inside the data centre',items:[
  {h:'Optical transceivers',p:'A plug the size of a finger holds lasers, modulators, detectors and a small signal processor. It turns electricity into light and back at every end of every long link. A large cluster has hundreds of thousands of them, and they are among the parts that fail most.',f:'transceiver'},
  {h:'Optical circuit switches',p:'Tiny mirrors tilt and steer a beam from one fibre to another, without ever turning it into electricity. The switch uses very little power and does not care how fast the data is. It takes a moment to change, so it suits connections that stay for a while, and lets a cluster be rewired around a fault.',f:'mirrors'}]},
 {t:'Terrestrial and subsea optical networks',items:[
  {h:'Dense wavelength-division multiplexing (DWDM)',p:'Multiplexes more than a hundred distinct laser wavelengths down a single hair-thin glass fibre. <b>Erbium-doped fibre amplifiers (EDFAs)</b> boost optical signals directly in the photonic domain about every 80 km, without converting back to electricity.'},
  {h:'Hollow-core fibre',p:'Guides light through an air-filled core rather than solid silica, cutting latency by about 31% (approaching the vacuum speed of light) and reducing nonlinear dispersion.'},
  {h:'Coherent optics',p:'Early links switched the light on and off. Coherent ones use its strength, its phase and both directions of its vibration, so each flash carries many bits. The receiver mixes in a laser of its own and a processor undoes the distortion of the whole route.',f:'coherent'},
  {h:'Subsea cables',p:'A few pairs of fibre sit inside a copper tube and layers of steel. The copper feeds the <b>repeaters</b> on the sea bed, one every 60 to 100 kilometres, with thousands of volts sent from the shore. That power is what limits how many fibres a cable can hold. Anchors and fishing nets cause most breaks.',f:'subsea'},
  {h:'Fibre in the ground',p:'The cable costs little; opening the street costs a lot. So empty ducts are laid at the same time, and new fibre is blown in with air years later. Owning a duct on the right route is a lasting advantage.',f:'conduit'}]},
 {t:'Wireless and satellite (5G and LEO constellations)',items:[
  {h:'Phased-array beamforming',p:'Uses constructive and destructive electromagnetic wave interference across hundreds of tiny antenna elements to steer radio beams electronically toward moving satellites or edge devices, without moving parts.'},
  {h:'LEO free-space optical inter-satellite links',p:'Lasers in the vacuum of space carry data between satellites with no atmospheric scattering, and with lower latency than subsea fibre over transoceanic distances.'},
  {h:'Private 5G',p:'A factory, port or mine runs its own small mobile network on reserved frequencies. It covers a large area with few antennas, hands moving machines from one to the next without a gap, and can promise some traffic a place in the queue. Wi-Fi is cheaper but promises nothing.',f:'private5g'}]}],
src:['TeleGeography — <i>Submarine Cable Map</i> and global bandwidth research','IEEE Communications Society — <i>DWDM and coherent optical transmission tutorials</i>','3GPP — <i>5G-Advanced and 6G technical specifications</i>']},

{n:10,
law:'Classical mechanics (Newton–Euler dynamics, torque and inertia), electromagnetism (the Lorentz force) and electrochemistry.',eq:'F = q (v × B)',
subs:[
 {t:'Actuators and reducers',items:[
  {h:'Brushless DC (BLDC) motors',p:'Torque is generated by the <b>Lorentz force</b>. Motors naturally spin fast with low torque, whereas robots need slow, high-torque joints.',eq:'F = q (v × B)'},
  {h:'Strain-wave (harmonic) and planetary gearboxes',p:'Convert high speed into high torque. Harmonic drives use an elliptical wave generator to flex a thin-walled steel cup inside a rigid outer ring, achieving gear ratios above 100:1 with near-zero backlash.'},
  {h:'Planetary roller screws',p:'Legs and arms often need a straight push. Threaded rollers around a screw turn rotation into that push, and share the load over many lines of contact where a ball screw has only points. They carry more and take shocks better, but must be ground very precisely and are still made in small numbers.',f:'rollerscrew'},
  {h:'Hands',p:'A human hand has more than twenty joints and thousands of nerve endings. Robot hands move the motors to the forearm and pull on tendons, or fit tiny motors in the fingers. They wear quickly, and touch remains the weakest sense. It is the part most work depends on.',f:'hand'}]},
 {t:'Sensors and perception',items:[
  {h:'LiDAR, radar and event cameras',p:'LiDAR measures the time of flight of laser pulses to build millimetre-accurate 3D point clouds. <b>Tactile skins</b> use piezoresistive or capacitive arrays to measure shear and normal forces for dexterous manipulation.',eq:'Δt = 2d / c'},
  {h:'Cameras and depth',p:'Two cameras a hand’s width apart see a point in slightly different places, and the shift gives its distance. Accuracy falls with the square of the distance, and blank walls, glass and darkness defeat it. Learned models fill many of the gaps, and other sensors cover the rest.',eq:'distance = f · b / shift',f:'stereo'},
  {h:'Balance and joint sensing',p:'Tiny vibrating masses in a chip feel turning and acceleration, a thousand times a second. Their small errors add up into drift, so they are corrected by cameras or by contact with the ground. A ring in every joint reads its angle to a few thousandths of a degree.',f:'imu'}]},
 {t:'Batteries and energy density',items:[
  {h:'Lithium-ion electrochemistry',p:'Stores energy by intercalating Li<sup>+</sup> ions between a graphite or silicon anode and a metal-oxide cathode. Pack-level energy density (about 250–300 Wh/kg) is roughly 40× lower than gasoline, making battery mass the primary constraint on humanoid and drone runtime.'}]},
 {t:'Real-time control and VLA models',items:[
  {h:'Vision-language-action (VLA) models and sim-to-real',p:'High-level policies (running at 5–20 Hz) map camera feeds to action trajectories, while low-level <b>model predictive control (MPC)</b> or RL locomotion loops run at 500–1,000 Hz on the device to keep balance — so the machine never depends on layer 9 connectivity for its safety.'},
  {h:'The onboard computer',p:'One board takes in the cameras, runs the models and commands the motors, on a few tens of watts taken from the same battery that moves the robot. Fast control runs apart from the large model, so that a slow thought never delays a footstep.',f:'soc'},
  {h:'Simulation and digital twins',p:'Thousands of copies of the robot practise at once in a simulator, where falling costs nothing. Friction, weight and lighting are varied on purpose, so that reality looks like one more variation. Contact and soft materials are still simulated poorly, and that is where the skills fail to carry over.',f:'twin'},
  {h:'Functional safety',p:'Two separate circuits watch the same limits, and the machine stops if either sees danger or if they disagree. This part is simple and can be checked line by line, unlike the model that chooses the movements. Certification rests on it, and it is what lets people stand nearby without a fence.',f:'twochannel'}]}],
src:['Russ Tedrake (MIT) — <i>Underactuated Robotics</i> and <i>Robotic Manipulation</i>','Brohan et al. (Google DeepMind) — <i>RT-2: Vision-Language-Action Models</i>','<i>Nature Energy</i> — reviews of lithium-ion and solid-state battery energy density']}
]};

/* The 1 GW capital Sankey on the projects page: what each block pays for,
   and the layer of the stack it belongs to. Figures stay in the chart. */
/* Short layer names for the overview map's layer row, where the full names
   would not fit on one line. */
const LAYER_SHORT={label:'Open a layer',n:{1:'Energy',2:'Materials',3:'Semiconductors',4:'Compute',5:'Data centres',
  6:'Data',7:'Models',8:'Agents',9:'Connectivity',10:'Embodied AI'}};

const SANKEY_GW={
hint:'Point at a block, or tab to it, to see what it pays for.',
layer:'Layer',
ofProject:'of the project',
ofFacility:'of the facility line',
total:{l:4,t:'Everything spent before the site serves its first token: the machines, the building around them, the network between them and the ground under them.'},
servers:{l:4,t:'The accelerators and the boards, memory, power supplies and chassis around them. The biggest line by far, and the first to wear out: servers are replaced several times over the life of the building.'},
facility:{l:5,t:'The building and everything that keeps the machines powered and cool. Broken out on the right, on its own scale.'},
network:{l:9,t:'The switches, optics and cabling that join the accelerators into one machine. Fast links between racks are what let one training run span the whole site.'},
land:{l:5,t:'Buying the site, and the grid connection and utility work that make it buildable. Small on the cheque, but the wait for a grid connection often sets the opening date.'},
electrical:{l:1,t:'Substations, transformers, switchgear, backup generators, UPS and the busways that carry power to every rack. The largest part of the facility, and the part with the longest lead times.'},
cooling:{l:1,t:'Chillers, heat rejection, coolant distribution units and the pipework that carries heat away from liquid-cooled racks.'},
shell:{l:5,t:'Walls, roof, floors and structure: the part most pictures of a data centre show, and one of the smaller costs.'},
fire:{l:5,t:'Fire detection and suppression, physical security, and the control systems that run the plant.'},
design:{l:5,t:'Engineering design, project management, and the reserve held for what goes wrong during the build.'},
site:{l:5,t:'Grading, roads, drainage and the groundwork done before construction starts.'}
};

/* The data centre drawing on the overview: what each layer is, as it appears
   on one campus. The drawing itself is geometry, in assets/iso.js. */
const DCMAP={
1:'A power station far off feeds the grid. Pylons and the substation bring it in, generators stand by, and UPS cabinets and batteries hold the load. The air handlers and the cooling plant carry the heat out.',
2:'Mines far from the site, and the copper cable, steel and refined metal they become, delivered to the yard.',
3:'A fab far from here, its tools tended by robots, and what it makes: the accelerators and stacked memory on every server board.',
4:'Rows of racks full of servers, memory and switches, where the computing is done.',
5:'The building: the shell, the floor and the halls, and the operator that sells the capacity.',
6:'Storage cabinets and databases holding the training data and everything the models read.',
7:'The model, trained and served on the racks below it.',
8:'The agents and applications people use, running on the model.',
9:'A cell tower, and a dish talking to a satellite, meet the fibre in one small shelter. From there glass runs to the network racks, and on to every row.',
10:'A humanoid in the aisle, a drone over its landing pad, cars on the road, and the robots inside the fab: the machines the loop is for.'
};

const LOOPWHY={
steps:[
 {k:'act',t:'Act',s:'Sensors, edge compute, actuators',l:'Layer 10 · embodied AI and autonomous systems',
  w:'Sensors see the world, a computer on board runs the model, and actuators move. The robot grips, drives, walks and carries, and its sensors record what happened next.',
  h:'The model has to answer faster than the world moves, within milliseconds, so it cannot wait for a data centre. Every action leaves the world in a new state, including the robot’s own mistakes, and mistakes are the most useful thing it can observe.',
  p:'The robot collects experience here. Most of the learning happens later, in the data centre.'},
 {k:'send',t:'Send',s:'Only the surprises, to L6',l:'Layer 9 · connectivity and communications',
  w:'The useful part of that experience travels back: a grasp that slipped, a surface that was not where the model expected it, a moment when a person had to step in.',
  h:'A robot records far more than a network can carry, so most of it is dropped on board. Choosing what is worth sending is a hard problem of its own.',
  p:'This is a record of what really happened, not a description someone wrote. It cannot be scraped from the web.'},
 {k:'store',t:'Stored data',s:'Kept on L6',l:'Layer 6 · data and knowledge infrastructure',
  w:'What the robots sent is stored with everything the fleet sent before. Here it is cleaned and matched to the actions that caused it.',
  h:'Each recording holds what the robot saw, what it did and how it ended, so much of it needs no labelling by hand. It is kept, so the next model can learn from all of it and not only from the latest day.',
  p:'This store grows with every turn of the loop, and nobody else has it.'},
 {k:'train',t:'Train',s:'Using L4',l:'Layer 4 · compute, memory and networking',
  w:'The compute racks read the stored data and use it to train the next model.',
  h:'The training runs over many accelerators at once, together with practice in simulation. They work as one machine, so the slowest link sets the pace.',
  p:'One robot’s mistake can teach every robot.'},
 {k:'optimise',t:'Optimise',s:'Using L7',l:'Layer 7 · AI models and inference',
  w:'The new model is too large for a robot. It is made smaller and faster, then tested before it is allowed out.',
  h:'A large model can teach a small one, and its numbers can be stored with fewer bits. The result has to fit the robot’s chip and its battery. It must also beat the old version on tasks it has not seen, and pass the safety checks.',
  p:'A model that is not better does not ship. The loop only turns forward if this step is honest.'},
 {k:'update',t:'Update',s:'Every autonomous system',l:'Layers 9 and 10 · connectivity and autonomous systems',
  w:'The better model goes to every autonomous system, usually to a few first and then to the rest.',
  h:'Robots that can do more are worth using in more places. More robots in more places meet new situations, and those become the next round of experience.',
  p:'More robots, more experience, a better model, more useful robots. That is the positive loop.'}],
ui:{eye:'The positive loop',t:'Every turn starts from a better model',
 w:'More robots bring back more experience. More experience trains a better model. A better model makes robots useful in more places, so there are more robots.',
 hint:'Click a step to stop there and read it. Click it again to let the loop run.',
 up:'Experience: what surprised the robots',down:'A better model, for every robot',a:'Robots',b:'Data centre',
 always:'Always on',turn:'Then, one after another',up1:'Level up',up2:'The new model is better than the last',pause:'Pause',play:'Play'}
};

/* ══════════════════════════════════════════════════════════════════════════
   DEPLOYMENT AND MARKETS
   Deliberately not layer 11. This is the commercial system that surrounds
   layers 1–10 and decides whether any of their capability turns into an
   adopted workflow, a measured outcome and a return. It sits beside the
   physical map, not above it.
   ══════════════════════════════════════════════════════════════════════════ */
const DEPLOY={
 pipeline:[
  {t:'Problem and workflow mapping',w:'Naming the task, not the technology. Which decision or action is being changed, who performs it now, and what happens around it.'},
  {t:'Baseline measurement',w:'Current cost, quality, cycle time and error rate. Without this the pilot cannot be judged, and most disappointments trace back to its absence.'},
  {t:'Technical and economic feasibility',w:'Whether it can work here, and whether it is worth it here. These are different questions and the second fails more often.'},
  {t:'Procurement and vendor selection',w:'Commercial terms, security review and the question of who carries liability when the system is wrong.'},
  {t:'Integration and readiness',w:'Connecting to systems of record and identity, and preparing the site or workflow. Routinely the largest line in the budget.'},
  {t:'Pilot against acceptance criteria',w:'Agreed in advance, measured against the baseline. A pilot without acceptance criteria cannot fail, which is why so few do.'},
  {t:'Security, legal and safety approval',w:'Data protection, sector regulation and, for physical systems, a safety case. The stage most likely to add quarters.'},
  {t:'Training and change management',w:'Teaching people the new procedure, including what to do when the system is uncertain or wrong.'},
  {t:'Production deployment',w:'Running for real, with support, monitoring and an escalation path.'},
  {t:'Outcome measurement',w:'Against the baseline, on the metric agreed at the start, over a period long enough to include the bad weeks.'},
  {t:'Renewal, expansion or termination',w:'The only honest verdict on the whole sequence, and the number that decides whether the vendor has a business.'}],
 stakeholders:{h:['Role','What they optimise for','Why it matters commercially'],r:[
  ['Economic buyer','Return, risk and budget cycle','Signs, but rarely uses. Sells the internal case and needs numbers, not demonstrations.'],
  ['Technical buyer','Integration cost, security and supportability','Can stop a deal without ever saying no. Owns the architecture review.'],
  ['Operator','Whether their shift gets easier or harder','Adoption dies quietly here. A system that adds steps is worked around.'],
  ['End user','Speed and confidence in the output','May not be the operator. In consumer and clinical settings, often not the buyer either.'],
  ['Affected person','Fair treatment and recourse','A patient, applicant, driver or passenger. Increasingly has statutory rights over the decision.'],
  ['Regulator or approval authority','Safety, fairness and evidence','Sets the gate for medical, financial, automotive and defence deployment.'],
  ['Insurer or liability bearer','Loss frequency and severity','Underwrites the residual risk, and can price a technology out of a market without banning it.']]},
 markets:[
  {t:'Consumer and personal productivity',w:'Largest user counts, lowest revenue per user, and the fastest feature cycle.',m:'Subscription and advertising'},
  {t:'Enterprise knowledge work',w:'Drafting, research, summarisation and analysis inside existing applications.',m:'Seats, moving to usage'},
  {t:'Software development and IT operations',w:'The most mature agent market, because the environment is text, the tests are automatic and the feedback is immediate.',m:'Seats and usage'},
  {t:'Manufacturing and industrial automation',w:'Existing automation base, long qualification cycles and genuine safety regulation.',m:'Capital plus service'},
  {t:'Warehousing and logistics',w:'Structured environments, measurable throughput and an established integrator channel. The first credible market for mobile robots at scale.',m:'Capital, leasing and RaaS'},
  {t:'Automotive and mobility',w:'The largest embodied deployment to date, and the one with the clearest regulatory framework and liability regime.',m:'Vehicle sale and per-mile'},
  {t:'Healthcare and life sciences',w:'High value per decision, and the slowest approval path of any market here.',m:'Per-procedure and licence'},
  {t:'Financial services',w:'Dense in text and process, heavily supervised, and unusually willing to pay for accuracy.',m:'Seats, usage and outcome'},
  {t:'Defence and national security',w:'Sovereign buyers, non-commercial procurement, and requirements that do not appear elsewhere.',m:'Programme contracts'},
  {t:'Energy and utilities',w:'Asset inspection, grid operations and forecasting, inside a regulated cost base.',m:'Service and licence'},
  {t:'Construction and mining',w:'Unstructured, hazardous and hard to instrument — high value where it works, and it mostly does not yet.',m:'Capital and service'},
  {t:'Agriculture',w:'Seasonal, weather-bound and capital-constrained, with an equipment channel that already exists.',m:'Equipment and subscription'},
  {t:'Education and research',w:'Large user base, constrained budgets, and unresolved questions about assessment.',m:'Institutional licence'},
  {t:'Public administration',w:'Large process volumes, procurement rules that slow adoption, and the highest bar for explainability.',m:'Framework contracts'},
  {t:'Household and personal robotics',w:'The most discussed and least proven. Unstructured environments, price-sensitive buyers, and safety around children and pets.',m:'Hardware sale'}],
 models:{h:['Model','What the customer is buying','Where it fits','What it exposes the vendor to'],r:[
  ['Hardware sale','A machine they own','Industrial and consumer equipment','Working capital, warranty and residual value'],
  ['Software subscription','Access for a period','Enterprise applications','Renewal risk at every term'],
  ['Usage-based API or compute','Consumption','Model and cloud access','Direct exposure to price deflation'],
  ['Per-seat','A named user','Incumbent enterprise software','The seat count agents are expected to reduce'],
  ['Per-device or per-robot licence','A deployed unit','Fleet software','Tracks units, not value delivered'],
  ['Robotics as a service','Capacity, not equipment','Warehousing and logistics','Balance sheet, utilisation and maintenance'],
  ['Managed service','An outcome someone else operates','Regulated and complex settings','Labour cost and service-level exposure'],
  ['Transaction or outcome pricing','A result','Financial and clinical workflows','Attribution disputes and measurement cost'],
  ['Systems integration project','A working deployment','Every physical market','Project risk and non-recurring revenue'],
  ['Maintenance and lifecycle','Continued operation','Installed equipment bases','The most durable line in the model'],
  ['Leasing and capacity reservation','Access without capital','Compute and fleets','Credit and refinancing risk']]},
 unit:{h:['Measure','Why it decides the outcome'],r:[
  ['Customer acquisition and deployment cost','Deployment usually exceeds acquisition in physical markets, and is frequently under-counted.'],
  ['Hardware and infrastructure cost','The floor under gross margin, and the part that falls slowest.'],
  ['Integration and training cost','Paid once per customer, and the single commonest reason a pilot never scales.'],
  ['Gross margin by revenue stream','Blended margin hides a hardware business inside a software multiple.'],
  ['Human supervision and exception handling','The cost of every case the system cannot complete. Falls with capability, never to zero.'],
  ['Utilisation and uptime','For anything capital-intensive, the difference between a good business and a bad one.'],
  ['Payback period','What the buyer actually decides on, and it is usually shorter than vendors assume.'],
  ['Switching cost','What the second year is worth.'],
  ['Renewal and expansion rate','The only evidence that measured outcomes were real.'],
  ['Liability, warranty and support burden','Small until it is not, and concentrated in physical deployment.'],
  ['Working capital and financing','Decides whether growth is fundable at all in hardware-led models.']]},
 embodied:[['Cost per productive hour','The comparable the buyer actually uses, against a loaded labour rate'],
  ['Intervention rate','How often a human has to step in — the number that decides the economics'],
  ['Maintenance and spares','Recurring, and higher in year three than in year one'],
  ['Energy and consumables','Small per unit, material per fleet'],
  ['Insurance','Prices the residual risk the vendor did not retain'],
  ['Residual value','What underwrites any leasing or RaaS structure']],
 capture:[
  {n:1,w:'Sells capacity into a build-out it does not control. Pricing power where lead times are long.',v:'Strong, cyclical'},
  {n:2,w:'Prices set in commodity markets except at the qualified and separated steps, where they are not.',v:'Concentrated at a few steps'},
  {n:3,w:'The clearest value capture in the report: monopoly and near-monopoly positions at several steps at once.',v:'Very strong'},
  {n:4,w:'High growth, and the shortest moat half-life of the hardware layers. Ecosystem lock is doing the work.',v:'Strong, eroding'},
  {n:5,w:'Capital-intensive, increasingly levered, and paying everyone upstream.',v:'Weak per unit of capital'},
  {n:6,w:'Routes capture; boxes do not. The two are frequently held as one thing.',v:'Split'},
  {n:7,w:'Rights holders capture where rights are clean. Platforms compete with their own hosts.',v:'Conditional'},
  {n:8,w:'Capability is expensive to create and repeatedly repriced downward once created.',v:'Contested'},
  {n:9,w:'Captures most where it owns the workflow and the system of record, least where it is a wrapper.',v:'Workflow-dependent'},
  {n:10,w:'Value is captured by whoever carries the deployment and the liability, which is often the integrator rather than the maker.',v:'Integrator-weighted'}],
 avoid:['If the technology works, adoption follows.',
  'The largest technical moat captures the most value.',
  'Labour cost equals addressable revenue.',
  'A successful pilot proves scalable economics.',
  'Automation eliminates an entire job.',
  'The buyer and the end user have the same incentives.'],
 implications:[
  ['Deployment cost is the real barrier, not capability','In every physical market and most enterprise ones, the gap between a working demonstration and a deployed system is integration, approval and change management — none of which improves with model quality. Vendors who own that work capture more than vendors who supply into it.'],
  ['The integrator may out-earn the maker','A technically essential supplier with a substitutable product can capture very little. A firm that owns the customer workflow, carries the liability and measures the outcome can capture a great deal, while inventing none of the technology.'],
  ['Pilots are a poor predictor','Pilots run on the best site, with the vendor present, on a task chosen to succeed. Renewal and expansion after a full term is the first evidence that matters.'],
  ['Liability allocation is a market-structure question','Who pays when the system is wrong determines which business models are possible. It is currently unsettled in most markets and will decide several of them.'],
  ['Value created is not value captured','A deployment can produce large customer savings and leave nothing for the supplier, if competitive pressure compresses the margin pool. Ask where the surplus lands, not how big it is.']]
};

/* ══════════════════════════════════════════════════════════════════════════
   ENVIRONMENTAL IMPACT
   A first pass, structured so it can be filled in rather than rewritten.

   Two rules govern what goes in here. Impact is attributed to the hardware and
   the facility that physically cause it, never twice — layers 6, 7 and 8 have
   no footprint of their own, only an allocated share of somebody else's, in
   the same way they have no element set of their own. And every quantitative
   claim needs its system boundary stated, because almost every published
   number in this field is a different boundary wearing the same unit.

   `status` marks how well the thing is actually measured:
     measured   routinely disclosed on a defined boundary
     partial    disclosed by some operators, inconsistently
     poor       estimated, contested, or not disclosed at all
   ══════════════════════════════════════════════════════════════════════════ */
const ENVIRO={
lead:'Where the environmental cost of AI infrastructure actually falls, layer by layer. Most public discussion collapses it into one number for a data centre’s electricity, which is the part that is easiest to measure. How much of the total it makes up depends on the grid, the hardware’s lifetime and how heavily it is used.',
boundaries:[
  ['Operational versus embodied','Electricity used running a machine, against the energy and material cost of making it. For hardware on a four-to-six year replacement cycle, embodied impact is not a rounding error, and it sits in layers 2 and 3 rather than in the data centre.'],
  ['Site versus grid','A facility’s own emissions depend on the generation mix of the grid it draws from, at the hour it draws. Annual matching against renewable certificates and hourly matching against actual supply give very different answers for the same building.'],
  ['Consumption versus withdrawal','Water withdrawn and returned is not water consumed. Evaporative cooling consumes; closed-loop designs withdraw far less and spend electricity instead. The two are routinely reported as if they were the same quantity.'],
  ['Direct versus allocated','A model’s footprint is a share of a cluster’s, and a cluster’s is a share of a facility’s. Assigning a whole data centre to one workload is defensible only when the facility is dedicated to it.'],
 ],
facility:{
  lead:'The data centre is where the impact becomes visible, which is not the same as where it is created. These are the categories a facility is actually accountable for.',
  items:[
   {t:'Electricity',w:'The dominant operational impact, and the one that determines almost everything else. What matters is not the quantity alone but the carbon intensity of the supply at the hour of use, and whether new load is met by new clean generation or by displacing other consumers on existing capacity.',m:'MWh, and gCO₂e/kWh at the hour of use',s:'measured'},
   {t:'Water',w:'Consumed by evaporative cooling, and traded directly against electricity: closed-loop and air-cooled designs save water and spend power. The impact depends heavily on local water stress, which makes a single global figure close to meaningless.',m:'Litres consumed per MWh, against local basin stress',s:'partial'},
   {t:'Carbon — operational',w:'Scope 2 from purchased electricity, plus scope 1 from backup generation and refrigerant loss. Generator testing and refrigerant leakage are small relative to load but are direct emissions the operator controls outright.',m:'tCO₂e by scope, with the matching method stated',s:'partial'},
   {t:'Carbon — embodied',w:'The concrete, steel and copper in the building, and the manufacturing footprint of the hardware inside it. Semiconductor fabrication is energy- and water-intensive and uses process gases with very high global warming potential.',m:'tCO₂e per MW of critical load, building and IT separated',s:'poor'},
   {t:'Land and siting',w:'Footprint, and the local consequences that decide whether a site can be permitted at all: noise from cooling plant, traffic during construction, visual impact, and competition for grid capacity and water with existing users.',m:'Hectares, plus grid and water capacity taken',s:'partial'},
   {t:'Heat',w:'Almost all electricity drawn arrives back as low-grade heat. Rejecting it is a cost; reusing it into a district system is technically straightforward and commercially rare, because it requires a heat customer next door.',m:'MWh rejected against MWh reused',s:'poor'},
   {t:'Hardware at end of life',w:'Accelerators, drives and batteries retired on a cycle much shorter than the building. Recovery rates for the metals that matter are low, and the refresh cycle is getting shorter rather than longer.',m:'Tonnes, and the recovery rate by material',s:'poor'},
  ]},
layers:{
 1:{h:'Where the carbon actually is',w:'This layer decides the carbon intensity of everything above it. A data centre on a low-carbon grid and one on a coal-heavy grid have the same electricity bill in kWh and very different footprints. New large loads also raise a question that a facility-level figure hides: whether the load is met by new clean generation or by taking existing clean supply that something else was using.',
   drivers:['Generation mix at the hour of use, not the annual average','Whether new load brings new capacity or displaces other consumers','Backup generator testing and refrigerant loss as direct emissions','Transmission losses between generation and site'],
   reduce:['Hourly matching rather than annual certificate matching','Siting against genuine surplus clean capacity','Long-term contracts that fund new build rather than reallocate existing output','Grid-scale storage to firm intermittent supply'],
   bad:'Annual renewable matching lets a facility report zero emissions while drawing from a fossil grid at the hours it actually runs. The claim is accurate against its stated boundary and misleading about the physical system.',s:'partial'},
 2:{h:'The largest impact, and the least visible',w:'Mining, refining and high-purity processing are energy-intensive, water-intensive and locally disruptive in ways that do not appear on any data centre’s balance sheet. Rare earth separation in particular generates large volumes of process waste, some of it radioactive from the thorium and uranium that occur with the ore.',
   drivers:['Ore grade — falling grades mean more rock moved per tonne of metal','Energy intensity of smelting, refining and purification','Tailings, process waste and water contamination','Radioactive residues in rare earth separation'],
   reduce:['Recycling and recovery, which scale with the installed base rather than with new permits','Higher-grade or by-product sources where available','Process electrification on clean supply','Design changes that avoid the material altogether — magnet-free motor topologies, for example'],
   bad:'This is where the embodied footprint of the whole stack is created, and it is attributed to the mining and chemicals sector rather than to the technology that consumes the output. Nothing about that allocation is wrong; it just means a data centre’s reported footprint omits it.',s:'poor'},
 3:{h:'Energy, ultrapure water and process gases',w:'A leading-edge fab is an industrial chemical plant. It runs continuously, consumes very large quantities of ultrapure water, and uses fluorinated process gases with global warming potentials thousands of times that of carbon dioxide. Abatement equipment exists and is effective, but its performance varies and is inconsistently disclosed.',
   drivers:['Continuous high electrical load, largely independent of utilisation','Ultrapure water production and the wastewater treatment behind it','Perfluorinated compounds and nitrogen trifluoride in etch and clean steps','Yield — a scrapped wafer carries its full footprint'],
   reduce:['Abatement on fluorinated gas streams, and substitution where a process allows','Water recycling within the fab, which is already high at leading sites','Yield improvement, which cuts footprint per good die directly','Clean power contracting at fab scale'],
   bad:'Footprint per chip depends on yield, which is the number least likely to be disclosed. Published per-wafer figures therefore understate per-good-die impact by an unknown factor.',s:'partial'},
 4:{h:'Embodied impact on a short cycle',w:'Compute hardware carries the manufacturing footprint of layer 3 and adds its own from boards, metals, packaging and transport. What makes it consequential is the replacement cycle: hardware retired after four to six years amortises that embodied cost over a short life, and the cycle is shortening rather than lengthening.',
   drivers:['Replacement cycle length — shorter cycles raise embodied impact per useful year','Performance per watt, which decides operational energy for a given workload','Memory and networking, which draw power whether or not the accelerators are busy','Utilisation — idle hardware carries its embodied cost and produces nothing'],
   reduce:['Longer useful life where performance allows','Resale and redeployment into less demanding workloads','Higher utilisation, which is also the strongest commercial incentive','Recovery of gold, copper and rare earth magnets at end of life'],
   bad:'The same useful-life assumption that is load-bearing for reported earnings is load-bearing for embodied footprint, and the two arguments are made by different people who rarely reconcile them.',s:'poor'},
 5:{h:'Where it becomes visible and contested',w:'The facility is the point at which the whole stack’s impact becomes local, permittable and politically visible. Grid capacity, water and land are all things existing users already want, and a large load arriving in a constrained region is a distributional question before it is an environmental one.',
   drivers:['Cooling design — the electricity-against-water trade is settled here','Power usage effectiveness, and how honestly its boundary is drawn','Construction: concrete, steel and the transport behind them','Backup generation, refrigerants and fire suppression agents'],
   reduce:['Liquid cooling, which is more efficient and usually less water-intensive than evaporative','Heat reuse where a district or industrial customer exists','Low-carbon concrete and structural reuse','Siting against grid and water headroom rather than against land price'],
   bad:'Power usage effectiveness measures facility overhead, not efficiency of computation. A hall can improve its ratio while doing less useful work per unit of energy, and the number will look better.',s:'measured'},
 6:{h:'No footprint of its own',w:'Data has no physical footprint. What it has is an allocated share of the storage, compute, network and facility that hold and move it — and a peculiar property that makes it worth its own entry: stored data consumes energy continuously for as long as it is retained, whether or not anyone reads it.',
   drivers:['Retention policy — data kept forever is powered forever','Replication factor, which multiplies the footprint directly','Storage tier: flash, disk and tape differ by an order of magnitude at rest','Reprocessing, which re-reads entire corpora each time'],
   reduce:['Deletion on schedule, which is also a governance requirement','Tiering cold data down to disk or tape','Deduplication, which cuts both footprint and training cost','Fewer full reprocessing passes over the same corpus'],
   bad:'Storage footprint is invisible in every framing that measures training runs. A corpus retained and replicated for years may cost more energy at rest than the run that used it.',s:'poor'},
 7:{h:'An allocation problem, not a measurement',w:'Training runs are the most reported number in this field and among the least comparable. A published figure may or may not include data preparation, failed runs, hyperparameter search, evaluation, the embodied cost of the hardware or the facility overhead — and inference, which is continuous, now dominates the lifetime total for a widely used model.',
   drivers:['Whether failed runs and search are counted at all','Inference volume, which usually exceeds training within months of release','Model size against optimisation — distillation and quantisation cut serving cost sharply','Utilisation, since idle accelerators still draw power'],
   reduce:['Distillation, quantisation and compilation for serving','Routing, so that easy requests do not reach the largest model','Batching and caching','Siting training where clean supply is genuinely surplus'],
   bad:'Published training figures are not comparable to each other. Without the boundary stated — failed runs, evaluation, embodied hardware, facility overhead — the number carries no information beyond its own order of magnitude.',s:'poor'},
 8:{h:'Efficiency, and the rebound that follows it',w:'Agent software has no footprint of its own, but it decides how much inference happens. Every architectural choice here — how many model calls a task takes, which model handles them, how much context is resent — multiplies through to layer 7. It is also where efficiency gains are most likely to be spent on more usage rather than less energy.',
   drivers:['Calls per completed task, and how many of them were necessary','Context length resent on every turn','Retry and fallback behaviour on failure','Model selection — using a frontier model where a small one suffices'],
   reduce:['Routing to the smallest model that meets the requirement','Caching context and intermediate results','Deterministic workflows where a model call adds nothing','Measuring energy per completed task rather than per call'],
   bad:'Cost per token has fallen steadily while total consumption has risen faster. Efficiency improvements in this layer have so far been spent on more usage, and a per-call figure will show progress while the absolute total grows.',s:'poor'},
 9:{h:'Small in operation, long-lived in build',w:'Network equipment draws continuously but modestly against the layers around it. The larger environmental questions in this layer are physical: subsea cable installation across seabed habitat, terrestrial route construction, and the long service life of assets that are difficult to recover at end of life.',
   drivers:['Continuous draw at exchanges, cell sites, repeaters and landing stations','Seabed disturbance during subsea installation and repair','Route construction and the material in cable and conduit','Optics replacement at each speed generation'],
   reduce:['Traffic engineering and caching, which move less data further','Efficiency gains per bit, which have been large and continuous','Reuse of existing conduit and duct rather than new build','Recovery of copper and glass from retired cable'],
   bad:'Efficiency per bit improves steadily while total traffic grows faster, so the per-unit figure and the absolute figure point in opposite directions. Quoting only the first is common.',s:'poor'},
 10:{h:'Small per machine, unresolved at fleet scale',w:'An individual machine is a modest consumer. The environmental questions here are about materials and about what happens at scale: magnet and battery supply chains reaching back into layer 2, and an end-of-life picture for large fleets that essentially does not exist yet because large fleets do not yet exist.',
   drivers:['Battery chemistry, and the mining behind it','Magnet content, which follows motor architecture rather than being universal','Duty cycle and charging pattern, which decide operational energy','Service life, repairability and spares availability'],
   reduce:['Motor topologies that avoid rare-earth magnets where the application allows','Designing for repair and refurbishment rather than replacement','Battery recovery, which is better established than magnet recovery','Longer service life, which spreads embodied impact over more work'],
   bad:'Comparisons against the human labour a machine replaces are frequently made and almost never on a defensible boundary. They require the full task, environment, duty cycle, intervention rate and lifetime of both, and that comparison has not been published for any humanoid platform.',s:'poor'},
 },
open:[
  ['Hourly carbon accounting','Whether large loads are matched to clean supply at the hour of use, or only annually against certificates. The distinction changes reported footprints by a large factor and is not yet standard practice.'],
  ['Embodied footprint of accelerators','Published studies exist, but few. Google’s, from 2025, follows five TPU generations from raw material to disposal: electricity is about 70% of lifetime emissions counting its clean-power purchases, and about 90% without them. For the H100 machines of France’s Jean Zay supercomputer, a 2026 study splits a year’s footprint almost equally between manufacturing and operation. Results shift with the device, the boundary and the grid.',
   [['Google TPU study','https://arxiv.org/abs/2502.01671'],['Jean Zay study','https://arxiv.org/abs/2607.05408']]],
  ['Additionality of new generation','Whether power contracts fund new clean capacity or reallocate existing output. This is the single largest open question in layer 1 and it is a contracting question, not a technical one.'],
  ['Water at basin scale','Consumption figures mean little without local water stress. Facility-level disclosure exists; basin-level context usually does not.'],
  ['Inference against training','Lifetime energy for a widely deployed model is dominated by inference, and almost all published analysis measures training.'],
  ['End-of-life recovery','Recovery rates for magnets, cells and accelerator packages, and whether a refresh cycle measured in years can support a recycling industry at all.'],
 ]
};

/* The atlas card labels. These are the schematic's own short titles and
   descriptor lines, carried over from diagrams/infrastructure-map.svg when the
   atlas replaced it on the overview — the same words, in a table the renderer
   can read. The full layer names live in LAYERS; these are the diagram forms. */
const ATLAS_CARDS={
 l1    :{t:'Energy, power and utilities',s:['Generation · grids · storage · PPAs','On-site power · cooling · water']},
 l2    :{t:'Raw and processed materials',s:['Mining · refining · electronic grade','Metals · magnets · batteries · fibre']},
 l3    :{t:'Semiconductor ecosystem',s:['EDA · equipment · wafers · foundry','Packaging · memory · sensors · test']},
 l1p   :{t:'On-site electrical and thermal plant',s:['Substation · switchgear · UPS · busway','backup · liquid cooling · heat rejection']},
 l5    :{t:'AI data centre and cloud',s:['The enclosure housing central compute, data, models and cloud AI']},
 l4    :{t:'Central compute, memory and networking',s:['Accelerator racks · CPUs · HBM · storage · scale-up fabric · scale-out network']},
 l7    :{t:'Data and knowledge',s:['Databases · object storage · data lakes','Ingestion · curation · governance']},
 l8    :{t:'Training and cloud inference',s:['Pre-training · post-training · evaluation','Model serving · routing · optimisation']},
 l9    :{t:'Cloud agents and applications',s:['Retrieval · memory · tools · orchestration · identity · observability']},
 l6    :{t:'Connectivity',s:['Fibre · 5G · Subsea cables ','Wi-Fi · Satellite']},
 l10   :{t:'Embodied AI',s:['Robot · vehicle · drone']},
 sens  :{t:'Sensors',s:['Vision · tactile · audio · proprioception']},
 l4e   :{t:'Edge compute',s:['SoC · memory · storage · real-time I/O']},
 l8e   :{t:'Local models',s:['Perception · world model · policy']},
 l9e   :{t:'Agent and control',s:['Planning · tools · safety · control']},
 act   :{t:'Actuators',s:['Motors · drives · joints · grippers']},
 l1b   :{t:'Battery · power',s:['Thermal system']},
};

/* The atlas region names and the labels on the two flows between the machine
   and the world. Prose belongs here, not in the layout file — that one holds
   geometry only, so a wording change never touches a coordinate. */
const ATLAS_REGIONS_TEXT={
 foundations :{t:'Foundations',  s:['Natural resources conversion']},
 silicon     :{t:'Silicon',      s:['Device manufacture']},
 compute     :{t:'Compute',      s:['Land · building · operations']},
 intelligence:{t:'Intelligence', s:['Data, models and software']},
 network     :{t:'Network',      s:['Internet · telecommunications']},
 embodied    :{t:'Embodied AI',  s:['Deployed robots · smart devices']},
};
const ATLAS_WORLD_TEXT={t:'The physical world', s:'Energy, materials, human infrastructure',
 lede:'Not a layer, but the ground the stack is drawn from: where energy is captured, where materials are extracted, and where embodied machines eventually do the work. It feeds the base pair and takes the fleet’s work back.',
 reach:['Energy and raw materials out, into the foundations','Sensors in, actuators out, through the machine at the edge']};
const ATLAS_ROUTE_TEXT={};
