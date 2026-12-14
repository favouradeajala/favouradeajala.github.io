import {posts} from "./posts";
export {posts};
const maps=(names)=>names.map(([name,caption])=>({src:`maps/${name}.jpg`,caption}));
export const projects=[
{
  id:'landfill-story',
  title:'Where should a landfill go?',
  category:'Academic',
  org:'Federal University of Technology, Akure',
  course:'B.Tech. thesis · 2023',
  description:'A GIS-based landfill siting project for Akure South, Ondo State, Nigeria, combining suitability analysis with visual storytelling. This project is linked to both the StoryMap and the published journal article.',
  tags:['Landfill siting','Nigeria','Suitability analysis','GIS','Research'],
  image:'landfill.png',
  imageAlt:'Landfill site with heavy machinery and waste',
  link:'https://storymaps.arcgis.com/stories/309df6952891475eac6e0d65cd28878d',
  action:'Explore StoryMap',
  extraLinks:[{label:'Read publication',url:'https://ejesm.org/doi/v17i5.4'}],
  method:'Multi-criteria GIS suitability assessment', software:'GIS and ArcGIS StoryMaps', area:'Akure South, Nigeria'
},
{
  id:'journey-story',
  title:'From Nigeria to Salzburg',
  category:'Personal',
  org:'ArcGIS StoryMaps',
  description:'A personal StoryMap introducing my background, interests and journey into geospatial science, from Nigeria to Salzburg.',
  tags:['StoryMaps','Geocommunication','Journey'],
  image:'nigeria-to-salzburg.png',
  imageAlt:'Airplane flying above snowy mountains',
  link:'https://storymaps.arcgis.com/stories/1193e3bab8a44e838a78b41ca6408339',
  action:'Explore StoryMap',
  method:'Personal geographic storytelling', software:'ArcGIS StoryMaps'
},
{
  id:'mapping-story',
  title:'GIS Analyst & Geospatial Mapping',
  category:'Personal',
  org:'ArcGIS StoryMaps',
  description:'A StoryMap collection of selected geospatial work, cartography and visual narratives.',
  tags:['GIS','Maps','StoryMaps','Gallery'],
  image:'geospatial-mapping.png',
  imageAlt:'Landscape image with red location pin icon',
  link:'https://storymaps.arcgis.com/stories/30a0565f794248abbeb1aec23e98a95e',
  action:'Explore StoryMap', software:'ArcGIS StoryMaps', method:'Geospatial visual storytelling and map presentation'
},
{
  id:'health-dashboard',
  title:'Interactive dashboard on health facility ownership',
  category:'Dashboards',
  org:'ArcGIS Dashboards',
  description:'An interactive dashboard exploring health facility ownership in Nigeria. It helps communicate patterns in public and private facility distribution through geovisualization and dashboard design.',
  tags:['Health','Nigeria','Geovisualization','Dashboard'],
  embed:'https://www.arcgis.com/apps/dashboards/7eca8a07118040c1a3a60f395e176cc1',
  style:'grid',
  link:'https://www.arcgis.com/apps/dashboards/7eca8a07118040c1a3a60f395e176cc1#',
  action:'Open dashboard',
  software:'ArcGIS Dashboards', data:'GRID3 Nigeria · January 2025', method:'Mapping public and private facility ownership'
},
{id:'dome-fire',title:'Mapping the 2026 Dome Fire Burn Area with Sentinel-1 SAR',category:'Academic',org:'PLUS-CDE-S1',course:'Advanced Remote Sensing · University of Salzburg',description:'Pre- and post-fire Sentinel-1 radar imagery was used to map candidate burned areas in Yosemite. VH captured vegetation damage more clearly than VV; optical Sentinel-2 comparison highlighted limitations in complex terrain and lower-severity burns.',area:'Yosemite, California, USA',preFire:'Sentinel-1 IW GRD · 13 September 2026',postFire:'Sentinel-1 IW GRD · 19 October 2026',software:'ESA SNAP 14, QGIS',data:'Sentinel-1 IW GRD VV/VH; Sentinel-2 reference imagery',method:'Radiometric calibration, Lee Sigma filtering, DEM-assisted coregistration, backscatter change, −1.7 dB VH threshold, terrain correction and GDAL Sieve.',tags:['Sentinel-1','SAR','Remote sensing','Wildfire','Change detection','ESA SNAP','QGIS'],images:maps([['dome-study','Study area'],['dome-before-after','Before and after VH backscatter'],['dome-change','VH and VV backscatter change'],['dome-mask','Candidate burn mask'],['dome-optical','Sentinel-2 reference visualization']]),report:'dome-fire-report.pdf'},
{id:'wildfire',title:'Wildfire Risk Assessment – Vila Nova de Gaia, Portugal',category:'Personal',org:'Independent project',area:'Vila Nova de Gaia, Portugal',description:'Raster-based assessment integrating wildfire hazard and potential damage to map relative wildfire risk.',method:'Combine slope and land cover for susceptibility; classify hazard; estimate potential damage from vulnerability and economic value; combine hazard and potential damage.',software:'ArcMap, ArcGIS Pro, Raster Calculator, Spatial Analyst',data:'DEM and land use / land cover',tags:['Wildfire Risk','Environmental Resilience','Raster Analysis','LULC','ArcGIS Pro','Portugal'],images:maps([['wildfire-1','Wildfire assessment maps 1'],['wildfire-2','Wildfire assessment maps 2'],['wildfire-3','Wildfire assessment maps 3']]),blogId:'wildfire-risk'}
];

export const experience=[
['GIS Analyst','Brainiark Technologies','Feb – Jul 2025','Developed digital property layouts, land-use plans and spatial reports for land verification, zoning and real estate planning.'],
['GIS Analyst Intern','Ministry of Environment','Dec 2023 – Nov 2024','Developed flood hazard maps using satellite imagery, elevation models and hydrological data; conducted watershed delineation and land-cover analysis to support environmental and water resource management.']
];

export const volunteer=[
['Programs, Management and Operations Lead','Techoff Labs','Jan 2026 – Present','Coordinate programme execution, timelines, team communication, deliverables and operational workflows.'],
['Mentorship Coordinator','Women in Geospatial','Sep 2025 – Present','Coordinate international mentorship activities, mentor–mentee matching, progress tracking and community engagement.'],
['Geospatial Mentor','Milsat Aspirant Program','Jun 2024 – Mar 2025','Mentored over 70 learners in GIS, field mapping and data collection.']
];

export const skills=[
['Geospatial analysis',['Spatial analysis','LULC classification','NDVI','Flood hazard mapping','Watershed delineation','Suitability modelling','Data quality assurance']],
['Geovisualization',['Cartographic design','Web mapping','Dashboards','StoryMaps','ArcGIS Experience Builder','Visual storytelling']],
['Project & operations management',['Programme coordination','Team leadership','Stakeholder engagement','Logistics','Workflow improvement','Documentation & reporting']],
['People & thinking skills',['Mentoring','Communication','Analytical thinking','Problem solving','Collaboration','Adaptability']],
['Software & platforms',['ArcGIS Pro','ArcGIS Online','ArcGIS Dashboards','Survey123','QGIS','Google Earth Engine','OpenStreetMap','EnSAP','eCognition','ESA SNAP','ArcGIS Experience Builder','Canva','CapCut','Jira','Notion','ClickUp']],
['Developing skills',['Python (beginner)','JavaScript (beginner)','AI for Earth observation (emerging)']]
];

// Add blog posts here later. Use category either 'GIS & academic' or 'Life & reflections'.
// If a blog belongs to a project, give the post an id and add the same id as blogId on the project.
// Example:
// { id:'landfill-blog', title:'Why landfill siting matters', category:'GIS & academic', body:'Short summary here...' }


export const storyLinks={
  journey:projects.find(p=>p.id==='journey-story').link,
  mapping:projects.find(p=>p.id==='mapping-story').link
};

export const gallery=[{id:'city',title:'City Map',description:'Urban cartography and points of interest.',software:'QGIS',images:maps([['city','City map']])},{id:'forest',title:'Deforestation in Rondônia, Brazil',description:'Comparative visualization of forest cover and land-cover transformation.',images:maps([['deforestation','Deforestation map']])},{id:'population',title:'Urban Population Density in Africa',description:'Raster heat map of urban population density.',images:maps([['population','Population density']])},{id:'unemployment',title:'Spatial Distribution of Unemployment Rate in Nigeria',description:'Graduated symbol map based on 2023 labour force data.',images:maps([['unemployment','Unemployment rate']])}];
