const $=id=>document.getElementById(id);
const mobileVisitor=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0;
const visitKey='elsewhere-gallery-v9-visit-v2';
let lowRes=matchMedia('(pointer:coarse)').matches;
try{const saved=localStorage.getItem('elsewhere-low-res');if(saved!==null)lowRes=saved==='1'}catch{}
function syncLowRes(){const b=$('low-res');if(b){b.textContent='Mobile / Low Res: '+(lowRes?'On':'Off');b.setAttribute('aria-pressed',String(lowRes))}}
function toggleLowRes(){lowRes=!lowRes;try{localStorage.setItem('elsewhere-low-res',lowRes?'1':'0')}catch{}syncLowRes();if(renderer)resize();if(pondReflection){pondReflection.uniforms.uLiveReflection.value=0;pondReflection.invalidate()}}
$('low-res').addEventListener('click',toggleLowRes);syncLowRes();
// Wilf's official shop catalogue, snapshot 30 Dec 2026. Image pixels are from the
// artist's own listings; perspective crops and traced outlines exclude photo backgrounds.
const shopArtwork=[{"id":"wilf-shop-2","title":"Hand in hand is the only way to land","dimensions":"55 x 55cm","artist":"Wilf Frost","price":"£360.00","available":true,"source":"https://www.wilfisms.com/product-page/hand-in-hand-is-the-only-way-to-land","verified":true,"src":"assets/images/wilf-shop/02-hand-in-hand-is-the-only-way-to-land.webp","ratio":0.99391},{"id":"wilf-shop-3","title":"Angels","dimensions":"60 x 80cm","artist":"Wilf Frost","price":null,"available":false,"source":"https://www.wilfisms.com/product-page/angels","verified":true,"src":"assets/images/wilf-shop/03-angels.webp","ratio":0.80737},{"id":"wilf-shop-4","title":"Flying high (large)","dimensions":"60 x 80cm","artist":"Wilf Frost","price":"£160.00","available":true,"source":"https://www.wilfisms.com/product-page/flying-high-large","verified":true,"src":"assets/images/wilf-shop/04-flying-high-large.webp","ratio":0.80909},{"id":"wilf-shop-5","title":"Happy in their skins","dimensions":"60 x 80cm","artist":"Wilf Frost","price":"£350.00","available":true,"source":"https://www.wilfisms.com/product-page/happy-in-their-skins","verified":true,"src":"assets/images/wilf-shop/05-happy-in-their-skins.webp","ratio":0.8},{"id":"wilf-shop-6","title":"Red shoes, red heart","dimensions":"100 x 70cm","artist":"Wilf Frost","price":"£650.00","available":true,"source":"https://www.wilfisms.com/product-page/red-shoes-red-heart","verified":true,"src":"assets/images/wilf-shop/06-red-shoes-red-heart.webp","ratio":0.71455},{"id":"wilf-shop-7","title":"Into the sea, you & me","dimensions":"30 x 30cm","artist":"Wilf Frost","price":"£95.00","available":true,"source":"https://www.wilfisms.com/product-page/into-the-sea-you-me","verified":true,"src":"assets/images/wilf-shop/07-into-the-sea-you-me.webp","ratio":0.98803},{"id":"wilf-shop-8","title":"Cat and cactus","dimensions":"30 x 30cm","artist":"Wilf Frost","price":null,"available":false,"source":"https://www.wilfisms.com/product-page/cat-and-cactus","verified":true,"src":"assets/images/wilf-shop/08-cat-and-cactus.webp","ratio":0.96694},{"id":"wilf-shop-9","title":"The man with the cactus fingers","dimensions":"30 x 30cm","artist":"Wilf Frost","price":"£140.00","available":true,"source":"https://www.wilfisms.com/product-page/the-man-with-the-cactus-fingers","verified":true,"src":"assets/images/wilf-shop/09-the-man-with-the-cactus-fingers-crop38.webp","ratio":0.6591666666666667},{"id":"wilf-shop-10","title":"Tattooed angel","dimensions":"40 x 60cm","artist":"Wilf Frost","price":null,"available":false,"source":"https://www.wilfisms.com/product-page/tattooed-angel","verified":true,"src":"assets/images/wilf-shop/10-tattooed-angel.webp","ratio":0.74837},{"id":"wilf-shop-11","title":"Happy in our skins","dimensions":"40 x 50cm","artist":"Wilf Frost","price":null,"available":false,"source":"https://www.wilfisms.com/product-page/happy-in-our-skins","verified":true,"src":"assets/images/wilf-shop/11-happy-in-our-skins-crop38.webp","ratio":0.665},{"id":"wilf-shop-12","title":"Tree Hugger (large)","dimensions":"100 x 60cm","artist":"Wilf Frost","price":"£750.00","available":true,"source":"https://www.wilfisms.com/product-page/tree-hugger-large","verified":true,"src":"assets/images/wilf-shop/12-tree-hugger-large.webp","ratio":0.55636},{"id":"wilf-shop-13","title":"This city is mine","dimensions":"70 x 50cm","artist":"Wilf Frost","price":"£240.00","available":true,"source":"https://www.wilfisms.com/product-page/this-city-is-mine-1","verified":true,"src":"assets/images/wilf-shop/13-this-city-is-mine-1.webp","ratio":1.31691},{"id":"wilf-shop-14","title":"A mermaids tale","dimensions":"12 x 80cm","artist":"Wilf Frost","price":"£180.00","available":true,"source":"https://www.wilfisms.com/product-page/a-mermaids-tale","verified":true,"src":"assets/images/wilf-shop/14-a-mermaids-tale-trim37.webp","ratio":0.16239},{"id":"wilf-shop-15","title":"Gustav and his cat","dimensions":"12 x 80cm","artist":"Wilf Frost","price":"£180.00","available":true,"source":"https://www.wilfisms.com/product-page/gustav-and-his-cat","verified":true,"src":"assets/images/wilf-shop/15-gustav-and-his-cat-full42.webp","ratio":0.22166666666666668},{"id":"wilf-shop-16","title":"Spindrift","dimensions":"98 x 16cm","artist":"Wilf Frost","price":"£200.00","available":true,"source":"https://www.wilfisms.com/product-page/spindrift","verified":true,"src":"assets/images/wilf-shop/16-spindrift.webp","ratio":0.16909,"poly":[[0.0473,0.0003],[0.2868,0.0003],[0.6024,0.0182],[0.6894,0.0497],[0.9724,0.0767],[0.9506,0.1712],[0.8962,0.2656],[0.918,0.3601],[0.9071,0.4905],[0.9288,0.6074],[0.9724,0.7289],[0.9724,0.8728],[0.9941,0.9402],[0.9833,0.9897],[0.7547,0.9987],[0.5371,0.9852],[0.3847,0.9672],[0.2215,0.9807],[0.1235,0.9537],[0.08,0.8638],[0.0365,0.7918],[0.0256,0.7019],[0.0256,0.6074],[0.0038,0.513],[0.0147,0.405],[0.0256,0.3106],[0.0147,0.2071],[0.0147,0.0992]]},{"id":"wilf-shop-17","title":"The big swim","dimensions":"50 x 70cm","artist":"Wilf Frost","price":"£240.00","available":true,"source":"https://www.wilfisms.com/product-page/the-big-swim","verified":true,"src":"assets/images/wilf-shop/17-the-big-swim.webp","ratio":0.77157},{"id":"wilf-shop-18","title":"From Turin to Catford","dimensions":"70 x 50cm","artist":"Wilf Frost","price":"£240.00","available":true,"source":"https://www.wilfisms.com/product-page/from-turin-to-catford","verified":true,"src":"assets/images/wilf-shop/18-from-turin-to-catford.webp","ratio":1.30351},{"id":"wilf-shop-19","title":"Flying high","dimensions":"40 x 50cm","artist":"Wilf Frost","price":"£240.00","available":true,"source":"https://www.wilfisms.com/product-page/flying-high","verified":true,"src":"assets/images/wilf-shop/19-flying-high-trim37.webp","ratio":0.8107},{"id":"wilf-shop-20","title":"Tree Hugger II","dimensions":"20 x 50cm","artist":"Wilf Frost","price":"£120.00","available":true,"source":"https://www.wilfisms.com/product-page/tree-hugger-ii","verified":true,"src":"assets/images/wilf-shop/20-tree-hugger-ii-trim37.webp","ratio":0.39504},{"id":"wilf-shop-21","title":"Tree Hugger","dimensions":"20 x 50cm","artist":"Wilf Frost","price":"£120.00","available":true,"source":"https://www.wilfisms.com/product-page/tree-hugger","verified":true,"src":"assets/images/wilf-shop/21-tree-hugger-trim37.webp","ratio":0.4004},{"id":"wilf-shop-22","title":"Heart Donor (starry night)","dimensions":"30 x 40cm","artist":"Wilf Frost","price":"£140.00","available":true,"source":"https://www.wilfisms.com/product-page/heart-donor-starry-night","verified":true,"src":"assets/images/wilf-shop/22-heart-donor-starry-night-crop38.webp","ratio":0.7437722419928826},{"id":"wilf-shop-23","title":"Owl","dimensions":"27 x 14 x 7cm","artist":"Wilf Frost","price":"£180.00","available":true,"source":"https://www.wilfisms.com/product-page/owl","verified":true,"src":"assets/images/wilf-shop/23-owl.webp","ratio":0.20727,"poly":[[0.0803,0.0444],[0.1928,0.0178],[0.3695,0],[0.5462,0.0044],[0.7229,0.0266],[0.8193,0.0755],[0.8353,0.1998],[0.8996,0.3641],[0.9478,0.5329],[0.9639,0.715],[0.996,0.9148],[0.9799,0.9903],[0.7068,0.9992],[0.3855,0.9903],[0.2249,0.9725],[0.1928,0.8926],[0.1446,0.7594],[0.0964,0.635],[0.0482,0.4929],[0.0161,0.3286],[0,0.2087],[0.0161,0.1155]],"sculpture":true},{"id":"wilf-shop-24","title":"Heart Donor (purple)","dimensions":"60 x 50cm","artist":"Wilf Frost","price":"£180.00","available":true,"source":"https://www.wilfisms.com/product-page/heart-donor-purple","verified":true,"src":"assets/images/wilf-shop/24-heart-donor-purple-trim37.webp","ratio":0.82503},{"id":"wilf-shop-25","title":"My feathered friend","dimensions":"60 x 70cm","artist":"Wilf Frost","price":"£350.00","available":true,"source":"https://www.wilfisms.com/product-page/my-feathered-friend","verified":true,"src":"assets/images/wilf-shop/25-my-feathered-friend-trim37.webp","ratio":0.84583},{"id":"wilf-shop-26","title":"Ikon II","dimensions":"15 x 40cm","artist":"Wilf Frost","price":"£120.00","available":true,"source":"https://www.wilfisms.com/product-page/ikon-ii","verified":true,"src":"assets/images/wilf-shop/26-ikon-ii.webp","ratio":0.55063,"poly":[[0.0016,0.0249],[0.042,0.0249],[0.0905,0.0012],[0.2926,0.0071],[0.5027,0.0012],[0.6886,0.0012],[0.8745,0.0071],[0.923,0.0843],[0.9553,0.1673],[0.9876,0.2801],[0.9957,0.4225],[0.9876,0.5945],[0.9876,0.7547],[0.9876,0.9862],[0.8502,0.998],[0.0501,0.998],[0.0339,0.7844],[0.0259,0.5767],[0.0097,0.3809],[0.0016,0.2267]]},{"id":"wilf-shop-27","title":"Jink","dimensions":"17 x 30cm","artist":"Wilf Frost","price":"£90.00","available":true,"source":"https://www.wilfisms.com/product-page/jink","verified":true,"src":"assets/images/wilf-shop/27-jink.webp","ratio":0.57,"poly":[[0.001,0.0108],[0.1491,0.0058],[0.4168,0.0007],[0.7017,0.0007],[0.9979,0.0007],[0.9979,0.1066],[0.9922,0.2276],[0.9865,0.3536],[0.9808,0.4746],[0.9751,0.6209],[0.9694,0.7469],[0.9637,0.8679],[0.958,0.9939],[0.7985,0.999],[0.5251,0.999],[0.2972,0.9889],[0.0807,0.9889],[0.0352,0.8477],[0.0238,0.6662],[0.0124,0.4898],[0.0067,0.3436],[0.001,0.1973]]},{"id":"wilf-shop-28","title":"Tide Beyond The Sand","dimensions":"12 x 180cm","artist":"Wilf Frost","price":"£250.00","available":true,"source":"https://www.wilfisms.com/product-page/tide-beyond-the-sand","verified":true,"src":"assets/images/wilf-shop/28-tide-beyond-the-sand.webp","ratio":0.06545,"poly":[[0.2398,0.013],[0.4214,0.0001],[0.7326,0.0044],[0.9142,0.013],[0.9661,0.0558],[0.979,0.163],[0.9661,0.2701],[0.9531,0.3859],[0.9272,0.4802],[0.9012,0.5787],[0.8882,0.6559],[0.9012,0.7373],[0.9012,0.8188],[0.8753,0.8831],[0.7845,0.9345],[0.6548,0.9773],[0.4992,0.9988],[0.0453,0.9988],[0.0064,0.9773],[0.0324,0.8959],[0.0713,0.8188],[0.0194,0.8059],[0.162,0.7373],[0.162,0.6302],[0.175,0.5145],[0.162,0.3987],[0.162,0.2873],[0.162,0.163],[0.2009,0.0816],[0.2139,0.0387]]},{"id":"wilf-shop-29","title":"Mr Botanical","dimensions":"30 x 40cm","artist":"Wilf Frost","price":"£140.00","available":true,"source":"https://www.wilfisms.com/product-page/mr-botanical","verified":true,"src":"assets/images/wilf-shop/29-mr-botanical-trim37.webp","ratio":1.37103},{"id":"wilf-shop-30","title":"Eye Feel Love","dimensions":"60 x 20cm","artist":"Wilf Frost","price":"£120.00","available":true,"source":"https://www.wilfisms.com/product-page/eye-feel-love","verified":true,"src":"assets/images/wilf-shop/30-eye-feel-love.webp","ratio":3.11615},{"id":"wilf-shop-31","title":"Rainbow Jumper","dimensions":"17 x 34cm","artist":"Wilf Frost","price":"£75.00","available":true,"source":"https://www.wilfisms.com/product-page/rainbow-jumper","verified":true,"src":"assets/images/wilf-shop/31-rainbow-jumper-trim37.webp","ratio":0.48652},{"id":"wilf-shop-32","title":"This City Is Mine","dimensions":"17 x 34cm","artist":"Wilf Frost","price":"£75.00","available":true,"source":"https://www.wilfisms.com/product-page/this-city-is-mine","verified":true,"src":"assets/images/wilf-shop/32-this-city-is-mine-trim37.webp","ratio":0.49898},{"id":"wilf-shop-33","title":"Ikon III","dimensions":"15 x 30cm","artist":"Wilf Frost","price":"£120.00","available":true,"source":"https://www.wilfisms.com/product-page/ikon-iii","verified":true,"src":"assets/images/wilf-shop/33-ikon-iii-trim37.webp","ratio":0.22344},{"id":"wilf-shop-34","title":"Bread of Heaven","dimensions":"21 x 40cm","artist":"Wilf Frost","price":"£140.00","available":true,"source":"https://www.wilfisms.com/product-page/bread-of-heaven","verified":true,"src":"assets/images/wilf-shop/34-bread-of-heaven.webp","ratio":0.55622,"poly":[[0,0.007],[0.0753,0.0209],[0.1694,0.0837],[0.2446,0.1605],[0.3481,0.2582],[0.3952,0.2512],[0.4328,0.1814],[0.3858,0.1116],[0.3858,0.0698],[0.4328,0.0209],[0.4987,0],[0.5551,0.007],[0.5927,0.0488],[0.6022,0.1047],[0.5739,0.1675],[0.5739,0.2372],[0.6304,0.2721],[0.7433,0.1814],[0.8374,0.0907],[0.922,0.0279],[0.9785,0.007],[0.9973,0.014],[0.9879,0.2093],[0.9879,0.4117],[0.9879,0.5931],[0.9879,0.8234],[0.9879,0.9839],[0.7245,0.9978],[0.3763,0.9978],[0.0376,0.9908],[0.0188,0.8094],[0.0188,0.5791],[0.0094,0.3628],[0,0.1675]]},{"id":"wilf-shop-35","title":"A Pocket Full of Posies","dimensions":"8 x 90cm","artist":"Wilf Frost","price":null,"available":false,"source":"https://www.wilfisms.com/product-page/a-pocket-full-of-posies","verified":true,"src":"assets/images/wilf-shop/35-a-pocket-full-of-posies.webp","ratio":0.08455,"poly":[[0.03,0.0138],[0.2591,0.0049],[0.7173,0.0004],[0.8891,0.0093],[0.9177,0.0541],[0.932,0.1705],[0.9177,0.3093],[0.9464,0.457],[0.9607,0.6048],[0.975,0.757],[0.9893,0.8868],[0.9893,0.9853],[0.8605,0.9987],[0.3307,0.9987],[0.1302,0.9808],[0.1159,0.8734],[0.1016,0.7525],[0.0873,0.6227],[0.073,0.466],[0.0443,0.3361],[0.03,0.2018],[0.0014,0.0944]]},{"id":"wilf-shop-36","title":"Give Me Your Answer Do","dimensions":"9 x 102cm","artist":"Wilf Frost","price":null,"available":false,"source":"https://www.wilfisms.com/product-page/give-me-your-answer-do","verified":true,"src":"assets/images/wilf-shop/36-give-me-your-answer-do.webp","ratio":0.09364,"poly":[[0.0181,0.0045],[0.3422,0.0045],[0.6788,0],[0.8658,0.0135],[0.9032,0.072],[0.9032,0.1575],[0.9156,0.2341],[0.953,0.3331],[0.978,0.4231],[0.9904,0.5401],[0.9904,0.6572],[0.9655,0.7607],[0.978,0.8732],[0.9904,0.9902],[0.8658,0.9992],[0.2051,0.9992],[0.043,0.9902],[0.043,0.8642],[0.043,0.7427],[0.0306,0.6211],[0.0306,0.4996],[0.0306,0.3736],[0.0056,0.2431],[0.0056,0.135],[0.0056,0.054]]}];
const art=shopArtwork.filter(item=>!item.sculpture);
const owlArtwork=shopArtwork.find(item=>item.sculpture);
const wilfById=n=>art.find(item=>item.id==='wilf-shop-'+n);
const northArtwork=[2,5,6,7,8,9,10,11,12,13,17,18].map(wilfById);
const westArtwork=[16,3,28,35,4,36,26,34,27].map(wilfById);
const upperArtwork=[14,15,19,20,21,22,24,25,29,30,31,32,33].map(wilfById);
// Keep both existing driftwood sculpture models exactly as built.
const driftwoodExhibits=[
 {id:'wilf-driftwood-babushkas',artist:'Wilf Frost',title:"Babushka's, painted sculptures",verified:true,sculpture:true,dimensions:'38 x 8 x 7cm',price:'£140.00',available:true,src:'assets/images/wilf-driftwood-babushkas.jpg',source:'https://www.wilfisms.com/product-page/babushka-s-painted-sculptures'},
 {id:'wilf-driftwood-number-5',artist:'Wilf Frost',title:'Number 5',verified:true,sculpture:true,notListed:true,src:'assets/images/wilf-driftwood-number-5.jpg',source:'https://www.wilfisms.com/painting-on-reclaimed-materials'}
];

// Eight selected works for Amanda Frank's dedicated basement exhibition.
const amandaSeries='|mas·quer·ades|';
const PASS_ASSETS='assets/elsewhere-v10-texture-pass/';
const scottArt=[{"id": "doctors-of-space-fusing-your-synapses", "artist": "Doctors of Space", "title": "Fusing Your Synapses", "ratio": 1.0, "src": "assets/elsewhere-v10-texture-pass/doctors-of-space-fusing-your-synapses.jpg", "source": "https://doctorsofspace.bandcamp.com", "albumCover": true}, {"id": "dr-space-music-for-italian-restaurants-on-neptune", "artist": "Dr Space", "title": "Music for Italian Restaurants on Neptune", "ratio": 1.0, "src": "assets/elsewhere-v10-texture-pass/dr-space-music-for-italian-restaurants-on-neptune.jpg", "source": "https://drspace1.bandcamp.com", "albumCover": true}, {"id": "oresund-space-collective-progably-youre-wrong", "artist": "Øresund Space Collective", "title": "Progably you're Wrong", "ratio": 1.0, "src": "assets/elsewhere-v10-texture-pass/oresund-space-collective-progably-youre-wrong.jpg", "source": "https://oresundspacecollective.bandcamp.com", "albumCover": true}];
const expressiveArt=[{"id": "expressive-01", "artist": "Expressive Arts", "title": "Artwork 01", "ratio": 1.0327, "src": "assets/elsewhere-v10-texture-pass/expressive-01.webp"}, {"id": "expressive-02", "artist": "Expressive Arts", "title": "Artwork 02", "ratio": 0.7875, "src": "assets/elsewhere-v10-texture-pass/expressive-02.webp"}, {"id": "expressive-04", "artist": "Expressive Arts", "title": "Artwork 04", "ratio": 1.0, "src": "assets/elsewhere-v10-texture-pass/expressive-04.webp"}, {"id": "expressive-photo-01", "artist": "Expressive Arts", "title": "Photograph 01", "ratio": 0.7561, "src": "assets/elsewhere-v10-texture-pass/expressive-photo-01.webp"}, {"id": "expressive-photo-02", "artist": "Expressive Arts", "title": "Photograph 02", "ratio": 0.9512, "src": "assets/elsewhere-v10-texture-pass/expressive-photo-02.webp"}, {"id": "expressive-photo-03", "artist": "Expressive Arts", "title": "Photograph 03", "ratio": 0.8731, "src": "assets/elsewhere-v10-texture-pass/expressive-photo-03.webp"}, {"id": "expressive-photo-04", "artist": "Expressive Arts", "title": "Photograph 04", "ratio": 0.7958, "src": "assets/elsewhere-v10-texture-pass/expressive-photo-04.webp"}, {"id": "expressive-photo-05", "artist": "Expressive Arts", "title": "Photograph 05", "ratio": 0.8014, "src": "assets/elsewhere-v10-texture-pass/expressive-photo-05.webp"}, {"id": "expressive-photo-06", "artist": "Expressive Arts", "title": "Photograph 06", "ratio": 0.8032, "src": "assets/elsewhere-v10-texture-pass/expressive-photo-06.webp"}, {"id": "expressive-photo-07", "artist": "Expressive Arts", "title": "Photograph 07", "ratio": 0.7958, "src": "assets/elsewhere-v10-texture-pass/expressive-photo-07.webp"}, {"id": "expressive-photo-08", "artist": "Expressive Arts", "title": "Photograph 08", "ratio": 0.8032, "src": "assets/elsewhere-v10-texture-pass/expressive-photo-08.webp"}, {"id": "expressive-photo-09", "artist": "Expressive Arts", "title": "Photograph 09", "ratio": 0.7861, "src": "assets/elsewhere-v10-texture-pass/expressive-photo-09.webp"}, {"id": "expressive-photo-10", "artist": "Expressive Arts", "title": "Photograph 10", "ratio": 0.7349, "src": "assets/elsewhere-v10-texture-pass/expressive-photo-10.webp"}, {"id": "expressive-photo-11", "artist": "Expressive Arts", "title": "Photograph 11", "ratio": 0.6667, "src": "assets/elsewhere-v10-texture-pass/expressive-photo-11.webp"}];
const expressiveRound={"id": "expressive-round-framed", "artist": "Expressive Arts", "title": "Circular artwork", "ratio": 1.0, "src": "assets/elsewhere-v10-texture-pass/expressive-round-framed.webp"};
const expressiveBio="Expressive Arts\n\nI have a passion for fashion and an eye for the unusual — if it sits still long enough, I'm likely to paint on it. Vinyl, clothes, furniture, top hats, backdrops: no surface is safe. Upcycling is my favourite kind of alchemy, breathing new life into the unused and disregarded.\n\nI studied Interior Design and Architecture at Ravensbourne, graduating from the Royal College of Art in 1998, then worked in TV and film as a set designer, art director and prop master. I co-ran Itsy Bitsy Vintage, creating bespoke lingerie from vintage materials and showing at London Fashion Week four years running. Alongside, I trained as a teacher and spent 20 years teaching art, using making as a way to regulate, reflect and reconnect.\n\nNow I focus on reviving forgotten treasures and collaborating on bold ideas — bringing stories, surfaces and spaces back to life.";
const alienArt=[{"id": "linde-05-alien-figure", "artist": "Amanda Frank", "title": "Work 05", "ratio": 0.5458, "src": "assets/elsewhere-v10-texture-pass/linde-05-alien-figure.webp", "linde": true, "verified": false}, {"id": "linde-07", "artist": "Amanda Frank", "title": "Work 07", "ratio": 2.2222, "src": "assets/elsewhere-v10-texture-pass/linde-07.webp", "linde": true, "verified": false}, {"id": "linde-08", "artist": "Amanda Frank", "title": "Work 08", "ratio": 2.3033, "src": "assets/elsewhere-v10-texture-pass/linde-08.webp", "linde": true, "verified": false}, {"id": "linde-09", "artist": "Amanda Frank", "title": "Work 09", "ratio": 1.4252, "src": "assets/elsewhere-v10-texture-pass/linde-09.webp", "linde": true, "verified": false}, {"id": "linde-10", "artist": "Amanda Frank", "title": "Work 10", "ratio": 0.51, "src": "assets/elsewhere-v10-texture-pass/linde-10.webp", "linde": true, "verified": false}, {"id": "linde-11", "artist": "Amanda Frank", "title": "Work 11", "ratio": 0.84, "src": "assets/elsewhere-v10-texture-pass/linde-11.webp", "linde": true, "verified": false}, {"id": "linde-13", "artist": "Amanda Frank", "title": "Work 13", "ratio": 1.1988, "src": "assets/elsewhere-v10-texture-pass/linde-13.webp", "linde": true, "verified": false}, {"id": "linde-15", "artist": "Amanda Frank", "title": "Work 15", "ratio": 1.9967, "src": "assets/elsewhere-v10-texture-pass/linde-15.webp", "linde": true, "verified": false}, {"id": "linde-16", "artist": "Amanda Frank", "title": "Work 16", "ratio": 2.0408, "src": "assets/elsewhere-v10-texture-pass/linde-16.webp", "linde": true, "verified": false}, {"id": "linde-17-large-figure-trees", "artist": "Amanda Frank", "title": "Work 17", "ratio": 0.6892, "src": "assets/elsewhere-v10-texture-pass/linde-17-large-figure-trees.webp", "linde": true, "verified": false}, {"id": "linde-18-veined-face", "artist": "Amanda Frank", "title": "Work 18", "ratio": 0.7258, "src": "assets/elsewhere-v10-texture-pass/linde-18-veined-face.webp", "linde": true, "verified": false}];
// Orient the original scans by the painted figure, without rewriting the artist's files.
const alienTurns={'linde-07':90,'linde-08':90,'linde-10':180,'linde-11':180,'linde-13':90,'linde-15':-90,'linde-16':-90};
for(const item of alienArt){item.turn=alienTurns[item.id]||0;if(Math.abs(item.turn)===90)item.ratio=1/item.ratio;}
const iKnowBio="I KNOW YOU — Amanda Frank. The alien pieces are inspired by the poem 'I Know You' by Henry Rollins, from Black Coffee Blues (1992). The poem speaks to the outsider: too short, bad skin, words that didn't work, learning to be invisible — and finding, in solitude, a hard-won ally. These figures are that outsider, seen from inside.";
const amandaBiography="Amanda Frank is an artist based in the Serra da Estrela, Portugal. Her work explores identity, masks and transformation — the faces we show, and the ones underneath. Working across image and object, she makes pieces that are intimate, strange and quietly theatrical. Her series |mas·quer·ades| is currently showing in Elsewhere, the Black Unicorn gallery.";
const lindeArt=[{"id": "linde-01-blue-hair-portrait", "artist": "Amanda Frank", "title": "Work 01", "ratio": 0.7417, "src": "assets/elsewhere-v10-texture-pass/linde-01-blue-hair-portrait.webp", "linde": true, "verified": false}, {"id": "linde-02-red-hair-portrait", "artist": "Amanda Frank", "title": "Work 02", "ratio": 0.7267, "src": "assets/elsewhere-v10-texture-pass/linde-02-red-hair-portrait.webp", "linde": true, "verified": false}, {"id": "linde-03-sleeping-figure", "artist": "Amanda Frank", "title": "Work 03", "ratio": 0.7267, "src": "assets/elsewhere-v10-texture-pass/linde-03-sleeping-figure.webp", "linde": true, "verified": false}, {"id": "linde-04-teal-face", "artist": "Amanda Frank", "title": "Work 04", "ratio": 0.7267, "src": "assets/elsewhere-v10-texture-pass/linde-04-teal-face.webp", "linde": true, "verified": false}, {"id": "linde-06-abstract-forms", "artist": "Amanda Frank", "title": "Work 06", "ratio": 0.7242, "src": "assets/elsewhere-v10-texture-pass/linde-06-abstract-forms.webp", "linde": true, "verified": false}, {"id": "linde-12", "artist": "Amanda Frank", "title": "Work 12", "ratio": 0.7967, "src": "assets/elsewhere-v10-texture-pass/linde-12.webp", "linde": true, "verified": false}, {"id": "linde-14", "artist": "Amanda Frank", "title": "Work 14", "ratio": 0.6019, "src": "assets/elsewhere-v10-texture-pass/linde-14.webp", "linde": true, "verified": false}, {"id": "linde-19", "artist": "Amanda Frank", "title": "Work 19", "ratio": 0.7025, "src": "assets/elsewhere-v10-texture-pass/linde-19.webp", "linde": true, "verified": false}];
// These two alien works belong to I KNOW YOU, per Laurence's placement and rotation review.
const movedAlienTurns={'linde-12':180,'linde-06-abstract-forms':-90};
for(const id of Object.keys(movedAlienTurns)){const i=lindeArt.findIndex(item=>item.id===id);if(i<0)throw new Error('Unassigned I KNOW YOU work: '+id);const [item]=lindeArt.splice(i,1);item.turn=movedAlienTurns[id];if(Math.abs(item.turn)===90)item.ratio=1/item.ratio;alienArt.push(item);}
const amandaReplacements={'linde-05-alien-figure':['05',963,1600],'linde-06-abstract-forms':['06',1600,1190],'linde-17-large-figure-trees':['17',1080,1600]};
for(const item of alienArt){const corrected=amandaReplacements[item.id];if(corrected){const [n,w,h]=corrected;item.src=PASS_ASSETS+'amanda-frank-work-'+n+'.webp';item.ratio=w/h;item.turn=0;}}
lindeArt.find(item=>item.id==='linde-19').turn=180;
const amandaCropFixes={'linde-09':{turn:-90,crop:[.030,.060,.045,.005]},'linde-13':{turn:90,crop:[.050,.158,.040,.060]}};
for(const item of alienArt){const fix=amandaCropFixes[item.id];if(!fix)continue;const originalRatio=Math.abs(item.turn)===90?1/item.ratio:item.ratio;const [l,t,r,b]=fix.crop;const ratio=originalRatio*(1-l-r)/(1-t-b);item.turn=fix.turn;item.crop=fix.crop;item.ratio=Math.abs(item.turn)===90?1/ratio:ratio;}

const names={atrium:'Atrium',north:'Gallery I',west:'Gallery II',shop:'Gift shop',cinema:'Projection dome',garden:'Outside',meditation:'Meditation garden',sauna:'Sunleaf Sauna',upper:'Upper gallery',library:'The library',terrace:'Library terrace',stairs:'Spiral staircase',lift:'Elevator',underground:'Amanda Frank · |mas·quer·ades|',extra:'I KNOW YOU · Amanda Frank',theatre:'Black box theatre',escape:'Fire escape'};
const films=[{id:'Rp7op43eUYw',title:'Light Machine'},{id:'ObaIEBai33Q',title:'Chill Out Space – Celestial Vision'},{id:'crDyjXmDb28',title:'Departures'},{id:'b_eLcfwnf6Y',title:'Film 4'}];
// Rear retreat: the existing sauna is turned to face back towards the dome.
const SAUNA={x:10,z:62,half:2.08,y0:.10,y1:2.86,depth:3.85,doorX:-.94,doorW:1.08};
const saunaWorld=(x,z)=>({x:SAUNA.x-x,z:SAUNA.z-z});
const saunaLocal=(x,z)=>({x:SAUNA.x-x,z:SAUNA.z-z});
const places={atrium:[0,5.6,0],north:[0,-12,0],west:[-13,0,Math.PI/2],shop:[13,0,-Math.PI/2],cinema:[0,16.3,Math.PI],garden:[0,-30.5,0],meditation:[0,-81.4,0],sauna:[SAUNA.x,SAUNA.z-7.2,Math.PI],upper:[8.75,4.7,Math.PI/2]};
let THREE,scene,camera,renderer,started=false,room='atrium',yaw=0,pitch=0,keys=new Set(),walls=[],targets=[],textureLoader,dialog=$('detail'),productsPromise,projected=[],outlooks=[],gardenPlants=[],gardenWater=null;
const el=(tag,cls,text)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(text)a.textContent=text;return a};
const touchMoves=new Map();let sceneGesture=null,holdTimer=null;
function releaseTouch(id){touchMoves.delete(id);document.querySelectorAll('[data-move]').forEach(b=>b.toggleAttribute('data-held',[...touchMoves.values()].includes(b.dataset.move)))}
function cancelSceneGesture(){if(holdTimer!==null){clearTimeout(holdTimer);holdTimer=null}if(sceneGesture)releaseTouch(sceneGesture.id);sceneGesture=null}
function clearTouchMovement(){cancelSceneGesture();touchMoves.clear();document.querySelectorAll('[data-move]').forEach(b=>b.removeAttribute('data-held'))}
const artworkOrbits=[];let artworkOrbit=null,orbitCandidate=null,orbitUIKey='',guidedWalk=null,guideStatusUntil=0;
const clearMovement=()=>{keys.clear();clearTouchMovement();stopArtworkOrbit();stopGuidedWalk()};
const moving=k=>keys.has(k)||[...touchMoves.values()].includes(k);
window.addEventListener('blur',clearMovement);window.addEventListener('pagehide',clearMovement);window.addEventListener('orientationchange',clearMovement);document.addEventListener('visibilitychange',clearMovement);
window.addEventListener('pointerup',e=>{releaseTouch(e.pointerId);if(sceneGesture?.id===e.pointerId)cancelSceneGesture()});
window.addEventListener('pointercancel',e=>{releaseTouch(e.pointerId);if(sceneGesture?.id===e.pointerId)cancelSceneGesture()});
for(const event of ['touchend','touchcancel'])window.addEventListener(event,e=>{if(!e.touches.length)clearTouchMovement()},{passive:true});
function closeMobileMenus(){for(const [id,panel] of [['mobile-controls-toggle','gallery-controls'],['room-toggle','room-panel']]){const b=$(id),p=$(panel);if(b&&p){b.setAttribute('aria-expanded','false');p.dataset.open='false'}}}
function setupMobileMenus(){
 for(const [id,panel] of [['mobile-controls-toggle','gallery-controls'],['room-toggle','room-panel']]){
  const b=$(id),p=$(panel);if(!b||!p)continue;
  b.addEventListener('click',()=>{const open=p.dataset.open!=='true';closeMobileMenus();clearMovement();p.dataset.open=String(open);b.setAttribute('aria-expanded',String(open))});
 }
}
setupMobileMenus();
function showDialog(title,content){closeMobileMenus();clearMovement();dialog.classList.remove('film-view','reading-view','mps-view');$('detail-title').textContent=title;$('detail-body').replaceChildren(content);if(!dialog.open)dialog.showModal()}
$('detail-close').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{if(dialog.open)return;$('detail-body').replaceChildren();dialog.classList.remove('film-view','reading-view','mps-view');if(!started)try{getAudioBridge()?.setGain(gallerySession,1)}catch{}});dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
function orientedArtImage(item){
 const im=el('img');im.alt=item.artist+' — '+item.title;
 if(!item.turn&&!item.crop){im.src=item.src;return im;}
 const c=el('canvas');c.setAttribute('role','img');c.setAttribute('aria-label',im.alt);
 im.onload=()=>{const [l,t,r,b]=item.crop||[0,0,0,0],iw=im.naturalWidth,ih=im.naturalHeight,w=Math.round(iw*(1-l-r)),h=Math.round(ih*(1-t-b)),q=Math.abs(item.turn)===90;c.width=q?h:w;c.height=q?w:h;const ctx=c.getContext('2d');ctx.translate(c.width/2,c.height/2);ctx.rotate((item.turn||0)*Math.PI/180);ctx.drawImage(im,l*iw,t*ih,w,h,-w/2,-h/2,w,h);};
 im.src=item.src;return c;
}
function inspect(item){
 const a=el('div','art-detail'),im=orientedArtImage(item);const b=el('div');
 b.append(el('p','muted',item.artist),el('h3',null,item.title));
 if(item.dimensions)b.append(el('p','muted','Original dimensions · '+item.dimensions));
 if(item.price)b.append(el('p',null,item.price));
 else if(item.available===false)b.append(el('p','muted','Out of stock'));
 else if(item.notListed)b.append(el('p','muted','Not currently listed for sale'));
 if(item.linde){b.append(el('p',null,alienArt.includes(item)?'I KNOW YOU':amandaSeries),el('p','muted','Original title and price have not been supplied.'));const bio=el('button','pill','About Amanda Frank');bio.onclick=showAmandaBio;b.append(bio)}
 else if(item.sculpture||item.poly)b.append(el('p','muted','3D interpretation from the artist’s photograph. The painted face follows the original; unseen depth and wood surfaces are approximated.'));
 if(item.source){const source=el('a','pill',item.available===true?'View / buy original ↗':item.available===false?'View shop listing ↗':item.albumCover?'Visit artist on Bandcamp ↗':'Artist website ↗');source.href=item.source;source.target='_blank';source.rel='noopener';b.append(source)}
 a.append(im,b);showDialog(item.artist,a);
}
function safeURL(value){try{const u=new URL(value,location.href);return ['http:','https:'].includes(u.protocol)?u.href:null}catch{return null}}
// Curated Black Unicorn Records catalogue covers. Original artwork is retained
// for the detail view; all 3D displays share the small local WebP thumbnails.
const galleryAlbumProducts=[{"title":"[RE]LOVE","artist":"Quietman","category":"Album","img":"assets/images/relove20art20vibrant-3000x3000.webp","thumb":"assets/images/elsewhere-dev/albums/re-love.webp","url":"https://larrylush.bandcamp.com/album/re-love","description":"A return to melodic trance roots, reworking classics and exploring new material.","seller":"Bandcamp"},{"title":"FLF Breaks DNA","artist":"Friends, Lovers & Family","category":"Album","img":"assets/images/breajks-700x700.webp","thumb":"assets/images/elsewhere-dev/albums/flf-breaks-dna.webp","url":"https://larrylush.bandcamp.com/album/flf-breaks-dna","description":"Breakbeat explorations from FLF.","seller":"Bandcamp"},{"title":"Better Than You","artist":"Larry Lush","category":"Album","img":"assets/images/better-700x700.webp","thumb":"assets/images/elsewhere-dev/albums/better-than-you.webp","url":"https://larrylush.bandcamp.com/album/better-than-you","description":"A lyrical exploration of narcissism, modern life and electronic music.","seller":"Bandcamp"},{"title":"THAT!","artist":"Larry Lush","category":"Album","img":"assets/images/that-700x700.webp","thumb":"assets/images/elsewhere-dev/albums/that.webp","url":"https://larrylush.bandcamp.com/album/that-techno-house-abstract-trance","description":"Techno, house and abstract trance.","seller":"Bandcamp"},{"title":"Trancestors","artist":"Quietman","category":"Album","img":"assets/images/trance-700x700.webp","thumb":"assets/images/elsewhere-dev/albums/trancestors.webp","url":"https://larrylush.bandcamp.com/album/trancestors","description":"Expansive melodic trance and progressive electronic soundscapes.","seller":"Bandcamp"},{"title":"Along the Dub Path","artist":"Larry Lush","category":"Album","img":"assets/images/a2941486266-16.webp","thumb":"assets/images/elsewhere-dev/albums/along-the-dub-path.webp","url":"https://larrylush.bandcamp.com/album/along-the-dub-path","description":"Dub-inspired electronic music.","seller":"Bandcamp"},{"title":"Machine Dreams","artist":"Larry Lush","category":"Album","img":"assets/images/a3165251442-16.webp","thumb":"assets/images/elsewhere-dev/albums/machine-dreams.webp","url":"https://larrylush.bandcamp.com/album/machine-dreams","description":"Electronic explorations.","seller":"Bandcamp"},{"title":"Chill Out Space","artist":"Larry Lush","category":"Album","img":"assets/images/chill-out-space-art-v2-712x712.webp","thumb":"assets/images/elsewhere-dev/albums/chill-out-space.webp","url":"https://larrylush.bandcamp.com/album/chill-out-space-expansive-ambient-cosmic-grooves","description":"Expansive ambient cosmic grooves.","seller":"Bandcamp"},{"title":"Crystal Consciousness","artist":"Larry Lush","category":"Album","img":"assets/images/a0756260052-16.webp","thumb":"assets/images/elsewhere-dev/albums/crystal-consciousness.webp","url":"https://larrylush.bandcamp.com/album/crystal-consciousness","description":"Atmospheric soundscapes.","seller":"Bandcamp"},{"title":"They Came From Planet Tango","artist":"Larry Lush","category":"Album","img":"assets/images/a2564492831-2-350x350.webp","thumb":"assets/images/elsewhere-dev/albums/they-came-from-planet-tango.webp","url":"https://larrylush.bandcamp.com/album/they-came-from-planet-tango","description":"Electronic music.","seller":"Bandcamp"},{"title":"Selected Ambient Works 1990–2000","artist":"Larry Lush","category":"Album","img":"assets/images/selected-art-works-1990-2000-larry-lush-v3-596x596.webp","thumb":"assets/images/elsewhere-dev/albums/selected-ambient-works-1990-2000.webp","url":"https://larrylush.bandcamp.com/album/selected-ambient-works-by-larry-lush-1990-2000","description":"A decade of ambient recordings.","seller":"Bandcamp"},{"title":"Interiors","artist":"Larry Lush","category":"Album","img":"assets/images/a2404088943-2-350x350.webp","thumb":"assets/images/elsewhere-dev/albums/interiors.webp","url":"https://larrylush.bandcamp.com/album/interiors","description":"Atmospheric electronic music.","seller":"Bandcamp"},{"title":"Sacred Sines","artist":"Larry Lush","category":"Album","img":"assets/images/a2666312391-16.webp","thumb":"assets/images/elsewhere-dev/albums/sacred-sines.webp","url":"https://larrylush.bandcamp.com/album/sacred-sines","description":"Immersive sine-wave soundscapes created with Tony Locust.","seller":"Bandcamp"},{"title":"Music to Listen To","artist":"Quietman","category":"Album","img":"assets/images/music20to20-1200x1200.webp","thumb":"assets/images/elsewhere-dev/albums/music-to-listen-to.webp","url":"https://quietmanmusic.bandcamp.com/album/music-to-listen-to","description":"Atmospheric electronic music.","seller":"Bandcamp"},{"title":"Found Horizon","artist":"Quietman","category":"Album","img":"assets/images/quietman-lost-horizons-album-art-v12-album-square-518x518.webp","thumb":"assets/images/elsewhere-dev/albums/found-horizon.webp","url":"https://quietmanmusic.bandcamp.com/album/found-horizon-rediscovered-unreleased-1994-1999","description":"Rediscovered and unreleased recordings from 1994–1999.","seller":"Bandcamp"}];
// Build 49: small same-origin thumbnails of the actual seller photos; original URLs remain available in the product detail.
const galleryMerchThumbs=Object.freeze({
 "https://f4.bcbits.com/img/0047627982_36.jpg": "assets/images/elsewhere-dev/merch/0047627982.webp",
 "https://f4.bcbits.com/img/0047518715_36.jpg": "assets/images/elsewhere-dev/merch/0047518715.webp",
 "https://f4.bcbits.com/img/0047512813_36.jpg": "assets/images/elsewhere-dev/merch/0047512813.webp",
 "https://f4.bcbits.com/img/0040107479_36.jpg": "assets/images/elsewhere-dev/merch/0040107479.webp",
 "https://f4.bcbits.com/img/0047637012_36.jpg": "assets/images/elsewhere-dev/merch/0047637012.webp",
 "https://f4.bcbits.com/img/0040274855_36.jpg": "assets/images/elsewhere-dev/merch/0040274855.webp",
 "https://f4.bcbits.com/img/0048791991_36.jpg": "assets/images/elsewhere-dev/merch/0048791991.webp",
 "https://f4.bcbits.com/img/0049282029_36.jpg": "assets/images/elsewhere-dev/merch/0049282029.webp",
 "https://f4.bcbits.com/img/0049281736_36.jpg": "assets/images/elsewhere-dev/merch/0049281736.webp",
 "https://f4.bcbits.com/img/0049284737_36.jpg": "assets/images/elsewhere-dev/merch/0049284737.webp",
 "assets/images/vintage-producer-pack.webp": "assets/images/elsewhere-dev/albums/vintage-producer-pack.webp",
 "assets/images/relove20art20vibrant-3000x3000.webp": "assets/images/elsewhere-dev/albums/re-love.webp"
});
function getProducts(){return productsPromise??=fetch('merch.json').then(r=>{if(!r.ok)throw Error('catalogue unavailable');return r.json()}).catch(()=>[]).then(a=>[...galleryAlbumProducts,...(Array.isArray(a)?a:[]).filter(p=>p.category!=='Art').map(p=>({...p,thumb:galleryMerchThumbs[p.img]||p.thumb}))])}
async function openShop(filter='All'){
 const wrap=el('div'),tabs=el('div','shop-tabs'),grid=el('div','products');wrap.append(tabs,grid);const all=el('a','pill','Full Black Unicorn shop ↗');all.href='merch.html';wrap.append(el('p','muted','Purchase and availability are managed by the original sellers.'),all);
 for(const [label,val] of [['All','All'],['Albums','Albums'],['Music & books','Music'],['Merchandise','Merchandise']]){const b=el('button','pill',label);b.setAttribute('aria-pressed',String(filter===val));b.onclick=()=>openShop(val);tabs.append(b)}
 grid.append(el('p','muted','Loading the catalogue…'));showDialog('The gift shop',wrap);
 const products=await getProducts();if(!wrap.isConnected)return;grid.replaceChildren();
 const ordered=products.filter(p=>filter==='Albums'?p.category==='Album':filter==='Music'?/CD|vinyl|art & books/i.test(p.category||''):filter==='Merchandise'?p.category!=='Album'&&!/CD|vinyl|art & books/i.test(p.category||''):true);
 if(!ordered.length){grid.append(el('p','muted','Open the full shop to browse available products.'));return}
 for(const p of ordered.slice(0,32)){let url=safeURL(p.url);if(!url)continue;const card=el('article','product'),img=el('img');img.loading='lazy';img.alt=p.title||'Product';const source=safeURL(p.thumb||p.img);if(source)img.src=source;card.append(img,el('h3',null,p.title||'Product'),el('p',null,p.category||''),el('p',null,p.sold?'Sold':p.price||'See seller for price'));if(!p.sold){const a=el('a','pill','View '+(p.seller||'product')+' ↗');a.href=url;a.target='_blank';a.rel='noopener';card.append(a)}grid.append(card)}
}
function openProduct(p){
 const wrap=el('div','art-detail'),im=el('img');im.alt=p.title||'Product';if(safeURL(p.img))im.src=safeURL(p.img);else if(safeURL(p.thumb))im.src=safeURL(p.thumb);if(p.thumb)im.onerror=()=>{im.onerror=null;im.src=safeURL(p.thumb)||''};const text=el('div');text.append(el('p','muted',p.artist?(p.category+' · '+p.artist):(p.category||'')),el('h3',null,p.title||'Product'),el('p',null,p.description||''),el('p','muted',p.sold?'Sold':p.price||'See seller for price'));const url=safeURL(p.url);if(url&&!p.sold){const a=el('a','pill','View / buy from '+(p.seller||'seller')+' ↗');a.href=url;a.target='_blank';a.rel='noopener';text.append(a)}wrap.append(im,text);showDialog('The gift shop',wrap)
}
let leavingForProducerDeck=false;
function openProducerDeck(){
 if(mobileVisitor){
  if(leavingForProducerDeck)return;
  leavingForProducerDeck=true;clearMovement();saveGalleryVisit(true);saveGalleryClock();
  const url=new URL('elsewhere-mps.html',location.href);
  url.searchParams.set('build','51');if(gallerySession)url.searchParams.set('gallerySession',gallerySession);
  // Release the preloaded garden and gallery GPU context before loading the large deck.
  started=false;try{if(gardenFrame){gardenFrame.remove();gardenFrame=null;gardenReady=false}}catch{}
  try{renderer?.dispose();renderer?.forceContextLoss()}catch{}
  location.assign(url.href);return;
 }
 const holder=el('div','mps-player'),iframe=el('iframe');
 iframe.title='Modern Producer Strategies — interactive card deck';iframe.src='mps-mobile/index.html';iframe.allow='autoplay; fullscreen';iframe.allowFullscreen=true;
 holder.append(iframe);showDialog('Modern Producer Strategies',holder);dialog.classList.add('film-view','mps-view');
 try{getAudioBridge()?.setGain(gallerySession,0)}catch{}
}
window.addEventListener('pageshow',e=>{if(e.persisted&&leavingForProducerDeck)location.reload()});
function openFilm(film){
 const frame=el('div','film-player'),iframe=el('iframe');iframe.title=film.title;iframe.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';iframe.src='https://www.youtube-nocookie.com/embed/'+film.id+'?autoplay=1&rel=0&playsinline=1';frame.append(iframe);const controls=el('div','film-switch');for(const f of films){const b=el('button','pill',f.title);b.setAttribute('aria-pressed',String(f.id===film.id));b.onclick=()=>openFilm(f);controls.append(b)}const external=el('a','pill','Open on YouTube ↗');external.href='https://www.youtube.com/watch?v='+film.id;external.target='_blank';external.rel='noopener';external.onclick=()=>dialog.close();controls.append(external);const content=document.createDocumentFragment();content.append(frame,controls);showDialog(film.title,content);dialog.classList.add('film-view');if(!started)try{getAudioBridge()?.setGain(gallerySession,0)}catch{}
}
function fallback(){const content=el('div'),grid=el('div','fallback-grid');for(const item of [...art,owlArtwork,...driftwoodExhibits,...lindeArt,...alienArt,...scottArt,...expressiveArt,expressiveRound]){const b=el('button'),img=orientedArtImage(item);b.append(img,el('small',null,item.title));b.onclick=()=>inspect(item);grid.append(b)}const bio=el('button','pill','About Wilf Frost');bio.onclick=showWilfBio;const amanda=el('button','pill','About Amanda Frank');amanda.onclick=showAmandaBio;content.append(el('p','muted','Wilf Frost and Amanda Frank — the exhibitions in still images.'),bio,amanda,grid);const shop=el('button','pill','Visit the gift shop');shop.onclick=()=>openShop();content.append(shop);showDialog('The exhibitions',content)}
$('fallback-btn').onclick=fallback;$('dome-play').onclick=()=>{if(!domeSource||domeLoadError){openFilm(films[0]);return}if(domeVideo.ended)domeVideo.currentTime=0;if(domeVideo.paused)playDome();else domeVideo.pause();updateDomeUI()};$('fullscreen').onclick=()=>{try{if(document.fullscreenElement){document.exitFullscreen()?.catch(()=>{})}else{document.documentElement.requestFullscreen?.()?.catch(()=>{})}}catch{}};document.addEventListener('fullscreenchange',()=>{$('fullscreen').textContent=document.fullscreenElement?'Minimise ⤡':'Fullscreen ⤢'});
function setRoom(n){const libraryControl=$('library-light-slider')?.closest('.library-light-control');if(libraryControl){const hide=mobileVisitor||n!=='library';if(libraryControl.hidden!==hide)libraryControl.hidden=hide;}syncRoomURL(n);if(n===room&&$('room-name').textContent===names[n])return;room=n;$('room-name').textContent=names[n];if($('mobile-room-name'))$('mobile-room-name').textContent=names[n];document.querySelectorAll('[data-room]').forEach(x=>x.setAttribute('aria-current',String(x.dataset.room===n)))}
function showGuideStatus(text,active=false){
 const panel=$('guided-walk'),label=$('guided-walk-status'),cancel=$('guided-walk-cancel');if(!panel)return;
 label.textContent=text;panel.hidden=!text;cancel.hidden=!active;guideStatusUntil=active?0:performance.now()+2400;
}
function stopGuidedWalk(message=''){if(!guidedWalk&&!message)return;guidedWalk=null;showGuideStatus(message)}
function guideDestination(n){
 if(['underground','extra','theatre'].includes(n))return {floor:-1,point:n==='theatre'?[-19,0,Math.PI/2]:n==='extra'?[-2,-12,0]:[4,4.7,Math.PI/2]};
 if(n==='upper'||n==='library')return {floor:n==='upper'?1:2,point:[6.48,LIFT.z,Math.PI/2]};
 return places[n]?{floor:0,point:places[n]}:null;
}
function guideLine(a,b){const d=Math.hypot(b.x-a.x,b.z-a.z),steps=Math.max(1,Math.ceil(d/.20));for(let i=1;i<=steps;i++){const t=i/steps;if(!walkable(a.x+(b.x-a.x)*t,a.z+(b.z-a.z)*t,true))return false}return true}
// Round route corners only if every sampled curve segment is collision-free.
function guideCenterPenalty(x,z){
 const gates=level===0?[['z',-9,0,2.6],['z',-27.15,0,2.6],['x',-10,0,2.6],['x',10,0,2.6],['z',9,0,2.6],['z',10.98,0,2.45],['z',SAUNA.z,SAUNA.x-SAUNA.doorX,SAUNA.doorW/2],['z',SAUNA.z-5.08,SAUNA.x,.79]]:level===-1?[['x',-12,0,2.1],['z',-7,-2,2.7],['z',UG.stair.z1,(UG.stair.x0+UG.stair.x1)/2,(UG.stair.x1-UG.stair.x0)/2]]:[];
 gates.push(['x',7.27,LIFT.z,1.28]);let cost=0;
 for(const [axis,pos,mid,half] of gates){const along=Math.abs((axis==='x'?x:z)-pos),side=Math.abs((axis==='x'?z:x)-mid);if(along<1.6&&side<half+.2)cost=Math.max(cost,Math.max(0,side-.16)/Math.max(.15,half-.16)*(1-along/1.6))}
 return cost;
}
function guideCenteredLine(a,b){const count=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.z-a.z)/.24));for(let i=1;i<=count;i++){const t=i/count;if(guideCenterPenalty(a.x+(b.x-a.x)*t,a.z+(b.z-a.z)*t)>.27)return false}return true}
function guideWideLine(a,b){const dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz);if(!guideCenteredLine(a,b))return false;if(d<.15)return guideLine(a,b);const ox=-dz/d*.18,oz=dx/d*.18;return guideLine(a,b)&&guideLine({x:a.x+ox,z:a.z+oz},{x:b.x+ox,z:b.z+oz})&&guideLine({x:a.x-ox,z:a.z-oz},{x:b.x-ox,z:b.z-oz})}
function roundGuidePath(start,path){
 if(path.length<2)return path;
 const out=[];let prior=start;
 for(let i=0;i<path.length-1;i++){
  const a=i?path[i-1]:start,b=path[i],c=path[i+1],la=Math.hypot(b.x-a.x,b.z-a.z),lb=Math.hypot(c.x-b.x,c.z-b.z);
  let radius=Math.min(1.65,la*.43,lb*.43),rounded=false;
  while(radius>=.12){
   const p={x:b.x+(a.x-b.x)*radius/la,z:b.z+(a.z-b.z)*radius/la},q={x:b.x+(c.x-b.x)*radius/lb,z:b.z+(c.z-b.z)*radius/lb};
   const points=[p];const count=Math.max(3,Math.ceil(radius*2/.22));
   for(let j=1;j<=count;j++){const t=j/count,u=1-t;points.push({x:u*u*p.x+2*u*t*b.x+t*t*q.x,z:u*u*p.z+2*u*t*b.z+t*t*q.z})}
   if(points.every((v,j)=>guideLine(j?points[j-1]:prior,v)&&guideCenteredLine(j?points[j-1]:prior,v))){out.push(...points);prior=q;rounded=true;break}radius*=.5;
  }
  if(!rounded){out.push(b);prior=b}
 }
 out.push(path[path.length-1]);return out;
}
function guidePath(start,goal){
 if(guideWideLine(start,goal))return [goal];
 const step=.5, key=(x,z)=>x+','+z,pt=(x,z)=>({x:x*step,z:z*step}),cache=new Map();
 const free=(x,z)=>{const k=key(x,z);if(!cache.has(k)){const p=pt(x,z);cache.set(k,walkable(p.x,p.z,true))}return cache.get(k)};
 const anchors=(p,reverse=false)=>{const cx=Math.round(p.x/step),cz=Math.round(p.z/step),out=[];for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const x=cx+i,z=cz+j,q=pt(x,z);if(free(x,z)&&(reverse?guideLine(q,p):guideLine(p,q)))out.push({x,z,k:key(x,z),g:Math.hypot(p.x-q.x,p.z-q.z)})}return out};
 const starts=anchors(start),ends=anchors(goal,true),endKeys=new Set(ends.map(a=>a.k));if(!starts.length||!ends.length)return null;
 const heap=[],best=new Map(),parents=new Map(),closed=new Set();const heuristic=(x,z)=>Math.hypot(x*step-goal.x,z*step-goal.z);
 function push(node){let i=heap.length;heap.push(node);while(i){const p=(i-1)>>1;if(heap[p].f<=node.f)break;heap[i]=heap[p];i=p}heap[i]=node}
 function pop(){const a=heap[0],last=heap.pop();if(heap.length){let i=0;while(i*2+1<heap.length){let j=i*2+1;if(j+1<heap.length&&heap[j+1].f<heap[j].f)j++;if(heap[j].f>=last.f)break;heap[i]=heap[j];i=j}heap[i]=last}return a}
 for(const a of starts){best.set(a.k,a.g);push({...a,f:a.g+heuristic(a.x,a.z)})}
 let found=null,examined=0;
 while(heap.length&&examined<28000){const a=pop();if(closed.has(a.k)||a.g!==best.get(a.k))continue;closed.add(a.k);examined++;if(endKeys.has(a.k)){found=a;break}
  for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const x=a.x+dx,z=a.z+dz,k=key(x,z);if(closed.has(k)||!free(x,z)||!guideLine(pt(a.x,a.z),pt(x,z)))continue;const edge=(!free(x+1,z)||!free(x-1,z)||!free(x,z+1)||!free(x,z-1))?.30:0;const q=pt(x,z),g=a.g+step*Math.hypot(dx,dz)*(1+edge+4*guideCenterPenalty(q.x,q.z));if(g>=(best.get(k)??Infinity))continue;best.set(k,g);parents.set(k,a.k);push({x,z,k,g,f:g+heuristic(x,z)})}
 }
 if(!found)return null;const path=[goal];for(let k=found.k;k;k=parents.get(k)){const [x,z]=k.split(',').map(Number);path.push(pt(x,z))}path.reverse();
 // Simplify only along collision-checked straight segments.
 const result=[];let a=start,i=0;while(i<path.length){let j=path.length-1;while(j>i&&!guideWideLine(a,path[j]))j--;if(j===i&&!guideLine(a,path[j]))return null;result.push(path[j]);a=path[j];i=j+1}return roundGuidePath(start,result);
}
const guideLanding=()=>({x:6.48,z:LIFT.z});
const guideCabin=()=>({x:LIFT.x,z:LIFT.z});
const guideInsideLift=()=>Math.abs(camera.position.x-LIFT.x)<1.17&&Math.abs(camera.position.z-LIFT.z)<1.19;
function setGuidePath(g,phase,target,label){
 const p=camera.position;g.phase=phase;g.legFloor=level;g.path=guidePath({x:p.x,z:p.z},target);g.index=0;g.blocked=0;
 if(!g.path){stopGuidedWalk('No clear walking route — use manual controls');return false}
 showGuideStatus(label,true);return true;
}
function planGuidedLeg(){const g=guidedWalk;if(!g||liftTravel)return;
 if(g.floor!==level){
  if(guideInsideLift()){setGuidePath(g,'board',guideCabin(),'Boarding elevator · '+names[g.name]);return}
  setGuidePath(g,'approach',guideLanding(),'Walking to elevator · '+names[g.name]);return;
 }
 if(guideInsideLift()){setGuidePath(g,'exit',guideLanding(),'Leaving elevator · '+names[g.name]);return}
 setGuidePath(g,'walk',{x:g.point[0],z:g.point[1]},'Walking to '+names[g.name]);
}
const MEDITATION_GARDEN_CUT=false;
let gardenFrame=null,gardenActive=false,gardenRequested=false,gardenReady=false,gardenReturning=false,gardenReturnPending=false,gardenPrewarmRequested=false,gardenPrefetchRequested=false,gardenWarmAttempted=false,gardenLoadTimer=null,gardenCancelButton=null;
const MEDITATION_READY_RADIUS=18.0;
const GARDEN_RETURN={x:26,z:-78,heading:Math.PI-Math.atan2(26,78),pitch:4.5*Math.PI/180};
function placeGardenReturn(view={}){
 const rawYaw=Number(view.yaw),rawPitch=Number(view.pitch),offset=Number.isFinite(rawYaw)?((rawYaw%360+360)%360)-180:0;
 level=0;escapeActive=false;seated=null;
 camera.position.set(GARDEN_RETURN.x,1.68+terrainHeight(GARDEN_RETURN.x,GARDEN_RETURN.z),GARDEN_RETURN.z);
 yaw=GARDEN_RETURN.heading-THREE.MathUtils.clamp(offset,-38,38)*Math.PI/180;
 pitch=GARDEN_RETURN.pitch+THREE.MathUtils.clamp(Number.isFinite(rawPitch)?rawPitch:0,-30,30)*Math.PI/180;
 fovTransition=null;fovDomeZone=false;visionFovBlend=window.ElsewhereVision?.active()?1:0;setCameraFov(2*Math.atan(1/Math.max(.1,camera.aspect))*180/Math.PI);
 camera.rotation.set(pitch,yaw,0,'YXZ');
}
function warmMeditationGarden(){
 if(gardenFrame)return gardenFrame;
 const u=new URL('elsewhere-meditation-garden.html',location.href);
 u.searchParams.set('build','51');u.searchParams.set('embedded','1');u.searchParams.set('deferGraphics','1');
 if(gallerySession)u.searchParams.set('gallerySession',gallerySession);
 gardenFrame=document.createElement('iframe');gardenFrame.id='meditation-viewer';gardenFrame.title='Elsewhere meditation garden';
 gardenFrame.allow='autoplay; fullscreen';gardenFrame.allowFullscreen=true;gardenFrame.tabIndex=-1;
 gardenFrame.setAttribute('aria-hidden','true');
 gardenFrame.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;z-index:10000;visibility:hidden;opacity:0;pointer-events:none;background:#101914;';
 gardenFrame.addEventListener('load',()=>{
  try{
   if(gardenRequested||gardenPrewarmRequested)gardenFrame.contentWindow.__garden?.startGraphics?.();
   else if(gardenPrefetchRequested)gardenFrame.contentWindow.__garden?.prefetchGraphics?.();
  }catch(error){console.warn('Meditation garden startup:',error)}
 });
 gardenFrame.src=u.href;document.body.append(gardenFrame);return gardenFrame;
}
function requestGardenGraphics(){
 const frame=warmMeditationGarden();
 try{frame.contentWindow.__garden?.startGraphics?.()}catch(error){console.warn('Meditation garden startup:',error)}
}
function hideGardenCancel(){if(gardenCancelButton)gardenCancelButton.hidden=true}
function showGardenCancel(){
 if(!gardenCancelButton){const b=document.createElement('button');b.type='button';b.className='pill';b.textContent='Back to gallery';b.style.cssText='position:fixed;left:50%;bottom:32px;transform:translateX(-50%);z-index:10001;pointer-events:auto;background:#13201c;color:white';b.onclick=()=>{try{gardenFrame?.contentWindow?.__garden?.cancelGraphics?.()}catch{}gardenEntryFailed('Entry cancelled')};document.body.append(b);gardenCancelButton=b}
 gardenCancelButton.hidden=false;
}
function gardenEntryFailed(reason){
 hideGardenCancel();
 if(gardenLoadTimer!==null){clearTimeout(gardenLoadTimer);gardenLoadTimer=null}
 gardenReady=false;gardenPrewarmRequested=false;
 if(gardenRequested){
  console.warn('Meditation garden:',reason||'Graphics startup failed');
  gardenRequested=false;clearMovement();
  if(gardenFrame){gardenFrame.style.opacity='0';gardenFrame.style.visibility='hidden';gardenFrame.style.pointerEvents='none'}
  if($('meditation-seat'))$('meditation-seat').textContent='Retry pond';
 }
}
function revealMeditationGarden(){
 if(!gardenRequested||!gardenReady)return;
 hideGardenCancel();
 if(gardenLoadTimer!==null){clearTimeout(gardenLoadTimer);gardenLoadTimer=null}
 gardenRequested=false;gardenActive=true;clearMovement();guidedWalk=null;artworkOrbit=null;
 saveGalleryClock();updateAmbience(0);updatePondAudio();
 gardenFrame.style.transition='none';gardenFrame.style.visibility='visible';gardenFrame.style.opacity='1';gardenFrame.style.pointerEvents='auto';gardenFrame.removeAttribute('aria-hidden');gardenFrame.tabIndex=0;
 gardenFrame.contentWindow.__gardenPlayer?.activate();if(!upstreamAudio)gardenFrame.contentWindow.__gardenPlayer?.setGain(null,1);gardenFrame.contentWindow.__garden?.setView(0,-10);
 gardenFrame.focus();$('meditation-seat').textContent='Sit by the pool';
}
function enterMeditationGarden(){
 if(gardenActive||gardenReturning||gardenRequested)return;
 saveGalleryClock();gardenRequested=true;clearMovement();guidedWalk=null;artworkOrbit=null;
 const frame=warmMeditationGarden();
 if(gardenReady){revealMeditationGarden();return}
 // Make the loading iframe visible so its first animation frame cannot be
 // deferred simply because it is transparent. The gallery pauses drawing
 // while the requested pond is loading; its audio bridge remains resident.
 frame.style.transition='none';frame.style.visibility='visible';frame.style.opacity='1';frame.style.pointerEvents='none';showGardenCancel();
 $('meditation-seat').textContent='Preparing pond…';
 requestGardenGraphics();
 gardenLoadTimer=setTimeout(()=>{
  if(!gardenRequested)return;
  try{frame.contentWindow.__garden?.cancelGraphics?.()}catch{}
  gardenEntryFailed('Loading timed out; retry available');
 },90000);
}
window.__gardenHost={
 isActive:()=>gardenActive||gardenReturning,
 wantsGraphics:()=>gardenRequested||gardenPrewarmRequested||gardenActive||gardenReturning,
 ready(){gardenReady=true;revealMeditationGarden()},
 failed(reason){gardenEntryFailed(reason)},
 async returnToGallery(view={}){
  if(!gardenActive||gardenReturning||!gardenFrame)return;
  gardenRequested=false;gardenReturning=true;clearMovement();guidedWalk=null;artworkOrbit=null;seated=null;
  if(document.fullscreenElement===gardenFrame)try{await document.exitFullscreen()}catch{}
  // Reposition while the panorama still covers the screen. Resume the 3D
  // renderer, then fade only after a genuine frame has been rendered.
  placeGardenReturn(view);gardenActive=false;gardenReturnPending=true;lastGalleryGain=-1;
  prepareGalleryView(performance.now());updateAmbience(0);updatePondAudio();pondReflection?.invalidate();saveGalleryVisit(true);
  // If the GPU context is interrupted, reveal the gallery recovery screen rather than trapping the visitor.
  setTimeout(()=>{if(gardenReturnPending&&!started)fadeGardenReturn()},3500);
 }

};
function fadeGardenReturn(){
 if(!gardenReturnPending||!gardenFrame)return;
 gardenReturnPending=false;const f=gardenFrame,duration=matchMedia('(prefers-reduced-motion: reduce)').matches?80:750;
 f.style.transition='opacity '+duration+'ms ease-in-out';
 let finished=false;const finish=()=>{if(finished||!gardenReturning)return;finished=true;gardenReturning=false;updateMeditationControl();f.style.pointerEvents='none';f.style.visibility='hidden';f.setAttribute('aria-hidden','true');f.tabIndex=-1;f.style.transition='none';clearMovement();window.focus();renderer?.domElement?.focus?.({preventScroll:true});};
 f.addEventListener('transitionend',finish,{once:true});setTimeout(finish,duration+160);
 // Set opacity after the destination frame has been submitted.
 requestAnimationFrame(()=>{if(gardenReturning)f.style.opacity='0'});
}
window.__galleryMusic={
 bridge:()=>getAudioBridge(),token:()=>gallerySession,prepare:()=>warmMeditationGarden(),
 toggle(){const b=getAudioBridge();if(b)b.togglePlayback(gallerySession);else {warmMeditationGarden();gardenFrame.addEventListener('load',()=>gardenFrame.contentWindow.__gardenPlayer?.togglePlayback(),{once:true})}}
};
function mobileSaunaJump(inside){stopGuidedWalk();clearMovement();level=0;escapeActive=false;stairProgress=null;const p=inside?saunaWorld(0,-1.7):{x:0,z:-30.5};camera.position.set(p.x,1.68+terrainHeight(p.x,p.z),p.z);yaw=inside?Math.PI:0;pitch=0;camera.rotation.set(pitch,yaw,0,'YXZ');saunaDoorHeld=inside;saunaDoorManual=false;saunaDoorOpen=0;activeLightLevel='';lastLibraryLighting=-1;setRoom(currentGalleryRoom());saveGalleryVisit(true);}
function goRoom(n){crashNote('room selected',n);if(journeyStarting)cancelJourneyStart(true);if(n==='meditation'&&MEDITATION_GARDEN_CUT){enterMeditationGarden();return}if(!camera||liftTravel)return;closeMobileMenus();clearMovement();standUp();const d=guideDestination(n);if(!d)return;
 if(stairProgress!==null){showGuideStatus('Finish the stairs before selecting a room');return}
 guidedWalk={name:n,floor:d.floor,point:d.point,phase:'plan',path:null,index:0,blocked:0};planGuidedLeg();
}
function guidedDoorClear(x,z){
 for(const d of slidingDoors){if(d.open>=.78||d.terrace!==(level===2)||(!d.terrace&&level!==0))continue;const p=d.g.position;if(Math.abs(x-p.x)<d.width/2+.33&&Math.abs(z-p.z)<.43)return false}
 return true;
}
function advanceGuidedWalk(dt){const g=guidedWalk;if(!g||dialog.open)return;
 if(liftTravel)return;
 if(g.phase==='ride'||g.phase==='plan'){planGuidedLeg();return}
 if(g.phase==='turn-lift'){
  // Turn to face the glazed doors before the lift starts moving.
  const turn=angDiff(Math.PI/2,yaw);yaw+=turn*Math.min(1,dt*4);pitch*=Math.max(0,1-dt*4);
  if(Math.abs(turn)<.025){yaw=Math.PI/2;pitch=0;g.phase='ride';showGuideStatus('Elevator · '+names[g.name],true);liftCall(g.floor,null,true)}
  return;
 }
 if(g.phase==='arrive'){
  const turn=angDiff(g.point[2],yaw);yaw+=turn*Math.min(1,dt*4);pitch*=Math.max(0,1-dt*4);
  if(Math.abs(turn)<.025){yaw=g.point[2];pitch=0;stopGuidedWalk('Arrived · '+names[g.name])}return;
 }
 if(!g.path)return;
 const p=camera.position;while(g.index<g.path.length&&Math.hypot(g.path[g.index].x-p.x,g.path[g.index].z-p.z)<.003)g.index++;let budget=dt*3.35,look=g.path[g.index],dist=look?Math.hypot(look.x-p.x,look.z-p.z):0;
 // Aim ahead along the curve instead of stopping and rotating at each sample.
 if(look){let remain=.65-dist,i=g.index;while(remain>0&&i+1<g.path.length){const a=g.path[i],b=g.path[++i],d=Math.hypot(b.x-a.x,b.z-a.z);const t=Math.min(1,remain/(d||1));look={x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t};remain-=d}const turn=angDiff(Math.atan2(p.x-look.x,p.z-look.z),yaw);yaw+=turn*Math.min(1,dt*5);pitch*=Math.max(0,1-dt*4);if(Math.abs(turn)>1.05)return;budget*=Math.max(.35,Math.cos(turn))}
 while(budget>0&&g.index<g.path.length){
  const q=g.path[g.index],dx=q.x-p.x,dz=q.z-p.z,d=Math.hypot(dx,dz);
  if(d<.003){g.index++;continue}
  const move=Math.min(d,budget),x=p.x+dx*move/d,z=p.z+dz*move/d;
  if(!guidedDoorClear(x,z)||!tryWalk(x,z)){if((g.blocked+=dt)>3)stopGuidedWalk('Route blocked — select a room again or walk manually');return}
  budget-=move;g.blocked=0;if(move>=d-.001)g.index++;
  if(level!==g.legFloor){planGuidedLeg();return}
 }
 if(g.index>=g.path.length){
  if(g.phase==='approach'){setGuidePath(g,'board',guideCabin(),'Boarding elevator · '+names[g.name]);return}
  if(g.phase==='board'){g.phase='turn-lift';return}
  if(g.phase==='exit'){planGuidedLeg();return}
  g.phase='arrive';
 }
}
document.querySelectorAll('[data-room]').forEach(b=>b.onclick=()=>{if(started)goRoom(b.dataset.room);else if(b.dataset.room==='shop')openShop();else if(b.dataset.room==='cinema')openFilm(films[0]);else fallback()});
for(const b of document.querySelectorAll('[data-move]')){
 const k=b.dataset.move;
 b.addEventListener('pointerdown',e=>{if(!started||dialog.open||liftTravel||seated)return;e.preventDefault();closeMobileMenus();stopArtworkOrbit();stopGuidedWalk();cancelSceneGesture();try{b.setPointerCapture(e.pointerId)}catch{}touchMoves.set(e.pointerId,k);b.setAttribute('data-held','')});
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,e=>releaseTouch(e.pointerId));
 b.addEventListener('contextmenu',e=>e.preventDefault());
}
function inputKey(e,down){if(dialog.open||!started||gardenReturning)return;const k=e.key.toLowerCase();if(journeyStarting&&k==='escape'&&down){cancelJourneyStart(true);e.preventDefault();return}if(journey){if(k==='escape'&&down){e.preventDefault();requestJourneyStandUp()}return;}

 if(k==='escape'&&down&&gardenRequested){try{gardenFrame?.contentWindow?.__garden?.cancelGraphics?.()}catch{}gardenEntryFailed('Entry cancelled');e.preventDefault();return}if(down&&e.target?.closest?.('select,input'))return;if(k==='escape'&&down&&guidedWalk){stopGuidedWalk();e.preventDefault();return}if(k==='escape'&&down&&artworkOrbit){stopArtworkOrbit();e.preventDefault();return}if(k==='escape'&&down&&seated){standUp();return}const map={arrowup:'w',arrowdown:'s',arrowleft:'a',arrowright:'d'};if(k==='e'&&down&&!e.repeat){pick(renderer.domElement.clientWidth/2,renderer.domElement.clientHeight/2);return}const v=map[k]||k;if('wasd'.includes(v)&&v.length===1){e.preventDefault();if(down){stopArtworkOrbit();stopGuidedWalk()}down?keys.add(v):keys.delete(v)}}
window.addEventListener('keydown',e=>inputKey(e,true));window.addEventListener('keyup',e=>inputKey(e,false));
function material(color,roughness=.72,metalness=0,extra={}){return new THREE.MeshStandardMaterial({color,roughness,metalness,...extra})}
let stone,wall,ceiling,wood,metal,glass,panel,plinth,softShadow,darkWall,darkFloor,amber,archStone;
// Photographed, licensed PBR texture sets, with physical-scale UVs and native Three materials.
function limitSceneTexture(t,max){
 const image=t.image;if(!image?.width||!image?.height||Math.max(image.width,image.height)<=max)return t;
 const c=document.createElement('canvas'),scale=max/Math.max(image.width,image.height);
 c.width=Math.max(1,Math.round(image.width*scale));c.height=Math.max(1,Math.round(image.height*scale));
 const ctx=c.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(image,0,0,c.width,c.height);t.image=c;t.needsUpdate=true;return t;
}
const textureV1='assets/images/elsewhere-textures-v1/';
// Essential surface maps load with the existing scene manager, rather than a serial post-entry queue.
function surfaceMap(name,fallback,repeat=true){
 const tex=textureLoader.load(textureV1+name+'.webp',t=>{
  if(mobileVisitor||lowRes)limitSceneTexture(t,mobileVisitor?512:1024);renderer.shadowMap.needsUpdate=true;
 },undefined,()=>{
  const backup=fallback();if(backup?.image){tex.image=backup.image;tex.needsUpdate=true}
  console.warn('Surface texture unavailable:',name);
 });
 tex.colorSpace=THREE.SRGBColorSpace;if(repeat)tex.wrapS=tex.wrapT=THREE.RepeatWrapping;
 tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return tex
}
function pbrTexture(name,color=false){
 const replacement=name==='wall-color'?'plaster':name==='marble-color'?'concrete':null;
 const t=textureLoader.load(replacement?textureV1+replacement+'.webp':'assets/images/gallery-materials/'+name+'.jpg',t=>{if(mobileVisitor||lowRes)limitSceneTexture(t,mobileVisitor?512:1024);renderer.shadowMap.needsUpdate=true});
 if(color)t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=Math.min(16,renderer.capabilities.getMaxAnisotropy());return t;
}
function pbrSet(name){return {map:pbrTexture(name+'-color',true),normalMap:pbrTexture(name+'-normal'),roughnessMap:pbrTexture(name+'-roughness')}}
function concreteMaterial(color,roughness,detail,side=THREE.FrontSide){
 const m=material(color,roughness,0,{...detail,normalScale:new THREE.Vector2(.29,.29),side,envMapIntensity:.30});m.userData.concrete=true;if(detail.map?.userData.wallFinish){m.userData.wallFinish=true;applyWallFinish(m)}return passSkylightMaterial(m);
}
function applyWallFinish(m){
 m.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
 vec2 wallUV(vec2 p){vec2 q=1.-abs(mod(p,2.)-1.);return vec2(.20,.40)+q*vec2(.24,.23);}
 `);for(const [chunk,v] of [['map_fragment','vMapUv'],['roughnessmap_fragment','vRoughnessMapUv'],['normal_fragment_maps','vNormalMapUv']]){const source=THREE.ShaderChunk[chunk];shader.fragmentShader=shader.fragmentShader.replace('#include <'+chunk+'>',source.replaceAll(v,'wallUV('+v+')'))}};
 m.customProgramCacheKey=()=> 'gallery-wall-interior-cast-v10';
}
// Opaque wing walls must block sunlight even on the mobile no-shadow path.
let passSunDirection=null;
function passSkylightMaterial(m){
 m.shadowSide=THREE.DoubleSide;
 if(!passSunDirection)passSunDirection=new THREE.Vector3(0,1,0);
 const previous=m.onBeforeCompile,cache=m.customProgramCacheKey();
 m.onBeforeCompile=function(shader,renderer){
  previous.call(this,shader,renderer);
  shader.uniforms.uWingSun={value:passSunDirection};
  shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWingWorld;').replace('#include <begin_vertex>','#include <begin_vertex>\nvWingWorld=(modelMatrix*vec4(transformed,1.0)).xyz;');
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
  varying vec3 vWingWorld;uniform vec3 uWingSun;
  float wingSkylight(vec3 p){
   if(p.y<-.05||p.y>9.75)return 1.;
   vec2 c=vec2(0.,-18.);
   if(abs(p.z)<=9.03&&p.x<-9.97&&p.x>=-30.03)c=vec2(-20.,0.);
   else if(abs(p.z)<=9.03&&p.x>9.97&&p.x<=30.03)c=vec2(20.,0.);
   else if(abs(p.x)>10.03||p.z< -27.03||p.z> -8.97)return 1.;
   if(uWingSun.y<=.001)return 0.;
   vec2 o=vec2((p.x-c.x)/10.,(p.y-7.18)/2.55);
   vec2 d=vec2(uWingSun.x/10.,uWingSun.y/2.55);
   float A=dot(d,d),B=dot(o,d),C=dot(o,o)-1.;
   float h=B*B-A*C;if(h<0.)return 0.;
   float t=(-B+sqrt(h))/A;if(t<-.02)return 0.;
   vec3 hit=p+t*uWingSun;
   return (1.-smoothstep(3.00,3.10,abs(hit.x-c.x)))*(1.-smoothstep(8.90,9.0,abs(hit.z-c.y)))*step(7.18,hit.y);
  }`);
  const chunk=THREE.ShaderChunk.lights_fragment_begin;
  shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_begin>',chunk.replace(/getDirectionalLightInfo\s*\(\s*directionalLight\s*,\s*directLight\s*\)\s*;/,'$& directLight.color *= wingSkylight(vWingWorld);'));
 };
 m.customProgramCacheKey=()=>cache+'-skylight-10.1.2';
 return m;
}
function concreteClone(m){const c=m.clone();if(c.userData.wallFinish)applyWallFinish(c);return passSkylightMaterial(c)}
function uvScale(geometry,w,h){const uv=geometry.attributes.uv;if(uv)for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w*.55,uv.getY(i)*h*.55);return geometry}
function architecturalEnvironment(){
 // A restrained architectural reflection environment (not a fake 2D room image).
 try{const env=new THREE.Scene();env.background=new THREE.Color(0x9ca5ad);
 const panel=(w,h,x,y,z,rx,ry,c)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide}));m.position.set(x,y,z);m.rotation.set(rx,ry,0);env.add(m)};
 panel(8,7,-4,2,0,0,Math.PI/2,0xffe6c6);panel(8,5,0,4,0,Math.PI/2,0,0xe7efff);panel(7,4,0,1,-4,0,0,0xf5ebd8);
 const generator=new THREE.PMREMGenerator(renderer);const rt=generator.fromScene(env,.035);scene.environment=rt.texture;generator.dispose();env.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});
 }catch(e){console.warn('Reflection environment unavailable:',e.message)}
}
function shadowTexture(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,3,64,64,63);g.addColorStop(0,'rgba(24,22,18,.30)');g.addColorStop(.55,'rgba(24,22,18,.14)');g.addColorStop(1,'rgba(24,22,18,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)}
function box(w,h,d,x,y,z,mat,{collide=false,parent=scene,shadow=true}={}){const geo=new THREE.BoxGeometry(w,h,d);if(mat.userData.concrete||mat.userData.wood){const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++){const f=Math.floor(i/4),u=f<2?d:w,v=f<2?h:f<4?d:h,scale=mat.userData.wallFinish?.20:.55;uv.setXY(i,uv.getX(i)*u*scale+(mat.userData.wallFinish?(f<2?z:x)*scale:0),uv.getY(i)*v*scale+(mat.userData.wallFinish?(f>=2&&f<4?z:y)*scale:0))}}const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=shadow;m.receiveShadow=true;parent.add(m);if(collide)walls.push({mesh:m,x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2});return m}
function floor(w,d,x,z,mat=stone){const geo=new THREE.PlaneGeometry(w,d);if(mat.userData.concrete){const u=geo.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*w*.55,u.getY(i)*d*.55)}const m=new THREE.Mesh(geo,mat);m.rotation.x=-Math.PI/2;m.position.set(x,0,z);m.receiveShadow=true;scene.add(m)}
function wallAt(x,z,w,d,mat=wall){return box(w,7.4,d,x,3.7,z,mat,{collide:true})}
function horizontal(z,x0,x1,gap=0,finish=null){
 const face=m=>{if(!finish)return m;const f=finish==='north'?5:4;weatherBox(m,{[f]:finish});if(gap){const u=m.geometry.attributes.uv,p=m.geometry.attributes.position;for(let i=f*4;i<f*4+4;i++){const y=p.getY(i)+m.position.y;u.setXY(i,(p.getX(i)+m.position.x+10)/20,y/7.55);}u.needsUpdate=true;}return m;};
 if(!gap)return face(wallAt((x0+x1)/2,z,x1-x0,.30));const mid=(x0+x1)/2;
 face(wallAt((x0+mid-gap/2)/2,z,mid-gap/2-x0,.30));face(wallAt((mid+gap/2+x1)/2,z,x1-mid-gap/2,.30));face(box(gap,2.1,.30,mid,6.35,z,wall));
}
function vertical(x,z0,z1,gap=0){if(!gap)return wallAt(x,(z0+z1)/2,.30,z1-z0);const mid=(z0+z1)/2;wallAt(x,(z0+mid-gap/2)/2,.30,mid-gap/2-z0);wallAt(x,(mid+gap/2+z1)/2,.30,z1-mid-gap/2);box(.30,2.1,gap,x,6.35,mid,wall)}
function makePlane(w,h,mat,x,y,z,rot=0,parent=scene){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);m.position.set(x,y,z);m.rotation.y=rot;parent.add(m);return m}
function lightAt(x,z,power=85){const l=new THREE.PointLight(0xffedcd,power,20,2);l.position.set(x,6.45,z);l.userData.ceilingFill=true;scene.add(l)}
function tube(points,radius,mat,parent=scene){const curve=new THREE.CatmullRomCurve3(points);const m=new THREE.Mesh(new THREE.TubeGeometry(curve,Math.min(48,Math.max(14,Math.ceil(curve.getLength()/0.85))),radius,radius>.13?8:6,false),mat);m.castShadow=false;m.receiveShadow=true;parent.add(m);return m}
function vaultSurface(x,z,w,d,a,b,mat){const v=[],ind=[],uv=[],n=mat===v9Skylight?12:96;for(let i=0;i<=n;i++){const t=a+(b-a)*i/n;for(const end of [-1,1]){v.push(x+w*.5*Math.cos(t),7.18+2.55*Math.sin(t),z+end*d*.5);if(mat===v9Skylight)uv.push((end+1)/2,i/n);else uv.push(i/n*w*.66,(end+1)/2*d*.42)}if(i<n){const k=i*2;ind.push(k,k+1,k+2,k+1,k+3,k+2)}}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(ind);geo.computeVertexNormals();const m=new THREE.Mesh(geo,mat);m.receiveShadow=true;m.castShadow=mat!==panel&&mat!==v9Skylight;scene.add(m);return m}
function overhead(x,z,w,d,dark=false){
 const roof=dark?darkWall:ceiling;
 for(const [a,b] of [[0,Math.PI*.40],[Math.PI*.60,Math.PI]]){
  const inner=concreteClone(roof);inner.side=THREE.FrontSide;vaultSurface(x,z,w,d,a,b,inner);
  const external=vaultSurface(x,z,w,d,a,b,exteriorFinish('trim',THREE.BackSide));normalizedSurfaceUV(external);external.castShadow=false;
 }vaultSurface(x,z,w,d,Math.PI*.40,Math.PI*.60,dark?darkWall:v9SkylightMat());
 for(let offset=-d*.5+1;offset<d*.5;offset+=4.5){const points=Array.from({length:25},(_,i)=>{const a=i/24*Math.PI;return new THREE.Vector3(x+(w*.5-.16)*Math.cos(a),7.10+2.48*Math.sin(a),z+offset)});tube(points,dark?.065:.105,dark?darkWall:archStone);if(!dark){const p=points.map(v=>new THREE.Vector3(v.x,v.y-.19,v.z));tube(p,.015,amber)}}
 if(!dark){lightAt(x,z-4);lightAt(x,z+4)}
}
function archPortal(x,z,rot,gap=5.2,dark=false){
 const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;scene.add(g);let inner=gap/2-.1,outer=inner+.65,spring=2.85,ri=2.2,ro=2.8;const infill=new THREE.Shape();infill.moveTo(-gap/2-.16,spring);infill.lineTo(-gap/2-.16,5.48);infill.lineTo(gap/2+.16,5.48);infill.lineTo(gap/2+.16,spring);infill.lineTo(inner,spring);infill.absellipse(0,spring,inner,ri,0,Math.PI,false);infill.lineTo(-gap/2-.16,spring);infill.closePath();const fillGeo=new THREE.ExtrudeGeometry(infill,{depth:.38,bevelEnabled:false,curveSegments:28});fillGeo.translate(0,0,-.19);const fill=new THREE.Mesh(fillGeo,z===-27.15?[archStone,archStone]:dark?wall:archStone);if(z===-27.15)weatherArch(fill);fill.castShadow=true;fill.receiveShadow=true;g.add(fill);const shape=new THREE.Shape();shape.moveTo(-outer,0);shape.lineTo(-outer,spring);shape.absellipse(0,spring,outer,ro,Math.PI,0,true);shape.lineTo(outer,0);shape.lineTo(inner,0);shape.lineTo(inner,spring);shape.absellipse(0,spring,inner,ri,0,Math.PI,false);shape.lineTo(-inner,0);shape.closePath();const geo=new THREE.ExtrudeGeometry(shape,{depth:.65,bevelEnabled:true,bevelSize:.095,bevelThickness:.085,bevelSegments:2,steps:1,curveSegments:28});geo.translate(0,0,-.325);const frame=new THREE.Mesh(geo,z===-27.15?[archStone,archStone]:dark?darkWall:archStone);if(z===-27.15)weatherArch(frame);frame.castShadow=true;frame.receiveShadow=true;g.add(frame);
 const line=[];for(let i=0;i<=40;i++){const a=Math.PI-i*Math.PI/40;line.push(new THREE.Vector3((inner+.06)*Math.cos(a),spring+(ri+.06)*Math.sin(a),.40))}tube(line,.032,amber,g)
}
function floatingRibbon(points,width,thickness,mat){const path=new THREE.CatmullRomCurve3(points);const v=[],idx=[],uv=[],n=160;for(let i=0;i<=n;i++){const t=i/n,p=path.getPoint(t),d=path.getTangent(t),side=new THREE.Vector3(-d.z,0,d.x).normalize();for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){v.push(p.x+side.x*a*width/2,p.y+b*thickness/2,p.z+side.z*a*width/2);uv.push(t*path.getLength()*.42,(a+1)*.5)}if(i<n){const k=i*4;for(let j=0;j<4;j++){const m=(j+1)%4;idx.push(k+j,k+m,k+4+j,k+m,k+4+m,k+4+j)}}}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();const a=new THREE.Mesh(geo,mat);a.castShadow=true;a.receiveShadow=true;scene.add(a);tube(path.getPoints(70).map(p=>p.clone().add(new THREE.Vector3(0,-thickness*.52,0))),.038,amber)}
function sculptedAtrium(){floatingRibbon([[-9,5.2,5],[-5,5.8,2],[-1,6.65,-2],[3,6.05,-5],[8,5.1,-5]].map(p=>new THREE.Vector3(...p)),1.6,.24,archStone);floatingRibbon([[9,4.7,6],[5,5.3,2],[1,5.75,-1],[-4,5.3,-4],[-8,4.7,-6]].map(p=>new THREE.Vector3(...p)),1.15,.22,archStone)}

function floorShadow(x,z,w,d){let m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),softShadow);m.rotation.x=-Math.PI/2;m.position.set(x,.012,z);scene.add(m)}
function bench(x,z,rot=false){
 const w=rot?1.2:3.8,d=rot?3.8:1.2;floorShadow(x,z,w+1.6,d+1.6);box(w,.18,d,x,.56,z,wood,{collide:true});box(rot?.9:2.9,.45,rot?2.9:.9,x,.25,z,plinth)
}
function textTexture(lines,w=1024,h=256,{dark=false,gold=false}={}){
 const c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d');ctx.clearRect(0,0,w,h);ctx.fillStyle=gold?'#d8bd83':dark?'#efe9d8':'#3e453d';ctx.textAlign='center';ctx.textBaseline='middle';
 lines.forEach((v,i)=>{ctx.font=(i===0?'400 ':'500 ')+Math.floor(i===0?h*.26:h*.115)+'px '+(i===0?'Georgia':'Arial');ctx.fillText(v,w/2,h*(lines.length===1?.5:(i===0?.37:.72)),w*.94)});
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t
}
// Adapted from Wilf's own opening-page introduction at wilfisms.com.
const wilfBio=[
 'Wilf Frost is a contemporary artist who works with oils on canvas as well as reclaimed timber. Trained at the Royal College of Art, he draws on street art and the energy of city life, moving between abstract forms and recognisable imagery.',
 'His vivid colours and textured surfaces evoke the character of urban environments. Working with discarded wood gives overlooked materials a new life, celebrating their imperfections and bringing sustainability into his practice.'
];
function showAmandaBio(){
 const content=el('div','artist-bio');content.append(el('h3',null,amandaSeries),el('p',null,amandaBiography));showDialog('Amanda Frank',content);
}
function showWilfBio(){
 const content=el('div','artist-bio');
 for(const p of wilfBio)content.append(el('p',null,p));
 const link=el('a','pill','Wilf’s website ↗');link.href='https://www.wilfisms.com/';link.target='_blank';link.rel='noopener';content.append(link);
 showDialog('Wilf Frost',content);
}
function buildWilfBioSign(){
 // The spare east-facing interior wall, south of the entrance in Gallery II.
 const w=3.65,h=1.85;const g=new THREE.Group();g.position.set(-10.188,2.38,6.20);g.rotation.y=-Math.PI/2;scene.add(g);
 const canvas=document.createElement('canvas');canvas.width=1920;canvas.height=972;const ctx=canvas.getContext('2d');
 ctx.fillStyle='#10100f';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.textBaseline='top';ctx.textAlign='left';
 const left=104,right=canvas.width-104;
 ctx.fillStyle='#d8bd83';ctx.font='400 112px Georgia';ctx.fillText('Wilf Frost',left,58);
 ctx.fillStyle='#8c754b';ctx.fillRect(left,193,right-left,3);
 ctx.fillStyle='#d8bd83';
 // Measure and wrap with the actual canvas font; no squeezed or clipped lines.
 function wrap(p,max){const lines=[];let line='';for(const word of p.split(/\s+/)){const next=line?line+' '+word:word;if(line&&ctx.measureText(next).width>max){lines.push(line);line=word}else line=next}if(line)lines.push(line);return lines}
 let size=55,groups,lineHeight;
 do{ctx.font='400 '+size+'px Arial';groups=wilfBio.map(p=>wrap(p,right-left));lineHeight=Math.round(size*1.35);if(groups.reduce((a,b)=>a+b.length,0)*lineHeight+27<=598)break;size--}while(size>38);
 let yy=239;for(const lines of groups){for(const line of lines){ctx.fillText(line,left,yy);yy+=lineHeight}yy+=27}
 ctx.fillStyle='#b49b69';ctx.font='400 33px Arial';ctx.fillText('Adapted from the artist’s introduction · wilfisms.com',left,890);
 const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
 box(w+.05,h+.05,.045,0,0,0,material(0x10100f,.75),{parent:g,shadow:false});
 const sign=makePlane(w,h,new THREE.MeshBasicMaterial({map:tex,toneMapped:false}),0,0,.026,0,g);sign.userData.wilfBio=true;sign.userData.bakeFlat=true;sign._bakeHide=g;targets.push(sign);
}
function sign(lines,x,y,z,rot,w=5,h=1.25){const m=new THREE.MeshBasicMaterial({map:textTexture(lines),transparent:true,depthWrite:false,side:THREE.FrontSide});return makePlane(w,h,m,x,y,z,rot)}
// The directional signs use individual cut-out metal letters and a warm
// wall halo, not a rectangular signboard. The halo is a texture, not a light.
const roomSignLighting=[];
function steelRoomSign(title,x,y,z,rot,width=1.75,parent=scene){
 const height=.39,W=1024,H=Math.round(W*height/width),g=new THREE.Group();g.name='Brushed-steel room lettering';g.position.set(x,y,z);g.rotation.y=rot;parent.add(g);
 const canvas=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c};
 const mask=canvas(),ctx=mask.getContext('2d');let font=Math.round(H*.56);ctx.font='500 '+font+'px Georgia, serif';while(ctx.measureText(title).width>W*.84&&font>20){font--;ctx.font='500 '+font+'px Georgia, serif'}
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText(title,W/2,H*.49);
 const steel=canvas(),sc=steel.getContext('2d');sc.drawImage(mask,0,0);sc.globalCompositeOperation='source-in';const gradient=sc.createLinearGradient(0,0,0,H);gradient.addColorStop(0,'#e1e3df');gradient.addColorStop(.38,'#9b9f9e');gradient.addColorStop(.55,'#cbd1d0');gradient.addColorStop(1,'#858d90');sc.fillStyle=gradient;sc.fillRect(0,0,W,H);
 sc.globalCompositeOperation='source-atop';for(let i=0;i<H;i++){sc.fillStyle=i%3===0?'rgba(255,255,255,.13)':'rgba(0,0,0,.045)';sc.fillRect(0,i,W,1)}
 const halo=canvas(),hc=halo.getContext('2d');hc.shadowColor='#f3c78a';hc.shadowBlur=Math.max(9,H*.075);hc.fillStyle='#ffdcaa';hc.font='500 '+font+'px Georgia, serif';hc.textAlign='center';hc.textBaseline='middle';hc.fillText(title,W/2,H*.49);
 const tex=c=>{const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t};
 const letters=tex(steel),warm=tex(halo);
 const mat=new THREE.MeshStandardMaterial({map:letters,color:0xffffff,roughness:.43,metalness:.61,alphaTest:.16,envMapIntensity:.56,emissive:0xffe6c6,emissiveMap:letters,emissiveIntensity:(.13+.24*nightAmount)*buildingLightLevel});
 const glow=new THREE.MeshBasicMaterial({map:warm,transparent:true,opacity:(.25+.49*nightAmount)*buildingLightLevel,depthWrite:false,toneMapped:false});
 makePlane(width,height,glow,0,0,-.045,0,g);
 const lettersMesh=makePlane(width,height,mat,0,0,.012,0,g);lettersMesh.userData.bakeFlat=true;
 roomSignLighting.push({mat,glow});return g;
}
function doorwayPlaque(lines,x,y,z,rot,width=1.75){
 return steelRoomSign(lines[0],x,y,z,rot,Math.min(width,1.9));
}
let artworkPlaqueBacking=null;
function artworkPlaque(item,parent,x,y,z,width,height,rot=0,depth=.05,subtitle=null){
 const g=new THREE.Group();g.name='Artwork identification plaque';g.position.set(x,y,z);g.rotation.y=rot;parent.add(g);
 artworkPlaqueBacking ||= new THREE.MeshBasicMaterial({color:0x10100f,toneMapped:false});
 const backing=box(width,height,depth,0,0,0,artworkPlaqueBacking,{parent:g,shadow:false});backing.userData.item=item;
 const labelMat=new THREE.MeshBasicMaterial({map:textTexture([item.title,subtitle??(item.price?item.artist+' · '+item.price:item.available===false?item.artist+' · Out of stock':item.notListed?'Not listed for sale':item.artist)],1024,256,{gold:true}),transparent:true,depthWrite:false,toneMapped:false});
 const label=makePlane(width*.94,height*.93,labelMat,0,0,depth/2+.004,0,g);label.userData.item=item;label.userData.bakeFlat=true;label._bakeBacking=backing;targets.push(label,backing);
 return g;
}
// One image texture per exhibit. Reuse it for the rack; on mobile keep the GPU
// copy smaller, while the inspection dialog continues to show the full image.
const exhibitionTextures=new Map();
function exhibitionTexture(item,ready,failed){
 let e=exhibitionTextures.get(item.src);
 if(e){if(e.ready)ready(e.texture);else if(e.failed)failed?.();else e.callbacks.push([ready,failed]);return e.texture}
 e={ready:false,failed:false,callbacks:[[ready,failed]],texture:null};exhibitionTextures.set(item.src,e);
 e.texture=textureLoader.load(item.src,t=>{
  if(mobileVisitor||lowRes)limitSceneTexture(t,720);
  t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());if(item.turn||item.crop){const [l,top,r,b]=item.crop||[0,0,0,0],sx=1-l-r,sy=1-top-b;t.center.set(.5,.5);t.rotation=-(item.turn||0)*Math.PI/180;t.repeat.set(sx,sy);t.offset.set(l+sx*.5-.5,b+sy*.5-.5);t.updateMatrix();}e.ready=true;for(const [cb] of e.callbacks)cb(t);e.callbacks.length=0;
 },undefined,()=>{e.failed=true;crashNote('art texture failed',item.src);for(const [,cb] of e.callbacks)cb?.();e.callbacks.length=0});
 return e.texture;
}
// Trace the real outline in geometry as well as alpha: even viewed edge-on
// the wooden panel has thickness, with no rectangular photographic backdrop.
function shapeArtwork(item,parent,w,h,depth,z=0){
 const shape=new THREE.Shape();item.poly.forEach(([u,v],i)=>{const x=(u-.5)*w,y=(.5-v)*h;i?shape.lineTo(x,y):shape.moveTo(x,y)});shape.closePath();
 const body=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:1}),wood);body.position.z=z;body.castShadow=true;body.receiveShadow=true;body.userData.item=item;parent.add(body);targets.push(body);
 const geom=new THREE.ShapeGeometry(shape,1),p=geom.attributes.position,uv=geom.attributes.uv;
 for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/w+.5,p.getY(i)/h+.5);
 const frontMat=new THREE.MeshBasicMaterial({color:0xffffff,alphaTest:.32,toneMapped:false});
 const face=new THREE.Mesh(geom,frontMat);face.position.z=z+depth+.005;face.userData.item=item;parent.add(face);targets.push(face);
 exhibitionTexture(item,t=>{frontMat.map=t;frontMat.needsUpdate=true},()=>frontMat.color.set(0x53615a));
 return body;
}
function artFrame(item,x,z,rot,floorOffset=0,parent=scene,options={}){
 if(!item)throw new Error('Unassigned exhibition artwork');
 const upper=floorOffset>0,basement=floorOffset<0,roomName=options.room||(basement?'underground':upper?'upper':x<-10?'west':'north'),y=(upper?2.45:basement?2.35:2.55)+floorOffset;
 const g=new THREE.Group();g.name=item.title;g.userData.exhibitionFloor=basement?-1:upper?1:0;g.position.set(x,y,z);g.rotation.y=rot;parent.add(g);
 artworkOrbits.push({x,z,y,rot,level:basement?-1:upper?1:0,room:roomName,kind:'wall',near:upper?3.7:5.0,min:upper?1.65:2.35,max:upper?2.55:3.75,arc:upper?.42:.50,title:item.title});
 const ratio=item.ratio||.75,maxW=options.maxW||(upper?2.08:2.42),maxH=options.maxH||(upper?2.12:2.42);
 const h=Math.min(maxH,maxW/ratio),w=h*ratio;
 const woodPiece=item.poly||[14,15,20,21,30,31,32,33].some(n=>item.id==='wilf-shop-'+n);
 const depth=woodPiece?Math.min(.10,Math.max(.038,w*.14)):.06;
 if(item.poly)shapeArtwork(item,g,w,h,depth,.025);
 else{
  // The actual frame (if photographed) is part of the crop, not a second fake mount.
  const body=box(w,h,depth,0,0,.025+depth/2,options.bodyMat||(woodPiece?wood:metal),{parent:g,shadow:false});body.userData.item=item;targets.push(body);
  const imageMat=options.lit?material(0xffffff,.76,0,{emissive:0xffffff,emissiveIntensity:options.backlit?.52:.30,envMapIntensity:.0}):new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false});
  const painting=makePlane(w,h,imageMat,0,0,.031+depth,0,g);painting.userData.item=item;if(!woodPiece){painting.userData.bakeFlat=true;painting._bakeBacking=body;}targets.push(painting);
  exhibitionTexture(item,t=>{imageMat.map=t;if(options.lit)imageMat.emissiveMap=t;imageMat.needsUpdate=true},()=>imageMat.color.set(0x53615a));
 }
 const pw=Math.min(.96,w*.74),ph=Math.min(.18,pw*.29);artworkPlaque(item,g,0,-h/2-.065-ph/2,.045,pw,ph,0,.022);
 if(!woodPiece)g.userData.bakeFlatArtwork=true;
 if(floorOffset>=0)passArtFrames.push({item,g,w,h,floor:upper?1:0});return g;
}
// Five shared wall washes replace the previous per-picture spotlights (eight).
// Art fronts use one unlit colour-accurate texture each; no per-piece light pass.
function exhibitionWallWash(x,z,rot){
 const target=new THREE.Vector3(x,2.55,z),n=new THREE.Vector3(Math.sin(rot),0,Math.cos(rot));
 const l=new THREE.SpotLight(0xffedda,52,13,Math.PI/3,.9,2);l.userData.wallWash=true;l.position.copy(target).addScaledVector(n,3.8);l.position.y=6.9;l.target.position.copy(target);scene.add(l,l.target);
}
// The same weathered timber back is shared by the rounded sculpture models.
let sharedDriftwoodBack=null;
function sculptureWoodBack(){
 if(sharedDriftwoodBack)return sharedDriftwoodBack;
 const backUniform={value:wood.map};sharedDriftwoodBack=backUniform;
 textureLoader.load('assets/images/gallery-materials/driftwood-color.jpg',t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;backUniform.value=t;renderer.shadowMap.needsUpdate=true});
 return backUniform;
}
function owlCrossSections(item){
 const pw=item.ratio*1000,ph=1000,p=item.poly.map(([x,y])=>[x*pw,y*ph]);
 const top=Math.min(...p.map(v=>v[1]))+.8,bottom=Math.max(...p.map(v=>v[1]))-.8,rows=[];
 for(let i=0;i<=100;i++){
  const y=top+(bottom-top)*i/100,hits=[];
  for(let k=0;k<p.length;k++){
   const a=p[k],b=p[(k+1)%p.length];
   if((a[1]<=y&&b[1]>y)||(b[1]<=y&&a[1]>y))hits.push(a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1]));
  }
  if(hits.length>=2){const l=Math.min(...hits),r=Math.max(...hits);if(r-l>.1)rows.push([y,l,r])}
 }
 return {photoSize:[pw,ph],profile:rows};
}
function buildOwl(){
 const item=owlArtwork,x=-23.0,z=2.7,pedestal=.88,base=.94,h=.66,depth=.17;
 const baseMat=material(0x35584d,.79,0,{envMapIntensity:0}),cap=material(0x29483f,.94,0,{envMapIntensity:0});
 floorShadow(x,z,1.35,1.35);
 box(.84,pedestal,.84,x,pedestal/2,z,baseMat,{collide:true});
 box(.86,.06,.86,x,pedestal+.03,z,cap);
 const {photoSize,profile}=owlCrossSections(item);
 const tex=exhibitionTexture(item,()=>{renderer.shadowMap.needsUpdate=true});
 driftwoodModel(item,photoSize,profile,depth,.08,x,z,0,base,tex,sculptureWoodBack(),h);
 artworkPlaque(item,scene,x,.69,z+.447,.33,.13,0,.018,item.artist+' · '+item.price);
 artworkOrbits.push({x,z,y:base+h*.55,level:0,room:'west',kind:'round',near:4.7,min:1.55,max:2.35,title:item.title});
 const l=new THREE.SpotLight(0xfff4e8,16,6,Math.PI/7,.8,2);l.userData.sculptureAccent=true;l.position.set(x+1.1,3.55,z+1.2);l.target.position.set(x,base+h/2,z);scene.add(l,l.target);
}
// The width silhouette is traced in source-photo pixel coordinates. Each row
// becomes a rounded wooden cross-section, with a closed back, edges and ends.
// Closed, continuously curved cross-sections with a natural driftwood reverse.
// Both the silhouette and the front UVs come from the artist photographs.
function driftwoodModel(item,photoSize,profile,depth,woodOffset,x,z,rotation,baseY,texture,backUniform,displayHeight=.80){
 const g=new THREE.Group();g.position.set(x,baseY,z);g.rotation.y=rotation;scene.add(g);
 const [pw,ph]=photoSize,top=profile[0][0],bottom=profile.at(-1)[0],height=displayHeight,scale=height/(bottom-top);
 const centre=(Math.min(...profile.map(r=>r[1]))+Math.max(...profile.map(r=>r[2])))/2;
 const segments=40;
 // Interpolate intermediate cross-sections to avoid a stair-stepped contour.
 const rows=[];for(let j=0;j<profile.length-1;j++){
  const a=profile[j],b=profile[j+1],n=Math.max(1,Math.ceil((b[0]-a[0])/7));
  for(let k=0;k<n;k++){const t=k/n;rows.push(a.map((v,i)=>v+(b[i]-v)*t))}
 }rows.push(profile.at(-1));
 const v=[],uv=[],woodUV=[],mask=[],idx=[];
 const add=(p,tex,grain,m)=>{v.push(...p);uv.push(...tex);woodUV.push(...grain);mask.push(m);return v.length/3-1};
 for(let j=0;j<rows.length;j++){
  const [py,l,r]=rows[j],t=(py-top)/(bottom-top),yy=(bottom-py)*scale,width=(r-l)*scale;
  const thickness=Math.min(depth,width*.91)*(.96+.035*Math.sin(t*21)+.026*Math.cos(t*37));
  const bow=.006*Math.sin(t*10)+.003*Math.cos(t*19);
  for(let i=0;i<segments;i++){
   const a=2*Math.PI*i/segments,s=Math.sin(a),f=Math.cos(a);
   // Elliptical sections make the front, edge and back one contiguous surface.
   const px=(l+r)/2+(r-l)*s/2,xx=(px-centre)*scale;
   const zz=bow+thickness*.5*f*(1+.035*Math.sin(3*a+t*12));
   const inset=Math.min(2.7,(r-l)*.12),u=(px-inset*s)/pw;
   // Painted surface wraps gently at each side; fade to a longitudinal wood grain.
   const paint=THREE.MathUtils.smoothstep(f,-.20,.27);
   add([xx,yy,zz],[u,1-py/ph],[.08+woodOffset+i/segments*.64,.03+(1-t)*.94],paint);
  }
 }
 for(let j=0;j<rows.length-1;j++)for(let i=0;i<segments;i++){
  const a=j*segments+i,b=j*segments+(i+1)%segments,c=a+segments,d=b+segments;idx.push(a,c,b,b,c,d);
 }
 // Closed ends. The narrow photographed top merges into a smooth rounded end;
 // the bottom remains flat at the mounting surface so it sits on the plinth.
 for(const j of [0,rows.length-1]){
  const [py,l,r]=rows[j],t=(py-top)/(bottom-top);
  const c=add([((l+r)/2-centre)*scale,(bottom-py)*scale,.006*Math.sin(t*10)+.003*Math.cos(t*19)],[(l+r)/2/pw,1-py/ph],[.40+woodOffset,.03+(1-t)*.94],0);
  for(let i=0;i<segments;i++){const a=j*segments+i,b=j*segments+(i+1)%segments;if(j===0)idx.push(c,a,b);else idx.push(c,b,a)}
 }
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));
 geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setAttribute('woodUV',new THREE.Float32BufferAttribute(woodUV,2));
 geo.setAttribute('woodPaint',new THREE.Float32BufferAttribute(mask,1));geo.setIndex(idx);geo.computeVertexNormals();
 // Lower reflectivity preserves the artist's paint contrast under the fixed exhibit spots.
 // The back uses its own UV channel and an interpreted weathered driftwood albedo.
 const mat=material(0xffffff,.91,0,{map:texture,envMapIntensity:0,side:THREE.FrontSide});
 mat.onBeforeCompile=shader=>{
  shader.uniforms.uDriftwood=backUniform;
  shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nattribute float woodPaint; attribute vec2 woodUV; varying float vWoodPaint; varying vec2 vWoodUV;').replace('#include <begin_vertex>','#include <begin_vertex>\nvWoodPaint = woodPaint; vWoodUV = woodUV;');
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D uDriftwood; varying float vWoodPaint; varying vec2 vWoodUV;').replace('#include <color_fragment>',`
   vec3 paint = diffuseColor.rgb;
   float lum = dot(paint, vec3(.2126,.7152,.0722));
   paint = clamp(mix(vec3(lum),paint,1.20),0.0,1.0);
   paint = pow(paint,vec3(1.10))*.88;
   vec3 grain = texture2D(uDriftwood, vWoodUV).rgb * vec3(.93,.91,.89);
   diffuseColor.rgb = mix(grain,paint,vWoodPaint);
  `);
 };
 mat.customProgramCacheKey=()=> 'wilf-rounded-driftwood-v3';
 const mesh=new THREE.Mesh(geo,mat);mesh.castShadow=true;mesh.receiveShadow=true;mesh.userData.item=item;g.add(mesh);targets.push(mesh);return g;
}
function buildWilfDriftwood(){
 // Gallery II, the west side gallery; in the round on a compact cylindrical plinth.
 const x=-20,z=0,baseY=.84,radius=.455;
 artworkOrbits.push({x,z,y:1.24,level:0,room:'west',kind:'round',near:4.7,min:1.65,max:2.6,title:'Wilf Frost sculptures'});
 const baseMat=material(0x35584d,.79,0,{envMapIntensity:0}),recessMat=material(0x223c34,.86,0,{envMapIntensity:0});
 floorShadow(x,z,1.55,1.55);
 function cylinder(rt,rb,h,y,mat){
  const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,64),mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);return m;
 }
 const body=cylinder(radius,radius,.785,.4225,baseMat);
 cylinder(.421,.421,.03,.015,recessMat);
 // Matte tinted glass: no environment reflection or extra render pass.
 const matteCap=material(0x29483f,.94,0,{envMapIntensity:0});
 cylinder(radius,radius-.015,.025,.8275,matteCap);
 walls.push({mesh:body,cx:x,cz:z,radius,x0:x-radius,x1:x+radius,z0:z-radius,z1:z+radius});
 const backUniform=sculptureWoodBack();
 const photo=driftwoodExhibits.map(item=>{
  const t=textureLoader.load(item.src,()=>{renderer.shadowMap.needsUpdate=true});
  t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t;
 });
 // The first photograph contains two pieces. Preserve both individually.
 const left=[[92,120,138],[97,109,144],[107,104,149],[122,102,154],[126,97,170],[132,88,184],[142,82,193],[161,81,204],[181,82,211],[205,84,214],[226,86,216],[245,90,216],[266,92,216],[289,93,216],[319,94,215],[346,96,214],[373,98,214],[397,99,214],[415,99,213],[432,99,210],[452,98,207],[473,98,204],[496,97,204],[521,98,204],[540,98,202],[562,100,199],[580,100,195],[594,103,190],[598,116,184]];
 const right=[[114,350,374],[119,329,386],[128,315,391],[143,308,394],[162,305,397],[177,305,404],[191,306,410],[212,308,414],[237,310,415],[263,309,414],[288,307,417],[315,308,418],[340,308,418],[365,308,419],[390,308,421],[417,308,421],[442,309,422],[470,308,422],[500,308,423],[529,308,423],[551,309,423],[575,312,423],[588,319,420],[597,339,418]];
 const number5=[[23,253,261],[28,244,270],[36,232,278],[50,218,281],[71,212,287],[91,212,291],[112,214,293],[136,214,295],[152,211,301],[163,210,312],[174,209,324],[190,208,327],[211,209,327],[245,210,327],[277,210,329],[307,210,331],[335,211,331],[365,212,332],[395,212,330],[425,212,329],[454,213,328],[485,213,330],[515,213,329],[545,213,329],[575,214,331],[605,216,332],[635,219,332],[660,220,331],[679,224,332],[694,238,331],[701,262,330],[707,310,325]];

 const exhibits=[
  [driftwoodExhibits[0],[478,618],left,.19,.00,photo[0]],
  [driftwoodExhibits[0],[478,618],right,.17,.12,photo[0]],
  [driftwoodExhibits[1],[542,718],number5,.15,.25,photo[1]]
 ];
 exhibits.forEach(([item,size,profile,depth,woodOffset,tex],i)=>{
  const a=Math.PI/2+i*2*Math.PI/3,dx=Math.sin(a),dz=Math.cos(a),r=.232;
  driftwoodModel(item,size,profile,depth,woodOffset,x+dx*r,z+dz*r,a,baseY,tex,backUniform);
  const label=artworkPlaque(item,scene,x+dx*.382,.846,z+dz*.382,.15,.058,a,.012,'Wilf Frost');label.rotateX(-Math.PI/2);
   // Three individually aimed sculpture accents are retained here, close to the high ribs.
   const light=new THREE.SpotLight(0xfff4e8,16,6,Math.PI/7,.8,2);
   light.userData.sculptureAccent=true;light.userData.fixtureRibZ=dz<-.1?-3.5:1;
   light.position.set(x+dx*1.35,3.55,z+dz*1.35);light.target.position.set(x+dx*r,1.20,z+dz*r);scene.add(light,light.target);
 });
}

function shopDisplay(x,z,rot,title,subtitle,filter){
 const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;scene.add(g);floorShadow(x,z,4.2,2.7);
 box(3.5,.9,1.15,0,.45,0,wood,{parent:g});box(3.5,.08,1.2,0,.94,0,plinth,{parent:g});
 const m=new THREE.MeshBasicMaterial({map:textTexture([title,subtitle],1024,512,{dark:true}),transparent:true});const screen=makePlane(3.15,1.6,m,0,1.9,.22,0,g);screen.userData.shop=filter;targets.push(screen);
 const back=box(3.25,1.7,.07,0,1.9,.16,metal,{parent:g,shadow:false});back.userData.shop=filter;targets.push(back);
 // A couple of sculptural display objects, not purchasable inventory.
 for(let i=0;i<3;i++){const a=box(.34+.08*i,.44+.12*i,.3,-1.25+i*.42,1.18,0,plinth,{parent:g});a.rotation.y=.18*i}
}
function photoSurface(mesh,url,w,h,kind){
 const src=safeURL(url);if(!src)return;const mat=mesh.material;
 textureLoader.load(src,t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());const ratio=t.image.width/t.image.height,target=w/h;
 // Fit complete product image inside its display face without stretching.
 if(kind==='product'){if(ratio>target)mesh.scale.y=target/ratio;else mesh.scale.x=ratio/target}
 else if(ratio>target){t.repeat.x=target/ratio;t.offset.x=(1-t.repeat.x)/2}else{t.repeat.y=ratio/target;t.offset.y=(1-t.repeat.y)/2}
 mat.map=t;mat.color.set(0xffffff);mat.needsUpdate=true
 },undefined,()=>{
  // Cross-origin artwork may be displayed by the browser even when WebGL disallows sampling. Project an ordinary image precisely onto its 3D display.
  const img=el('img','projected-image');loadProjectedAsset(img,src);img.alt='';img.draggable=false;img.style.objectFit=kind==='product'?'contain':'cover';$('view').append(img);projected.push({mesh,img,w,h,kind});
 })
}
function updateProjected(){
 if(!projected.length)return;if(room!=='shop'&&room!=='cinema'){for(const a of projected)if(a.img.style.display!=='none')a.img.style.display='none';return}const rect=renderer.domElement.getBoundingClientRect(),width=rect.width,height=rect.height;const ray=new THREE.Raycaster(),centre=new THREE.Vector3(),normal=new THREE.Vector3(),v=new THREE.Vector3();const blockers=walls.map(b=>b.mesh).filter(Boolean);
 for(const a of projected){const {mesh,img,w,h,kind}=a;const hide=()=>{img.style.display='none'};if((kind==='product'&&room!=='shop')||(kind==='film'&&room!=='cinema')){hide();continue}
  mesh.getWorldPosition(centre);normal.set(0,0,1).transformDirection(mesh.matrixWorld);v.copy(camera.position).sub(centre);const distance=v.length();if(normal.dot(v)<.40||distance<.75||distance>35){hide();continue}
  const corner=(x,y)=>{const world=mesh.localToWorld(new THREE.Vector3(x,y,0)),p=world.clone().project(camera),view=world.clone().applyMatrix4(camera.matrixWorldInverse);return [(p.x+1)*width/2,(1-p.y)*height/2,p.z,view.z]};
  const A=corner(-w/2,h/2),B=corner(w/2,h/2),C=corner(w/2,-h/2),D=corner(-w/2,-h/2),q=[A,B,C,D];if(q.some(p=>p[3]>-.4||p[2]<-1||p[2]>1||!Number.isFinite(p[0])||!Number.isFinite(p[1]))||Math.max(...q.map(p=>p[0]))<0||Math.min(...q.map(p=>p[0]))>width||Math.max(...q.map(p=>p[1]))<0||Math.min(...q.map(p=>p[1]))>height){hide();continue}
  ray.set(camera.position,centre.clone().sub(camera.position).normalize());const hit=ray.intersectObjects(blockers,false)[0];if(hit&&hit.distance<distance-.10){hide();continue}
  // Four projected corners define a homography, not an affine approximation. This prevents skewed or exploding shelf images when viewed obliquely.
  const dx1=B[0]-C[0],dx2=D[0]-C[0],dx3=A[0]-B[0]+C[0]-D[0],dy1=B[1]-C[1],dy2=D[1]-C[1],dy3=A[1]-B[1]+C[1]-D[1],det=dx1*dy2-dx2*dy1;if(Math.abs(det)<.01){hide();continue}
  const g=(dx3*dy2-dx2*dy3)/det,j=(dx1*dy3-dx3*dy1)/det;if([1+g,1+j,1+g+j].some(n=>n<.08||!Number.isFinite(n))){hide();continue}
  const ax=B[0]-A[0]+g*B[0],bx=D[0]-A[0]+j*D[0],ay=B[1]-A[1]+g*B[1],by=D[1]-A[1]+j*D[1];const matrix=[ax/100,ay/100,0,g/100,bx/100,by/100,0,j/100,0,0,1,0,A[0],A[1],0,1];if(matrix.some(n=>!Number.isFinite(n))){hide();continue}img.style.display='block';img.style.zIndex=String(1000-Math.round(distance*20));img.style.transform='matrix3d('+matrix.join(',')+')';
 }
}
// Performance comparison flags: original restores Build 46's full lighting
// bank; mural=original isolates the old live mural spots, mural=off omits its image.
const lightingParams=new URLSearchParams(location.search),leanGalleryLighting=lightingParams.get('lighting')!=='original';
const muralMode=['original','off','baked'].includes(lightingParams.get('mural'))?lightingParams.get('mural'):(leanGalleryLighting?'baked':'original');
let muralPlane=null,muralBakedColors=null;
function buildQuietmanMural(){
 const left=10.15,right=30,w=right-left,h=9.73,x=(left+right)/2,z=8.985;
 // Baked mode has one colour texture, no live light or shadow calculations.
 const baked=muralMode!=='original',m=baked?new THREE.MeshBasicMaterial({color:0xffffff,vertexColors:true}):material(0xffffff,.94,0,{envMapIntensity:0});
 // Preserve the full continuous mural geometry and its world-space artwork UVs.
 // Baked mode adds a small vertex grid to interpolate the static pools of light.
 const vertices=[],uvs=[],indices=[],n=baked?64:128,rows=baked?16:1,a0=Math.acos((left-20)/10);
 for(let i=0;i<=n;i++){
  const a=a0*(1-i/n),xx=20+10*Math.cos(a),top=7.18+2.55*Math.sin(a),u=(right-xx)/w;
  for(let j=0;j<=rows;j++){const yy=top*j/rows;vertices.push(xx,yy,z);uvs.push(u,yy/h)}
  if(i<n)for(let j=0;j<rows;j++){const k=i*(rows+1)+j,next=k+rows+1;indices.push(k,k+1,next,k+1,next+1,next)}
 }
 const plane=surface(vertices,indices,m,uvs,false);muralPlane=plane;plane.visible=false;plane.receiveShadow=!baked;
 if(baked)plane.geometry.setAttribute('color',new THREE.Float32BufferAttribute(new Float32Array(vertices.length),3));
 if(muralMode!=='off'){
  const source=baked&&(mobileVisitor||lowRes)?'assets/images/elsewhere-dev/quietman-mural-1536.webp':'assets/images/gallery-materials/quietman-mural.jpg';
  textureLoader.load(source,t=>{
   limitSceneTexture(t,mobileVisitor?1024:baked&&lowRes?1536:lowRes?2048:4096);
   t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(baked?4:16,renderer.capabilities.getMaxAnisotropy());
   const imageRatio=t.image.width/t.image.height,wallRatio=w/h;
   const rx=Math.min(1,wallRatio/imageRatio),ry=Math.min(1,imageRatio/wallRatio);
   t.repeat.set(rx,ry);t.offset.set((1-rx)/2,(1-ry)/2);m.map=t;m.needsUpdate=true;plane.visible=true;
  },undefined,()=>{plane.visible=false});
 }
 // Retain original wash emitters as reference data for the one-time bake.
 for(const lx of [14.5,20,25.5]){
  const l=new THREE.SpotLight(0xfff6eb,36,13,.70,.85,2);l.position.set(lx,6.45,5.25);l.target.position.set(lx,3.55,z);l.userData.muralAccent=true;scene.add(l,l.target);
 }
 for(const lx of [16,24]){const l=new THREE.SpotLight(0xfff6eb,22,12,.64,.85,2);l.position.set(lx,6.55,4.5);l.target.position.set(lx,7.9,z);l.userData.muralAccent=true;scene.add(l,l.target)}
 artworkOrbits.push({x,z,y:4.35,rot:Math.PI,level:0,room:'shop',kind:'wall',near:9,min:4.5,max:7.3,arc:.50,title:'QUIETMAN mural'});
}
function bakeQuietmanWash(){
 if(!muralPlane||muralMode!=='baked')return;
 const geo=muralPlane.geometry,p=geo.attributes.position,colors=geo.attributes.color;
 // Approximate the original Lambert diffuse response once on the flat wall.
 // Include unchanged general illumination, ignoring distant/disabled room spots.
 const lamps=interiorLights.filter(([l])=>l.parent===scene&&(l.userData.muralAccent||(!l.userData.noLiveLight&&!l.userData.sculptureAccent&&(l.userData.fixtureFloor??(l.position.y>=LEVEL*2-.5?2:l.position.y>=LEVEL-.5?1:0))===0))).map(([l,power])=>({l,power,axis:l.isSpotLight?l.target.position.clone().sub(l.position).normalize():null}));
 for(let i=0;i<p.count;i++){
  let r=0,g=0,b=0;
  for(const {l,power,axis} of lamps){
   const dx=l.position.x-p.getX(i),dy=l.position.y-p.getY(i),dz=l.position.z-p.getZ(i),d=Math.hypot(dx,dy,dz);
   if(d<.05||dz>=0||(l.distance>0&&d>=l.distance))continue;
   const cone=axis?THREE.MathUtils.smoothstep(-(axis.x*dx+axis.y*dy+axis.z*dz)/d,Math.cos(l.angle),Math.cos(l.angle*(1-l.penumbra))):1;
   const range=l.distance>0?Math.pow(1-Math.pow(d/l.distance,4),2):1;
   const gain=power*cone*range*(-dz/d)/(Math.PI*Math.max(.01,Math.pow(d,l.decay)));
   r+=l.color.r*gain;g+=l.color.g*gain;b+=l.color.b*gain;
  }
  colors.setXYZ(i,r,g,b);
 }
 muralBakedColors=colors.array.slice();syncQuietmanWash();
}
function syncQuietmanWash(){
 if(!muralBakedColors||!muralPlane)return;
 // Only update the small vertex-colour buffer when time/dimmer changes.
 // The main render uses Three's stock, inexpensive unlit texture shader.
 const attr=muralPlane.geometry.attributes.color,fill=(.32+.46*daylight)*buildingLightLevel,wash=(.94+.25*nightAmount)*buildingLightLevel;
 for(let i=0;i<attr.array.length;i++)attr.array[i]=fill+muralBakedColors[i]*wash;
 attr.needsUpdate=true;
}
function buShelfTexture(title,detail,width,height){
 // Match the physical panel aspect ratio, so letters are rendered at their
 // natural proportions rather than stretched by the 3D plane.
 const c=document.createElement('canvas'),header=detail==null;c.height=header?(mobileVisitor||lowRes?80:112):(mobileVisitor||lowRes?112:160);c.width=Math.round(c.height*width/height);
 const ctx=c.getContext('2d'),W=c.width,H=c.height,pad=Math.round(H*.22);
 ctx.fillStyle='#111111';ctx.fillRect(0,0,W,H);
 ctx.textAlign='left';ctx.textBaseline='middle';
 if(header){
  ctx.fillStyle='#e8bb77';ctx.fillRect(pad,H*.21,H*.036,H*.58);
  ctx.font='600 '+Math.round(H*.53)+'px system-ui, sans-serif';ctx.fillStyle='#f5f2ed';ctx.fillText(String(title).toUpperCase(),pad*2,H/2);
 }else{
  const max=W-pad*2;ctx.font='600 '+Math.round(H*.26)+'px system-ui, sans-serif';
  const lines=[];let line='';
  for(const word of String(title||'').trim().split(/\s+/)){
   const next=line?line+' '+word:word;if(line&&ctx.measureText(next).width>max){lines.push(line);line=word}else line=next;
  }if(line)lines.push(line);
  const clipped=(text,ellipsis=false)=>{let out=text;while(out.length&&ctx.measureText(out+(ellipsis?'…':'')).width>max){out=out.slice(0,-1).trimEnd();ellipsis=true}return out+(ellipsis?'…':'')};
  ctx.fillStyle='#f5f2ed';
  if(lines.length<=1)ctx.fillText(clipped(lines[0]||''),pad,H*.39);
  else{ctx.fillText(clipped(lines[0]),pad,H*.23);ctx.fillText(clipped(lines[1],lines.length>2),pad,H*.50)}
  ctx.font='500 '+Math.round(H*.19)+'px system-ui, sans-serif';ctx.fillStyle='#e8bb77';ctx.fillText(clipped(String(detail)),pad,H*.80);
 }
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t;
}
// Retail images are single-sided planes. Load and upload each unique local
// thumbnail in small concurrent batches while the loading screen is visible.
const shopImageQueue=[],shopTextureCache=new Map();let shopTextureLoader=null,shopLoadingPromise=null,shopAssetsReady=false;
function preloadShopAssets(){return shopLoadingPromise??=loadShopImageQueue().finally(()=>{shopAssetsReady=true;});}
async function loadShopImageQueue(){
 const total=shopImageQueue.length;if(!total)return;countStartupAssets(total,0);
 shopTextureLoader=new THREE.TextureLoader();let loaded=0;
 const workers=Math.min(total,mobileVisitor||lowRes?2:3);
 await Promise.all(Array.from({length:workers},async()=>{
  while(shopImageQueue.length){
   const job=shopImageQueue.shift();
   await new Promise(resolve=>job(resolve));
   loaded++;if(!started)galleryProgress(77+9*loaded/total,'Preparing shop images… '+loaded+' / '+total);else await new Promise(r=>setTimeout(r,40));
  }
 }));
}
function queueShopTexture(src,ready,failed){
 let entry=shopTextureCache.get(src);
 if(entry){if(entry.texture)ready(entry.texture);else if(entry.failed)failed?.();else entry.callbacks.push([ready,failed]);return}
 entry={texture:null,failed:false,callbacks:[[ready,failed]]};shopTextureCache.set(src,entry);
 shopImageQueue.push(done=>{
  countStartupAssets(0,0,src,1);let settled=false;const finish=(texture)=>{
   if(settled){texture?.dispose();return}settled=true;clearTimeout(timer);
   entry.texture=texture;entry.failed=!texture;
   for(const [ok,fail] of entry.callbacks){try{texture?ok(texture):fail?.()}catch(error){console.warn('Retail image unavailable',error)}}
   entry.callbacks.length=0;countStartupAssets(0,1,src,-1);done();
  };
  const timer=setTimeout(()=>finish(null),15000);
  shopTextureLoader.load(src,t=>{
   try{
    limitSceneTexture(t,mobileVisitor||lowRes?512:1024);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
    if(!started&&renderer.initTexture)renderer.initTexture(t);finish(t);
   }catch(error){t.dispose();finish(null)}
  },undefined,()=>finish(null));
 });
}
function wrappedShelfProduct(parent,p,x,y,depth){
 const size=1.10,front=new THREE.MeshBasicMaterial({color:0x252525,toneMapped:false});
 const face=makePlane(size,size,front,x,y+size/2,.12+depth/2+.002,0,parent);face.userData.product=p;targets.push(face);face.visible=false;
 const src=safeURL(p.thumb||p.img);if(!src)return;
 queueShopTexture(src,t=>{
  const ratio=t.image.width/t.image.height,w=size*Math.min(1,ratio),hh=size*Math.min(1,1/ratio);
  face.scale.set(w/size,hh/size,1);face.position.y=y+hh/2;
  front.map=t;front.color.set(0xffffff);front.needsUpdate=true;face.visible=true;
 },()=>{
  // Known local photos need no projected DOM layer; keep the label visible if a file is unavailable.
  if(new URL(src,location.href).origin===location.origin)return;
  // Future external catalogue items may still need the DOM fallback.
  const img=el('img','projected-image');img.alt='';img.draggable=false;img.style.objectFit='contain';img.style.display='none';
  $('view').append(img);projected.push({mesh:face,img,w:size,h:size,kind:'product'});img.src=src;
 });
}
function productShelf(x,z,rot,title,items){
 const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;scene.add(g);const shelfMat=wood;const signBacking=new THREE.MeshBasicMaterial({color:0x111111,toneMapped:false});const count=4,spacing=1.47;const width=count*spacing+.45;const base=box(width,.32,1.10,0,.16,0,shelfMat,{parent:g});const rotated=Math.abs(Math.sin(rot))>.5;walls.push({mesh:base,x0:x-(rotated?1.10:width)/2,x1:x+(rotated?1.10:width)/2,z0:z-(rotated?width:1.10)/2,z1:z+(rotated?width:1.10)/2});box(width,3.8,.12,0,2.1,-.46,archStone,{parent:g});
 for(let row=0;row<2;row++){const y=.67+row*1.52;box(width,.11,1.02,0,y,0,shelfMat,{parent:g});box(width,.035,.055,0,y+.045,.51,amber,{parent:g,shadow:false});for(let col=0;col<count;col++){const p=items[row*count+col];if(!p)continue;const xx=(col-(count-1)/2)*spacing,yy=y+.67;
  const depth=p.category==='Art'?.055:p.category==='CDs'?.10:.20;wrappedShelfProduct(g,p,xx,y+.055,depth);
  box(1.38,.29,.025,xx,y-.115,.56,signBacking,{parent:g,shadow:false});const label=makePlane(1.36,.27,new THREE.MeshBasicMaterial({map:buShelfTexture(p.title,p.artist||(p.sold?'Sold':p.price||'View details'),1.36,.27),toneMapped:false}),xx,y-.115,.58,0,g);label.userData.product=p;label.userData.bakeFlat=true;targets.push(label)
 }}
 for(const xx of [-width/2,width/2])box(.13,3.8,1.12,xx,2.1,0,shelfMat,{parent:g});box(width,.28,1.09,0,4.0,0,shelfMat,{parent:g});box(width-.18,.35,.035,0,4.0,.573,signBacking,{parent:g,shadow:false});const signmat=new THREE.MeshBasicMaterial({map:buShelfTexture(title,null,width-.26,.32),toneMapped:false});makePlane(width-.26,.32,signmat,0,4.0,.599,0,g).userData.bakeFlat=true
}
let postcardRack=null;
function buildPostcardRack(){
 const x=11.35,z=-7.48,root=new THREE.Group(),spin=new THREE.Group();root.name='Black Unicorn Records rotating album cover rack';root.position.set(x,0,z);root.scale.setScalar(1.5);scene.add(root);root.add(spin);
 const wire=material(0x232527,.61,.45),paper=material(0xf2eee3,.87,0,{envMapIntensity:.12}),rubber=material(0x181818,.94);
 const add=(p,w,h,d,X,Y,Z,m=wire)=>box(w,h,d,X,Y,Z,m,{parent:p,shadow:false});
 const pole=new THREE.Mesh(new THREE.CylinderGeometry(.032,.032,2.38,12),wire);pole.position.y=1.19;root.add(pole);
 const base=add(root,.81,.065,.09,0,.095,0);base.userData.rackSpin=true;targets.push(base);const cross=add(root,.09,.065,.81,0,.095,0);cross.userData.rackSpin=true;targets.push(cross);
 for(const a of [0,Math.PI/2,Math.PI,Math.PI*1.5]){
  const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.064,.064,.043,12),rubber);wheel.rotation.z=Math.PI/2;wheel.rotation.y=a;wheel.position.set(Math.sin(a)*.37,.064,Math.cos(a)*.37);root.add(wheel);
 }
 const items=Array.from({length:28},(_,i)=>galleryAlbumProducts[i%galleryAlbumProducts.length]),radius=.26,W=.22,H=.245;
 const topGrip=add(spin,.54,.055,.54,0,2.23,0);topGrip.userData.rackSpin=true;targets.push(topGrip);
 // Four complete vertical wire cages, each with seven card pockets.
 for(let face=0;face<4;face++){
  const a=face*Math.PI/2,dx=Math.sin(a),dz=Math.cos(a),side=new THREE.Group();side.position.set(dx*radius,0,dz*radius);side.rotation.y=a;spin.add(side);
  for(const u of [-.135,.135]){const upright=add(side,.014,1.98,.014,u,1.20,-.025);upright.userData.rackSpin=true;targets.push(upright)}
  for(let row=0;row<7;row++){
   const Y=.365+row*.27,item=items[face*7+row];
   const bar=add(side,.275,.013,.014,0,Y-H/2+.022,.045);bar.userData.rackSpin=true;targets.push(bar);
   for(const u of [-.115,.115]){const rail=add(side,.013,.16,.012,u,Y-.045,.045);rail.userData.rackSpin=true;targets.push(rail)}
   add(side,.275,.012,.09,0,Y-H/2-.006,.005);
   if(!item)continue;
   const imgMat=new THREE.MeshBasicMaterial({color:0xc2bdb2,toneMapped:false});const card=makePlane(W-.008,H-.008,imgMat,0,Y,.018,0,side);card.userData.postcard=item;targets.push(card);
   queueShopTexture(safeURL(item.thumb),t=>{const ratio=t.image.width/t.image.height,aspect=(W-.008)/(H-.008);if(ratio>aspect)card.scale.y=aspect/ratio;else card.scale.x=ratio/aspect;
    imgMat.map=t;imgMat.color.set(0xffffff);imgMat.needsUpdate=true;
   });
  }
  batchFurniture(side);for(const mesh of side.children)if(mesh.userData.rackSpin&&!targets.includes(mesh))targets.push(mesh);
 }
 walls.push({mesh:null,cx:x,cz:z,radius:.72});
 // One modest, shadow-free retail accent; it participates in the existing building dimmer.
 const accent=new THREE.SpotLight(0xffeed9,65,8,Math.PI/5,.85,2);accent.position.set(x+1.15,5.15,z+1.1);accent.target.position.set(x,1.95,z);accent.userData.rackAccent=true;scene.add(accent,accent.target);
 postcardRack={root,spin,velocity:0};
}
function rackHit(x,y){
 if(!postcardRack||room!=='shop'||camera.position.distanceTo(postcardRack.root.position)>4.4)return false;
 const rect=renderer.domElement.getBoundingClientRect(),ray=new THREE.Raycaster();ray.layers.mask=camera.layers.mask;ray.setFromCamera(new THREE.Vector2((x-rect.left)/rect.width*2-1,-(y-rect.top)/rect.height*2+1),camera);
 const hit=ray.intersectObjects([...targets,...walls.map(w=>w.mesh).filter(Boolean)],false)[0]?.object;return !!(hit?.userData.postcard||hit?.userData.rackSpin)
}
function updatePostcardRack(dt){
 if(!postcardRack)return;
 postcardRack.root.visible=level===0&&camera.position.x>7.5;
 if(!sceneGesture?.rack&&Math.abs(postcardRack.velocity)>.01){postcardRack.spin.rotation.y+=postcardRack.velocity*dt;postcardRack.velocity*=Math.exp(-dt*3.4)}
}
function openPostcard(item){
 if(item.category==='Album'){openProduct(item);return}
 const a=el('div','art-detail'),im=el('img');im.src=item.src;im.alt=item.title+' postcard';const b=el('div');b.append(el('p','muted',item.artist),el('h3',null,item.title),el('p',null,'Art postcard'),el('p','muted','Price and online checkout to be confirmed.'));
 const inquiry=el('a','pill','Enquire about this postcard');inquiry.href='mailto:blackunirecords@gmail.com?subject='+encodeURIComponent('Elsewhere postcard: '+item.title)+'&body='+encodeURIComponent('Hello, I am interested in the postcard of '+item.title+' by '+item.artist+'. Please let me know the price and availability.');b.append(inquiry);a.append(im,b);showDialog('Postcards',a)
}
function outlook(x,z,rot){
 const g=new THREE.Group();g.position.set(x,3.8,z);g.rotation.y=rot;scene.add(g);
 const frame=box(6.6,4.0,.13,0,0,.045,metal,{parent:g,shadow:false});const mat=new THREE.MeshBasicMaterial({color:0x9caea6});
 const im=makePlane(6.36,3.78,mat,0,0,.125,0,g);
 const shift={value:new THREE.Vector2()},windowCenter=x<0?-.04:.04;
 // View-dependent depth reprojection: distant canopy stays slower than nearby trunks and forest floor.
 mat.onBeforeCompile=shader=>{shader.uniforms.uWindowMotion=shift;shader.fragmentShader='uniform vec2 uWindowMotion;\n'+shader.fragmentShader;shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
 #ifdef USE_MAP
 vec2 q=vMapUv;
 float front=max((1.-smoothstep(.02,.47,q.y)),smoothstep(.15,.48,abs(q.x-.5))*.75);
 float depth=.24+.76*front;
 vec2 p=q-uWindowMotion*depth;
 vec4 sampledDiffuseColor=texture2D(map,clamp(p,vec2(.002),vec2(.998)));
 diffuseColor*=sampledDiffuseColor;
 #endif
 `)};mat.customProgramCacheKey=()=> 'elsewhere-forest-parallax-v1';
 outlooks.push({group:g,shift});
 textureLoader.load('assets/images/elsewhere-forest.webp',t=>{t.colorSpace=THREE.SRGBColorSpace;const ratio=t.image.width/t.image.height,target=6.36/3.78;const rx=(ratio>target?target/ratio:1)*.84,ry=(ratio<target?ratio/target:1)*.84;t.repeat.set(rx,ry);t.offset.set((1-rx)/2+windowCenter,(1-ry)/2);mat.map=t;mat.color.set(0xffffff);mat.needsUpdate=true});
 for(const x of [-2.12,0,2.12])box(.045,3.8,.05,x,0,.16,metal,{parent:g,shadow:false});
 box(6.48,.055,.05,0,-.8,.16,metal,{parent:g,shadow:false});
}
function updateOutlooks(){for(const {group,shift} of outlooks){const pos=group.worldToLocal(camera.position.clone());if(pos.z<.4)continue;const d=Math.max(2.5,pos.z);shift.value.set(THREE.MathUtils.clamp(pos.x/d,-1.2,1.2)*.045,THREE.MathUtils.clamp((pos.y-.3)/d,-1.2,1.2)*.035)}}


const TERRAIN_HILLS=[[-22.5,-48.5,10,8.5,1.9],[40,18,8.5,12,1.4],[-42,14,7.5,10,1.4],[5,41,12,8,1.1]];
function terrainRaw(x,z){
 let h=0;for(const [cx,cz,rx,rz,y] of TERRAIN_HILLS){const t=1-((x-cx)/rx)**2-((z-cz)/rz)**2;if(t>0)h+=y*t*t}
 // Keep the sauna courtyard, foundations, water and escape landing flat.
 const local=saunaLocal(x,z),sx=Math.max(Math.abs(local.x)-5.25,0),sz=Math.max(-5.5-local.z,0,local.z-8),d=Math.hypot(sx,sz),q=Math.min(1,d/2.5);
 return h*q*q*(3-2*q)
}
// Piecewise-linear height matches the actual ground triangles. This same
// function is used for the camera and path mesh, avoiding floating or clipping.
function terrainHeight(x,z){
 const step=1,x0=Math.floor(x/step)*step,z0=Math.floor(z/step)*step,u=(x-x0)/step,v=(z-z0)/step;
 const a=terrainRaw(x0,z0),b=terrainRaw(x0+step,z0),c=terrainRaw(x0,z0+step),d=terrainRaw(x0+step,z0+step);
 return u+v<=1?a+(b-a)*u+(c-a)*v:d+(c-d)*(1-u)+(b-d)*(1-v)
}
function gardenGroundTexture(kind){
 const c=document.createElement('canvas');c.width=c.height=512;const ctx=c.getContext('2d');let seed=731;const rand=()=>{seed=seed*16807%2147483647;return seed/2147483647};
 const grids=[5,17,59].map(n=>({n,a:Array.from({length:n*n},rand)}));
 const noise=(g,x,y)=>{const xx=x/512*g.n,yy=y/512*g.n,i=Math.floor(xx),j=Math.floor(yy),fx=xx-i,fy=yy-j,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),get=(a,b)=>g.a[(b%g.n)*g.n+a%g.n];return (get(i,j)*(1-u)+get(i+1,j)*u)*(1-v)+(get(i,j+1)*(1-u)+get(i+1,j+1)*u)*v};
 const img=ctx.createImageData(512,512),p=img.data,grass=kind==='grass';
 for(let y=0;y<512;y++)for(let x=0;x<512;x++){const broad=noise(grids[0],x,y)-.5,med=noise(grids[1],x,y)-.5,fine=noise(grids[2],x,y)-.5,grain=rand()-.5,j=(y*512+x)*4;
  const shade=broad*25+med*19+fine*12+grain*6;
  p[j]=(grass?79:151)+shade+(grass?9*broad:0);p[j+1]=(grass?90:143)+shade+(grass?3*med:0);p[j+2]=(grass?60:126)+shade;p[j+3]=255
 }ctx.putImageData(img,0,0);
 // Small, subdued features rather than high-contrast digital stippling.
 if(grass){for(let i=0;i<5000;i++){const x=rand()*512,y=rand()*512;ctx.strokeStyle=rand()<.48?'rgba(152,158,103,.13)':'rgba(42,59,31,.14)';ctx.lineWidth=.55+rand()*.65;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+(rand()-.5)*2,y-1-rand()*3);ctx.stroke()}}
 else{for(let i=0;i<5900;i++){const x=rand()*512,y=rand()*512,r=.35+rand()*1.25,gray=113+rand()*73;ctx.fillStyle='rgba('+Math.round(gray+9)+','+Math.round(gray+4)+','+Math.round(gray-6)+',.44)';ctx.beginPath();ctx.ellipse(x,y,r,r*(.5+rand()*.5),rand()*Math.PI,0,Math.PI*2);ctx.fill()}}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t
}
// One unique meadow texture across the entire landscape; not a repeated tile.
function meadowTexture(){
 const size=1024,c=document.createElement('canvas');c.width=c.height=size;const ctx=c.getContext('2d');let seed=92653;
 const rand=()=>{seed=seed*16807%2147483647;return seed/2147483647};
 const grids=[9,27,83,197].map(n=>({n,a:Float32Array.from({length:(n+1)*(n+1)},rand)}));
 const sample=(g,x,y)=>{const u=x*g.n/size,v=y*g.n/size,i=Math.floor(u),j=Math.floor(v),fx=u-i,fy=v-j,a=fx*fx*(3-2*fx),b=fy*fy*(3-2*fy),k=j*(g.n+1)+i;return (g.a[k]*(1-a)+g.a[k+1]*a)*(1-b)+(g.a[k+g.n+1]*(1-a)+g.a[k+g.n+2]*a)*b};
 const img=ctx.createImageData(size,size),p=img.data;
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const broad=sample(grids[0],x,y)-.5,mid=sample(grids[1],x,y)-.5,fine=sample(grids[2],x,y)-.5,small=sample(grids[3],x,y)-.5,grain=rand()-.5;
  const shade=17*broad+13*mid+9*fine+6*small+5*grain,dry=Math.max(0,broad*.65+mid*.45),i=(y*size+x)*4;
  p[i]=74+shade+20*dry;p[i+1]=86+shade+4*dry;p[i+2]=56+shade+9*dry;p[i+3]=255;
 }
 ctx.putImageData(img,0,0);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t;
}
let gardenPathOrder=0;
const gardenPhotoReady={value:0};
function gardenPath(points,width,mat,closed=false){
 const pathOrder=gardenPathOrder++,pathLift=.045+pathOrder*.026;
 const curve=new THREE.CatmullRomCurve3(points.map(([x,z])=>new THREE.Vector3(x,0,z)),closed);const n=Math.max(32,Math.ceil(curve.getLength()/.48)),columns=6,vs=[],uv=[],edge=[],idx=[];
 for(let i=0;i<=n;i++){const u=i/n,p=curve.getPointAt(u),t=curve.getTangentAt(u),w=width*(.96+.04*Math.sin(u*Math.PI*12)+.02*Math.sin(u*Math.PI*23));
  for(let j=0;j<=columns;j++){const d=j/columns*2-1,x=p.x+t.z*w*.5*d,z=p.z-t.x*w*.5*d;vs.push(x,terrainHeight(x,z)+pathLift,z);uv.push(x/2.4,z/2.4);edge.push(d);
   if(i<n&&j<columns){const k=i*(columns+1)+j,l=k+columns+1;idx.push(k,l,k+1,k+1,l,l+1)}
  }
 }
 if(!mat.userData.softPath){mat.userData.softPath=true;mat.transparent=true;mat.depthWrite=true;mat.alphaTest=.035;
  mat.onBeforeCompile=shader=>{shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nattribute float aPathEdge; varying float vPathEdge;').replace('#include <begin_vertex>','#include <begin_vertex>\nvPathEdge=aPathEdge;');shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying float vPathEdge;').replace('#include <alphatest_fragment>','vec2 pondUV=(vMapUv*2.4-vec2(0.,-44.))/vec2(5.40,7.40);if(dot(pondUV,pondUV)<1.)discard;float margin=.78+.055*sin(vMapUv.x*51.)*sin(vMapUv.y*38.);diffuseColor.a*=1.-smoothstep(margin,1.,abs(vPathEdge));\n#include <alphatest_fragment>')};
  mat.customProgramCacheKey=()=> 'soft-gravel-path-v2-pond-mask';mat.needsUpdate=true
 }
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(vs,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setAttribute('aPathEdge',new THREE.Float32BufferAttribute(edge,1));geo.setIndex(idx);geo.computeVertexNormals();const mesh=new THREE.Mesh(geo,mat);mesh.receiveShadow=true;mesh.renderOrder=1+pathOrder*.01;scene.add(mesh)
}
let saunaRoot=null,saunaDoor=null,saunaDoorOpen=0,saunaMood='blue',saunaCeilingLed=null,saunaLights=[],saunaLeds=[],saunaDoorHeld=false,saunaDoorManual=false,saunaLanternGlow=null,saunaLanternPool=null,saunaSeats=[],saunaBenchPolygons=[];
const SAUNA_DETAIL={claddingY:1.28,artY0:1.30,artY1:1.925,artZ0:-2.85,artZ1:-2.23};
const saunaEnabled=true;
function isSaunaArea(x,z){const p=saunaLocal(x,z);return saunaEnabled&&Math.abs(p.x)<4.9&&p.z>-5.05&&p.z<7.7}
function isSaunaInterior(x,z){const p=saunaLocal(x,z);return saunaEnabled&&Math.abs(p.x)<SAUNA.half-.10&&p.z>-SAUNA.depth+.10&&p.z<-.11}
function saunaDoorBlocked(x,z,r=.33){
 const a=SAUNA;if(!saunaDoor||saunaDoorOpen>.68)return false;
 const p=saunaLocal(x,z);return Math.abs(p.x-a.doorX)<a.doorW/2+r&&Math.abs(p.z-.04)<.09+r;
}
function saunaBenchBlocked(x,z,r=.33){
 const {x:px,z:pz}=saunaLocal(x,z);if(Math.abs(px)>2.6||pz>0||pz< -SAUNA.depth-.4)return false;
 for(const poly of saunaBenchPolygons){let inside=false,near=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const [ax,az]=poly[j],[bx,bz]=poly[i];if((az>pz)!==(bz>pz)&&px<(bx-ax)*(pz-az)/(bz-az)+ax)inside=!inside;
  const dx=bx-ax,dz=bz-az,t=Math.max(0,Math.min(1,((px-ax)*dx+(pz-az)*dz)/(dx*dx+dz*dz||1)));if(Math.hypot(px-ax-t*dx,pz-az-t*dz)<r)near=true}if(inside||near)return true
 }return false
}
function saunaInteriorTimberTexture(pts){
 const starts=[0];for(let i=0;i<pts.length;i++)starts.push(starts[i]+Math.hypot(pts[(i+1)%pts.length][0]-pts[i][0],pts[(i+1)%pts.length][1]-pts[i][1]));
 const total=starts.at(-1),n=Math.ceil(total/.23),warm=['#d7b78e','#e7cda5','#734d37','#e0bf95','#543727','#c5a27c'],pale=['#ddc6a5','#e7d2b1','#d5bd98','#e2cba8'];
 return saunaCanvas(2048,768,(c,w,h)=>{
  let seed=9421;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  let k=0;for(let i=0;i<n;i++){const u=(i+.5)/n*total;while(k+1<starts.length-1&&starts[k+1]<u)k++;const t=(u-starts[k])/(starts[k+1]-starts[k]||1),y=pts[k][1]+(pts[(k+1)%pts.length][1]-pts[k][1])*t,l=i*w/n,b=w/n;c.fillStyle=y<SAUNA_DETAIL.claddingY?pale[i%pale.length]:warm[i%warm.length];c.fillRect(l,0,b+1,h);c.save();c.beginPath();c.rect(l,0,b,h);c.clip();for(let j=0;j<20;j++){const x=l+rand()*b;c.strokeStyle='rgba(62,34,17,'+(.022+.065*rand())+')';c.lineWidth=.5+rand()*1.1;c.beginPath();c.moveTo(x,0);c.bezierCurveTo(x+(rand()-.5)*8,h*.29,x+(rand()-.5)*7,h*.72,x,h);c.stroke()}c.fillStyle='rgba(62,41,26,.42)';c.fillRect(l,0,1.3,h);c.fillStyle='rgba(255,235,212,.23)';c.fillRect(l+1.5,0,.8,h);c.restore()}
 })
}
function saunaOutline(hw,y0,y1,r){
 const raw=[];for(const [x,y,a] of [[hw-r,y0+r,-90],[hw-r,y1-r,0],[-hw+r,y1-r,90],[-hw+r,y0+r,180]])for(let i=0;i<=8;i++){const t=(a+i*90/8)*Math.PI/180;raw.push([x+r*Math.cos(t),y+r*Math.sin(t)])}
 const out=[];for(let i=0;i<raw.length;i++){const p=raw[i],q=raw[(i+1)%raw.length],n=Math.max(1,Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/.16));for(let j=0;j<n;j++)out.push([p[0]+(q[0]-p[0])*j/n,p[1]+(q[1]-p[1])*j/n])}return out
}
function saunaCanvas(w,h,draw){
 const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t
}
function saunaTimberTexture(palette,count=18){
 return saunaCanvas(1024,512,(c,w,h)=>{
  let seed=5943;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  for(let i=0;i<count;i++){const x=i*w/count,b=w/count;c.fillStyle=palette[i%palette.length];c.fillRect(x,0,b+1,h);c.save();c.beginPath();c.rect(x,0,b,h);c.clip();
   for(let j=0;j<20;j++){const u=x+rand()*b,a=.025+rand()*.10;c.strokeStyle='rgba(53,30,16,'+a+')';c.lineWidth=.5+rand()*1.7;c.beginPath();c.moveTo(u,0);c.bezierCurveTo(u+3*Math.sin(j),h*.3,u-3*Math.cos(j),h*.7,u+rand()*2,h);c.stroke()}
   c.fillStyle='rgba(34,20,13,.4)';c.fillRect(x,0,1.3,h);c.fillStyle='rgba(255,235,192,.15)';c.fillRect(x+1.6,0,1,h);c.restore();
  }
 })
}
function saunaSunburstTexture(){
 return saunaCanvas(1024,680,(c,w,h)=>{
  const x=w*.5,y=h*(SAUNA.y1-1.98)/(SAUNA.y1-SAUNA.y0),r=h*.59/(SAUNA.y1-SAUNA.y0),clad=h*(SAUNA.y1-SAUNA_DETAIL.claddingY)/(SAUNA.y1-SAUNA.y0),colors=['#e3c9a3','#a67b54','#c69b72','#875e42','#e1bf95','#b58c63'];
  c.fillStyle='#be966a';c.fillRect(0,0,w,h);c.save();c.beginPath();c.rect(0,0,w,clad);c.clip();
  let seed=3819;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  // Each timber ray has its own clipped longitudinal grain. Rebuild the wedge
  // path before stroking its seams: Canvas save/restore does not save paths.
  for(let i=0;i<24;i++){
   const a=i*Math.PI/12,b=a+Math.PI/12,mid=(a+b)/2,L=Math.hypot(w,h)*1.5,dx=Math.cos(mid),dy=Math.sin(mid),nx=-dy,ny=dx;
   const wedge=()=>{c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*L,y+Math.sin(a)*L);c.lineTo(x+Math.cos(b)*L,y+Math.sin(b)*L);c.closePath()};
   wedge();c.fillStyle=colors[i%colors.length];c.fill();c.save();wedge();c.clip();
   for(let j=0;j<90;j++){const off=(rand()-.5)*L*.38;c.strokeStyle='rgba(53,30,17,'+(.022+.065*rand())+')';c.lineWidth=.5+rand()*.75;c.beginPath();c.moveTo(x+nx*off,y+ny*off);c.bezierCurveTo(x+dx*L*.33+nx*(off+3),y+dy*L*.33+ny*(off+3),x+dx*L*.66+nx*(off-3),y+dy*L*.66+ny*(off-3),x+dx*L+nx*off,y+dy*L+ny*off);c.stroke()}
   c.restore();wedge();c.strokeStyle='rgba(68,40,22,.55)';c.lineWidth=1.6;c.stroke();
  }
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle='#e3c69d';c.fill();c.save();c.clip();for(let i=0;i<110;i++){const xx=x-r+i*r/54;c.strokeStyle='rgba(100,62,28,'+(.03+.045*(i%4))+')';c.lineWidth=1;c.beginPath();c.moveTo(xx,y-r);c.bezierCurveTo(xx+3,y-r/2,xx-3,y+r/2,xx,y+r);c.stroke()}c.restore();
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.strokeStyle='#6b4831';c.lineWidth=2.2;c.stroke();c.restore();
  const board=h*.135/(SAUNA.y1-SAUNA.y0),palette=['#e6cfa9','#dac09b','#e2c7a2','#ead5b4'];for(let i=0;clad+i*board<h;i++){const yy=clad+i*board;c.fillStyle=palette[i%4];c.fillRect(0,yy,w,board);c.fillStyle='#9e805c';c.fillRect(0,yy,w,1.8);c.fillStyle='rgba(255,243,210,.48)';c.fillRect(0,yy+2,w,1.3);for(let j=0;j<13;j++){const q=yy+4+j*board/15;c.strokeStyle='rgba(131,91,49,.10)';c.lineWidth=.8;c.beginPath();c.moveTo(0,q);c.bezierCurveTo(w*.37,q+Math.sin(j)*1.8,w*.64,q-1.8,w,q);c.stroke()}}
 })
}
function saunaLogo(){
 return saunaCanvas(768,768,(c,w,h)=>{
  const x=w/2,y=h*.39,r=w*.235;
  const g=c.createRadialGradient(x,y,r*.92,x,y,r*1.48);g.addColorStop(0,'rgba(255,179,73,.90)');g.addColorStop(.52,'rgba(255,146,40,.35)');g.addColorStop(1,'rgba(255,130,30,0)');c.fillStyle=g;c.fillRect(0,0,w,h);
  c.fillStyle='#231d18';c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
  c.save();c.beginPath();c.arc(x,y,r*.81,0,Math.PI*2);c.clip();c.strokeStyle='#efb875';c.lineWidth=1.6;
  for(let j=0;j<29;j++){c.beginPath();c.arc(x-r*.57,y+r*.70,r*.65+j*3.1,-Math.PI,0);c.stroke();c.beginPath();c.arc(x+r*.57,y+r*.70,r*.65+j*3.1,-Math.PI,0);c.stroke()}
  c.lineWidth=4;c.beginPath();c.arc(x,y,r*.81,0,Math.PI*2);c.stroke();c.beginPath();c.ellipse(x-r*.28,y+r*.20,r*.45,r*.69,-.55,0,Math.PI*2);c.stroke();c.beginPath();c.ellipse(x+r*.28,y+r*.20,r*.45,r*.69,.55,0,Math.PI*2);c.stroke();c.restore();
  c.textAlign='center';c.textBaseline='middle';c.fillStyle='#f0bd80';c.font='500 23px Arial';c.fillText('SUNLEAF SAUNA',x,y+r*.69,r*1.5);
  c.font='400 41px Arial';c.shadowColor='#ff993c';c.shadowBlur=14;c.fillText('S U N L E A F   S A U N A',x,h*.76,w*.96);
 })
}
function saunaStainedGlass(){
 return saunaCanvas(320,480,(c,w,h)=>{
  c.fillStyle='#263f37';c.fillRect(0,0,w,h);const x=w*.5,y=h*.63;
  for(let i=0;i<12;i++){const a=Math.PI+i*Math.PI/12,b=a+Math.PI/12;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*w*2,y+Math.sin(a)*w*2);c.lineTo(x+Math.cos(b)*w*2,y+Math.sin(b)*w*2);c.closePath();c.fillStyle=['#da762a','#eec447','#a64a2f','#ddd58a','#679481','#42664e'][i%6];c.fill();c.strokeStyle='#352920';c.lineWidth=4;c.stroke()}
  c.fillStyle='#edb844';c.beginPath();c.arc(x,y,55,0,Math.PI*2);c.fill();c.strokeStyle='#352920';c.lineWidth=5;c.stroke();c.fillStyle='#58875b';c.beginPath();c.ellipse(x-45,y+58,30,85,-.55,0,Math.PI*2);c.fill();c.stroke();c.beginPath();c.ellipse(x+45,y+58,30,85,.55,0,Math.PI*2);c.fill();c.stroke();c.strokeRect(2,2,w-4,h-4)
 })
}

let journey=null,journeyScene=null,journeyMaterial=null,journeyAudio=null,journeyTracks=[];
const journeyPanoramaFiles=['crystal','forest','water'];
const journeyPanoramas=journeyPanoramaFiles.map(name=>({name,map:null,readyAt:null,loading:false,failed:false}));
let journeyPlaceholder=null;
function loadJourneyPanoramas(){
 if(!THREE||!renderer||journey?.kind!=='elements')return;
 for(const entry of journeyPanoramas){
  if(entry.map||entry.loading||entry.failed)continue;entry.loading=true;
  new THREE.TextureLoader().load('assets/sauna-journeys/'+entry.name+'.webp',tex=>{
   configureJourneyTexture(tex,false);entry.map=tex;entry.readyAt=performance.now();entry.loading=false;
  },undefined,()=>{entry.loading=false;entry.failed=true;console.warn('Sauna panorama could not load:',entry.name)});
 }
}
const journeyBase='https://black-unicorn-radio.blackunirecords.workers.dev/';
// Factory presets transcribed from the user's shader-lab screenshots; no v1 global override.
const journeyPresetKeys=["brightness","contrast","saturation","hue","glowGain","motion","orbit","warpGain","overlayMode","overlayGain","starDensity","starSize","detailGain","sauna","hueDrift"];
const journeyPresetRows={"0":[0.78,0.65,2,25,2.5,3,2.05,0.22,3,0.52,0.65,2,0,0,0.4],"1":[0.78,0.65,2,25,2.5,3,2.05,0.46,3,0.9,0.65,2,0,9,0],"2":[0.78,0.65,2,1,2.5,0.7,2.05,1.26,1,0.22,0.05,1.7,0,0,0],"3":[0.74,1.09,2,1,0.28,3,2.05,0.32,2,0,0.05,1.7,0,0,0],"4":[1.2,1.11,2,15,0,3,3.8,1.02,0,0.8,0.05,1.7,0,0,0],"5":[0.68,1.79,2,-4,2.5,0.9,2.05,0.06,1,0.9,0.65,0.4,1.45,1,0],"6":[0.96,1.79,2,15,0,3,0.2,0.24,1,0.46,0.05,1.7,0,10,0],"7":[1,1.23,1.08,4,0,2.6,3.7,0,1,0.54,0.65,0.4,0,5,0],"8":[1,1.23,1.08,4,0,1,1,0,0,0,0.65,0.4,0,5,0],"9":[0.78,0.65,2,164,2.5,3,2.05,0,4,0.2,0.05,1.7,0,0,0.4],"10":[1.1,1.45,1.08,4,2.5,2.6,1.05,0,1,0,0.65,0.4,0,9,0],"11":[1.8,1.33,0.98,2,1.98,3,0.2,0,0,0,0.05,0.4,0,4,0]};
journeyPresetRows["3"][4]=.42;journeyPresetRows["3"][7]=.44;journeyPresetRows["3"][9]=.12;journeyPresetRows["12"]=[1,1,1,0,0,1,.65,0,0,0,0,1,0,0,0];
const journeyFactoryPresets=Object.fromEntries(Object.entries(journeyPresetRows).map(([id,row])=>[id,Object.fromEntries(journeyPresetKeys.map((k,i)=>[k,row[i]]))]));
const journeySharedDefaults={fade:3,sceneFade:15,quality:mobileVisitor?'performance':'ultra'};
const journeyShared={...journeySharedDefaults};
const journeyModePresets=Object.fromEntries(Object.entries(journeyFactoryPresets).map(([k,v])=>[k,{...v}]));
// The owner-facing journey uses the tuned factory presets consistently on every device.
let journeyPresetMode=1;
const journeyTuning={...journeyModePresets[journeyPresetMode],...journeyShared};
const journeySceneId=mode=>mode===10?6:mode===11?7:mode;
const journeyIsAstral=mode=>mode===0||mode===9;
function applyJourneyPreset(mode,force=false){
 if(!journeyModePresets[mode])mode=1;
 if(!force&&journeyPresetMode===mode)return;
 journeyPresetMode=mode;Object.assign(journeyTuning,journeyModePresets[mode],journeyShared);
}
function effectiveJourneyTuning(choices){
 const [a,b,u]=choices,from=journeyModePresets[a]||journeyModePresets[1],to=journeyModePresets[b]||from;
 const result={...journeyShared};
 for(const k of journeyPresetKeys)result[k]=from[k]+(to[k]-from[k])*u;
 // Hue follows the shortest arc. Different overlays fade out before the next fades in.
 const hueDelta=((to.hue-from.hue+540)%360)-180;result.hue=from.hue+hueDelta*u;
 if(from.overlayMode!==to.overlayMode){
  result.overlayMode=u<.5?from.overlayMode:to.overlayMode;
  result.overlayGain=u<.5?from.overlayGain*(1-2*u):to.overlayGain*(2*u-1);
 }
 return result;
}
const journeyHD=['small_cave','mossy_forest','blue_grotto'].map((name,i)=>({name,uniform:['caveHDMap','forestHDMap','waterHDMap'][i],map:null,readyAt:null,loading:false,failed:false,generation:0}));
let journeyCustom=null,journeyCustomReadyAt=null;
const journeySmooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
function configureJourneyTexture(tex,realPanorama=false){
 tex.colorSpace=THREE.NoColorSpace;tex.generateMipmaps=false;tex.minFilter=THREE.LinearFilter;tex.magFilter=THREE.LinearFilter;
 tex.wrapS=realPanorama?THREE.RepeatWrapping:THREE.ClampToEdgeWrapping;tex.wrapT=THREE.ClampToEdgeWrapping;tex.needsUpdate=true;
}
function journeyTextureStatus(msg){const el=$('journey-map-status');if(el)el.textContent=msg}
function loadJourneyHD(index){
 const e=journeyHD[index];if(mobileVisitor||!e||e.map||e.loading||e.failed)return;
 e.loading=true;const generation=++e.generation;journeyTextureStatus('Loading 8K photograph…');
 const url='https://dl.polyhaven.org/file/ph-assets/HDRIs/extra/Tonemapped%20JPG/'+e.name+'.jpg';
 new THREE.TextureLoader().setCrossOrigin('anonymous').load(url,tex=>{
  if(e.generation!==generation){tex.dispose();return}
  configureJourneyTexture(tex,true);e.map=tex;e.readyAt=performance.now();e.loading=false;
  const w=tex.image.width,h=tex.image.height;journeyTextureStatus(w+' × '+h+' source · camera GPU max '+renderer.capabilities.maxTextureSize);
 },undefined,()=>{if(e.generation!==generation)return;e.loading=false;e.failed=true;journeyTextureStatus('8K download unavailable; using local environment.')});
}
function releaseJourneyHD(keep=[]){
 journeyHD.forEach((e,i)=>{if(keep.includes(i))return;if(e.map){e.map.dispose();e.map=null;e.readyAt=null}if(e.loading){e.generation++;e.loading=false}})
}
if(new URLSearchParams(location.search).get('debug')==='1'){
 const panel=document.createElement('section');panel.id='journey-debug';panel.hidden=true;
 panel.style.cssText='position:fixed;z-index:10000;top:max(12px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);width:min(540px,94vw);padding:10px;background:#142322e8;border:1px solid #ffffff50;border-radius:12px;color:white;font:12px system-ui;text-align:center';
 panel.innerHTML='<div id="journey-debug-time">Loading soundtrack…</div><input aria-label="Seek soundtrack" type="range" min="0" max="1000" value="0" style="width:100%;accent-color:#e4d8bc"><div style="display:flex;flex-wrap:wrap;justify-content:center;gap:5px"></div>';
 document.body.appendChild(panel);
 const slider=panel.querySelector('input'),buttons=panel.lastElementChild,clock=panel.firstElementChild;
 const fmt=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
 function seek(t){const a=journeyAudio;if(!a||!Number.isFinite(a.duration)||a.duration<=0)return;try{a.currentTime=Math.max(0,Math.min(a.duration-.25,t));journey.manualMode=null;journey.switchAt=null;}catch{}}
 slider.oninput=()=>seek(Number(slider.value)/1000*journeyAudio.duration);
 for(const [name,index] of [['Forest',0],['Crystals',1],['Water',2],['Fire',3],['Air transition',4],['Clouds',5]]){
 const button=document.createElement('button');button.textContent=name;button.className='pill';button.style.cssText='min-height:32px;padding:4px 9px;font-size:12px';button.onclick=()=>{const d=journeyAudio?.duration;if(!Number.isFinite(d))return;const start=Math.max(d*.5,d-300);seek(index===4?start:index===5?start+Math.min(90,(d-start)*.6)+2:index===0?Math.min(5,start*.05):start*(index+.12)/3.999)};buttons.appendChild(button);
 }
 setInterval(()=>{panel.hidden=!journey||journey.exitAt!==null;if(panel.hidden)return;const a=journeyAudio,d=a?.duration,t=a?.currentTime||0,ready=Number.isFinite(d)&&d>0;slider.disabled=!ready;slider.value=ready?1000*t/d:0;clock.textContent=ready?fmt(t)+' / '+fmt(d):'Loading soundtrack…';buttons.hidden=journey.kind!=='elements';for(const button of buttons.children)button.disabled=!ready;},200);
}
function journeyAutoScenes(){
 if(journey.kind==='astral')return [0,0,0];
 const d=journeyAudio?.duration,t=journeyAudio?.currentTime||0,airStart=Number.isFinite(d)&&d>0?Math.max(d*.5,d-300):Infinity;
 if(t>=airStart)return [4,12,journeySmooth((t-airStart)/Math.min(90,(d-airStart)*.6))];
 const p=Number.isFinite(airStart)?t/airStart:0,k=Math.max(0,Math.min(3.999,p*3.999)),i=Math.floor(k);
 const stages=[6,1,3,4];
 return [stages[i],stages[Math.min(3,i+1)],i<3?journeySmooth((k-i-.64)/.36):0];
}
function journeyScenes(now){
 const auto=journeyAutoScenes(),target=journey.manualMode===null?(auto[2]<.5?auto[0]:auto[1]):journey.manualMode;
 if(journey.switchAt!==null){
  const u=journeySmooth((now-journey.switchAt)/(1000*journeyTuning.sceneFade));
  if(u<1)return [journey.switchFrom,target,u];journey.switchAt=null;
 }
 return journey.manualMode===null?auto:[target,target,0];
}
async function loadJourneyTracks(){
 for(const path of ['stations/sauna.json','sauna.json','playlists/sauna.json'])try{const r=await fetch(journeyBase+path);if(!r.ok)continue;const j=await r.json();const a=Array.isArray(j)?j:j.tracks||j.items||[];if(a.length){journeyTracks=a;return}}catch{}
}
function buildJourneyPanel(root){
 const c=document.createElement('canvas');c.width=512;c.height=640;const g=c.getContext('2d');g.fillStyle='#182022';g.fillRect(0,0,512,640);g.strokeStyle='#ad9270';g.lineWidth=8;g.strokeRect(12,12,488,616);g.fillStyle='#eee4d4';g.font='32px sans-serif';g.textAlign='center';g.fillText('SOUND JOURNEYS',256,100);g.font='25px sans-serif';for(const [i,t] of ['Astral Journey','Elements'].entries()){g.fillStyle='#344447';g.fillRect(35,170+i*150,442,110);g.fillStyle='#fff';g.fillText(t+'  ›',256,235+i*150)}g.fillStyle='#b8b8b8';g.fillText('Touch to begin',256,560);
 const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;const m=makePlane(.48,.60,new THREE.MeshBasicMaterial({map:tex,side:THREE.DoubleSide}),1.78,1.53,-.42,-Math.PI/2,root);m.userData.journeyPanel=true;targets.push(m);
}
function toggleSaunaDoor(){if(journey||!camera||!isSaunaInterior(camera.position.x,camera.position.z))return;if(journeyStarting)cancelJourneyStart(true);const opening=saunaDoorHeld||(!saunaDoorManual&&saunaDoorOpen<.68);saunaDoorHeld=!opening;saunaDoorManual=opening;}
const journeyWarmAudio=new Map();
function warmJourneyAudio(kind){if(journeyWarmAudio.has(kind))return journeyWarmAudio.get(kind);const a=new Audio();a.preload='metadata';a.src=new URL(kind==='astral'?'sauna/Astral%20Journey%20v2.mp3':'sauna/sauna%20journey%20ELEMENTALS%20draft.m4a',journeyBase).href;journeyWarmAudio.set(kind,a);return a;}
function openJourneyPanel(){if(journey||journeyStarting||!camera||!isSaunaInterior(camera.position.x,camera.position.z))return;const p=$('journey-menu');p.hidden=false;if(!mobileVisitor){warmJourneyAudio('astral');warmJourneyAudio('elements')}journeyPanoramas.forEach(e=>e.failed=false)}
let journeyStarting=false,journeyStartRequest=null;
function setJourneyLoading(loading,message=''){
 $('journey-astral').disabled=loading;$('journey-elements').disabled=loading;$('journey-close').textContent=loading?'Cancel loading':'Close';$('journey-status').textContent=message;
}
function cancelJourneyStart(hide=true,message='Loading cancelled. Tap a journey to retry.'){
 const req=journeyStartRequest;if(!req)return;journeyStartRequest=null;journeyStarting=false;clearTimeout(req.timer);req.audio.onwaiting=req.audio.onstalled=req.audio.onprogress=null;req.audio.pause();req.audio.removeAttribute('src');req.audio.load();if(journeyAudio===req.audio)journeyAudio=null;setJourneyLoading(false,message);if(hide)$('journey-menu').hidden=true;
}
async function startJourney(kind){
 if(journey||journeyStarting)return;
 journeyHD.forEach(e=>e.failed=false);
 const status=$('journey-status');if(level!==0||!isSaunaInterior(camera.position.x,camera.position.z))return;
 const seat=seated?.sauna&&seated.inside?seated:saunaSeats.filter(x=>x.inside).sort((a,b)=>Math.hypot(a.x-camera.position.x,a.z-camera.position.z)-Math.hypot(b.x-camera.position.x,b.z-camera.position.z))[0];if(!seat){status.textContent='Move closer to a bench.';return}if(seated!==seat)sitAt(seat);if(!seated?.sauna||!seated.inside){status.textContent='Move closer to a bench.';return}
 saunaDoorHeld=true;saunaDoorManual=false;saunaDoorOpen=0;saunaDoor.rotation.y=0;stopGuidedWalk();clearMovement();camera.rotation.set(pitch,yaw,0);
 setJourneyLoading(true,'Connecting to soundtrack…');
 const raw=kind==='astral'?'sauna/Astral%20Journey%20v2.mp3':'sauna/sauna%20journey%20ELEMENTALS%20draft.m4a';
 journeyStarting=true;const a=journeyWarmAudio.get(kind)||new Audio();journeyWarmAudio.delete(kind);for(const other of journeyWarmAudio.values()){other.removeAttribute('src');other.load()}journeyWarmAudio.clear();a.preload='auto';if(!a.src)a.src=new URL(raw,journeyBase).href;journeyAudio=a;const req={audio:a,timer:null};journeyStartRequest=req;
 const waiting=()=>{if(journeyStartRequest===req)status.textContent='Buffering soundtrack… You can cancel or use the controls.'};a.onwaiting=waiting;a.onstalled=waiting;a.onprogress=waiting;
 req.timer=setTimeout(()=>{if(journeyStartRequest===req)cancelJourneyStart(false,'Connection is slow. Tap a journey to retry.')},45000);
 try{await a.play()}catch(e){if(journeyStartRequest===req)cancelJourneyStart(false,'Audio could not start. Tap again.');return}
 if(journeyStartRequest!==req){a.pause();return}if(seated!==seat||level!==0||!isSaunaInterior(camera.position.x,camera.position.z)){cancelJourneyStart(true);return}
 clearTimeout(req.timer);journeyStartRequest=null;journeyStarting=false;a.onwaiting=a.onstalled=a.onprogress=null;setJourneyLoading(false);
 $('journey-menu').hidden=true;journey={kind,start:performance.now(),heading:yaw,fovFrom:camera.fov,opacity:0,fadeEnvelope:0,exitAt:null,manualMode:null,switchAt:null,switchFrom:0,visualTime:0,orbitAngle:0,hueAngle:0,standAfterExit:false,standFrom:null};
 applyJourneyPreset(kind==='astral'?0:6,true);clearMovement();closeMobileMenus();document.body.classList.add('immersive-journey');
 const exit=$('journey-exit');exit.hidden=false;exit.disabled=false;exit.textContent='Stand up';
 resize();a.onended=()=>{if(journey?.exitAt!==null)return;if(journey&&journey.opacity>.01)stopJourney();else finishJourney()};
}
function finishJourney(){
 if(journeyStarting)cancelJourneyStart(true);
 const wasActive=!!journey,shouldStand=!!journey?.standAfterExit;
 journey=null;document.body.classList.remove('immersive-journey');
 const exit=$('journey-exit');exit.hidden=true;exit.disabled=false;exit.textContent='Stand up';$('journey-menu').hidden=true;
 if(wasActive&&camera){applyCameraFov();resize()}
 releaseJourneyHD();if(journeyAudio){journeyAudio.onended=null;journeyAudio.pause();journeyAudio=null}
 if(shouldStand&&seated)standUp();
}
const JOURNEY_RETURN_MS=8000;
function requestJourneyStandUp(){
 if(!journey)return;
 if(!journey.standAfterExit){
  journey.standAfterExit=true;
  journey.standFrom={x:camera.position.x,y:camera.position.y,z:camera.position.z,pitch,at:performance.now()};
 }
 const exit=$('journey-exit');exit.disabled=true;exit.textContent='Standing up…';stopJourney();
}
function stopJourney(immediate=false){
 if(immediate===true||!journey){finishJourney();return}
 if(journey.exitAt!==null)return;
 journey.exitAt=performance.now();journey.exitOpacity=journey.opacity;journey.exitEnvelope=journey.fadeEnvelope;journey.exitVolume=journeyAudio?.volume??1;
}
function journeyOpacity(now,tuning=journeyTuning){
 const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
 const t=journeyAudio?.currentTime??0,d=journeyAudio?.duration;
 if(journey.exitAt!==null){
  const remaining=1-smooth((now-journey.exitAt)/JOURNEY_RETURN_MS);
  if(journeyAudio)journeyAudio.volume=journey.exitVolume*remaining;
  journey.fadeEnvelope=journey.exitEnvelope*remaining;return journey.exitOpacity*remaining;
 }
 const arrival=smooth(t/Math.max(1,journeyTuning.fade)),departure=Number.isFinite(d)&&d>0?smooth((d-t)/Math.max(1,Math.min(10,journeyTuning.fade))):1;
 journey.fadeEnvelope=arrival*departure;return journey.fadeEnvelope;
}
function renderJourney(now,dt){
 // Keep the isolated live sauna behind the directional, translucent journey.
 if(!isolateSaunaView()||!seated?.sauna||!seated.inside){finishJourney();return}
 updateSunleaf(dt);
 // The final part of a manual exit gently rises and moves off the bench as the room reappears.
 if(journey.exitAt!==null&&journey.standAfterExit&&journey.standFrom){const f=journey.standFrom,ends=journey.exitAt+JOURNEY_RETURN_MS,begins=Math.max(f.at,ends-2000),u=journeySmooth((now-begins)/Math.max(1,ends-begins));camera.position.set(f.x+(seated.exitX-f.x)*u,f.y+(1.68-f.y)*u,f.z+(seated.exitZ-f.z)*u);pitch=f.pitch*(1-u);camera.rotation.x=pitch;}
 if(now-journey.start<650&&journey.exitAt===null){renderer.render(scene,camera);return}
 const choices=journeyScenes(now),autoChoice=journeyAutoScenes(),selected=journey.manualMode===null?(autoChoice[2]>.5?autoChoice[1]:autoChoice[0]):journey.manualMode;
 applyJourneyPreset(selected);
 const effective=effectiveJourneyTuning(choices);
 journey.opacity=journeyOpacity(now,effective);applyCameraFov();
 // Fully opaque immersion does not draw the underlying room at all.
 if(journey.opacity<1)renderer.render(scene,camera);
 if(journey.exitAt!==null&&now-journey.exitAt>=JOURNEY_RETURN_MS){finishJourney();return}
 if(journey.opacity<=0)return;
 if(!journeyScene){
  journeyScene=new THREE.Scene();
  journeyPlaceholder=new THREE.DataTexture(new Uint8Array([0,0,0,255]),1,1);journeyPlaceholder.needsUpdate=true;
  const uniforms={airClear:{value:0},t:{value:0},opacity:{value:0},heading:{value:0},orbitAngle:{value:0},sceneA:{value:0},sceneB:{value:0},sceneBlend:{value:0},mapMix:{value:new THREE.Vector3()},hdMix:{value:new THREE.Vector3()},customMix:{value:0},customTexel:{value:new THREE.Vector2(1./8192,1./4096)}};
  for(const key of ['crystalMap','forestMap','waterMap','caveHDMap','forestHDMap','waterHDMap','customMap'])uniforms[key]={value:journeyPlaceholder};
  for(const key of ['brightness','contrast','saturation','hue','glowGain','warpGain','overlayMode','overlayGain','starDensity','starSize','detailGain'])uniforms[key]={value:journeyTuning[key]};
  journeyMaterial=new THREE.ShaderMaterial({side:THREE.BackSide,transparent:true,depthTest:false,depthWrite:false,toneMapped:false,extensions:{derivatives:true},uniforms,vertexShader:`varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 v;
uniform float t,opacity,heading,orbitAngle,sceneA,sceneB,sceneBlend,airClear;
uniform float brightness,contrast,saturation,hue,glowGain,warpGain,overlayMode,overlayGain,starDensity,starSize,detailGain;
uniform sampler2D crystalMap,forestMap,waterMap,caveHDMap,forestHDMap,waterHDMap,customMap;
uniform vec3 mapMix,hdMix;
uniform float customMix;uniform vec2 customTexel;
const float PI=3.14159265359;
float hash(vec3 q){
 q=fract(q*.3183099+vec3(.11,.37,.73));q*=17.;
 return fract(q.x*q.y*q.z*(q.x+q.y+q.z));
}
float n(vec3 q){
 vec3 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);
 return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);
}
float fb(vec3 q){return n(q)*.55+n(q*2.03+7.1)*.28+n(q*4.11-3.4)*.12+n(q*8.15+1.9)*.05;}
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}

// Stars are permanently fixed on a sphere. No grid traversal, regeneration or time in the hashes.
vec3 starPlane(vec2 uv,float salt,float density,float size){
 vec2 cell=floor(uv);
 float id=hash(vec3(cell,salt)),rank=hash(vec3(cell,salt+8.));
 vec2 center=.26+.48*vec2(hash(vec3(cell,salt+19.)),hash(vec3(cell,salt+14.)));
 float r=length(fract(uv)-center);
 float radius=clamp(mix(.017,.13,pow(rank,4.5))*size,.008,.20);
 float aa=clamp(length(fwidth(uv))*.40,.006,.16);
 float core=1.-smoothstep(max(0.,radius-aa),radius+aa,r);
 float energy=min(1.,radius*radius/max(aa*aa,.0001));
 float halo=(1.-smoothstep(radius,radius+.12,r))*pow(rank,5.);
 vec3 tint=mix(vec3(.50,.73,1.),vec3(1.,.80,.61),hash(vec3(cell,salt+30.)));
 float twinkle=.82+.18*sin(t*.17+rank*54.);
 return tint*step(1.-clamp(density,.015,.85),id)*(core*(.65+rank*.65)*energy+halo*.4*glowGain)*twinkle;
}
vec3 skyStars(vec3 d){
 vec3 a=abs(d),w=pow(a,vec3(12.));w/=max(.001,w.x+w.y+w.z);
 float cloud=.35+.75*n(d*7.+9.),density=starDensity*cloud;
 vec2 x=d.yz/max(.17,a.x),y=d.xz/max(.17,a.y),z=d.xy/max(.17,a.z);
 vec3 fine=starPlane(x*78.,3.+step(0.,d.x)*8.,density*.32,starSize)*w.x+
 starPlane(y*78.,23.+step(0.,d.y)*8.,density*.32,starSize)*w.y+
 starPlane(z*78.,43.+step(0.,d.z)*8.,density*.32,starSize)*w.z;
 vec3 large=starPlane(x*22.,67.,density*.12,starSize*.95)*w.x+
 starPlane(y*22.,87.,density*.12,starSize*.95)*w.y+
 starPlane(z*22.,107.,density*.12,starSize*.95)*w.z;
 return fine+large*1.35;
}
vec3 astral(vec3 d){
 // Clouds evolve through a warped 3D field, while the stars never change position.
 vec3 q=d*3.2+vec3(t*.016,-t*.008,1.3);
 vec3 flow=vec3(n(q+vec3(4.,0.,t*.012)),n(q+vec3(0.,5.,-t*.01)),n(q+vec3(t*.014,0.,9.)));
 vec3 r=q+(flow-.5)*(1.75+warpGain);
 float f=fb(r),g=fb(r*1.75+vec3(7.,t*.009,4.));
 float dust=smoothstep(.33,.75,f),vein=pow(1.-abs(2.*g-1.),6.);
 float detail=fb(r*4.+vec3(1.,.4,t*.004));
 vec3 neb=mix(vec3(.12,.027,.31),vec3(.025,.40,.60),smoothstep(.15,.83,g));
 neb=mix(neb,vec3(.61,.11,.29),smoothstep(.54,.84,f));
 vec3 c=vec3(.003,.005,.015)+neb*dust*(.52+detail*.85+vein*.36*glowGain);
 c+=vec3(.10,.24,.31)*pow(dust,3.)*vein*.25*glowGain;
 float breathing=.82+.17*sin(t*.028);
 return c*breathing+skyStars(d)*(.76+.22*(1.-dust));
}

// Fixed spherical direction, horizontally wrap with a short overlap to hide matching-edge imperfections.
vec2 panoUV(vec3 d){return vec2(fract(atan(d.x,-d.z)/(2.*PI)+.5),asin(clamp(d.y,-1.,1.))/PI+.5);}
vec3 photoSample(sampler2D texMap,vec2 uv,vec2 texel){
 vec3 c=texture2D(texMap,uv).rgb;
 // A restrained unsharp mask; the photos are not falsely labelled as higher-resolution originals.
 if(detailGain>.01){
 vec3 soft=(texture2D(texMap,uv+vec2(texel.x,0.)).rgb+texture2D(texMap,uv-vec2(texel.x,0.)).rgb+
 texture2D(texMap,uv+vec2(0.,texel.y)).rgb+texture2D(texMap,uv-vec2(0.,texel.y)).rgb)*.25;
 c=clamp(c+(c-soft)*detailGain*.72,0.,1.);}
 return c;
}
vec3 pano(sampler2D texMap,vec2 uv,float overlap,vec2 texel){
 float x=fract(uv.x)*(1.-overlap),y=clamp(uv.y,.002,.998);
 vec3 c=photoSample(texMap,vec2(x,y),texel);
 // No mipmaps on wrapped panoramas: longitude discontinuity cannot select a coarse mip strip.
 if(overlap>.001&&x<overlap)c=mix(photoSample(texMap,vec2(x+1.-overlap,y),texel),c,smoothstep(0.,overlap,x));
 float pole=smoothstep(.981,.999,abs(y-.5)*2.);
 if(pole>.001){vec3 cap=(texture2D(texMap,vec2(.15,y)).rgb+texture2D(texMap,vec2(.40,y)).rgb+texture2D(texMap,vec2(.65,y)).rgb+texture2D(texMap,vec2(.90,y)).rgb)*.25;c=mix(c,cap,pole);}
 return c;
}
vec3 mood(vec3 c,float phase){
 float breath=.5+.5*sin(t*.021+phase),contrast=.5+.5*sin(t*.012+phase+1.3);
 float lift=mix(.34,.66,breath),gamma=mix(1.45,1.12,contrast);
 return pow(max(c,vec3(0.)),vec3(gamma))*lift;
}
vec3 crystal(vec3 d){
 vec3 c=pano(crystalMap,panoUV(d),.12,vec2(1./1774.,1./887.));
 float veil=fb(d*3.4+vec3(t*.010,-t*.004,0.));
 vec3 shimmerDir=normalize(vec3(cos(t*.009),.3+.2*sin(t*.016),sin(t*.009)));
 float sweep=pow(max(0.,dot(d,shimmerDir)),5.);
 float luma=dot(c,vec3(.3,.59,.11));
 vec3 glow=mix(vec3(.30,.09,.63),vec3(.15,.55,.72),veil);
 c=mood(c,0.);
 c*=.84+.25*veil+.22*sweep;
 c+=glow*smoothstep(.26,.65,luma)*(.025+.14*sweep)*(.45+.55*veil)*glowGain;
 return mix(vec3(.014,.007,.026)+glow*veil*.055,c,mapMix.x);
}
vec3 forest(vec3 d){
 vec3 c=pano(forestMap,panoUV(d),.10,vec2(1./1774.,1./887.));
 float canopy=fb(d*5.2+vec3(t*.006,0.,-t*.004)),mist=n(d*2.+vec3(-t*.004,.8,t*.003));
 vec3 lightDir=normalize(vec3(cos(t*.008),.85,sin(t*.008)));
 float shaft=pow(max(0.,dot(d,lightDir)),4.)*smoothstep(.30,.79,canopy);
 float luminance=dot(c,vec3(.3,.59,.11));
 c=mood(c,1.8)*(.86+.24*canopy);
 c+=vec3(.30,.46,.20)*shaft*(.10+.17*smoothstep(.18,.65,luminance))*glowGain;
 c=mix(c,vec3(.07,.105,.061),mist*.045);
 return mix(vec3(.006,.018,.009)+vec3(.025,.055,.018)*canopy,c,mapMix.y);
}
vec3 water(vec3 d){
 vec2 uv=panoUV(d);
 // Tiny refraction, not camera movement; the rocks stay essentially stationary.
 float ripple=sin(d.x*23.+d.z*16.+t*.32)*sin(d.y*19.-t*.21);
 uv+=vec2(ripple*.0014,sin(d.z*25.+d.x*13.-t*.26)*.0011)*(1.-abs(d.y));
 vec3 c=pano(waterMap,uv,.10,vec2(1./1774.,1./887.));
 float f=fb(d*7.+vec3(t*.018,-t*.01,0.)),caustic=pow(.5+.5*sin(f*21.+t*.18),9.);
 float luma=dot(c,vec3(.3,.59,.11));
 float upper=smoothstep(-.4,.85,d.y);
 c=mood(c,3.);
 c*=.83+.24*f;
 c+=vec3(.075,.24,.25)*caustic*(.35+.65*upper)*(.25+.75*luma)*glowGain;
 return mix(vec3(.006,.025,.04)+vec3(.015,.07,.10)*f,c,mapMix.z);
}
vec3 fire(vec3 d){
 vec3 c=vec3(.011,.003,.006);float trans=1.;
 for(int i=0;i<3;i++){
  float j=float(i);
  vec3 q=d*(3.3+j*2.)+vec3(j*7.,-t*(.09+j*.034),j*3.);
  q.x+=.26*sin(q.y*1.6);q.z+=.24*sin(q.y*1.3+t*.06);
  float f=fb(q*vec3(1.6,.6,1.6));
  float a=smoothstep(.36,.76,f)*.54;
  vec3 flame=mix(vec3(.33,.035,.012),vec3(.98,.39,.065),smoothstep(.44,.8,f));
  c+=trans*a*flame;trans*=1.-a*.57;
 }
 float breath=.80+.18*sin(t*.025);
 return c*breath;
}
vec3 photoHD(float stage,vec3 d){
 vec2 uv=panoUV(d);vec2 px=vec2(1./8192.,1./4096.);
 float w=fb(d*4.+vec3(t*.012,0.,-t*.008));
 if(stage<5.5){
  vec3 c=pano(caveHDMap,uv,0.,px);
  vec3 shaded=mood(c,.6)*mix(vec3(.78,.67,1.),vec3(.9,.95,1.),w);
  shaded+=vec3(.12,.055,.22)*smoothstep(.2,.8,dot(c,vec3(.3,.59,.11)))*w*.18*glowGain;
  return hdMix.x>.999?shaded:mix(crystal(d),shaded,hdMix.x);
 }
 if(stage<6.5){
  vec3 c=pano(forestHDMap,uv,0.,px);
  vec3 shaded=mood(c,1.8)*(.82+.26*w)+vec3(.10,.15,.06)*pow(w,5.)*.17*glowGain;return hdMix.y>.999?shaded:mix(forest(d),shaded,hdMix.y);
 }
 vec3 c=pano(waterHDMap,uv,0.,px);
 vec3 shaded=mood(c,3.)*vec3(.82,.94,1.)+vec3(.025,.11,.15)*pow(w,4.)*glowGain;return hdMix.z>.999?shaded:mix(water(d),shaded,hdMix.z);
}
vec3 air(vec3 d){
 vec3 sky=mix(vec3(.12,.35,.72),vec3(.045,.19,.52),smoothstep(-.8,.95,d.y));
 d=normalize(d+.009*vec3(sin(d.y*5.+t*.08),sin(d.z*5.-t*.07),sin(d.x*5.+t*.06)));
 float trans=1.;vec3 clouds=vec3(0.);
 for(int i=0;i<5;i++){
  float j=float(i);
  float wind=t*(.009+j*.004);
  vec3 layerDir=d;
  layerDir.xz=rot(wind*(.7+j*.19))*layerDir.xz;
  vec3 p=(layerDir*mix(3.6,2.65,airClear)+vec3(wind*.55,wind*.12*sin(j+1.),-wind*.36))*(1.+j*.22)+vec3(2.7*j,1.3*j,3.1*j);
  float f=fb(p+vec3(fb(p*1.7),fb(p*1.4+4.),fb(p*1.6+8.))*.65);
  float a=smoothstep(.43+airClear*.22,.69+airClear*.22,f)*.72*(1.-airClear);
  float lit=smoothstep(.29,.72,fb(p+vec3(.18,.36,.12)));
  vec3 col=mix(vec3(.56,.65,.79),vec3(1.,.98,.94),lit);
  clouds+=trans*a*col;trans*=1.-a;
 }
 return clouds+sky*trans;
}
vec3 environment(float stage,vec3 d){
 if(stage>11.5)return air(d);
 if(stage<.5)return astral(d);
 if(stage<1.5)return crystal(d);
 if(stage<2.5)return forest(d);
 if(stage<3.5)return water(d);
 if(stage<4.5)return fire(d);
 if(stage<7.5)return photoHD(stage,d);
 if(stage<8.5)return mix(vec3(.012,.012,.02),mood(pano(customMap,panoUV(d),0.,customTexel),0.),customMix);
 return astral(d)*.8+vec3(.13,.044,.23)*pow(fb(d*3.2+vec3(t*.027,0.,0.)),2.)*glowGain;
}
vec3 overlay(vec3 d){
 if(overlayMode<.5||overlayGain<.001)return vec3(0.);
 vec3 q=d*5.+vec3(t*.018,-t*.014,0.);
 float f=fb(q),g=n(q*2.7+3.);
 if(overlayMode<1.5){
  float ribbons=pow(1.-abs(sin(d.y*11.+f*5.+t*.08)),5.)*smoothstep(.30,.78,g);
  return mix(vec3(.025,.28,.16),vec3(.16,.045,.32),f)*ribbons*overlayGain;
 }
 if(overlayMode<2.5){
  float caustic=pow(.5+.5*sin(f*24.+t*.12),11.);
  return vec3(.12,.35,.43)*caustic*overlayGain*.45;
 }
 if(overlayMode<3.5){
  float filaments=pow(1.-abs(2.*f-1.),9.)*smoothstep(.35,.8,g);
  return mix(vec3(.45,.065,.15),vec3(.13,.24,.62),g)*filaments*overlayGain;
 }
 return skyStars(d)*overlayGain*.35;
}
vec3 grade(vec3 c){
 vec3 k=normalize(vec3(1.));float a=hue;
 c=c*cos(a)+cross(k,c)*sin(a)+k*dot(k,c)*(1.-cos(a));
 c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,saturation);
 c=max(vec3(0.),(c-.14)*contrast+.14)*brightness;
 return clamp(c,0.,1.);
}
void main(){
 vec3 d=normalize(v);
 d.xz=rot(heading+orbitAngle)*d.xz;
 if(warpGain>.001){
  vec3 wave=vec3(sin(d.y*9.+t*.13),sin(d.z*10.-t*.10),sin(d.x*8.+t*.11));
  d=normalize(d+wave*warpGain*.028);
 }
 vec3 c=environment(sceneA,d);
 if(sceneBlend>.001)c=mix(c,environment(sceneB,d),sceneBlend);
 c+=overlay(d);
 gl_FragColor=vec4(grade(c),opacity);
}`});
  journeyScene.add(new THREE.Mesh(new THREE.SphereGeometry(32,64,40),journeyMaterial));
 }
 const mesh=journeyScene.children[0];mesh.position.copy(camera.position);mesh.layers.mask=camera.layers.mask;
 const u=journeyMaterial.uniforms;
 const remaining=journeyAudio?.duration-journeyAudio?.currentTime;u.airClear.value=journey.kind==='elements'&&Number.isFinite(remaining)?journeySmooth((180-remaining)/165):0;
 journey.visualTime+=dt*effective.motion;journey.orbitAngle+=dt*effective.orbit*.004;
 const astralWeight=(journeyIsAstral(choices[0])?1-choices[2]:0)+(journeyIsAstral(choices[1])?choices[2]:0);
 if(astralWeight>0)journey.hueAngle+=dt*effective.hueDrift;
 u.t.value=journey.visualTime;u.orbitAngle.value=journey.orbitAngle;u.heading.value=journey.heading;u.opacity.value=journey.opacity;
 const a=journeySceneId(choices[0]),b=journeySceneId(choices[1]);u.sceneA.value=a;u.sceneB.value=b;u.sceneBlend.value=a===b?0:choices[2];
 for(const key of ['brightness','contrast','saturation','glowGain','warpGain','overlayMode','overlayGain','starDensity','starSize','detailGain'])u[key].value=effective[key];
 u.hue.value=(effective.hue+journey.hueAngle*astralWeight)*Math.PI/180;
 const active=[a,...(choices[2]>.001?[b]:[])];
 if(active.some(x=>x>=1&&x<=3||x>=5&&x<=7))loadJourneyPanoramas();
 const keep=active.filter(x=>x>=5&&x<=7).map(x=>x-5);
 for(const i of keep)loadJourneyHD(i);
 if(journey.switchAt===null)releaseJourneyHD(keep);
 const ready=[];for(let i=0;i<journeyPanoramas.length;i++){
  const entry=journeyPanoramas[i];u[entry.name+'Map'].value=entry.map||journeyPlaceholder;ready.push(entry.readyAt===null?0:journeySmooth((now-entry.readyAt)/3000));
 }u.mapMix.value.set(...ready);
 const hdReady=[];for(const entry of journeyHD){u[entry.uniform].value=entry.map||journeyPlaceholder;hdReady.push(entry.readyAt===null?0:journeySmooth((now-entry.readyAt)/3500))}u.hdMix.value.set(...hdReady);
 u.customMap.value=journeyCustom||journeyPlaceholder;u.customMix.value=journeyCustomReadyAt===null?0:journeySmooth((now-journeyCustomReadyAt)/3000);
 if(journeyCustom?.image)u.customTexel.value.set(1/journeyCustom.image.width,1/journeyCustom.image.height);
 const autoClear=renderer.autoClear;renderer.autoClear=journey.opacity>=1;
 try{renderer.render(journeyScene,camera)}finally{renderer.autoClear=autoClear}
}
$('journey-astral').onclick=()=>startJourney('astral');$('journey-elements').onclick=()=>startJourney('elements');$('journey-exit').onclick=e=>{e.stopPropagation();requestJourneyStandUp()};$('journey-exit').addEventListener('pointerup',e=>{e.stopPropagation();requestJourneyStandUp()});$('journey-close').onclick=()=>{if(journeyStarting)cancelJourneyStart(true);else $('journey-menu').hidden=true};$('sauna-door-toggle').onclick=toggleSaunaDoor;$('sauna-journeys').onclick=openJourneyPanel;

function buildSunleaf(){
 const a=SAUNA,H=a.y1-a.y0,mid=(a.y1+a.y0)/2,root=new THREE.Group();root.name='Sunleaf Sauna';root.position.set(a.x,0,a.z);root.rotation.y=Math.PI;scene.add(root);saunaRoot=root;buildJourneyPanel(root);
 const timber=(color,rough=.74)=>{const m=wood.clone();m.color.set(color);m.roughness=rough;m.envMapIntensity=.32;m.side=THREE.DoubleSide;return m};
 const cedar=timber(0xb67845),trim=timber(0x986039),pale=material(0xffffff,.85,0,{map:surfaceMap('sauna-bench',()=>wood.map),side:THREE.DoubleSide,envMapIntensity:.12}),screen=timber(0x85705e),deck=timber(0xb39878),dark=material(0x302722,.82,.05),steel=material(0x92969a,.35,.72),black=material(0x232627,.84,.12);
 // Blue paint is exclusive to the two front gateway wall panels, not the pod or privacy fencing.
 const frontScreen=material(0x527b9c,.9,0,{map:surfaceMap('sauna-blue-wall',()=>wood.map),side:THREE.DoubleSide,envMapIntensity:.12});
 // Untreated outdoor timber: prevent wet-looking specular highlights.
 deck.roughness=1;deck.roughnessMap=null;deck.metalness=0;deck.envMapIntensity=.08;if(deck.normalScale)deck.normalScale.multiplyScalar(.45);for(const key of ['map','normalMap'])if(deck[key]){deck[key]=deck[key].clone();deck[key].center.set(.5,.5);deck[key].rotation=Math.PI/2;deck[key].needsUpdate=true}
 const outer=saunaOutline(a.half,a.y0,a.y1,.88),inner=outer.map(([x,y])=>[x*.948,mid+(y-mid)*.928]);
 const innerMat=material(0xffffff,.85,0,{map:passSaunaPine(inner),side:THREE.DoubleSide,envMapIntensity:.12});
 const rearMat=material(0xffffff,.84,0,{map:surfaceMap('sauna-sunburst',()=>saunaSunburstTexture(),false),side:THREE.DoubleSide,envMapIntensity:.14});
 const shingleTex=saunaCanvas(512,512,(c,w,h)=>{c.fillStyle='#4e5053';c.fillRect(0,0,w,h);for(let row=0;row<8;row++)for(let col=-1;col<9;col++){const x=col*64+(row%2)*32,y=row*64;c.fillStyle=['#44474a','#515457','#595b5e','#494c50'][(row*7+col+20)%4];c.fillRect(x,y,64,64);c.strokeStyle='#292c2f';c.lineWidth=1.7;c.strokeRect(x,y,64,64);c.fillStyle='rgba(255,255,255,.07)';c.fillRect(x+1,y+1,62,1)}});
 shingleTex.wrapS=shingleTex.wrapT=THREE.RepeatWrapping;
 const roof=material(0xffffff,.91,.02,{map:shingleTex,side:THREE.DoubleSide,envMapIntensity:.18});
 const glassMat=new THREE.MeshPhysicalMaterial({color:0x9ca5a5,roughness:.095,metalness:.06,clearcoat:1,transparent:true,opacity:.32,depthWrite:false,side:THREE.DoubleSide,envMapIntensity:.65});
 const add=(w,h,d,x,y,z,m,parent=root,shadow=true)=>box(w,h,d,x,y,z,m,{parent,shadow});
 const block=(x,z,w,d)=>{const p=saunaWorld(x,z);walls.push({mesh:null,x0:p.x-w/2,x1:p.x+w/2,z0:p.z-d/2,z1:p.z+d/2})};
 const shell=(pts,z0,z1,mat,roofOnly=false,cutArt=false)=>{
  const v=[],idx=[],uv=[];let len=0;const perimeter=pts.reduce((sum,p,i)=>sum+Math.hypot(pts[(i+1)%pts.length][0]-p[0],pts[(i+1)%pts.length][1]-p[1]),0),det=SAUNA_DETAIL,scale=roofOnly?1.9:perimeter;
  const quad=(p,q,u0,u1,front,back)=>{const k=v.length/3,vy=z=>roofOnly?Math.abs(z-z0)/1.9:(z-z0)/(z1-z0);v.push(p[0],p[1],front,p[0],p[1],back,q[0],q[1],front,q[0],q[1],back);uv.push(u0/scale,vy(front),u0/scale,vy(back),u1/scale,vy(front),u1/scale,vy(back));idx.push(k,k+1,k+2,k+1,k+3,k+2)};
  for(let i=0;i<pts.length;i++){const p=pts[i],q=pts[(i+1)%pts.length],d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(!roofOnly||Math.min(p[1],q[1])>1.45){
    if(cutArt&&Math.abs(p[0]-q[0])<.00001&&Math.abs(p[0])>1.8&&Math.abs(p[1]-q[1])>.0001){
     const ts=[0,1,...[det.artY0,det.artY1].map(y=>(y-p[1])/(q[1]-p[1])).filter(t=>t>0&&t<1)].sort((a,b)=>a-b);
     for(let j=0;j<ts.length-1;j++){const t=ts[j],u=ts[j+1],A=[p[0],p[1]+(q[1]-p[1])*t],B=[q[0],p[1]+(q[1]-p[1])*u],y=(A[1]+B[1])/2;
      if(y>det.artY0&&y<det.artY1){quad(A,B,len+d*t,len+d*u,z0,det.artZ1);quad(A,B,len+d*t,len+d*u,det.artZ0,z1)}else quad(A,B,len+d*t,len+d*u,z0,z1)
     }
    }else quad(p,q,len,len+d,z0,z1)
   }len+=d}
  if(mat===innerMat)for(let i=0;i<uv.length;i++)uv[i]*=3;
  return surface(v,idx,mat,uv,true,root)
 };
 const face=(pts,z,mat,holes=[],repeat=1)=>{
  const shape=new THREE.Shape();pts.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y));shape.closePath();shape.holes.push(...holes);
  const g=new THREE.ShapeGeometry(shape,40),p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,(p.getX(i)/(a.half*2)+.5)*repeat,(p.getY(i)-a.y0)/H*repeat);
  const mesh=new THREE.Mesh(g,mat);mesh.position.z=z;mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);return mesh
 };
 const rim=(out,inn,z,m)=>{const v=[],idx=[],uv=[];for(let i=0;i<=out.length;i++){const j=i%out.length;for(const p of [out[j],inn[j]]){v.push(p[0],p[1],z);uv.push(p[0]*2,p[1]*2)}if(i<out.length){const k=i*2;idx.push(k,k+1,k+2,k+1,k+3,k+2)}}return surface(v,idx,m,uv,true,root)};
 const outdoor=add(8.35,.105,11.3,0,.0525,1.20,deck,root,false);v9GrassEdge(root,deck);for(let i=0;i<34;i++)add(8.34,.009,.012,0,.112,-4.40+i*.33,dark,root,false);
 // Two timber-clad entrance panels, softly lit sign, and a clear central gateway.
 for(const sign of [-1,1]){const x=sign*2.15;add(2.72,2.85,.19,x,1.52,5.08,frontScreen);add(2.83,.08,.29,x,2.99,5.08,black);block(x,5.08,2.72,.23);for(let i=0;i<19;i++){const px=x-1.30+i*.144;add(.014,2.77,.018,px,1.51,5.185,dark,root,false);add(.014,2.77,.018,px,1.51,4.975,dark,root,false)}}
 const logoMat=new THREE.MeshBasicMaterial({map:surfaceMap('sunleaf-logo',()=>saunaLogo(),false),transparent:true,depthWrite:false,toneMapped:false});
 makePlane(1.24,1.24,logoMat,-2.15,1.65,5.215,0,root).name='Original Sunleaf copper logo';
 const lanternGlow=new THREE.MeshBasicMaterial({color:0xffb86f,toneMapped:false});saunaLanternGlow=lanternGlow;
 // A confined, diffuse pool of light on the receiving surface. Unlike an
 // unshadowed point light, this cannot leak through the table or deck.
 const lanternPoolMap=saunaCanvas(128,128,(ctx,w,h)=>{const g=ctx.createRadialGradient(w/2,h/2,w*.10,w/2,h/2,w*.49);g.addColorStop(0,'rgba(255,196,126,.85)');g.addColorStop(.38,'rgba(255,179,103,.42)');g.addColorStop(1,'rgba(255,165,85,0)');ctx.fillStyle=g;ctx.fillRect(0,0,w,h)});
 saunaLanternPool=new THREE.MeshBasicMaterial({map:lanternPoolMap,transparent:true,opacity:0,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
 function light(color,power,distance,x,y,z,kind,aim=null){const l=aim?new THREE.SpotLight(color,0,distance,Math.PI*.32,.8,2):new THREE.PointLight(color,0,distance,2);l.position.set(x,y,z);l.userData.saunaLight=true;l.visible=false;root.add(l);if(aim){l.target.position.set(...aim);root.add(l.target)}saunaLights.push({light:l,power,kind});return l}
 for(const side of [-1,1]){add(.16,.27,.12,side*1.05,2.35,5.20,black);add(.11,.12,.025,side*1.05,2.29,5.27,lanternGlow,root,false);light(0xffb36e,24,4.2,side*1.05,2.29,5.30,'exterior',[side*1.05,.35,6.12])}
 // Open courtyard furniture, usable by visitors. Every seat has a clear stand point.
 function benchSeat(x,z,w,d,top,faceX,faceZ,inside){
  const g=new THREE.Group();g.position.set(x,0,z);root.add(g);const planks=d>w?Math.ceil(w/.135):Math.ceil(d/.135);
  const slab=add(w,.11,d,0,top-.055,0,pale,g);const seam=dark;
  for(let i=1;i<planks;i++)if(d>w)add(.008,.003,d-.018,-w/2+i*w/planks,top+.001,0,seam,g,false);else add(w-.018,.003,.008,0,top+.001,-d/2+i*d/planks,seam,g,false);
  for(const z2 of [-d*.31,d*.31])add(w*.80,top-.13,.15,0,(top-.13)/2+.11,z2,trim,g);
  const rot=Math.atan2(-faceX,-faceZ)+Math.PI,p=saunaWorld(x,z),exit=saunaWorld(x+faceX*(w/2+.63),z+faceZ*(d/2+.63));const seat={sauna:true,inside,x:p.x,z:p.z,y:top+.90,rot,exitX:exit.x,exitZ:exit.z};
  slab.userData.seat=seat;targets.push(slab);saunaSeats.push(seat);block(x,z,w,d);batchFurniture(g);return g
 }
 for(const side of [-1,1]){benchSeat(side*3.12,2.28,.68,2.55,.61,-side,0,false);benchSeat(side*2.15,6.08,2.32,.62,.56,0,1,false);add(.72,.12,.72,side*3.05,.68,4.02,deck);add(.47,.52,.47,side*3.05,.37,4.02,trim);block(side*3.05,4.02,.72,.72);
  for(const z of [4.02,6.1]){
   const x=side*3.05,y=z===4.02?.84:.66;
   // An open lantern frame, not an opaque block enclosing the luminous panel.
   add(.15,.024,.15,x,y-.088,z,black,root,false);
   add(.16,.026,.16,x,y+.088,z,black,root,false);
   for(const dx of [-.065,.065])for(const dz of [-.065,.065])add(.014,.16,.014,x+dx,y,z+dz,black,root,false);
   add(.116,.145,.116,x,y,z,lanternGlow,root,false);
   const top=z===4.02?.74:.56;
   const pool=new THREE.Mesh(new THREE.PlaneGeometry(.46,.46),saunaLanternPool);pool.rotation.x=-Math.PI/2;pool.position.set(x,top+.004,z);pool.name='Shielded tabletop lantern glow';root.add(pool);
  }}
 // Real rounded pod shell with cut-out entry and round glass window.
 const edge=outer.map(([x,y])=>[x*.966,mid+(y-mid)*.936]);shell(outer,.16,-a.depth,cedar,false,true);shell(inner,.04,-a.depth+.06,innerMat,false,true);
 const roofPts=outer.map(([x,y])=>[x*1.021,mid+(y-mid)*1.025]);shell(roofPts,.29,-a.depth-.10,roof,true,true);
 rim(outer,edge,.175,trim);rim(outer,edge,-a.depth-.015,trim);
 const doorLeft=a.doorX-a.doorW/2,doorRight=a.doorX+a.doorW/2,doorBottom=.18,doorTop=2.19,winX=.91,winY=1.46,winR=.79;
 const hole=new THREE.Path();hole.moveTo(doorLeft,doorBottom);hole.lineTo(doorLeft,doorTop);hole.lineTo(doorRight,doorTop);hole.lineTo(doorRight,doorBottom);hole.closePath();
 const circular=new THREE.Path();circular.absarc(winX,winY,winR,0,Math.PI*2,true);face(outer,.055,cedar,[hole,circular],3.2);
 face(outer,-a.depth,cedar,[],3.2);face(inner,-a.depth+.075,rearMat);
 // The lower pale cladding meets the radial timber at a shallow horizontal cap.
 add(3.88,.085,.075,0,SAUNA_DETAIL.claddingY,-a.depth+.115,pale);
 const ring=new THREE.Mesh(new THREE.RingGeometry(winR-.015,winR+.105,56),trim);ring.position.set(winX,winY,.082);root.add(ring);
 const pane=new THREE.Mesh(new THREE.CircleGeometry(winR-.005,56),glassMat);pane.position.set(winX,winY,.060);root.add(pane);
 for(const x of [doorLeft-.028,doorRight+.028])add(.075,doorTop-doorBottom+.08,.14,x,(doorTop+doorBottom)/2,.095,trim);
 add(a.doorW+.13,.075,.14,a.doorX,doorTop+.035,.095,trim);
 // Glazed outward-opening door follows visitors automatically, like the gallery doors.
 saunaDoor=new THREE.Group();saunaDoor.position.set(doorLeft,doorBottom,.13);root.add(saunaDoor);const dh=doorTop-doorBottom;
 for(const x of [.046,a.doorW-.046])add(.092,dh,.08,x,dh/2,0,trim,saunaDoor);for(const y of [.045,dh-.045])add(a.doorW,.09,.08,a.doorW/2,y,0,trim,saunaDoor);
 add(a.doorW-.17,dh-.16,.026,a.doorW/2,dh/2,0,glassMat,saunaDoor,false);add(.095,.29,.12,a.doorW-.17,.95,.055,steel,saunaDoor,false);
 // Invisible collision boundaries match the actual front openings and side walls.
 const wallLeft=-a.half,wallRight=a.half;
 block((wallLeft+doorLeft)/2,.05,doorLeft-wallLeft,.13);block((doorRight+wallRight)/2,.05,wallRight-doorRight,.13);
 block(-a.half+.06,-a.depth/2,.14,a.depth);block(a.half-.06,-a.depth/2,.14,a.depth);block(0,-a.depth+.055,a.half*2,.14);
 const floorMat=timber(0xd0a47a,.86);floorMat.envMapIntensity=.10;floorMat.roughnessMap=null;
 add(3.77,.10,a.depth-.17,0,.15,-a.depth/2,floorMat);
 add(3.60,.075,1.49,0,.236,-2.945,floorMat);
 // Mitred benches: actual angular volumes and individual lengthwise joints,
 // low forward seating and elevated trapezoidal benches at the heater end.
 function angularBench(side,points,top,seatZ){
  const poly=points.map(([x,z])=>[side*x,z]),g=new THREE.Group();root.add(g);saunaBenchPolygons.push(poly);
  const center=poly.reduce((v,p)=>[v[0]+p[0]/poly.length,v[1]+p[1]/poly.length],[0,0]);
  const inset=(k)=>poly.map(p=>[center[0]+(p[0]-center[0])*k,center[1]+(p[1]-center[1])*k]);
  const prism=(p,y,thick,mat,bevel=.009)=>{const shape=new THREE.Shape();p.forEach(([x,z],i)=>i?shape.lineTo(x,-z):shape.moveTo(x,-z));shape.closePath();
   const geo=new THREE.ExtrudeGeometry(shape,{depth:thick,bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,bevelSegments:1,steps:1,curveSegments:1});geo.rotateX(-Math.PI/2);geo.translate(0,y-thick,0);
   const mesh=new THREE.Mesh(geo,mat);mesh.castShadow=false;mesh.receiveShadow=true;g.add(mesh);return mesh};
  const slab=prism(poly,top,.105,pale,.011),base=inset(.83);for(let y=.30;y<top-.12;y+=.095)prism(base,Math.min(y+.082,top-.12),.081,pale,.003);
  const min=Math.min(...poly.map(p=>p[0])),max=Math.max(...poly.map(p=>p[0]));
  for(let x=min+.13;x<max-.06;x+=.135){const crossings=[];for(let i=0,j=poly.length-1;i<poly.length;j=i++){const p=poly[j],q=poly[i];if((p[0]>x)!==(q[0]>x))crossings.push(p[1]+(q[1]-p[1])*(x-p[0])/(q[0]-p[0]))}crossings.sort((a,b)=>a-b);for(let j=0;j+1<crossings.length;j+=2)add(.005,.002,crossings[j+1]-crossings[j]-.026,x,top+.012,(crossings[j]+crossings[j+1])/2,dark,g,false)}
  const p=saunaWorld(side*1.41,seatZ),exit=saunaWorld(side*.17,seatZ);const seat={sauna:true,inside:true,x:p.x,z:p.z,y:top+.90,rot:side*Math.PI/2+Math.PI,exitX:exit.x,exitZ:exit.z};slab.userData.seat=seat;targets.push(slab);saunaSeats.push(seat);
 }
 for(const side of [-1,1])angularBench(side,[[1.83,-.90],[1.83,-2.13],[.93,-2.13],[.93,-1.69],[1.29,-.90]],.64,-1.52);
 angularBench(1,[[1.83,-2.13],[1.83,-3.66],[.82,-3.66],[.69,-2.85],[1.02,-2.13]],.94,-2.90);
 angularBench(-1,[[1.83,-2.13],[1.83,-2.57],[.89,-2.57],[.72,-2.39],[1.01,-2.13]],.91,-2.36);
 for(const side of [-1,1]){
  // Pale horizontal lower cladding and an LED concealed under its backrest.
  add(.095,.18,2.54,side*1.847,1.12,-2.05,pale);const ledMat=new THREE.MeshBasicMaterial({color:0x5bdeff,toneMapped:false});saunaLeds.push(ledMat);
  add(.024,.024,2.50,side*1.787,1.025,-2.05,ledMat,root,false);add(.030,.022,2.43,side*1.62,.37,-2.02,ledMat,root,false);light(0x5bdeff,11,2.4,side*1.76,1.025,-2.05,'mood',[side*1.13,.42,-2.05]);light(0x5bdeff,7,1.65,side*1.60,.37,-2.02,'mood',[side*.94,.18,-2.02])
 }
 const ceilLED=new THREE.MeshBasicMaterial({color:0xfce6cb,toneMapped:false});saunaCeilingLed=ceilLED;add(.026,.028,3.55,0,2.72,-1.9,ceilLED,root,false);light(0xffe6c6,19,3.8,0,2.69,-1.9,'interior',[0,.7,-1.9]);
 // True rectangular recesses in the vertical wall, not raised picture blocks.
 const det=SAUNA_DETAIL,iw=a.half*.948,cy=(det.artY0+det.artY1)/2,cz=(det.artZ0+det.artZ1)/2,wh=det.artY1-det.artY0,ww=det.artZ1-det.artZ0;
 const stainedMap=surfaceMap('sauna-stained-glass',()=>saunaStainedGlass(),false);
 for(const side of [-1,1]){
  const lining=side*(iw+.074),back=side*(iw+.055),frame=side*(iw-.018);
  // Full-depth reveal: the stained glass spans the actual opening through both wall skins.
  for(const yy of [det.artY0+.021,det.artY1-.021])add(.18,.042,ww,lining,yy,cz,trim);
  for(const zz of [det.artZ0+.023,det.artZ1-.023])add(.18,wh,.046,lining,cy,zz,trim);
  for(const yy of [det.artY0,det.artY1])add(.039,.075,ww+.12,frame,yy,cz,trim);
  for(const zz of [det.artZ0,det.artZ1])add(.039,wh+.12,.075,frame,cy,zz,trim);
  const exteriorFrame=side*(a.half+.038);for(const yy of [det.artY0,det.artY1])add(.065,.067,ww+.10,exteriorFrame,yy,cz,trim);for(const zz of [det.artZ0,det.artZ1])add(.065,wh+.10,.067,exteriorFrame,cy,zz,trim);
  const stained=new THREE.MeshBasicMaterial({map:stainedMap,toneMapped:false,side:THREE.DoubleSide});const stainedGlass=makePlane(ww-.075,wh-.075,stained,back,cy,cz,side===1?-Math.PI/2:Math.PI/2,root);stainedGlass.name='Recessed Sunleaf stained glass';
  const g=new THREE.Group();g.position.set(side*1.47,2.38,-1.38);g.rotation.z=-side*.34;root.add(g);add(.34,.20,.63,0,0,0,pale,g);const speaker=new THREE.Mesh(new THREE.CircleGeometry(.111,24),black);speaker.rotation.x=Math.PI/2;speaker.position.set(0,-.102,0);g.add(speaker)
 }
 // Compact wood-burning heater, stones and stainless flue. Decorative only.
 function cyl(rt,rb,height,x,y,z,m,n=24){const mesh=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,height,n),m);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);return mesh}
 const sx=-1.24,sz=-3.00;cyl(.34,.36,.78,sx,.59,sz,black);cyl(.365,.365,.13,sx,1.02,sz,steel);const flue=material(0xb9bec1,.40,.22,{envMapIntensity:0});cyl(.10,.10,2.60,sx,2.30,sz,flue,18);cyl(.15,.15,.07,sx,3.61,sz,flue,18);block(sx,sz,.77,.77);
 const rock=material(0xffffff,.95,0,{map:surfaceMap('sauna-stones',()=>null),envMapIntensity:.1}),basket=new THREE.Group();root.add(basket);for(let i=0;i<11;i++){const angle=i*2.39996,r=.26*Math.sqrt(i/11);const b=new THREE.Mesh(new THREE.IcosahedronGeometry(.075+(i%3)*.018,0),rock);b.position.set(sx+Math.cos(angle)*r,1.13+(i%3)*.025,sz+Math.sin(angle)*r);b.scale.set(1.2,.72,.88);basket.add(b)}
 // Firebox faces the central walking aisle rather than the bench.
  add(.04,.23,.24,sx+.36,.56,sz,steel);add(.085,.025,.15,sx+.405,.57,sz,black);
 // Timber privacy panels and climbing greenery wrap around the retreat.
 // Keep the entire front entry and existing bench exits clear.
 const fenceSlatTexture=innerMat.map;
 const fencePine=material(0xffffff,.9,0,{map:fenceSlatTexture,side:THREE.DoubleSide,envMapIntensity:.12});
 // Photo-cutout trellis panels use three shared alpha-tested materials.
 // The existing timber posts, rails and collision boundaries remain.
 const trellisMats=['ivy','dense','flowers'].map(id=>material(0xffffff,.91,0,{map:surfaceMap('sauna-trellis-'+id,()=>null,false),alphaTest:.40,side:THREE.DoubleSide,envMapIntensity:.12}));
 function fencePanel(x,z,rot,length,trellis){
  const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;root.add(g);const height=2.28,lo=-length/2,hi=length/2;
  for(const xx of [lo+.04,hi-.04])add(.13,height+.13,.14,xx,height/2+.065,0,screen,g);
  for(const yy of [.22,height-.04])add(length,.105,.12,0,yy,0,screen,g);
  if(!trellis){const geo=new THREE.PlaneGeometry(length-.14,height-.31),u=geo.attributes.uv;
   // Three adjacent original photographic panels per bay at roughly full height.
   const offset=(Math.abs(Math.round(x*11+z*7))%4)/6;
   for(let i=0;i<u.count;i++)u.setX(i,offset+u.getX(i)*.5);
   const p=new THREE.Mesh(geo,fencePine);p.name='Photographic pine privacy panel';p.position.set(0,height/2+.08,0);p.receiveShadow=true;g.add(p)}
  else{
   const count=length>1.5?2:1,span=(length-.14)/count,h=height-.31;
   const variant=Math.abs(Math.round((x+10)*11)+Math.round((z+10)*7))%trellisMats.length;
   for(let i=0;i<count;i++){
    const mat=trellisMats[(variant+i)%trellisMats.length];
    const panel=makePlane(span,h,mat,-(length-.14)/2+span*(i+.5),height/2+.08,0,0,g);
    panel.name='Photographic timber trellis and climbing plants';panel.castShadow=false;panel.receiveShadow=true;
   }
  }
  batchFurniture(g);
  if(Math.abs(Math.cos(rot))<.1)block(x,z,.16,length);else block(x,z,length,.16);
 }
 for(const side of [-1,1])for(let i=0;i<5;i++)fencePanel(side*4.43,-3.57+i*2.08,Math.PI/2,2.10,i===1||i===3);
 for(let i=0;i<4;i++)fencePanel(-3.32+i*2.21,-4.76,0,2.23,i===0||i===3);
 for(const side of [-1,1])fencePanel(side*3.97,5.08,0,.93,true);
 // All decorative boards are merged by material; doors and clickable seats
 // stay separate. No extra reflection, shadow or volumetric render pass.
 batchFurniture(root);
 const gravel=material(0xffffff,.94,0,{map:gardenGroundTexture('gravel'),side:THREE.DoubleSide});

}
let saunaBounds=null,saunaFrustum=null,saunaProjection=null;
function updateSunleaf(dt){
 if(!saunaRoot||!camera)return;
 const p=camera.position,a=SAUNA,ground=level===0&&!liftTravel&&stairProgress===null,area=ground&&isSaunaArea(p.x,p.z),inside=ground&&isSaunaInterior(p.x,p.z),near=ground&&Math.hypot(p.x-a.x,p.z-a.z)<13.5;
 if(!saunaBounds){saunaBounds=new THREE.Box3(new THREE.Vector3(a.x-4.9,0,a.z-7.3),new THREE.Vector3(a.x+4.9,4.0,a.z+5.0));saunaFrustum=new THREE.Frustum();saunaProjection=new THREE.Matrix4()}
 if(!near){camera.updateMatrixWorld(true);saunaFrustum.setFromProjectionMatrix(saunaProjection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))}
 const visible=level>=0&&!liftTravel&&(near||saunaFrustum.intersectsBox(saunaBounds));
 if(visible!==saunaRoot.visible){saunaRoot.visible=visible;if(visible)renderer.shadowMap.needsUpdate=true}
 const door=saunaWorld(a.doorX,0),nearDoor=ground&&Math.hypot(p.x-door.x,p.z-door.z)<1.9;
 if(!inside&&!nearDoor){saunaDoorHeld=false;saunaDoorManual=false}if(saunaDoorManual&&!nearDoor&&!inside)saunaDoorManual=false;
 saunaDoorOpen+=(((saunaDoorManual||(!saunaDoorHeld&&nearDoor))?1:0)-saunaDoorOpen)*Math.min(1,dt*4.5);saunaDoor.rotation.y=-Math.PI*.52*saunaDoorOpen;
 const mood={blue:0x66cfff,green:0x63e8a4,amber:0xffb473,off:0x000000}[saunaMood]??0x66cfff;
 for(const m of saunaLeds)m.color.set(mood).multiplyScalar(.20+.80*buildingLightLevel);if(saunaCeilingLed)saunaCeilingLed.color.set(saunaMood==='off'?0x000000:0xfce6cb).multiplyScalar(.20+.80*buildingLightLevel);
 // Exterior fittings wash down from their actual emitters. Interior sources
 // are short-range and active only when required.
 if(saunaLanternGlow)saunaLanternGlow.color.set(0xffc58a).multiplyScalar(.035+.965*nightAmount*Math.sqrt(buildingLightLevel));
 if(saunaLanternPool)saunaLanternPool.opacity=.32*nightAmount*Math.sqrt(buildingLightLevel);
 for(const l of saunaLights){
  const outside=l.kind==='exterior'||l.kind==='lantern';
  const power=l.power*buildingLightLevel*(outside?nightAmount:saunaMood==='off'?0:1);
  const enabled=visible&&power>.001&&(outside?!inside&&(l.kind==='exterior'||near):near);l.light.intensity=enabled?power:0;l.light.visible=enabled;
  if(l.kind==='mood')l.light.color.set(mood)
 }
 if(inside&&!journey&&!journeyStarting&&journeyWarmAudio.size===0){warmJourneyAudio('astral');warmJourneyAudio('elements')}else if(!inside&&journeyWarmAudio.size){for(const a of journeyWarmAudio.values()){a.removeAttribute('src');a.load()}journeyWarmAudio.clear()}const control=$('sauna-controls');if(control)control.hidden=!inside;const doorButton=$('sauna-door-toggle');if(doorButton){doorButton.textContent=saunaDoorManual||(!saunaDoorHeld&&saunaDoorOpen>.68)?'Close door':'Open door';doorButton.disabled=!!journey;}
}

let gardenNature=null;
function buildGardenNature(){
 // The garden is intentionally minimalist for now. Sparse atmosphere sources
 // are only coordinates, not modelled trees, planters or collision obstacles.
 const beds=[[-20,-41],[-20,-55],[-31,-29],[-39,-24],[-12,-34],[-14,-54],[-24,-16],[20,-52],[28,-54],[33,-48],[44,-33],[12,-34],[18,-46],[32,13],[-31,18],[19,31],[-19,31]];
 let seed=846129;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 // Fireflies are soft GPU point sprites, not individual lights.
 const fv=[],fp=[];for(let i=0;i<56;i++){const bed=beds[i%beds.length];{const x=bed[0]+(rand()-.5)*4,z=bed[1]+(rand()-.5)*4;fv.push(x,terrainHeight(x,z)+.45+rand()*1.9,z)}fp.push(rand()*Math.PI*2)}
 const fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.Float32BufferAttribute(fv,3));fg.setAttribute('aPhase',new THREE.Float32BufferAttribute(fp,1));fg.computeBoundingSphere();fg.boundingSphere.radius+=2;
 const fireMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,uniforms:{uTime:{value:0},uNight:{value:0}},
 vertexShader:'attribute float aPhase;uniform float uTime;varying float vGlow;void main(){vec3 p=position+vec3(sin(uTime*.58+aPhase)*.75,sin(uTime*.71+aPhase*2.)*.38,cos(uTime*.42+aPhase)*.65);vec4 mv=modelViewMatrix*vec4(p,1.);float d=-mv.z;vGlow=pow(max(0.,sin(uTime*(.48+.12*sin(aPhase))+aPhase*2.)),4.)*smoothstep(.2,2.,d)*(1.-smoothstep(27.,48.,d));gl_Position=projectionMatrix*mv;gl_PointSize=clamp(125./max(d,1.),2.,11.);}',
 fragmentShader:'uniform float uNight;varying float vGlow;void main(){float r=length(gl_PointCoord-.5)*2.;float a=(1.-smoothstep(.05,1.,r))*vGlow*uNight;gl_FragColor=vec4(1.,.88,.37,a);}'});
 const fireflies=new THREE.Points(fg,fireMat);fireflies.name='Nocturnal fireflies';fireflies.visible=false;scene.add(fireflies);
 // One occasional flock: a single animated silhouette mesh, no bird AI.
 const bv=[],bw=[],bp=[];const vertex=(p,wing,phase)=>{bv.push(...p);bw.push(wing);bp.push(phase)};
 for(let i=0;i<11;i++){const side=i===0?0:i%2?1:-1,row=Math.ceil(i/2),x=side*row*1.28,z=-row*1.65,y=(rand()-.5)*.8,phase=rand()*6.28,scale=.65+rand()*.28;const V=(a,b,c,wing)=>vertex([x+a*scale,y+b*scale,z+c*scale],wing*scale,phase);
  V(-.10,0,-.45,0);V(.10,0,-.45,0);V(0,.01,.46,0);
  V(-.17,0,-.39,0);V(.17,0,-.39,0);V(0,0,-.68,0);
  for(const sign of [-1,1]){
   V(sign*.04,0,.24,0);V(sign*.55,.02,.08,.28);V(sign*.96,0,-.15,.85);
   V(sign*.04,0,.24,0);V(sign*.96,0,-.15,.85);V(sign*.23,0,-.20,.12);
   V(sign*.23,0,-.20,.12);V(sign*.96,0,-.15,.85);V(sign*.58,0,-.34,.40);
  }
 }
 const bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.Float32BufferAttribute(bv,3));bg.setAttribute('aWing',new THREE.Float32BufferAttribute(bw,1));bg.setAttribute('aPhase',new THREE.Float32BufferAttribute(bp,1));bg.computeBoundingSphere();bg.boundingSphere.radius+=2;
 const birdMat=new THREE.ShaderMaterial({side:THREE.DoubleSide,toneMapped:false,uniforms:{uTime:{value:0}},vertexShader:'attribute float aWing;attribute float aPhase;uniform float uTime;void main(){vec3 p=position;p.y+=aWing*sin(uTime*5.+aPhase)*.66;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',fragmentShader:'void main(){gl_FragColor=vec4(.075,.095,.105,1.);}'});
 const birds=new THREE.Mesh(bg,birdMat);birds.name='Occasional daytime bird flock';birds.visible=false;scene.add(birds);
 gardenNature={fireflies,birds,fireMat,birdMat,start:performance.now()*.001};
}
function updateGardenNature(now){
 if(!gardenNature)return;const n=gardenNature,t=now*.001,elapsed=t-n.start;
 const exterior=!liftTravel&&(room==='garden'||room==='terrace'||room==='library'||room==='sauna'&&!isSaunaInterior(camera.position.x,camera.position.z));
 const night=THREE.MathUtils.smoothstep(nightAmount,.38,.9),day=daylight>.70;
 n.fireflies.visible=exterior&&night>.015&&level===0;
 if(n.fireflies.visible){n.fireMat.uniforms.uTime.value=t;n.fireMat.uniforms.uNight.value=night;}
 const cycle=(elapsed+48)%70,active=cycle<20;
 n.birds.visible=exterior&&day&&active;
 if(n.birds.visible){const u=cycle/20,dir=Math.floor((elapsed+48)/70)%2===0?1:-1;n.birds.position.set(dir*(-68+136*u),24+3*Math.sin(u*Math.PI),-65+8*Math.sin(u*Math.PI));n.birds.rotation.y=dir*Math.PI/2;n.birdMat.uniforms.uTime.value=t;}
}

function buildGarden(){
 v9PondRim();
 const pondGeo=new THREE.CircleGeometry(1,128);makeReflectingWater(pondGeo,0,-44,5.34,7.34);
 // The distant photograph is set on a large curved horizon, not attached to the camera.
 // The continuous world panorama is built by buildWorld().
 // Quiet forest clearing: no billboard vegetation or ornamental planters.
 // V9: outdoor seats installed after model assets load, with procedural fallback.
 buildEntranceSign();buildSunleaf();buildGardenNature();
 // The meditation garden is part of the photographic world backdrop.
 // The lawn stays open; the pond and vegetation are photographic.

}
let entranceSignMaterial=null;
function buildEntranceSign(){
 const w=4.7,h=w*366/1964;
 const tex=textureLoader.load('assets/images/elsewhere-sign-brushed-steel-alpha.webp',()=>{renderer.shadowMap.needsUpdate=true;pondReflection?.invalidate()});tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
 entranceSignMaterial=new THREE.MeshStandardMaterial({map:tex,color:0xffffff,roughness:.48,metalness:.40,alphaTest:.12,emissive:0xffe6c6,emissiveMap:tex,emissiveIntensity:0});
 const plate=makePlane(w,h,entranceSignMaterial,0,6.25,-27.43,Math.PI);plate.name='Elsewhere brushed steel entrance sign';plate.receiveShadow=true;plate.castShadow=true;plate.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:tex,alphaTest:.12});
}

function updateMeditationControl(){
 const b=$('meditation-seat');if(!b)return;const p=camera?.position,near=p&&(Math.hypot(p.x,p.z+81.4)<MEDITATION_READY_RADIUS||Math.hypot(p.x-GARDEN_RETURN.x,p.z-GARDEN_RETURN.z)<13.5);
 b.hidden=!(level===0&&near&&!liftTravel&&!gardenReturning&&!gardenActive);
 // On the approach, warm only network bytes on mobile, or graphics on
 // desktop. No panorama allocation while walking around the building.
 if(!gardenWarmAttempted&&level===0&&!liftTravel&&p&&(Math.hypot(p.x,p.z+81.4)<27||Math.hypot(p.x-GARDEN_RETURN.x,p.z-GARDEN_RETURN.z)<22)){
  gardenWarmAttempted=true;
  if(mobileVisitor||lowRes){gardenPrefetchRequested=true;const f=warmMeditationGarden();try{f.contentWindow.__garden?.prefetchGraphics?.()}catch{}}
  else {gardenPrewarmRequested=true;requestGardenGraphics()}
 }
}
function updateGarden(now){if(gardenWater)gardenWater.value=now*.001;updateGardenNature(now);updateMeditationControl()}

function marbleTexture(){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=1024;const c=canvas.getContext('2d'),im=c.createImageData(1024,1024),a=im.data;
 let seed=123456;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
 for(let y=0;y<1024;y++)for(let x=0;x<1024;x++){let q=x/1024,p=y/1024;
 const flow=q*1.9+p*.74+.05*Math.sin(p*15)+.018*Math.cos(q*29+p*19)+.029*Math.sin((p+q)*25);
 const vein=Math.pow(Math.abs(Math.cos(flow*10)),30);const fog=Math.sin(q*24+p*7)*Math.sin(p*18-q*11)*4;
 const v=224+fog+3*rnd()-18*vein;let i=(y*1024+x)*4;a[i]=v+6;a[i+1]=v+4;a[i+2]=v;a[i+3]=255}
 c.putImageData(im,0,0);const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.MirroredRepeatWrapping;t.repeat.set(4,4);t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t
}
// The architecture is generated as actual 3D surfaces, not camera-attached scenery.
const LEVEL=7.65, STAIR_A=3.68, STAIR_GAP=.24, STAIR_IN=.22, STAIR_OUT=.48, LIFT={x:8.75,z:4.7}, DOME={z:21.5,r:10.3,base:2.55};
let stairProgress=null,seated=null,librarySeats=[],libraryBlocks=[],slidingDoors=[],grandDoor=null;
let level=0,liftTravel=null,liftCabin,liftDoors=[],liftDoorTime=1,domeVideo,domeMaterial,domeReady=false,domeInside=false,domeSource='',domePlayTried=false,domeObjectURL='',domeLoadError='',domePlaybackKey='',domeLastSave=0,domeHosted=false,domeSeekPending=false;
const ellipse=(x,z,rx,rz)=>Math.hypot(x/rx,z/rz);
function surface(vertices,indices,mat,uvs=null,shadow=true,parent=scene){
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
 if(!uvs&&mat.userData.concrete){uvs=[];for(let i=0;i<vertices.length;i+=3)uvs.push((vertices[i]+vertices[i+2])*.32,vertices[i+1]*.32)}if(uvs)g.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));g.setIndex(indices);g.computeVertexNormals();
 const m=new THREE.Mesh(g,mat);m.castShadow=shadow;m.receiveShadow=true;parent.add(m);return m
}
function annulus(rx,rz,inner,outer,y,thick,mat,edgeMat=mat){
 const v=[],idx=[],uv=[],n=128,groups=[];const corners=[[inner,y],[outer,y],[outer,y-thick],[inner,y-thick]];
 for(let f=0;f<4;f++){const start=idx.length,offset=v.length/3;for(let i=0;i<=n;i++){const a=i/n*Math.PI*2;for(const [r,h] of [corners[f],corners[(f+1)%4]]){const x=rx*r*Math.cos(a),z=rz*r*Math.sin(a);v.push(x,h,z);uv.push(x*.13,z*.13)}if(i<n){const j=offset+i*2;idx.push(j,j+2,j+1,j+1,j+2,j+3)}}groups.push({start,count:idx.length-start,materialIndex:f===0?0:1});}
 const mesh=surface(v,idx,mat,uv);mesh.material=[mat,edgeMat];for(const g of groups)mesh.geometry.addGroup(g.start,g.count,g.materialIndex);return mesh;
}
function ellipticalWall(rx,rz,y0,y1,min,max,mat,{segments=100,offset=0,wave=0}={}){
 const v=[],idx=[],uv=[];for(let i=0;i<=segments;i++){const a=min+(max-min)*i/segments;for(const [y,h] of [[y0,0],[y1,1]]){const r=1+offset+(wave*Math.sin(a*3+0.6))*h;v.push(rx*r*Math.cos(a),y,rz*r*Math.sin(a));uv.push(i/segments*(max-min)*(rx+rz)*.21,y*.42)}if(i<segments){const j=i*2;idx.push(j,j+2,j+1,j+1,j+2,j+3)}}
 return surface(v,idx,mat,uv,mat!==glass)
}
function ringCurve(rx,rz,y,amp,phase=0){
 return Array.from({length:129},(_,i)=>{let a=i/128*Math.PI*2;return new THREE.Vector3(rx*Math.cos(a),y+amp*Math.sin(a*2+phase),rz*Math.sin(a))})
}
function ringArc(rx,rz,y,amp,start,end,phase=0){return Array.from({length:129},(_,i)=>{const a=start+(end-start)*i/128;return new THREE.Vector3(rx*Math.cos(a),y+amp*Math.sin(a*2+phase),rz*Math.sin(a))})}
function floorPlane(w,d,x,y,z,mat){const m=new THREE.Mesh(mat.userData.concrete?uvScale(new THREE.PlaneGeometry(w,d),w,d):new THREE.PlaneGeometry(w,d),mat);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.receiveShadow=true;scene.add(m);return m}
function closeAtriumRoofCorners(){
 // Solid transition from rectangular lower walls to the elliptical balcony footprint.
 // Every point lies outside the elliptical floor; the open central atrium is preserved.
 const v=[],idx=[],uv=[],n=128;
 for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,c=Math.cos(a),q=Math.sin(a);
  const x=9.8*c,z=8.75*q;const k=Math.min(10.24/Math.max(.0001,Math.abs(c)),9.22/Math.max(.0001,Math.abs(q)));
  for(const [xx,zz] of [[x,z],[k*c,k*q]]){v.push(xx,LEVEL-.46,zz);uv.push(xx*.55,zz*.55)}
  if(i<n){const j=i*2;idx.push(j,j+2,j+1,j+1,j+2,j+3)}
 }
 const m=concreteClone(ceiling);m.side=THREE.DoubleSide;surface(v,idx,m,uv);
 // Upper structural join, spanning the same footprint and sealing open triangular slivers.
 for(const x of [-10.06,10.06])box(.40,.42,18.42,x,LEVEL-.35,0,archStone);
 for(const z of [-9.05,9.05])box(20.3,.42,.42,0,LEVEL-.35,z,archStone);
}
function buildUpperGallery(){
 // Both elevations and the external enclosure are derived from the same plan.
 const doubleStone=concreteClone(archStone);doubleStone.side=THREE.DoubleSide;
 const marble=concreteClone(stone);marble.side=THREE.DoubleSide;
 const glassMat=glass;
 // The lift annex is part of the actual upper floor, not a disconnected cage.
 box(3.9,.46,3.38,8.65,LEVEL-.25,4.7,doubleStone);
 annulus(9.8,8.75,.48,1,LEVEL,.46,marble,doubleStone);
 // Real, transparent outer glazing, interrupted by opaque curving exhibition walls.
 
 const sections=[[.86,Math.PI*2+.26]];
 for(const [a,b] of sections){
  const inner=concreteClone(doubleStone);inner.side=THREE.FrontSide;
  ellipticalWall(9.72,8.67,LEVEL,LEVEL*2-.08,a,b,inner,{segments:240,wave:0}).userData.bakeCurve={a,b};
  const cuts=[a,...Array.from({length:10},(_,i)=>Math.PI/4+i*Math.PI/2).filter(t=>t>a&&t<b),b];
  // Same exact angular samples as the inner wall: avoid depth gaps along the curve.
  const span=b-a,n=240,split=[0,...cuts.slice(1,-1).map(t=>Math.round((t-a)/span*n)),n];
  for(let j=0;j<split.length-1;j++){
   const lo=split[j],hi=split[j+1],aa=a+span*lo/n,bb=a+span*hi/n,mid=(aa+bb)/2;
   const kind=Math.sin(mid)<-.5?'north':Math.sin(mid)>.5?'south':'east-west';
   const m=ellipticalWall(9.72,8.67,LEVEL,LEVEL*2-.08,aa,bb,exteriorFinish(kind,THREE.BackSide),{segments:hi-lo,wave:0});normalizedSurfaceUV(m);
  }
 }for(const [a,z] of [[.26,3.04],[.86,6.36]]){const x=9.72*Math.cos(a),zz=8.67*Math.sin(a),w=Math.hypot(x-10.43,zz-z);const cut=LEVEL+1.25;for(const [lo,hi,exposed] of [[LEVEL,cut,false],[cut,LEVEL*2-.12,true]]){const infill=box(w+.15,hi-lo,.33,(x+10.43)/2,(lo+hi)/2,(zz+z)/2,doubleStone);infill.rotation.y=-Math.atan2(z-zz,10.43-x);if(exposed)weatherBox(infill,a<.5?{5:'north'}:{4:'south'},THREE.FrontSide);}} 
 // The rail is exactly at the edge of the usable upper gallery.
 ellipticalWall(9.8*.48,8.75*.48,LEVEL+.06,LEVEL+1.15,0,Math.PI*2,glassMat,{segments:96});
 tube(ringArc(9.8*.48,8.75*.48,LEVEL+1.16,0,0,Math.PI*2),.052,metal);
 for(let i=0;i<36;i++){const a=i*Math.PI*2/36;const p=new THREE.Vector3(9.8*.48*Math.cos(a),LEVEL+.58,8.75*.48*Math.sin(a));const post=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,1.16,10),metal);post.position.copy(p);scene.add(post)}
 // Cantilevered, white sculptural exoskeleton. The roof and balcony band follow the actual upper level.
 for(const section of outsideTubeSections(ringArc(10.02,8.98,LEVEL-.28,.12,.92,Math.PI*2+.22),.22))tube(section,.22,doubleStone);
 // Keep the clean structural band, but leave the terrace threshold unobstructed.
 for(const [a,b] of [[.92,TERRACE_A-TERRACE_GAP-.045],[TERRACE_A+TERRACE_GAP+.045,Math.PI*2+.22]])tube(ringArc(10.08,9.04,LEVEL*2-.12,.10,a,b,1),.25,doubleStone);
 for(let i=0;i<8;i++){const a=i*Math.PI/4+.14;if(i===0||i===1)continue;
  const points=Array.from({length:32},(_,j)=>{const u=j/31,q=a+.38*Math.sin(u*Math.PI);const r=1.0+.12*Math.sin(u*Math.PI);return new THREE.Vector3(Math.cos(q)*10.1*r,LEVEL-.4+(LEVEL+.27)*u,Math.sin(q)*9*r)});
  weatherTube(points,.19)
 }
 // Floating curved ribbons underneath the balcony, not a blocking ceiling.
 for(const phase of [0,Math.PI]){const points=Array.from({length:65},(_,i)=>{const a=phase+i/64*Math.PI;return new THREE.Vector3(7.7*Math.cos(a),5.5+1.25*Math.sin(i/64*Math.PI),6.6*Math.sin(a))});floatingRibbon(points,1.12,.24,doubleStone)}
 for(const a of [.65,2.2,3.8,5.4]){const l=new THREE.PointLight(0xffebd5,66,15,2);l.position.set(7.1*Math.cos(a),13.3,6.2*Math.sin(a));scene.add(l)}
 // Upper gallery signage is mounted above the lift door inside its shaft face.
 // Wilf's remaining shop works follow the curved opaque exhibition wall.
 for(let i=0;i<upperArtwork.length;i++){
  const a=.99+i*(Math.PI*2-.79)/(upperArtwork.length-1),x=9.45*Math.cos(a),z=8.40*Math.sin(a),rot=Math.atan2(-x,-z);
  artFrame(upperArtwork[i],x,z,rot,LEVEL);
 }

}
function sector(rx,rz,r0,r1,a0,a1,top,depth,mat,segments=12){
 const v=[],idx=[],uv=[];for(let i=0;i<=segments;i++){const a=a0+(a1-a0)*i/segments;for(const [r,y] of [[r0,top],[r1,top],[r1,top-depth],[r0,top-depth]]){const x=rx*r*Math.cos(a),z=rz*r*Math.sin(a);v.push(x,y,z);uv.push(x*.21,z*.21)}if(i<segments){const k=i*4;for(let j=0;j<4;j++){const h=(j+1)%4;idx.push(k+j,k+4+j,k+h,k+h,k+4+j,k+4+h)}}}
 idx.push(0,1,2,0,2,3);const k=segments*4;idx.push(k,k+2,k+1,k,k+3,k+2);return surface(v,idx,mat,uv)
}
function tryWalk(x,z){if(!walkable(x,z))return false;camera.position.x=x;camera.position.z=z;updateEscapeElevation(x,z);if(level===0&&!escapeActive)camera.position.y=1.68+terrainHeight(x,z);return true}
// A full third floor, enclosed by panoramic glazing with a shallow glass dome.
const libraryBooks=[
 {id:'alice',title:"Alice's Adventures in Wonderland",author:'Lewis Carroll',pg:11},
 {id:'time-machine',title:'The Time Machine',author:'H. G. Wells',pg:35},
 {id:'frankenstein',title:'Frankenstein',author:'Mary Shelley',pg:84},
 {id:'secret-garden',title:'The Secret Garden',author:'Frances Hodgson Burnett',pg:113},
 {id:'dorian-gray',title:'The Picture of Dorian Gray',author:'Oscar Wilde',pg:174},
 {id:'treasure-island',title:'Treasure Island',author:'Robert Louis Stevenson',pg:120}
];
const TERRACE_A=Math.PI*1.5,TERRACE_GAP=.30;
function angDiff(a,b){return Math.atan2(Math.sin(a-b),Math.cos(a-b))}
function libraryBlock(x,z,rot,w,d){libraryBlocks.push({x,z,rot,w,d})}
function libraryWalkable(x,z){
 const r=ellipse(x,z,9.8,8.75),a=Math.atan2(z/8.75,x/9.8),extension=Math.abs(angDiff(a,TERRACE_A))<TERRACE_GAP-.045&&r<1.225;
 const annex=x>6.70&&x<10.1&&z>3.43&&z<5.96;
 if(!annex&&r>.963&&!extension)return false;
 if(x>7.23&&((z>3.0&&z<3.43)||(z>5.96&&z<6.45)))return false;
 for(const b of libraryBlocks){const dx=x-b.x,dz=z-b.z,u=dx*Math.cos(b.rot)-dz*Math.sin(b.rot),v=dx*Math.sin(b.rot)+dz*Math.cos(b.rot);if(Math.abs(u)<b.w/2+.24&&Math.abs(v)<b.d/2+.24)return false}
 return true
}
// The bevel is actual curved geometry, not a flat normal-map trick. Grid points
// are concentrated in the rounded corners, so large flat surfaces cost very little.
function furnitureBox(w,h,d,r,detail,mat,x,y,z,parent){
 const soft=!!mat.userData.weave,n=2*detail+(soft?2:1),geo=new THREE.BoxGeometry(1,1,1,n,n,n),p=geo.attributes.position,no=geo.attributes.normal,uv=geo.attributes.uv;
 const hw=w/2,hh=h/2,hd=d/2; r=Math.min(r,hw*.96,hh*.96,hd*.96);
 const remap=(v,half)=>{const i=Math.round((v+.5)*n);return i<=detail?-half+r*i/detail:soft&&i===detail+1?0:half-r*(n-i)/detail};
 const scale=mat.userData.weave?(mat.userData.weaveScale||12):mat.userData.leather?5:mat.userData.wood?.55:1,faceCount=(n+1)*(n+1);
 for(let i=0;i<p.count;i++){
  const a=remap(p.getX(i),hw),b=remap(p.getY(i),hh),c=remap(p.getZ(i),hd);
  const u=THREE.MathUtils.clamp(a,-hw+r,hw-r),v=THREE.MathUtils.clamp(b,-hh+r,hh-r),q=THREE.MathUtils.clamp(c,-hd+r,hd-r);
  let dx=a-u,dy=b-v,dz=c-q;const len=Math.hypot(dx,dy,dz)||1;dx/=len;dy/=len;dz/=len;
  let px=u+r*dx,py=v+r*dy,pz=q+r*dz;
  if(soft){const fx=Math.max(0,1-(px/hw)**2),fy=Math.max(0,1-(py/hh)**2),fz=Math.max(0,1-(pz/hd)**2);px+=dx*Math.min(.024,hw*.14)*fy*fz;py+=dy*Math.min(.035,hh*.20)*fx*fz;pz+=dz*Math.min(.027,hd*.16)*fx*fy}
  p.setXYZ(i,px,py,pz);no.setXYZ(i,dx,dy,dz);
  const face=Math.floor(i/faceCount);uv.setXY(i,uv.getX(i)*(face<2?d:w)*scale,uv.getY(i)*(face<2?h:face<4?d:h)*scale);
 }
 p.needsUpdate=no.needsUpdate=uv.needsUpdate=true;geo.computeBoundingSphere();
 const mesh=new THREE.Mesh(geo,mat);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh
}
function wovenUpholstery(){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=128;
 const ctx=canvas.getContext('2d'),im=ctx.createImageData(128,128);let seed=84;
 for(let yy=0;yy<128;yy++)for(let xx=0;xx<128;xx++){
  seed=seed*16807%2147483647;const warp=Math.cos(xx*Math.PI/4),weft=Math.cos(yy*Math.PI/4);
  const crossing=((xx>>3)+(yy>>3))%2===0,thread=crossing?warp+.28*weft:weft+.28*warp;
  const v=226+4.4*thread+4*(seed/2147483647-.5),k=(yy*128+xx)*4;
  im.data[k]=v;im.data[k+1]=v;im.data[k+2]=v;im.data[k+3]=255;
 }
 ctx.putImageData(im,0,0);const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;map.wrapS=map.wrapT=THREE.RepeatWrapping;map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
 const cloth=surfaceMap('library-woven',()=>map);
 const fabric=material(0xffffff,.94,0,{map:cloth,bumpMap:cloth,bumpScale:.00028,envMapIntensity:.22});fabric.userData.weave=true;fabric.userData.weaveScale=2.2;return fabric
}
// Batch the high-detail furniture by material and interaction target. This
// keeps the shader and draw-call cost of the new furniture close to the old one.
function batchFurniture(parent){
 const groups=new Map();
 for(const mesh of parent.children){
  if(!mesh.isMesh||mesh.material.transparent||mesh.material.isMeshBasicMaterial||mesh.userData.postcard)continue;
  const tag=mesh.userData.seat?'seat':mesh.userData.book?.id||'static';
  const key=mesh.material.uuid+'|'+tag+'|'+Number(mesh.castShadow);
  if(!groups.has(key))groups.set(key,[]);groups.get(key).push(mesh)
 }
 for(const list of groups.values()){
  if(list.length<2)continue;
  const pos=[],norm=[],uv=[],idx=[],v=new THREE.Vector3(),n=new THREE.Vector3(),normalMatrix=new THREE.Matrix3();
  for(const mesh of list){
   mesh.updateMatrix();normalMatrix.getNormalMatrix(mesh.matrix);
   const attrs=mesh.geometry.attributes,base=pos.length/3;
   for(let i=0;i<attrs.position.count;i++){
    v.fromBufferAttribute(attrs.position,i).applyMatrix4(mesh.matrix);pos.push(v.x,v.y,v.z);
    n.fromBufferAttribute(attrs.normal,i).applyMatrix3(normalMatrix).normalize();norm.push(n.x,n.y,n.z);
    uv.push(attrs.uv.getX(i),attrs.uv.getY(i))
   }
   for(let i=0;i<mesh.geometry.index.count;i++)idx.push(base+mesh.geometry.index.getX(i))
  }
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('normal',new THREE.Float32BufferAttribute(norm,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeBoundingSphere();
  const first=list[0],merged=new THREE.Mesh(geo,first.material);merged.userData=first.userData;merged.castShadow=first.castShadow;merged.receiveShadow=true;parent.add(merged);
  if(first.userData.seat||first.userData.book)targets.push(merged);
  for(const mesh of list){const i=targets.indexOf(mesh);if(i>=0)targets.splice(i,1);parent.remove(mesh);mesh.geometry.dispose()}
 }
}
// A restrained leather-grain material and original gold-stamped bindings.
function leatherGrain(){
 const c=document.createElement('canvas');c.width=c.height=256;const ctx=c.getContext('2d'),im=ctx.createImageData(256,256);let seed=6781;
 for(let y=0;y<256;y++)for(let x=0;x<256;x++){
  seed=seed*16807%2147483647;
  const p=x*Math.PI/32,q=y*Math.PI/32,grain=Math.sin(p*7+Math.sin(q*5))*Math.cos(q*7+Math.sin(p*3));
  const fine=Math.cos(p*11+q*9)*Math.cos(q*12-p*9),v=225+5*grain+3.4*fine+6*(seed/2147483647-.5),k=(y*256+x)*4;
  im.data[k]=im.data[k+1]=im.data[k+2]=v;im.data[k+3]=255
 }
 ctx.putImageData(im,0,0);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t
}
function giltCover(book){
 const c=document.createElement('canvas');c.width=768;c.height=1024;const ctx=c.getContext('2d');
 ctx.strokeStyle='#cfb477';ctx.fillStyle='#e1ca8c';ctx.lineWidth=4;ctx.strokeRect(38,42,692,940);ctx.lineWidth=2;ctx.strokeRect(52,56,664,912);
 for(const [x,y,sx,sy] of [[85,88,1,1],[683,88,-1,1],[85,936,1,-1],[683,936,-1,-1]]){
  ctx.save();ctx.translate(x,y);ctx.scale(sx,sy);ctx.beginPath();ctx.moveTo(0,67);ctx.bezierCurveTo(0,15,12,0,67,0);ctx.moveTo(0,27);ctx.bezierCurveTo(17,44,33,23,27,0);ctx.stroke();ctx.restore()
 }
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='400 74px Georgia';
 let lines=[],line='';for(const word of book.title.split(' ')){const candidate=line?line+' '+word:word;if(line&&ctx.measureText(candidate).width>590){lines.push(line);line=word}else line=candidate}if(line)lines.push(line);
 const titleY=405-(lines.length-1)*42;lines.forEach((v,i)=>ctx.fillText(v,384,titleY+i*84,585));
 ctx.font='32px Georgia';ctx.fillText(book.author.toUpperCase(),384,655,560);
 ctx.beginPath();ctx.moveTo(260,737);ctx.lineTo(508,737);ctx.stroke();ctx.beginPath();ctx.arc(384,780,12,0,Math.PI*2);ctx.stroke();
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t
}
function furnitureContact(g,w,d){
 const sm=new THREE.Mesh(new THREE.PlaneGeometry(w,d),softShadow);sm.rotation.x=-Math.PI/2;sm.position.y=.008;g.add(sm)
}
function buildLibrary(){
 const y=LEVEL*2,mat=concreteClone(archStone);mat.side=THREE.DoubleSide;
 const marble=concreteClone(stone);marble.side=THREE.DoubleSide;marble.map=surfaceMap('library-timber',()=>wood.map);marble.normalMap=null;marble.roughnessMap=null;marble.roughness=.72;marble.envMapIntensity=.25;
 // Preserve the library floor geometry and use the new oak finish.
 const slab=new THREE.Mesh(uvScale(new THREE.CylinderGeometry(1,1,.46,128),19.6,17.5),[exteriorFinish('trim',THREE.FrontSide),marble,mat]);const su=slab.geometry.attributes.uv;for(let i=0;i<258;i++)if(i<su.count)su.setXY(i,su.getX(i)/10.78*10.6,.45+su.getY(i)/9.625*.46/3.1);su.needsUpdate=true;slab.scale.set(9.8,1,8.75);slab.position.set(0,y-.23,0);slab.castShadow=true;slab.receiveShadow=true;scene.add(slab);
 box(3.9,.45,3.38,8.65,y-.24,LIFT.z,mat);
 const sections=[[0,.24],[.90,TERRACE_A-TERRACE_GAP],[TERRACE_A+TERRACE_GAP,Math.PI*2]];
 // The curved reading room retains its floor-to-ceiling glazing. Use an
 // independent material so it cannot become visually indistinguishable from the sky.
 const libraryGlass=glass.clone();libraryGlass.color.set(0xb7c9c7);libraryGlass.opacity=.34;libraryGlass.roughness=.19;libraryGlass.envMapIntensity=.9;
 const libraryFrame=metal.clone();libraryFrame.color.set(0x646763);libraryFrame.roughness=.42;
 for(const [a,b] of sections){
  const pane=ellipticalWall(9.8,8.75,y+.13,y+3.68,a,b,libraryGlass,{segments:90});pane.name='Library perimeter glazing';pane.castShadow=false;pane.receiveShadow=false;
  tube(ringArc(9.8,8.75,y+3.68,0,a,b),.095,metal);
  const base=ellipticalWall(9.8,8.75,y,y+.13,a,b,mat,{segments:90});base.name='Library stone glazing sill';
  tube(ringArc(9.8,8.75,y+.13,0,a,b),.035,libraryFrame);
  const count=Math.max(1,Math.ceil((b-a)/(Math.PI/8)));
  for(let i=0;i<=count;i++){const angle=a+(b-a)*i/count;if(i===count&&Math.abs(b-Math.PI*2)<.00001)continue;const post=box(.070,3.55,.085,9.8*Math.cos(angle),y+1.905,8.75*Math.sin(angle),libraryFrame,{shadow:false});post.rotation.y=-angle;post.name='Library window mullion'}
 }
 // Seal the two library glazing returns against the lift pier. The
 // nearest solid side of the shaft is the end of each frameless gap.
 for(const [a,endX,endZ] of [[.24,9.8*Math.cos(.24),2.875],[.90,7.035,6.525]]){
  const x=9.8*Math.cos(a),z=8.75*Math.sin(a),dx=endX-x,dz=endZ-z,len=Math.hypot(dx,dz),rot=-Math.atan2(dz,dx),mx=(x+endX)/2,mz=(z+endZ)/2;
  const pane=makePlane(len+.025,3.55,libraryGlass,mx,y+1.905,mz,rot,scene);pane.name='Lift return glazing';pane.material.side=THREE.DoubleSide;pane.castShadow=false;pane.receiveShadow=false;
  const sill=box(len+.07,.15,.19,mx,y+.065,mz,mat,{shadow:false});sill.rotation.y=rot;
  const top=box(len+.08,.105,.115,mx,y+3.68,mz,libraryFrame,{shadow:false});top.rotation.y=rot;
  const upright=box(.082,3.55,.085,endX,y+1.905,endZ,libraryFrame,{shadow:false});upright.rotation.y=rot;
  // A tiny matching slab under the sill closes the triangular threshold.
  const threshold=box(len+.10,.30,.29,mx,y-.190,mz,marble,{shadow:false});threshold.rotation.y=rot;
 }
 // Full dome over the whole floor: the ribs and glass follow the same ellipse.
 const canopyGlass=glass.clone();canopyGlass.side=THREE.DoubleSide;canopyGlass.opacity=.12;canopyGlass.roughness=.15;canopyGlass.envMapIntensity=.32;canopyGlass.depthWrite=false;
 const dome=new THREE.Mesh(uvScale(new THREE.SphereGeometry(1,80,40,0,Math.PI*2,0,Math.PI/2),57,15),canopyGlass);dome.scale.set(9.8,6.6,8.75);dome.position.y=y+3.68;dome.castShadow=false;dome.receiveShadow=false;dome.name='library-ceiling-ready-for-original-fish-master';scene.add(dome);
 for(let i=0;i<16;i++){const a=i/16*Math.PI*2;const points=Array.from({length:36},(_,j)=>{const t=j/35*Math.PI/2;return new THREE.Vector3(9.8*Math.sin(t)*Math.cos(a),y+3.68+6.6*Math.cos(t),8.75*Math.sin(t)*Math.sin(a))});tube(points,.055,metal)}
 for(const t of [Math.PI/7,Math.PI/3,Math.PI/2])tube(ringCurve(9.8*Math.sin(t),8.75*Math.sin(t),y+3.68+6.6*Math.cos(t),0),.072,metal);
 // Open-air north balcony, curved to match the building.
 weatherTerraceExterior(sector(9.8,8.75,.999,1.26,TERRACE_A-TERRACE_GAP,TERRACE_A+TERRACE_GAP,y-.012,.38,mat,40));
 ellipticalWall(9.8*1.26,8.75*1.26,y+.05,y+1.14,TERRACE_A-TERRACE_GAP,TERRACE_A+TERRACE_GAP,glass,{segments:40});
 tube(ringArc(9.8*1.26,8.75*1.26,y+1.16,0,TERRACE_A-TERRACE_GAP,TERRACE_A+TERRACE_GAP),.06,metal);
 for(const a of [TERRACE_A-TERRACE_GAP,TERRACE_A+TERRACE_GAP]){const points=[1,1.26].map(r=>new THREE.Vector3(9.8*r*Math.cos(a),y+1.16,8.75*r*Math.sin(a)));tube(points,.06,metal);const v=[points[0].x,y+.05,points[0].z,points[1].x,y+.05,points[1].z,points[0].x,y+1.12,points[0].z,points[1].x,y+1.12,points[1].z];surface(v,[0,1,2,2,1,3],glass,null,false);const post=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,1.15,10),metal);post.position.set(points[1].x,y+.58,points[1].z);scene.add(post)}
 // A single, purpose-built walnut library cabinet. Solid beveled timber,
 // recessed black plinth, divided bays, and individually bound volumes.
 const shelfMap=surfaceMap('library-walnut',()=>wood.map);
 const shelfMat=material(0xffffff,.87,0,{map:shelfMap,envMapIntensity:.20});shelfMat.userData.wood=true;
 const rearMat=shelfMat.clone();rearMat.color.set(0xc3b9ab);const bookTrim=material(0x332c27,.69),pageMat=material(0xc9bd9e,.96);
 const g=new THREE.Group(),x=-.8,z=7.65,rot=Math.PI,w=5.15,d=.67;g.name='bespoke-walnut-bookcase';g.position.set(x,y,z);g.rotation.y=rot;scene.add(g);libraryBlock(x,z,rot,w,d);
 furnitureContact(g,w+.38,d+.3);
 const cabinet=(ww,hh,dd,r,xx,yy,zz,mat=shelfMat)=>furnitureBox(ww,hh,dd,r,2,mat,xx,yy,zz,g);
 cabinet(w-.26,.12,d-.13,.014,0,.065,-.025,bookTrim);
 cabinet(w,.12,d,.022,0,.18,0);cabinet(w,.12,d,.022,0,1.10,0);cabinet(w+.055,.125,d+.035,.027,0,2.13,0);
 cabinet(w-.18,1.88,.065,.016,0,1.17,-d/2+.033,rearMat);
 for(const xx of [-w/2+.073,w/2-.073])cabinet(.145,2.11,d,.018,xx,1.12,0);
 for(const xx of [-w/6,w/6])cabinet(.08,1.89,d-.09,.012,xx,1.15,-.026);
 // The six readable titles are arranged with the front covers facing the viewer.
 const colors=[0x284b3a,0x713b33,0x453544,0x31503a,0x775137,0x304452],grain=leatherGrain(),bindings=colors.map(c=>{const m=material(c,.58,0,{map:grain,bumpMap:grain,bumpScale:.0013,envMapIntensity:.30});m.userData.leather=true;return m}),accent=material(0xb79b5d,.43,.48);
 for(let i=0;i<libraryBooks.length;i++){
  const book=libraryBooks[i],xx=(i-2.5)*.80,bookH=.68+(i%3)*.035,bw=.49,base=1.164,thick=.105;
  const cover=bindings[i],pg=furnitureBox(bw-.03,bookH-.045,thick-.025,.009,1,pageMat,xx,base+bookH/2,.095,g);
  const volume=furnitureBox(bw,bookH,.022,.009,2,cover,xx,base+bookH/2,.153,g);
  const back=furnitureBox(bw,bookH,.018,.007,1,cover,xx,base+bookH/2,.039,g);
  const spine=furnitureBox(.045,bookH,thick+.035,.016,2,cover,xx-bw/2+.012,base+bookH/2,.095,g);
  for(const item of [pg,volume,back,spine]){item.userData.book=book;targets.push(item)}
  const titleMat=new THREE.MeshBasicMaterial({map:giltCover(book),transparent:true,depthWrite:false});titleMat.userData.libraryBookLabel=true;
  const label=makePlane(bw-.025,bookH-.025,titleMat,xx,base+bookH*.50,.166,0,g);label.userData.book=book;targets.push(label);
  for(const oy of [.10,.23,bookH-.11]){const band=box(.049,.019,thick+.035,xx-bw/2+.011,base+oy,.095,cover,{parent:g,shadow:false});band.userData.book=book;targets.push(band)}
 }
 // Three unique photographic book-spine rows on the lower shelf, with
 // genuine alpha gaps. The six interactive 3D titles above remain unchanged.
 for(const [bay,id] of ['01','03','04'].entries()){
  const map=surfaceMap('library-books-'+id,()=>null,false);
  const booksMat=material(0xffffff,.88,0,{map,alphaTest:.35,envMapIntensity:.14});
  const rowW=1.59,rowH=rowW*900/2048;
  const row=makePlane(rowW,rowH,booksMat,(bay-1)*w/3,.242+rowH/2,.22,0,g);
  row.name='Decorative photographic bookshelf '+id;row.receiveShadow=true;row.castShadow=false;
 }
 batchFurniture(g);
 // One designed three-seat upholstered sofa, with rounded tailored cushions,
 // layered back and arm upholstery, woven material, discreet recessed base.
 const fabric=wovenUpholstery(),baseFabric=fabric.clone();baseFabric.color.set(0xdbd1c4);baseFabric.userData.weave=true;
 const seamMat=material(0x948678,.89),feet=material(0x373431,.48,.42);
 for(const [x,z,rot] of [[0,2.7,Math.PI]]){
  const sofa=new THREE.Group();sofa.name='tailored-three-seat-sofa';sofa.position.set(x,y,z);sofa.rotation.y=rot;scene.add(sofa);libraryBlock(x,z,rot,3.18,1.38);furnitureContact(sofa,3.6,1.75);
  const seat={x,z,rot};librarySeats.push(seat);
  const pad=(ww,hh,dd,r,n,xx,yy,zz,mat=fabric,target=true)=>{
   const m=furnitureBox(ww,hh,dd,r,n,mat,xx,yy,zz,sofa);if(target){m.userData.seat=seat;targets.push(m)}return m
  };
  pad(2.93,.13,1.10,.046,3,0,.125,-.025,feet,false);
  pad(3.13,.37,1.30,.16,4,0,.31,0,baseFabric);
  pad(3.12,.64,.25,.115,4,0,.71,-.515,baseFabric);
  for(const side of [-1,1]){
   pad(.35,.68,1.26,.165,4,side*1.40,.63,-.015);
   pad(.14,.46,1.05,.065,3,side*1.23,.67,.015,baseFabric);
   for(const zz of [-.42,.42])pad(.10,.12,.10,.018,1,side*1.22,.075,zz,feet,false);
  }
  for(const xx of [-.78,0,.78]){
   const sc=pad(.755,.235,.89,.108,4,xx,.555,.102);
   const back=pad(.756,.68,.245,.118,4,xx,.896,-.30);back.rotation.x=-.11;
   // Subtle tailored welt along the visible front/lower edge of each seat cushion.
   const line=[[-.29,.43,.475],[-.18,.43,.499],[0,.43,.507],[.18,.43,.499],[.29,.43,.475]].map(([a,b,c])=>new THREE.Vector3(xx+a,b,c));
   tube(line,.008,seamMat,sofa);
  }
  batchFurniture(sofa);
 }
 // Reading pools: shaded fixtures, metal stems and small walnut side tables.
 for(const [x,z] of [[1.95,2.7]]){
  const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);libraryBlock(x,z,0,.7,.7);
  const top=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,.075,48),shelfMat);top.position.y=.56;g.add(top);
  const stem=new THREE.Mesh(new THREE.CylinderGeometry(.035,.045,.58,24),metal);stem.position.y=.29;g.add(stem);
  const lampStem=new THREE.Mesh(new THREE.CylinderGeometry(.022,.032,.64,20),metal);lampStem.position.y=.91;g.add(lampStem);
  const shade=new THREE.Mesh(new THREE.CylinderGeometry(.15,.26,.23,40,1,true),material(0x8e785b,.82,0,{side:THREE.DoubleSide,emissive:0xa87842,emissiveIntensity:0}));shade.material.userData.libraryLampShade=true;shade.position.y=1.27;g.add(shade);
  const glow=new THREE.Mesh(new THREE.SphereGeometry(.068,24,12),new THREE.MeshBasicMaterial({color:0xffd49f}));glow.material.userData.readingGlow=true;glow.position.y=1.23;g.add(glow);
  const lamp=new THREE.PointLight(0xffce92,11,4,2);lamp.userData.libraryReadingLamp=true;lamp.position.y=1.17;g.add(lamp);
 }
 // A low walnut magazine table beside the sofa, with the real MPS card deck.
 {
  const x=-2.30,z=2.42,g=new THREE.Group();g.name='Modern Producer Strategies card table';g.position.set(x,y,z);scene.add(g);libraryBlock(x,z,0,.92,.72);furnitureContact(g,1.08,.88);
  const walnut=shelfMat.clone();walnut.color.set(0xe4cfb3);walnut.roughness=.86;
  furnitureBox(.92,.065,.72,.035,3,walnut,0,.535,0,g);
  furnitureBox(.78,.045,.58,.018,2,walnut,0,.16,0,g);
  for(const xx of [-.38,.38])for(const zz of [-.28,.28])box(.065,.52,.065,xx,.26,zz,feet,{parent:g});
  const paper=material(0xd8d4c9,.86),deckEdge=material(0x343238,.83),topY=.5675;
  function artMat(path){const map=textureLoader.load(path,t=>{if(mobileVisitor)limitSceneTexture(t,512)});map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return material(0xffffff,.82,0,{map,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.13})}
  function clickable(mesh){mesh.userData.producerDeck=true;targets.push(mesh);return mesh}
  function flatCard(x,z,w,d,thickness,angle,path,edge=paper){
   const group=new THREE.Group();group.position.set(x,topY,z);group.rotation.y=angle;g.add(group);
   clickable(box(w,thickness,d,0,thickness/2,0,edge,{parent:group,shadow:false}));
   const face=new THREE.Mesh(new THREE.PlaneGeometry(w,d),artMat(path));face.rotation.x=-Math.PI/2;face.position.y=thickness+.001;group.add(face);clickable(face);return face
  }
  // Deck stack and loose cards use the original card artwork, not a mock magazine.
  flatCard(-.14,.015,.135,.19,.036,.13,'mps/assets/card-back.jpg',deckEdge);
  flatCard(.105,.07,.126,.177,.003,-.31,'mps/assets/card-01.jpg');
  flatCard(.245,-.065,.126,.177,.003,.22,'mps/assets/card-07.jpg');
  // A true 3D presentation box with the front artwork extracted via its four UV corners.
  const pkg=new THREE.Group();pkg.position.set(-.20,topY,-.195);pkg.rotation.y=-.12;g.add(pkg);
  const bw=.17,bh=.047,bd=.235;
  clickable(box(bw,bh,bd,0,bh/2,0,deckEdge,{parent:pkg,shadow:false}));
  const faceGeo=new THREE.PlaneGeometry(bw,bd),uv=faceGeo.attributes.uv;
  uv.setXY(0,.205,.97);uv.setXY(1,.943,.912);uv.setXY(2,.205,.062);uv.setXY(3,.943,.092);
  const lid=new THREE.Mesh(faceGeo,artMat('mps/product-images/product-box.webp'));lid.rotation.x=-Math.PI/2;lid.position.y=bh+.001;pkg.add(lid);clickable(lid);
 }
 // One chandelier replaces all three overhead emitters; retain the library dimmer.
 const chandelier=new THREE.PointLight(0xffe6c6,165,22,2);
 chandelier.userData.libraryDaylight=true;chandelier.userData.libraryOverhead=true;chandelier.userData.libraryChandelier=true;chandelier.userData.fixtureFloor=2;
 chandelier.position.set(0,y+7.0,0);scene.add(chandelier);
 const terraceLight=new THREE.PointLight(0xffddaa,12,6,2);terraceLight.userData.libraryDaylight=true;terraceLight.position.set(0,y+2,-9.6);scene.add(terraceLight);
}
function nearestSeat(){if(!camera)return null;const p=camera.position,inside=isSaunaInterior(p.x,p.z),pool=level===2?librarySeats:level===0&&isSaunaArea(p.x,p.z)?saunaSeats.filter(s=>s.inside===inside&&Math.hypot(s.x-p.x,s.z-p.z)<2.1):[];return pool.reduce((best,s)=>!best||Math.hypot(s.x-p.x,s.z-p.z)<Math.hypot(best.x-p.x,best.z-p.z)?s:best,null)}
function sitAt(s){if(!s||liftTravel)return;if(s.sauna){if(level!==0||!isSaunaArea(camera.position.x,camera.position.z)||s.inside!==isSaunaInterior(camera.position.x,camera.position.z)||Math.hypot(s.x-camera.position.x,s.z-camera.position.z)>2.7)return;clearMovement();seated=s;camera.position.set(s.x,s.y,s.z);yaw=s.rot;pitch=-.035;updateSeatUI();return}if(level!==2)return;clearMovement();seated=s;camera.position.set(s.x,LEVEL*2+1.13,s.z);yaw=s.rot+Math.PI;pitch=-.035;updateSeatUI()}
function standUp(){if(journeyStarting)cancelJourneyStart(true);if(journey)stopJourney(true);if(!seated)return;const s=seated;seated=null;if(camera){if(s.sauna)camera.position.set(s.exitX,1.68,s.exitZ);else camera.position.set(s.x+Math.sin(s.rot)*1.13,LEVEL*2+1.68,s.z+Math.cos(s.rot)*1.13);pitch=0}updateSeatUI()}
function updateSeatUI(){const b=$('sit-control'),books=$('library-books');if(!b)return;b.hidden=!!liftTravel||!(level===2&&room!=='terrace'||level===0&&room==='sauna'&&(seated||nearestSeat()));b.textContent=seated?'Stand up':'Sit down';b.setAttribute('aria-pressed',String(!!seated));if(books)books.hidden=level!==2||!!liftTravel||room==='terrace'}
function showBooks(){const content=el('div','book-list');for(const b of libraryBooks){const card=el('button','book-choice');card.append(el('strong',null,b.title),el('span',null,b.author));card.onclick=()=>readBook(b);content.append(card)}showDialog('The library',content)}
let readRequest=0;
async function readBook(book){
 if(level===2&&!seated)sitAt(nearestSeat());const token=++readRequest;
 const container=el('div','book-reader'),spread=el('div','book-spread'),left=el('article','book-leaf left-leaf'),right=el('article','book-leaf right-leaf'),controls=el('div','reading-controls'),meta=el('span','book-progress'),prev=el('button','pill','← Previous'),next=el('button','pill','Next →'),smaller=el('button','pill','A−'),larger=el('button','pill','A+'),source=el('a','source-book','Project Gutenberg ↗'),author=el('p','book-author',book.author);
 const content=()=>el('div','leaf-text');
 const lc=content(),rc=content(),ln=el('div','leaf-number'),rn=el('div','leaf-number');
 left.append(lc,ln);right.append(rc,rn);lc.textContent='Opening book…';spread.append(left,right);
 source.href='https://www.gutenberg.org/ebooks/'+book.pg;source.target='_blank';source.rel='noopener';
 controls.append(prev,meta,next,smaller,larger);container.append(author,spread,controls,source);
 showDialog(book.title,container);dialog.classList.add('reading-view');prev.disabled=next.disabled=true;
 try{
  const response=await fetch('assets/books/'+book.id+'.txt.gz');if(!response.ok)throw Error('Book unavailable');const raw=(await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).text()).replace(/\r/g,'');if(token!==readRequest||!container.isConnected)return;
  const st=raw.indexOf('*** START OF THE PROJECT GUTENBERG EBOOK'),en=raw.lastIndexOf('*** END OF THE PROJECT GUTENBERG EBOOK');
  if(st<0||en<0)throw Error('Invalid edition');const text=raw.slice(raw.indexOf('\n',st)+1,en).trim();
  const pars=text.split(/\n\s*\n/).map(x=>x.replace(/\s*\n\s*/g,' ').trim()).filter(Boolean);let pages=[],offsets=[],index=0,size=18,bookmark=0;
  const compact=matchMedia('(max-width:760px)'),reduced=matchMedia('(prefers-reduced-motion: reduce)');let turning=false;
  try{const saved=localStorage.getItem('elsewhere-book-word-'+book.id);bookmark=saved===null?(Number(localStorage.getItem('elsewhere-book-'+book.id))||0)*240:Number(saved)||0;size=Math.max(15,Math.min(25,Number(localStorage.getItem('elsewhere-book-size'))||18))}catch{}
  const stride=()=>compact.matches?1:2;
  const align=()=>{if(!compact.matches)index-=index%2};
  const paginate=()=>{
   spread.style.setProperty('--reading-size',size+'px');right.hidden=compact.matches;
   const ctx=document.createElement('canvas').getContext('2d');ctx.font=size+'px Georgia';
   const width=Math.max(100,lc.clientWidth*.95),capacity=Math.max(3,Math.floor(lc.clientHeight/(size*1.52))-1);pages=[];offsets=[];
   let lines=0,pieces=[],wordsSoFar=0,start=0;
   const flush=()=>{if(pieces.length){offsets.push(start);pages.push(pieces);pieces=[];lines=0;start=wordsSoFar}};
   for(const para of pars){const words=para.split(/\s+/);let row='',rowN=0,segment=[],segmentN=0;
    const addRow=()=>{if(!rowN)return;if(lines>=capacity){if(segment.length){pieces.push(segment.join(' '));segment=[];segmentN=0}flush()}segment.push(row);segmentN+=rowN;wordsSoFar+=rowN;lines++;row='';rowN=0};
    for(const word of words){const test=row?row+' '+word:word;if(row&&ctx.measureText(test).width>width)addRow();row=row?row+' '+word:word;rowN++}
    addRow();if(segment.length)pieces.push(segment.join(' '));lines++;if(lines>=capacity)flush()
   }
   flush();if(!pages.length){pages=[['']];offsets=[0]}
   index=0;for(let i=0;i<offsets.length&&offsets[i]<=bookmark;i++)index=i;align()
  };
  paginate();
  const fill=(node,num,i)=>{node.replaceChildren(...(pages[i]||[]).map(t=>el('p',null,t)));node.scrollTop=0;num.textContent=pages[i]?String(i+1):''};
  const paint=()=>{spread.style.setProperty('--reading-size',size+'px');fill(lc,ln,index);fill(rc,rn,index+1);right.hidden=compact.matches;
   meta.textContent=(index+1)+(stride()===2&&index+1<pages.length?'–'+(index+2):'')+' / '+pages.length;prev.disabled=turning||index===0;next.disabled=turning||index+stride()>=pages.length;
   try{localStorage.setItem('elsewhere-book-word-'+book.id,offsets[index]||0);localStorage.setItem('elsewhere-book-size',size)}catch{}
  };
  const makeFace=(where,num)=>{const face=el('div','turn-face '+where),txt=el('div','leaf-text'),pageNum=el('div','leaf-number');fill(txt,pageNum,num);face.append(txt,pageNum);return face};
  const turn=direction=>{
   if(turning)return;const target=index+direction*stride();if(target<0||target>=pages.length)return;
   if(compact.matches||reduced.matches){index=target;paint();return}
   turning=true;const sheet=el('div','turn-sheet '+(direction>0?'turn-next':'turn-prev'));
   const outgoing=direction>0?index+1:index,arriving=direction>0?target:target+1;
   sheet.append(makeFace('front',outgoing),makeFace('back',arriving));index=target;paint();spread.append(sheet);
   let done=false;const finish=()=>{if(done)return;done=true;sheet.remove();turning=false;if(container.isConnected)paint()};
   sheet.addEventListener('animationend',finish,{once:true});setTimeout(finish,850);
  };
  prev.onclick=()=>turn(-1);next.onclick=()=>turn(1);smaller.onclick=()=>{if(!turning){bookmark=offsets[index]||0;size=Math.max(15,size-1);paginate();paint()}};larger.onclick=()=>{if(!turning){bookmark=offsets[index]||0;size=Math.min(25,size+1);paginate();paint()}};
  container.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();turn(1)}else if(e.key==='ArrowLeft'){e.preventDefault();turn(-1)}});
  const onLayout=()=>{if(!container.isConnected){compact.removeEventListener('change',onLayout);return}bookmark=offsets[index]||0;paginate();paint()};compact.addEventListener('change',onLayout);
  dialog.addEventListener('close',()=>compact.removeEventListener('change',onLayout),{once:true});
  paint()
 }catch(e){lc.textContent='This edition could not be opened. You can read the original on Project Gutenberg.';right.hidden=true}
}

$('library-books').onclick=showBooks;

// Cut the real shaft from existing static architecture before adding the cabin.
// Triangle clipping preserves texture coordinates/normals, including the curved slabs.
// The shaft opening includes the ground-floor finishes; no per-frame clipping is needed.
const liftShaft={x0:7.38,x1:10.22,z0:3.21,z1:6.19,y0:-.55,y1:LEVEL*2+3.95};
function carveLiftShaft(b=liftShaft,groundCut=false){
 scene.updateMatrixWorld(true);
 const planes=[v=>v[0]-b.x0,v=>b.x1-v[0],v=>v[2]-b.z0,v=>b.z1-v[2],v=>v[1]-b.y0,v=>b.y1-v[1]];
 const intersect=(a,c,t)=>a.map((v,i)=>v+(c[i]-v)*t);
 const split=(poly,plane)=>{
  const inside=[],outside=[];let a=poly[poly.length-1],da=plane(a);
  for(const c of poly){const dc=plane(c),ai=da>=0,ci=dc>=0;
   if(ai!==ci){const cross=intersect(a,c,da/(da-dc));inside.push(cross);outside.push(cross)}
   (ci?inside:outside).push(c);a=c;da=dc;
  }
  return [inside,outside];
 };
 const candidates=[];scene.traverse(o=>{if(!o.isMesh||!o.geometry?.attributes.position)return;
  const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();const r=g.boundingBox.clone().applyMatrix4(o.matrixWorld);
  if(o.material?.transparent&&!(groundCut&&r.max.y<.15&&r.min.y>-.25))return;
  if(r.max.x>b.x0&&r.min.x<b.x1&&r.max.z>b.z0&&r.min.z<b.z1&&r.max.y>b.y0&&r.min.y<b.y1)candidates.push(o)
 });
 for(const o of candidates){
  const g=o.geometry,a=g.attributes,p=a.position,n=a.normal,uv=a.uv;if(!n||!uv)continue;
  const inv=o.matrixWorld.clone().invert(),w=new THREE.Vector3(),v=new THREE.Vector3(),norm=new THREE.Vector3();
  const read=i=>{w.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);return [w.x,w.y,w.z,n.getX(i),n.getY(i),n.getZ(i),uv.getX(i),uv.getY(i)]};
  const fragments=[],count=g.index?g.index.count:p.count;let changed=false;const materialIndex=i=>g.groups.find(group=>i>=group.start&&i<group.start+group.count)?.materialIndex??0;
  for(let i=0;i<count;i+=3){const tri=[0,1,2].map(j=>read(g.index?g.index.getX(i+j):i+j));let inside=tri,kept=[];
   for(const plane of planes){if(inside.length<3)break;const [next,out]=split(inside,plane);if(out.length>=3)kept.push(out);inside=next;}
   const mi=materialIndex(i);if(inside.length>=3){changed=true;fragments.push(...kept.map(poly=>({poly,mi})))}else fragments.push({poly:tri,mi});
  }
  if(!changed)continue;
  const positions=[],normals=[],uvs=[];
  const append=a=>{v.set(a[0],a[1],a[2]).applyMatrix4(inv);norm.set(a[3],a[4],a[5]).normalize();positions.push(v.x,v.y,v.z);normals.push(norm.x,norm.y,norm.z);uvs.push(a[6],a[7])};
  const groups=[];for(const {poly,mi} of fragments){const start=positions.length/3;for(let k=1;k+1<poly.length;k++){append(poly[0]);append(poly[k]);append(poly[k+1]);}const count=positions.length/3-start,last=groups[groups.length-1];if(last&&last.materialIndex===mi)last.count+=count;else groups.push({start,count,materialIndex:mi});}
  const out=new THREE.BufferGeometry();out.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));out.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));out.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));out.computeBoundingSphere();if(Array.isArray(o.material))for(const group of groups)out.addGroup(group.start,group.count,group.materialIndex);o.geometry=out;
  o.userData.liftShaftCut=true;
 }
}
const liftLandingDoors=[],liftPanelButtons=[];
function insideLift(){return !!camera&&Math.abs(camera.position.x-LIFT.x)<1.17&&Math.abs(camera.position.z-LIFT.z)<1.19&&stairProgress===null;}
function buildLiftPanel(){
 const g=new THREE.Group();g.name='Recessed brushed-brass elevator controls';
 // Side wall inner face is x=1.19. The plate sits flush; only its round buttons project.
 g.position.set(1.203,1.58,.70);g.rotation.y=-Math.PI/2;g.scale.set(.70,.70,1);liftCabin.add(g);
 const c=document.createElement('canvas');c.width=128;c.height=512;const cx=c.getContext('2d'),im=cx.createImageData(128,512);let seed=93221;
 const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 for(let y=0;y<512;y++){const streak=rand()*22;for(let x=0;x<128;x++){const k=(y*128+x)*4,v=224+streak+rand()*5;im.data[k]=im.data[k+1]=im.data[k+2]=v;im.data[k+3]=255}}
 cx.putImageData(im,0,0);const brushing=new THREE.CanvasTexture(c);brushing.colorSpace=THREE.SRGBColorSpace;const brass=material(0xffffff,.48,.60,{map:surfaceMap('lift-brass',()=>brushing,false),envMapIntensity:.55}),rim=material(0xb69b66,.24,.8,{envMapIntensity:.7}),buttonMetal=material(0x7d673d,.40,.65,{envMapIntensity:.55}),slotMat=material(0x51412e,.58,.45);
 const w=.64,h=1.14,r=.024,shape=new THREE.Shape();shape.moveTo(-w/2+r,-h/2);shape.lineTo(w/2-r,-h/2);shape.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);shape.lineTo(w/2,h/2-r);shape.quadraticCurveTo(w/2,h/2,w/2-r,h/2);shape.lineTo(-w/2+r,h/2);shape.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);shape.lineTo(-w/2,-h/2+r);shape.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);
 const plateGeo=new THREE.ExtrudeGeometry(shape,{depth:.019,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.004,bevelThickness:.004,curveSegments:5});
 // Normalize the face UVs for the fine brushed-metal grain.
 const uv=plateGeo.attributes.uv,pos=plateGeo.attributes.position;for(let k=0;k<uv.count;k++)uv.setXY(k,pos.getX(k)/w+.5,pos.getY(k)/h+.5);uv.needsUpdate=true;
 const plate=new THREE.Mesh(plateGeo,brass);plate.position.z=-.004;g.add(plate);plate.name='Brass elevator faceplate';
 const screwGeometry=new THREE.CylinderGeometry(.013,.013,.008,16).rotateX(Math.PI/2);
 for(const x of [-.283,.283])for(const y of [-.528,.528]){const screw=new THREE.Mesh(screwGeometry,rim);screw.position.set(x,y,.019);g.add(screw);box(.018,.0025,.001,x,y,.024,slotMat,{parent:g,shadow:false});}
 const ink=document.createElement('canvas');ink.width=800;ink.height=1425;const t=ink.getContext('2d');t.clearRect(0,0,800,1425);t.textBaseline='middle';
 const engraved=(str,x,y,font,align='left')=>{t.font=font;t.textAlign=align;t.fillStyle='rgba(244,223,174,.75)';t.fillText(str,x+1.5,y+1.7);t.fillStyle='#4b351c';t.fillText(str,x,y)};
 engraved('SELECT FLOOR',400,115,'600 48px Arial','center');
 const rows=[[2,'2','LIBRARY'],[1,'1','UPPER GALLERY'],[0,'G','ATRIUM'],[-1,'−1','AMANDA FRANK']];
 for(const [floor,n,label] of rows){const y=.285-(2-floor)*.235;engraved(label,290,(.57-y)/1.14*1425,'600 44px Arial')}
 const engraving=new THREE.CanvasTexture(ink);engraving.colorSpace=THREE.SRGBColorSpace;
 makePlane(w,h,new THREE.MeshBasicMaterial({map:engraving,transparent:true,depthWrite:false,toneMapped:false}),0,0,.020,0,g);
 const collarGeo=new THREE.CylinderGeometry(.089,.089,.018,32).rotateX(Math.PI/2),pressGeo=new THREE.CylinderGeometry(.070,.070,.020,32).rotateX(Math.PI/2),ringGeo=new THREE.RingGeometry(.071,.083,32);
 for(const [floor,n,label] of rows){
  const y=.285-(2-floor)*.235,x=-.184;
  const collar=new THREE.Mesh(collarGeo,rim);collar.position.set(x,y,.025);g.add(collar);
  const ringMat=new THREE.MeshBasicMaterial({color:0xb6914d,toneMapped:false});const ring=new THREE.Mesh(ringGeo,ringMat);ring.position.set(x,y,.035);g.add(ring);
  const press=new THREE.Mesh(pressGeo,buttonMetal);press.position.set(x,y,.036);g.add(press);
  const num=document.createElement('canvas');num.width=num.height=192;const nc=num.getContext('2d');nc.clearRect(0,0,192,192);nc.textAlign='center';nc.textBaseline='middle';nc.fillStyle='#f0ddb3';nc.font='600 88px Arial';nc.fillText(n,96,96);
  const nt=new THREE.CanvasTexture(num);nt.colorSpace=THREE.SRGBColorSpace;makePlane(.13,.13,new THREE.MeshBasicMaterial({map:nt,transparent:true,depthWrite:false,toneMapped:false}),x,y,.047,0,g);
  const hit=makePlane(.56,.218,new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false,colorWrite:false}),0,y,.051,0,g);hit.userData.liftFloor=floor;hit.name='Lift button '+label;targets.push(hit);liftPanelButtons.push({floor,ringMat,active:null});
 }
}
function selectLiftFloor(floor){if(liftTravel||!insideLift())return;stopGuidedWalk();clearMovement();if(floor===level){yaw=Math.PI/2;pitch=0;camera.rotation.set(pitch,yaw,0,'YXZ');return}liftCall(floor);}
function buildLift(){
 const shaftMat=concreteClone(archStone);shaftMat.side=THREE.DoubleSide;
 // V6: shared lift-only albedo maps. Existing static environment and lighting;
 // no additional lights, geometry, reflection captures or rendering passes.
 const steelMap=surfaceMap('lift-steel',()=>metal.map),walnutMap=surfaceMap('lift-walnut',()=>wood.map),floorMap=surfaceMap('lift-floor',()=>plinth.map);
 const cabinSteel=material(0xffffff,.48,.56,{map:steelMap,envMapIntensity:.52});
 const cabinWalnut=material(0xffffff,.82,0,{map:walnutMap,envMapIntensity:.18});
 const cabinFloor=material(0xffffff,.88,0,{map:floorMap,envMapIntensity:.13});
 // A thick architectural pier surrounding the elevator. Doors face the atrium.
 const shaftTop=LEVEL*2+3.95,shaftH=shaftTop+LEVEL,shaftY=(shaftTop-LEVEL)/2;
 const eastWeatherStart=7.18+2.55*Math.sqrt(1-Math.pow((20-10.64)/10,2))+.32;
 box(.42,eastWeatherStart+LEVEL,3.42,10.43,(eastWeatherStart-LEVEL)/2,LIFT.z,shaftMat,{collide:true});
 for(const [lo,hi] of [[eastWeatherStart,LEVEL*2],[LEVEL*2,shaftTop-.12]])weatherBox(box(.42,hi-lo,3.42,10.43,(lo+hi)/2,LIFT.z,shaftMat,{collide:true}),{0:'east-west'},THREE.FrontSide);
 // The glass returns define the actual indoor/outdoor boundary on the library level.
 // Split the pier at those exact X positions; only the garden-facing face is weathered.
 for(const [z,boundary,face,kind] of [[3.04,9.8*Math.cos(.24),5,'north'],[6.36,7.035,4,'south']]){
  const lo=7.02,hi=10.54,top=shaftTop-.12,base=LEVEL*2;
  const lower=box(hi-lo,base+LEVEL,.34,(lo+hi)/2,(base-LEVEL)/2,z,shaftMat,{collide:true});lower.name='Lift shaft — interior lower levels';
  const inside=box(boundary-lo,top-base,.34,(boundary+lo)/2,(top+base)/2,z,shaftMat,{collide:true});inside.name='Lift shaft — library interior';
  const outside=box(hi-boundary,top-base,.34,(hi+boundary)/2,(top+base)/2,z,shaftMat,{collide:true});outside.name='Lift shaft — external return';weatherBox(outside,{[face]:kind},THREE.FrontSide);
 }
 box(3.65,.24,3.68,8.8,shaftTop,4.7,shaftMat);
 for(const y of [-LEVEL,0,LEVEL,LEVEL*2]){const frameMat=cabinSteel;for(const z of [3.35,6.05])box(.15,3.08,.14,7.32,y+1.54,z,frameMat);
  box(.18,.28,2.84,7.32,y+3.1,LIFT.z,frameMat);box(.10,.026,2.8,7.26,y+.025,LIFT.z,cabinSteel,{shadow:false});
  doorwayPlaque(y===-LEVEL?['ELEVATOR','GROUND · GALLERIES · LIBRARY']:y===0?['ELEVATOR','GALLERIES · LIBRARY']:y===LEVEL?['UPPER GALLERY','WILF FROST · EXHIBITION']:['THE LIBRARY','READING ROOM · TERRACE'],7.16,y+3.62,LIFT.z,-Math.PI/2,2.74)
 }
 // Close the vertical shaft face between the actual floor openings.
 box(.20,LEVEL-3.24,3.28,7.325,-(LEVEL-3.24)/2,LIFT.z,shaftMat);
 box(.20,LEVEL-3.24,3.28,7.325,(LEVEL+3.24)/2,LIFT.z,shaftMat);
 box(.20,LEVEL-3.24,3.28,7.325,(LEVEL*3+3.24)/2,LIFT.z,shaftMat);
 box(.20,shaftTop-(LEVEL*2+3.24),3.28,7.325,(shaftTop+LEVEL*2+3.24)/2,LIFT.z,shaftMat);
 liftCabin=new THREE.Group();liftCabin.position.set(LIFT.x,0,LIFT.z);liftCabin.rotation.y=-Math.PI/2;scene.add(liftCabin);
 const base=box(2.65,.17,2.55,0,-.055,0,cabinFloor,{parent:liftCabin});box(2.65,.14,2.55,0,2.96,0,cabinSteel,{parent:liftCabin});
 box(2.66,2.84,.12,0,1.42,-1.2,cabinWalnut,{parent:liftCabin});
 for(const x of [-1.25,1.25])box(.12,2.85,2.52,x,1.42,0,cabinWalnut,{parent:liftCabin});
 // Glazed lift leaves, built from shared low-poly meshes. A single pane
 // and a slim continuous aluminium surround avoid a costly transmission pass.
 const doorGlass=glass.clone();doorGlass.color.set(0xc8d7d9);doorGlass.opacity=.22;doorGlass.roughness=.12;doorGlass.metalness=.08;doorGlass.envMapIntensity=.6;doorGlass.depthWrite=false;doorGlass.forceSinglePass=true;
 const mobileDoorSteel=mobileVisitor?cabinSteel.clone():null;if(mobileDoorSteel){mobileDoorSteel.side=THREE.DoubleSide;mobileDoorSteel.transparent=false;mobileDoorSteel.opacity=1;mobileDoorSteel.depthWrite=true;}
 const doorFrame=cabinSteel,w=1.28,h=2.82,rim=.055;
 const shape=new THREE.Shape();shape.moveTo(-w/2,-h/2);shape.lineTo(w/2,-h/2);shape.lineTo(w/2,h/2);shape.lineTo(-w/2,h/2);shape.closePath();
 const hole=new THREE.Path();hole.moveTo(-w/2+rim,-h/2+rim);hole.lineTo(-w/2+rim,h/2-rim);hole.lineTo(w/2-rim,h/2-rim);hole.lineTo(w/2-rim,-h/2+rim);hole.closePath();shape.holes.push(hole);
 const borderGeometry=new THREE.ExtrudeGeometry(shape,{depth:.052,bevelEnabled:false,steps:1,curveSegments:1});borderGeometry.translate(0,0,-.026);
 const paneGeometry=new THREE.PlaneGeometry(w-2*rim,h-2*rim);
 function glazedLeaf(parent,x,y,z,rot=0){
  const leaf=new THREE.Group();leaf.name='glazed-lift-door';leaf.position.set(x,y,z);parent.add(leaf);
  const glazing=new THREE.Group();glazing.rotation.y=rot;leaf.add(glazing);
  const frame=new THREE.Mesh(borderGeometry,doorFrame);frame.receiveShadow=true;glazing.add(frame);
  const pane=new THREE.Mesh(paneGeometry,mobileVisitor?mobileDoorSteel:doorGlass);pane.castShadow=false;pane.receiveShadow=false;glazing.add(pane);return leaf;
 }
 // Only the occupied landing may open; the transparent doors stay closed
 // across unused landings.
 for(let f=-1;f<3;f++){const doors=[];for(const sign of [-1,1]){
  doors.push(glazedLeaf(scene,7.27,f*LEVEL+1.42,LIFT.z+sign*.64,Math.PI/2))
 }liftLandingDoors[f]=doors}
 for(const x of [-.64,.64])liftDoors.push(glazedLeaf(liftCabin,x,1.42,1.26));
 const light=new THREE.PointLight(0xffedc4,18,5,2);light.position.set(0,2.65,0);liftCabin.add(light);buildLiftPanel();
}
function updateLiftDoors(open){
 for(let i=0;i<liftDoors.length;i++){const d=liftDoors[i];d.position.x=(i===0?-1:1)*(.64+.64*open);d.scale.x=Math.max(.001,1-open);d.visible=open<.997}
 for(let f=-1;f<3;f++){
  const amount=Math.abs(liftCabin.position.y-f*LEVEL)<.035?open:0;
  liftLandingDoors[f].forEach((d,i)=>{d.position.z=LIFT.z+(i===0?-1:1)*(.64+.64*amount);d.scale.z=Math.max(.001,1-amount);d.visible=amount<.997})
 }
}
function liftCall(target,destination=null,guided=false){
 if(liftTravel||!camera||![-1,0,1,2].includes(target))return;stopArtworkOrbit();escapeActive=false;standUp();if(stairProgress!==null){level=stairProgress>=.5?1:0;stairProgress=null;}
 if(target===level){camera.position.set(6.48,1.68+level*LEVEL,LIFT.z);yaw=Math.PI/2;pitch=0;updateLiftUI();return}
 if(!guided){clearMovement()}else{camera.position.set(LIFT.x,1.68+level*LEVEL,LIFT.z);pitch=0;}
 // Entering from the current level summons the empty cabin before the trip if necessary.
 liftCabin.position.y=level*LEVEL;liftDoorTime=1;
 liftTravel={start:performance.now(),from:level,to:target,destination,guided,elapsed:0,opened:false,startYaw:yaw,startPitch:pitch,startX:camera.position.x,startZ:camera.position.z};
 updateLiftUI()
}
// Position, doors and exit are continuous functions of the same travel clock.
function liftMotion(ride){
 const travel=4.2*Math.abs(ride.to-ride.from),t=ride.elapsed,close=.85,settle=.20,open=.85,exit=ride.guided?0:1.05;
 const smooth=u=>{u=THREE.MathUtils.clamp(u,0,1);return u*u*u*(10+u*(-15+6*u))};
 const dock=close+travel,doorsDone=dock+settle+open,done=doorsDone+exit;
 const height=LEVEL*THREE.MathUtils.lerp(ride.from,ride.to,smooth((t-close)/travel));
 const door=t<close?1-smooth(t/close):t<dock+settle?0:smooth((t-dock-settle)/open);
 const center=smooth(t/close),x=t<close?THREE.MathUtils.lerp(ride.startX??LIFT.x,LIFT.x,center):exit?THREE.MathUtils.lerp(LIFT.x,6.48,smooth((t-doorsDone)/exit)):LIFT.x,z=THREE.MathUtils.lerp(ride.startZ??LIFT.z,LIFT.z,center);
 return {height,door,x,z,dock,doorsDone,done,arrived:t>=dock};
}
// Select the actual landing nearest the moving cabin. This changes midway
// through the opaque shaft, well after the previous opening is out of sight.
function liftVisibleFloor(){return liftTravel?Math.round(liftMotion(liftTravel).height/LEVEL):level}
function updateLift(now,dt){
 if(!liftCabin)return;
 if(liftTravel){
  const ride=liftTravel;
  // Do not move until the basement geometry has been constructed, if required.
  if((ride.from===-1||ride.to===-1)&&!undergroundRoot)return;
  if(!ride.closingSound){ride.closingSound=true;playDoorSound()}
  ride.elapsed+=dt;const docking=liftMotion(ride).dock+.20;if(!ride.landingReady&&ride.elapsed>=docking){ride.elapsed=docking;ride.prepareLanding=true}const m=liftMotion(ride);const turn=THREE.MathUtils.smoothstep(ride.elapsed,0,.68),from=ride.startYaw??Math.PI/2,delta=Math.atan2(Math.sin(Math.PI/2-from),Math.cos(Math.PI/2-from));yaw=from+delta*turn;pitch=(ride.startPitch??0)*(1-turn);camera.rotation.set(pitch,yaw,0,'YXZ');
  if(ride.landingReady&&m.arrived&&!ride.opened){ride.opened=true;playDoorSound()}
  liftDoorTime=m.door;liftCabin.position.y=m.height;camera.position.set(m.x,m.height+1.68,m.z);
  if(ride.elapsed>=m.done){const {destination,guided,to}=ride;level=to;liftTravel=null;liftDoorTime=1;if(!guided){clearMovement();if(destination)goRoom(destination)}}
 }else{
  // Rest the empty cabin on the visitor's level; room shortcuts remain available.
  liftCabin.position.y=level*LEVEL;if(level===-1){const p=camera.position,want=Math.abs(p.z-LIFT.z)<1.8&&p.x>5.6&&p.x<10.3;liftDoorTime=THREE.MathUtils.clamp(liftDoorTime+(want?1:-1)*dt*4.8,0,1)}else liftDoorTime=1
 }
 updateLiftDoors(liftDoorTime);updateLiftUI();updateLiftHum();
}
function updateLiftUI(){for(const b of liftPanelButtons){const active=b.floor===(liftTravel?liftTravel.to:level);if(b.active===active)continue;b.active=active;b.ringMat.color.setHex(active?0xffdfa0:0xb6914d)}}

const UG={main:{x0:-12,x1:7.25,z0:-7,z1:9},extra:{x0:-12,x1:7.25,z0:-31,z1:-7},theatre:{x0:-38.5,x1:-12,z0:-8.5,z1:9},stair:{x0:-36.9,x1:-33.5,z0:-43,z1:-8.5,flightEnd:-32.5}};
const iKnowIsland={x:-2.2,z:-19,w:3.2,d:2.5};
let iKnowSpots=[];
let undergroundRoot=null,ugRooms={},ugTheatreLights=[],ugTheatreLenses=[],ugMode='house',ugFill=null,ugTheatreFill=null,exitBuilding=null,escapeActive=false;
const ugDoors=[];let ugBuildPrimed=false;
const exitNorth=()=>UG.stair.z0-4.4,exitSouth=()=>UG.stair.z0+5.4;
const stairHeight=z=>-LEVEL+LEVEL*THREE.MathUtils.clamp((UG.stair.flightEnd-z)/(UG.stair.flightEnd-UG.stair.z0),0,1);
const inRect=(x,z,r,m=0)=>x>=r.x0+m&&x<=r.x1-m&&z>=r.z0+m&&z<=r.z1-m;
function basementWalkable(x,z,r=.33,planning=false){
 if(Math.abs(x-iKnowIsland.x)<iKnowIsland.w/2+r&&Math.abs(z-iKnowIsland.z)<iKnowIsland.d/2+r)return false;
 if(!planning&&(ugDoorBlocks(x,z,r)||((x>7.00&&x<7.57)&&Math.abs(z-LIFT.z)<1.17&&liftDoorTime<.72)))return false;
 const a=UG.main,b=UG.extra,c=UG.theatre,d=UG.stair;
 if(inRect(x,z,a,r)||inRect(x,z,b,r)||inRect(x,z,c,r)||inRect(x,z,d,r))return true;
 if(x>6.70&&x<10.1&&z>3.43&&z<5.96)return true;
 if(Math.abs(x+12)<r+.15&&z>-2.1+r&&z<2.1-r)return true;
 if(Math.abs(z+7)<r+.15&&x>-4.7+r&&x<.7-r)return true;
 if(Math.abs(z+8.5)<r+.15&&x>d.x0+r&&x<d.x1-r)return true;
 if(z>=d.z0-.55&&z<d.z0+r&&x>d.x0+r&&x<d.x1-r)return true;
 return false;
}
function escapeGroundZone(x,z){const d=UG.stair;return x>d.x0-.48&&x<d.x1+.48&&z>exitNorth()-.45&&z<exitSouth()+.45}
function escapeGroundWalkable(x,z,r){
 const d=UG.stair;
 if(z<exitNorth()-r-.12)return true;
 if(x<d.x0+r||x>d.x1-r)return false;
 if(ugDoorBlocks(x,z,r))return false;
 return z<=d.z0+.25||escapeActive;
}
// Each double door has a frame and paired hinged leaves. Only nearby doors open.
function makeUgDoor(parent,{x,z,y,width,height,rot=0,floor=-1,top=false,doorMat,frameMat,barMat}){
 const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=rot;parent.add(g);
 const add=(p,w,h,d,X,Y,Z,m)=>box(w,h,d,X,Y,Z,m,{parent:p,shadow:false});
 // A solid casing overlaps each cut wall opening, with separate leaf stops.
 const frameDepth=.70,outerWidth=width+.16,headerTop=height+.075,rim=.10,innerHalf=width/2-rim,headBottom=height-rim,leafH=headBottom-.045,leafW=innerHalf-.018,leaves=[];
 // Continuous extruded U-profiles replace the overlapping jamb/header boxes.
 // This removes their coincident faces at both upper corners.
 const uProfile=(outer,top,inside,bottom,depth,centreZ,mat)=>{
  const shape=new THREE.Shape();shape.moveTo(-outer,0);shape.lineTo(-outer,top);shape.lineTo(outer,top);shape.lineTo(outer,0);shape.lineTo(inside,0);shape.lineTo(inside,bottom);shape.lineTo(-inside,bottom);shape.lineTo(-inside,0);shape.closePath();
  const geo=new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:false,steps:1,curveSegments:1});geo.translate(0,0,centreZ-depth/2);
  const m=new THREE.Mesh(geo,mat);m.castShadow=false;m.receiveShadow=true;g.add(m);return m;
 };
 const casingMat=frameMat.clone();
 uProfile(outerWidth/2,headerTop,innerHalf,headBottom,frameDepth,0,casingMat);
 const stopMat=frameMat.clone();stopMat.polygonOffset=true;stopMat.polygonOffsetFactor=-1;stopMat.polygonOffsetUnits=-1;
 uProfile(innerHalf+.013,headBottom+.015,innerHalf-.046,headBottom-.054,.066,.116,stopMat);
 for(const sign of [-1,1]){
  const pivot=new THREE.Group();pivot.position.set(sign*(innerHalf-.006),0,0);g.add(pivot);
  add(pivot,leafW,leafH,.088,-sign*leafW/2,leafH/2+.028,0,doorMat);
  if(sign===-1)add(pivot,.080,leafH-.012,.032,leafW+.010,leafH/2+.028,.056,doorMat);
  for(const side of [-1,1])add(pivot,leafW*.66,.075,.085,-sign*leafW/2,1.08,side*.082,barMat);
  for(const Y of [.35,leafH-.35]){const hinge=new THREE.Mesh(new THREE.CylinderGeometry(.047,.047,.20,10),casingMat);hinge.position.set(0,Y,.014);pivot.add(hinge);}
  leaves.push({pivot,sign});
 }
 add(g,width-2*rim-.014,.022,.36,0,.011,.025,casingMat);
 const door={x,z,y,width,rot,floor,top,leaves,open:0,group:g,headerTop,frameDepth};ugDoors.push(door);return door;
}
function mountUgDoorSign(door,lines,side,width=2.8,dark=false,indicator=null,h=.55){
 if(!dark){/* Centre the lettering above the casing, never over the adjacent paintings. */steelRoomSign(lines[0],0,door.headerTop+.42,side*.12,side===1?0:Math.PI,Math.min(width,2.4),door.group);return}
 const z=side*(door.frameDepth/2+.016),y=door.headerTop+h/2-.012;
 const back=new THREE.MeshBasicMaterial({color:dark?0x242529:0xe9e5d9,toneMapped:false});
 box(width,h,.072,0,y,z,back,{parent:door.group,shadow:false});
 const text=new THREE.MeshBasicMaterial({map:textTexture(lines,1024,256,{dark}),transparent:true,depthWrite:false,toneMapped:false});
 makePlane(width-.10,h-.06,text,0,y,z+side*.043,side===1?0:Math.PI,door.group);
 if(indicator)box(.60,.065,.035,0,door.headerTop-.055,side*(door.frameDepth/2+.025),indicator,{parent:door.group,shadow:false});
}
function ugDoorActive(d){return d.floor===level||(d.top&&level===-1&&escapeActive)}
function ugDoorBlocks(x,z,r){
 for(const d of ugDoors){if(!ugDoorActive(d)||d.open>=.78)continue;
  const dx=x-d.x,dz=z-d.z,c=Math.cos(d.rot),s=Math.sin(d.rot),u=c*dx-s*dz,v=s*dx+c*dz;
  if(Math.abs(u)<d.width/2+r&&Math.abs(v)<r+.08)return true;
 }return false;
}
function updateUgDoors(dt){
 const p=camera.position;
 for(const d of ugDoors){const want=ugDoorActive(d)&&Math.abs(p.y-d.y-1.68)<3.1&&Math.hypot(p.x-d.x,p.z-d.z)<2.9&&!liftTravel;
  d.open=THREE.MathUtils.clamp(d.open+(want?1:-1)*dt*4.8,0,1);
  const smooth=d.open*d.open*(3-2*d.open);
  for(const {pivot,sign} of d.leaves)pivot.rotation.y=-sign*Math.PI*.49*smooth;
 }
}
function updateEscapeElevation(x,z){
 const d=UG.stair,inside=x>d.x0+.25&&x<d.x1-.25;
 if(level===0&&inside&&z>d.z0&&z<d.z0+.26){level=-1;escapeActive=true}
 if(level!==-1)return;
 if(inside&&z<=d.z1&&z>=d.z0-.6){
  escapeActive=true;camera.position.y=stairHeight(z)+1.68;
  if(z<=d.z0){level=0;escapeActive=false;camera.position.y=1.68}
 }else{escapeActive=false;camera.position.y=-LEVEL+1.68}
}
function basementRoom(x,z){if(escapeActive||inRect(x,z,UG.stair))return 'escape';if(x<-12)return 'theatre';if(z<-7)return 'extra';return 'underground'}
// Amanda's galleries: hand-trowelled plaster and polished marble with a
// single, adaptive, low-resolution planar reflection. No mirror passes elsewhere.
let ugMarbleReflection=null;
const ugFloorLightUniform={value:.25};
function amandaFinishTexture(path,color=true){
 const t=textureLoader.load(path,t=>{if(mobileVisitor||lowRes)limitSceneTexture(t,mobileVisitor?512:1024);renderer.shadowMap.needsUpdate=true;ugMarbleReflection?.invalidate()});
 if(color)t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.MirroredRepeatWrapping;
 t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t;
}
function makeBasementMarbleReflection(y){
 const rt=new THREE.WebGLRenderTarget(384,240,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:true});
 const matrix=new THREE.Matrix4(),mirror=new THREE.PerspectiveCamera(),normal=new THREE.Vector3(0,1,0),point=new THREE.Vector3(0,y,0);
 const plane=new THREE.Plane(),clip=new THREE.Vector4(),q=new THREE.Vector4(),direction=new THREE.Vector3(),up=new THREE.Vector3(),target=new THREE.Vector3(),frustum=new THREE.Frustum(),viewProj=new THREE.Matrix4();
 const uniforms={uMarbleReflection:{value:rt.texture},uMarbleMatrix:{value:matrix},uMarbleReady:{value:0},uMarbleTexel:{value:new THREE.Vector2(1/384,1/240)},uGalleryFloorLight:ugFloorLightUniform};
 const floors=[];let dirty=true,last=-1,lastAspect=0,lastResize=-Infinity,renderCost=0,frameAverage=16.7,resolution=1440,failed=false;
 const invalidate=()=>{dirty=true};
 const sampleFrame=ms=>{if(ms>0&&ms<150)frameAverage=frameAverage*.94+ms*.06};
 const refresh=(viewCamera,force=false,budget=false)=>{
  if(failed||!floors.length||viewCamera.position.y<y+.2||viewCamera.position.y>y+5.9)return;
  viewCamera.updateMatrixWorld(true);frustum.setFromProjectionMatrix(viewProj.multiplyMatrices(viewCamera.projectionMatrix,viewCamera.matrixWorldInverse));
  if(!force&&!floors.some(f=>f.visible&&frustum.intersectsObject(f)))return;
  const now=performance.now(),aspect=viewCamera.aspect||1,reduced=lowRes||mobileVisitor;
  // Refresh from the current camera on EVERY visible main-scene frame.
  // Resolution may adapt on slow devices, but never throttle the cadence.
  if(now-lastResize>1800||lastAspect!==aspect||last===-1||dirty){
   const nativeLong=Math.max(renderer.domElement?.width||1440,renderer.domElement?.height||900);
   const desired=budget?(reduced?384:768):reduced?512:frameAverage>38||renderCost>20?768:frameAverage>26||renderCost>12?1024:1440;
   resolution=Math.min(desired,Math.max(reduced?384:768,nativeLong));
   const w=aspect>=1?resolution:Math.max(192,Math.round(resolution*aspect)),h=aspect>=1?Math.max(192,Math.round(resolution/aspect)):resolution;
   if(rt.width!==w||rt.height!==h){rt.setSize(w,h);uniforms.uMarbleTexel.value.set(1/w,1/h);uniforms.uMarbleReady.value=0}lastAspect=aspect;lastResize=now;
  }
  mirror.position.copy(viewCamera.position);mirror.position.y=2*y-viewCamera.position.y;
  viewCamera.getWorldDirection(direction);direction.reflect(normal);
  up.set(0,1,0).applyQuaternion(viewCamera.quaternion).reflect(normal);mirror.up.copy(up);
  target.copy(mirror.position).add(direction);mirror.lookAt(target);mirror.updateMatrixWorld(true);
  mirror.far=viewCamera.far;mirror.near=viewCamera.near;mirror.projectionMatrix.copy(viewCamera.projectionMatrix);mirror.layers.set(3);
  matrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(mirror.projectionMatrix).multiply(mirror.matrixWorldInverse);
  plane.setFromNormalAndCoplanarPoint(normal,point).applyMatrix4(mirror.matrixWorldInverse);
  clip.set(plane.normal.x,plane.normal.y,plane.normal.z,plane.constant);const p=mirror.projectionMatrix.elements;
  q.set((Math.sign(clip.x)+p[8])/p[0],(Math.sign(clip.y)+p[9])/p[5],-1.,(1.+p[10])/p[14]);
  const denom=clip.dot(q);if(Math.abs(denom)<.00001)return;
  clip.multiplyScalar(2./denom);p[2]=clip.x;p[6]=clip.y;p[10]=clip.z+1.-.002;p[14]=clip.w;
  mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert();
  const prior=renderer.getRenderTarget(),shadow=renderer.shadowMap.autoUpdate,shadowDirty=renderer.shadowMap.needsUpdate,xr=renderer.xr.enabled;
  const visibility=floors.map(f=>f.visible),t0=performance.now();
  floors.forEach(f=>f.visible=false);renderer.xr.enabled=false;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=false;
  try{
   renderer.setRenderTarget(rt);renderer.state.buffers.depth.setMask(true);renderer.clear();renderer.render(scene,mirror);
   uniforms.uMarbleReady.value=1;last=now;dirty=false;
  }catch(error){failed=true;uniforms.uMarbleReady.value=0;console.warn('Gallery marble reflection unavailable',error)}
  finally{renderer.setRenderTarget(prior);renderer.xr.enabled=xr;renderer.shadowMap.autoUpdate=shadow;renderer.shadowMap.needsUpdate=shadowDirty;floors.forEach((f,i)=>f.visible=visibility[i]);renderCost=renderCost*.7+(performance.now()-t0)*.3}
 };
 return {uniforms,floors,refresh,invalidate,sampleFrame,rt};
}
function basementGalleryFinishes(y,H){
 const plasterMap=amandaFinishTexture('assets/images/gallery-materials/amanda-plaster-v38.webp');
 const marbleMap=amandaFinishTexture(textureV1+'concrete.webp');
 const plaster=material(0xffffff,.91,0,{map:plasterMap,bumpMap:plasterMap,bumpScale:.035,envMapIntensity:.12,fog:false});
 const polished=new THREE.MeshPhysicalMaterial({color:0xffffff,map:marbleMap,...(mobileVisitor?{emissive:0xffffff,emissiveMap:marbleMap,emissiveIntensity:.12}:{}),roughness:.37,metalness:.015,clearcoat:.28,clearcoatRoughness:.34,envMapIntensity:.25,fog:false});
 ugFloorLightUniform.value=buildingLightLevel;ugMarbleReflection=makeBasementMarbleReflection(y);
 polished.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,ugMarbleReflection.uniforms);
  shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vMarbleWorld;').replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvMarbleWorld=(modelMatrix*vec4(transformed,1.0)).xyz;');
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vMarbleWorld; uniform sampler2D uMarbleReflection; uniform mat4 uMarbleMatrix; uniform float uMarbleReady; uniform vec2 uMarbleTexel;').replace('#include <opaque_fragment>',`
   vec4 reflectedCoord=uMarbleMatrix*vec4(vMarbleWorld,1.0);
   vec2 reflectedUV=reflectedCoord.xy/max(reflectedCoord.w,.001);
   float inBounds=smoothstep(.0,.015,reflectedUV.x)*smoothstep(.0,.015,1.-reflectedUV.x)*smoothstep(.0,.015,reflectedUV.y)*smoothstep(.0,.015,1.-reflectedUV.y)*step(.001,reflectedCoord.w);
   vec2 ruv=clamp(reflectedUV,vec2(.003),vec2(.997)),d=uMarbleTexel*1.9;
   vec3 reflected=texture2D(uMarbleReflection,ruv).rgb*.50;
   reflected+=.125*(texture2D(uMarbleReflection,ruv+vec2(d.x,0.)).rgb+texture2D(uMarbleReflection,ruv-vec2(d.x,0.)).rgb+texture2D(uMarbleReflection,ruv+vec2(0.,d.y)).rgb+texture2D(uMarbleReflection,ruv-vec2(0.,d.y)).rgb);
   vec3 floorEye=normalize(cameraPosition-vMarbleWorld);
   // Satin polished marble: retain its stone character, not a second mirror image.
   float fresnel=.028+.12*pow(1.-clamp(floorEye.y,0.,1.),2.7);
   outgoingLight=mix(outgoingLight,reflected,fresnel*inBounds*uMarbleReady);
   #include <opaque_fragment>
  `);
 };
 polished.customProgramCacheKey=()=> 'elsewhere-satin-marble-planar-reflection-v40';
 return {plaster,polished};
}
function basementFinishUV(mesh,axis,scale){
 const p=mesh.geometry.attributes.position,uv=mesh.geometry.attributes.uv;
 for(let i=0;i<uv.count;i++){
  const x=p.getX(i)+mesh.position.x,y=p.getY(i)+mesh.position.y,z=p.getZ(i)+mesh.position.z;
  uv.setXY(i,axis==='x'?z*scale:x*scale,axis==='floor'?z*scale:y*scale);
 }uv.needsUpdate=true;
}
function buildAmandaBioSign(parent,y){
 const w=4.4,h=2.25,g=new THREE.Group();g.name='Amanda Frank · '+amandaSeries;g.position.set(-8.55,y+2.55,8.94);g.rotation.y=Math.PI;parent.add(g);
 const canvas=document.createElement('canvas');canvas.width=1920;canvas.height=982;const ctx=canvas.getContext('2d');ctx.fillStyle='#10100f';ctx.fillRect(0,0,1920,982);ctx.textBaseline='top';ctx.textAlign='left';
 const left=104,right=1816;
 ctx.fillStyle='#d8bd83';ctx.font='400 122px Georgia';ctx.fillText('Amanda Frank',left,58);
 ctx.font='400 100px Georgia';ctx.fillText(amandaSeries,left,205);
 ctx.fillStyle='#8c754b';ctx.fillRect(left,350,right-left,3);
 ctx.fillStyle='#d8bd83';let size=59,lines=[],leading=75;do{ctx.font='400 '+size+'px Arial';lines=[];let line='';for(const word of amandaBiography.split(/\s+/)){const next=line?line+' '+word:word;if(line&&ctx.measureText(next).width>right-left){lines.push(line);line=word}else line=next}if(line)lines.push(line);leading=size*1.25;if(lines.length*leading<=535||size<=38)break;size-=2}while(true);let yy=394;for(const l of lines){ctx.fillText(l,left,yy);yy+=leading}
 const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
 const sign=makePlane(w,h,new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,toneMapped:false}),0,0,.012,0,g);sign.userData.amandaBio=true;sign.userData.bakeFlat=true;targets.push(sign);
}
function buildUnderground(){
 const root=new THREE.Group(),y=-LEVEL,H=5.7;
 const mat=(c)=>material(c,.91,0,{envMapIntensity:0,fog:false});
 const pale=concreteClone(wall);pale.envMapIntensity=0;pale.roughness=.94;pale.fog=false;
 const {plaster,polished:floorMat}=basementGalleryFinishes(y,H),roof=mat(0xd0cec6),black=mat(0x171719),blackFloor=mat(0x2a292c),acoustic=mat(0x252528),rig=mat(0x343338),steel=mat(0x41494b);
 const add=(parent,w,h,d,x,Y,z,m)=>box(w,h,d,x,Y,z,m,{parent,shadow:false});

 function roomShell(key,R,m,f,c,open={}){
  const g=new THREE.Group();root.add(g);ugRooms[key]=g;const w=R.x1-R.x0,d=R.z1-R.z0,cx=(R.x0+R.x1)/2,cz=(R.z0+R.z1)/2;
  const floorMesh=add(g,w,.16,d,cx,y-.08,cz,f);if(f===floorMat)basementFinishUV(floorMesh,'floor',.105);if(f===floorMat)ugMarbleReflection.floors.push(floorMesh);add(g,w,.20,d,cx,y+H+.10,cz,c);
  function wallSide(axis,pos,lo,hi,gap){
   const emit=(a,b,Y,h)=>{if(b-a<.001)return;const mesh=axis==='x'?add(g,.16,h,b-a,pos,Y,(a+b)/2,m):add(g,b-a,h,.16,(a+b)/2,Y,pos,m);if(m===plaster)basementFinishUV(mesh,axis,.22);targets.push(mesh)};
   if(!gap){emit(lo,hi,y+H/2,H);return}
   emit(lo,gap[0],y+H/2,H);emit(gap[1],hi,y+H/2,H);emit(gap[0],gap[1],y+(H+3.4)/2,H-3.4);
  }
  // One partition per shared boundary. The former second skins extended into the exhibition and hid four artworks.
  wallSide('x',R.x0-.08,R.z0,R.z1,open.west);if(key!=='theatre')wallSide('x',R.x1+.08,R.z0,R.z1,open.east);
  // Finish theatre walls behind the single shared plaster skin. Their end cap must not be coplanar with, or break through, the gallery-facing wall.
  const endX=key==='theatre'?R.x1-.18:R.x1;
  wallSide('z',R.z0-.08,R.x0,endX,open.north);if(key!=='extra')wallSide('z',R.z1+.08,R.x0,endX,open.south);
  return g;
 }
 const main=roomShell('underground',UG.main,plaster,floorMat,roof,{east:[3.35,6.05],west:[-2.1,2.1],north:[-4.7,.7]});
 const iWall=material(0x302d32,.72,0,{envMapIntensity:.04,fog:false}),iFloor=material(0x242429,.86,0,{envMapIntensity:0,fog:false}),iCeiling=material(0x242329,.78,0,{envMapIntensity:.02,fog:false});
 const extra=roomShell('extra',UG.extra,iWall,iFloor,iCeiling,{south:[-4.7,.7]});
 // The shared entry partition has a dark finish only on the I KNOW YOU side.
 for(const [a,b] of [[UG.extra.x0,-4.7],[.7,UG.extra.x1]])add(extra,b-a,H,.045,(a+b)/2,y+H/2,-7.183,iWall);
 add(extra,5.4,H-3.4,.045,-2,y+(H+3.4)/2,-7.183,iWall);
 const theatre=roomShell('theatre',UG.theatre,black,blackFloor,black,{east:[-2.1,2.1],north:[UG.stair.x0,UG.stair.x1]});
 const strip=new THREE.MeshBasicMaterial({color:0xf5ebd6,toneMapped:false});
 // Dark lining on the theatre-facing side of the shared exhibition wall.
 for(const [a,b] of [[-8.5,-2.1],[2.1,9]])add(theatre,.055,H,b-a,-12.20,y+H/2,(a+b)/2,black);
 add(theatre,.055,H-3.4,4.2,-12.20,y+(H+3.4)/2,0,black);
 // Full-height framed doors, closed until approached.
 const theatreExit=makeUgDoor(root,{x:-12.08,z:0,y,width:4.2,height:3.4,rot:Math.PI/2,doorMat:black,frameMat:rig,barMat:steel});
 const extraExit=makeUgDoor(root,{x:-2,z:-7.08,y,width:5.4,height:3.4,doorMat:iWall,frameMat:rig,barMat:steel});
 for(const [g,R] of [[main,UG.main]]){
  for(let x=R.x0+2.6;x<R.x1-1;x+=4.5)add(g,.16,.035,R.z1-R.z0-1.6,x,y+H-.02,(R.z0+R.z1)/2,strip);
 }
 mountUgDoorSign(theatreExit,['THEATRE','LIVE SPACE'],1);
 mountUgDoorSign(extraExit,['I KNOW YOU','AMANDA FRANK'],1,2.4,true);
 mountUgDoorSign(extraExit,['AMANDA FRANK','THEATRE · ELEVATOR'],-1);
 // Amanda Frank's eight works are mounted within the main basement room, clear of the portal, lift and technical door openings.
 const amandaSlots=[[-9.75,-6.94,0],[-6.50,-6.94,0],[2.45,-6.94,0],[5.65,-6.94,0],[-.95,8.94,Math.PI],[4.25,8.94,Math.PI]];
 amandaSlots.forEach(([x,z,r],i)=>artFrame(lindeArt[i],x,z,r,y,main));
 buildAmandaBioSign(main,y);
 passAmandaAliens(extra,y,iWall);
 // Locked technical door: flat steel leaf in an uninterrupted collision wall.
 const techDoor=add(main,2.1,2.65,.10,-4,y+1.325,8.91,steel);techDoor.name='Locked technical room door';
 const warning=document.createElement('canvas');warning.width=512;warning.height=320;const ctx=warning.getContext('2d');ctx.fillStyle='#f8c943';ctx.fillRect(0,0,512,320);ctx.fillStyle='#161616';ctx.font='bold 92px Arial';ctx.textAlign='center';ctx.fillText('⚠',256,100);ctx.font='bold 55px Arial';ctx.fillText('DANGER',256,180);ctx.font='bold 26px Arial';ctx.fillText('TECHNICAL ROOM',256,236);ctx.fillText('NO ACCESS',256,276);const wt=new THREE.CanvasTexture(warning);wt.colorSpace=THREE.SRGBColorSpace;
 makePlane(.94,.59,new THREE.MeshBasicMaterial({map:wt,toneMapped:false}),-4,y+1.82,8.85,Math.PI,main).userData.bakeFlat=true;techDoor.userData.bakeReceiver=true;
 // Handle-free, surface-mounted keypad. Trim the photographic white border
 // in UV space and match the rounded steel face with a low-poly silhouette.
 const kw=.185,kh=.36,kr=.014,kx=kw/2,ky=kh/2;
 const ks=new THREE.Shape();ks.moveTo(-kx+kr,-ky);ks.lineTo(kx-kr,-ky);ks.quadraticCurveTo(kx,-ky,kx,-ky+kr);ks.lineTo(kx,ky-kr);ks.quadraticCurveTo(kx,ky,kx-kr,ky);ks.lineTo(-kx+kr,ky);ks.quadraticCurveTo(-kx,ky,-kx,ky-kr);ks.lineTo(-kx,-ky+kr);ks.quadraticCurveTo(-kx,-ky,-kx+kr,-ky);
 const kg=new THREE.ShapeGeometry(ks,5),ku=kg.attributes.uv,kpPos=kg.attributes.position;for(let i=0;i<ku.count;i++)ku.setXY(i,kpPos.getX(i)/kw+.5,kpPos.getY(i)/kh+.5);
 const kt=passMap('tech-room-keypad.webp');kt.offset.set(29/432,16/768);kt.repeat.set(374/432,735/768);
 add(techDoor,kw-.012,kh-.012,.018,.76,.21,-.059,rig);
 const kp=new THREE.Mesh(kg,new THREE.MeshBasicMaterial({map:kt,toneMapped:false}));kp.position.set(.76,.21,-.069);kp.rotation.y=Math.PI;techDoor.add(kp);kp.name='Locked tech room keypad';kp.userData.techKeypad=true;targets.push(kp);
 // Theatre acoustic treatment and the original style of ceiling-mounted PAR cans.
 for(const z of [-8.39,8.89])for(let x=-30;x<-13;x+=3.1)add(theatre,2.8,3.85,.055,x,y+2.62,z,acoustic);
 for(let z=-6.5;z<8;z+=3.2)add(theatre,.055,3.85,2.7,-38.39,y+2.62,z,acoustic);
 const bodyGeo=new THREE.CylinderGeometry(.13,.21,.38,12),lensGeo=new THREE.CylinderGeometry(.174,.174,.025,12),down=new THREE.Vector3(0,-1,0),colors=[0xffae6b,0x718cff,0xe68ecf,0x70d7cf];
 for(let k=0;k<3;k++){
  const x=-34+k*8,barY=y+H-.48;add(theatre,.115,.115,14.4,x,barY,.1,rig);
  for(let q=0;q<4;q++){const z=-5.85+q*3.90,fixture=new THREE.Group();fixture.position.set(x,barY-.33,z);fixture.quaternion.setFromUnitVectors(down,new THREE.Vector3((k===0?2.45:k===2?-2.45:0),y+.04-fixture.position.y,-z*.43).normalize());theatre.add(fixture);fixture.add(new THREE.Mesh(bodyGeo,rig));const lm=new THREE.MeshBasicMaterial({color:0xffe6bf,toneMapped:false}),lens=new THREE.Mesh(lensGeo,lm);lens.position.y=-.203;fixture.add(lens);const color=colors[(k+q)%4];ugTheatreLenses.push({mat:lm,color});
   if((k+q)%2===0){const lamp=new THREE.SpotLight(0xffe8ce,235,13,Math.PI/4.5,.68,2);lamp.position.set(x,barY-.47,z);lamp.target.position.set(x+(k===0?2.45:k===2?-2.45:0),y+.025,z*.57);theatre.add(lamp,lamp.target);ugTheatreLights.push({light:lamp,color})}
  }
 }
 ugFill=new THREE.HemisphereLight(0xe9edff,0xa4a09a,1.45);root.add(ugFill);
 ugTheatreFill=new THREE.HemisphereLight(0xd6d9e8,0x49454c,.8);theatre.add(ugTheatreFill);
 mountUgDoorSign(theatreExit,['EXIT','AMANDA FRANK · ELEVATOR'],-1,2.8,true);
 // The escape is a long level passage followed by a steeper flight.
 const d=UG.stair,st=new THREE.Group();root.add(st);ugRooms.escape=st;
 const count=42,run=(d.flightEnd-d.z0)/count,rise=LEVEL/count,cx=(d.x0+d.x1)/2,sw=d.x1-d.x0;
 const green=new THREE.MeshBasicMaterial({color:0x9ed6af,toneMapped:false});
 const escapeDoor=makeUgDoor(root,{x:cx,z:d.z1-.08,y,width:sw,height:3.4,doorMat:black,frameMat:rig,barMat:steel});
 mountUgDoorSign(escapeDoor,['FIRE EXIT','↑ STAIRS'],1,2.4,true,green);
 const corridorLength=d.z1-d.flightEnd,cz=(d.z1+d.flightEnd)/2;
 add(st,sw,.18,corridorLength,cx,y-.09,cz,steel);
 add(st,sw,.18,corridorLength,cx,y+3.49,cz,roof);
 for(const x of [d.x0-.10,d.x1+.10])add(st,.20,3.4,corridorLength,x,y+1.7,cz,pale);
 for(let i=0;i<count;i++){const top=y+rise*(i+1),z=d.flightEnd-(i+.5)*run;add(st,sw,.18,run+.008,cx,top-.09,z,steel);add(st,sw,rise,.028,cx,top-rise/2,z+run/2,steel)}
 const flight=(d.flightEnd-d.z0),slope=Math.atan2(LEVEL,flight),length=Math.hypot(flight,LEVEL),mid=(d.flightEnd+d.z0)/2;
 const cap=add(st,sw+.20,.20,length,cx,y/2+3.49,mid,roof);cap.rotation.x=slope;
 // Sloped enclosing walls; exact floor/ceiling heights at both ends.
 const side=concreteClone(pale);side.side=THREE.DoubleSide;
 for(const sign of [-1,1]){
  const inner=sign<0?d.x0:d.x1,outer=inner+sign*.24;
  const z0=d.z0-.04,z1=d.flightEnd+.04,ring=[[y-.18,z1],[-.18,z0],[3.58,z0],[y+3.58,z1]],v=[],idx=[];
  for(const x of [inner,outer])for(const [Y,Z] of ring)v.push(x,Y,Z);
  idx.push(0,1,2,0,2,3,4,6,5,4,7,6);for(let i=0;i<4;i++){const j=(i+1)%4;idx.push(i,j,i+4,j,j+4,i+4);}
  const m=surface(v,idx,side,null,false,st);m.name='Solid grass-proof fire stair wall';
 }
 for(let z=d.z1-2;z>d.flightEnd;z-=4)add(st,.07,.15,.65,d.x0+.06,y+2.55,z,strip);
 for(let z=d.flightEnd-1;z>d.z0;z-=1.9)add(st,.07,.15,.65,d.x0+.06,stairHeight(z)+2.35,z,strip);
 root.traverse(o=>o.layers.set(3));setUgLighting(ugMode);return root;
}
function buildExitPavilion(){
 const d=UG.stair,cx=(d.x0+d.x1)/2,w=d.x1-d.x0,g=new THREE.Group();g.name='Ground fire escape pavilion';scene.add(g);exitBuilding=g;
 const concrete=concreteClone(archStone),trim=material(0xffffff,.88,0,{map:surfaceMap('lift-steel',()=>metal.map),envMapIntensity:0}),leaf=material(0x24292a,.9,0,{envMapIntensity:0}),light=new THREE.MeshBasicMaterial({color:0x9ed6af,toneMapped:false});
 const add=(W,H,D,x,y,z,m)=>box(W,H,D,x,y,z,m,{parent:g,shadow:false});
 const lo=exitNorth(),hi=exitSouth(),length=hi-lo,mid=(lo+hi)/2,H=3.65;
 for(const x of [d.x0-.12,d.x1+.12]){const side=add(.24,H+.22,length+.24,x,(H-.22)/2,mid,exteriorFinish('east-west'));side.name='Fire escape continuous granite side';}
 weatherBox(add(w+.48,.24,length+.24,cx,H+.12,mid,concrete),{0:'trim',1:'trim',2:'trim',4:'trim',5:'trim'});
 weatherBox(add(w,H+.22,.24,cx,(H-.22)/2,hi,concrete),{4:'south'}); // between the side walls, not overlapping their faces
 // Landing and opaque inner door at the top of the stairs conceal the shaft.
 add(w,.15,d.z0-lo,cx,-.055,(d.z0+lo)/2,trim); // lift the landing finish 2 cm above the garden ground
 for(const z of [lo,d.z0]){
  const header=add(w,H-3.3,.24,cx,(H+3.3)/2,z,concrete);if(z===lo)weatherBox(header,{5:'north'});
  const door=makeUgDoor(g,{x:cx,z,y:0,width:w,height:3.3,floor:0,top:z===d.z0,doorMat:leaf,frameMat:trim,barMat:light});
  mountUgDoorSign(door,z===lo?['FIRE EXIT','THEATRE']:['FIRE EXIT','GARDEN'],z===lo?-1:1,1.7,true,z===d.z0?light:null,.27);
 }

 g.traverse(o=>o.layers.enable(3));
}
let undergroundAssetsReady=false,undergroundAssetsPromise=null;
function ensureUnderground(){
 if(!undergroundRoot){
  const previous=textureLoader,manager=new THREE.LoadingManager();if(!started)monitorStartupManager(manager,'basement-preparation');
  undergroundAssetsPromise=new Promise(resolve=>{manager.onLoad=()=>{try{if(mobileVisitor)bakeMobileSurfaces(undergroundRoot);}catch(e){console.warn('Basement atlas fallback',e);}undergroundAssetsReady=true;resolve();};});
  manager.itemStart('basement-preparation');textureLoader=new THREE.TextureLoader(manager);
  try{undergroundRoot=buildUnderground();v9TheatrePanels();registerLightingMaterials(undergroundRoot);residencyPrepare(performance.now(),undergroundRoot);lastLibraryLighting=-1;}
  finally{textureLoader=previous;manager.itemEnd('basement-preparation');}
 }
 if(undergroundRoot.parent!==scene)scene.add(undergroundRoot);
}
function warmUndergroundInBackground(){
 if(undergroundRoot||!started)return;
 try{ensureUnderground();scene.remove(undergroundRoot);ugBuildPrimed=true;}catch(e){console.warn('Basement background preparation unavailable',e);}
}
function updateUnderground(){
 const p=camera.position,nearExit=level===0&&escapeGroundZone(p.x,p.z)&&p.x>UG.stair.x0+.25&&p.x<UG.stair.x1-.25&&p.z>=UG.stair.z0-2.9&&p.z<=UG.stair.z0+.25,needed=nearExit||level===-1||!!(liftTravel&&(liftTravel.from===-1||liftTravel.to===-1));
 if(needed&&!undergroundRoot&&!ugBuildPrimed){ugBuildPrimed=true;markRenderBusy(450);return {pending:true,nearExit,needed};}
 if(needed){ensureUnderground();const r=nearExit?'escape':basementRoom(p.x,p.z);const connected=level===-1||!!liftTravel;
  ugRooms.underground.visible=connected;ugRooms.extra.visible=connected&&(r==='extra'||(r==='underground'&&Math.hypot(p.x+2,p.z+7)<8)||ugDoors.some(d=>Math.abs(d.z+7.08)<.2&&d.open>.015));ugRooms.theatre.visible=connected||(r==='escape'&&p.z>UG.stair.z1-6);// Preload the fire escape corridor before the theatre entrance opens; the shared door itself always persists.
  const approachingTheatre=r==='underground'&&Math.hypot(p.x+12.08,p.z)<6.0;
  if(leanGalleryLighting){
   const theatreLit=r==='theatre'||approachingTheatre||ugDoors.some(d=>Math.abs(d.x+12.08)<.2&&d.open>.015);
   for(const {light} of ugTheatreLights)light.visible=theatreLit&&ugMode!=='blackout'&&buildingLightLevel>.001;
  }
  const iKnowLit=r==='extra'||(r==='underground'&&p.z<-4&&p.x>-7&&p.x<3);
  for(const {light,power} of iKnowSpots){light.visible=iKnowLit&&buildingLightLevel>.001;light.intensity=power*buildingLightLevel;}
  ugRooms.escape.visible=connected||r==='escape'||nearExit||r==='theatre'||approachingTheatre;ugFill.visible=liftVisibleFloor()===-1||nearExit;ugFill.intensity=(r==='theatre'?(ugMode==='blackout'?.035:ugMode==='show'?.30:.85):r==='extra'?.52:1.45)*buildingLightLevel;}
 else if(undergroundRoot?.parent===scene)scene.remove(undergroundRoot);
 const control=$('theatre-controls');if(control){const hide=!(level===-1&&basementRoom(p.x,p.z)==='theatre'&&!liftTravel);if(control.hidden!==hide)control.hidden=hide;}
 // Glazed cabin doors must retain the departing floor until the entire
 // cabin opening has passed below it, not just until the floor level changes.
 // The live scene changes between ground and basement layers only while the
 // cabin is enclosed in the opaque section of the shaft.
 return {below:liftVisibleFloor()===-1,nearExit,needed};
}
function setUgLighting(mode){
 ugMode=['house','show','blackout'].includes(mode)?mode:'house';const show=ugMode==='show',dark=ugMode==='blackout';v9SyncTheatrePanels();
 if(ugTheatreFill)ugTheatreFill.intensity=(dark?.025:show?.20:1.62)*buildingLightLevel;
 if(ugFill&&level===-1&&basementRoom(camera.position.x,camera.position.z)==='theatre')ugFill.intensity=(dark?.035:show?.30:.85)*buildingLightLevel;
 
 for(const {light,color} of ugTheatreLights){light.color.set(show?color:0xffe8ce);light.intensity=(dark?0:show?185:235)*buildingLightLevel;light.visible=!dark&&buildingLightLevel>.001}
 for(const {mat,color} of ugTheatreLenses)mat.color.set(show?color:0xffe6bf).multiplyScalar((dark?.035:.22+.78*buildingLightLevel)*buildingLightLevel)
}

function buildDome(){
 const {z,r,base}=DOME, outer=exteriorFinish('trim',THREE.FrontSide);
 // A dark passage provides a light lock between the atrium and the dome.
 floorPlane(5.6,2.85,0,.005,10.1,darkFloor);
 for(const x of [-2.7,2.7])weatherBox(box(.25,3.8,2.63,x,1.9,10.205,darkWall,{collide:true}),{[x<0?1:0]:'east-west'},THREE.FrontSide);
 weatherBox(box(5.6,.20,2.64,0,3.83,10.21,darkWall),{0:'trim',1:'trim',2:'trim'},THREE.FrontSide);archPortal(0,8.72,0,5.2,true);
 // The upper closure is now within the rear wall, not a freestanding dark frame.
 const transom=weatherBox(box(5.2,1.47,.30,0,4.565,9,darkWall,{shadow:true}),{4:'south'},THREE.FrontSide);
 const tv=transom.geometry.attributes.uv,tp=transom.geometry.attributes.position;for(let i=16;i<20;i++)tv.setXY(i,(tp.getX(i)+10)/20,(tp.getY(i)+transom.position.y)/7.55);tv.needsUpdate=true;
 const foundation=new THREE.Mesh(new THREE.CylinderGeometry(r+.01,r+.01,.36,128),outer);foundation.position.set(0,-.22,z);foundation.name='Dome foundation';foundation.receiveShadow=true;scene.add(foundation);
 const disc=new THREE.Mesh(new THREE.CircleGeometry(r,128),darkFloor);disc.rotation.x=-Math.PI/2;disc.position.set(0,.01,z);disc.receiveShadow=true;scene.add(disc);
 // The optical and outer shells share the same doorway cut-out. The original
 // entrance is recessed behind the dome wall, with no freestanding frame.
 const radius=r-.055,entryHeight=3.63;
 function domeSurface(rad,fullWall,quadrant=null){
  const gap=Math.asin(2.6/rad),doorStart=Math.PI*1.5-gap,doorEnd=Math.PI*1.5+gap;
  const azimuths=Array.from({length:81},(_,i)=>i*Math.PI*2/80);
  azimuths.push(doorStart,doorEnd);azimuths.sort((a,b)=>a-b);
  const angles=azimuths.filter((a,i)=>(i===0||Math.abs(a-azimuths[i-1])>1e-8)&&(quadrant===null||a>=quadrant*Math.PI/2-1e-8&&a<=(quadrant+1)*Math.PI/2+1e-8)),stride=angles.length;
  const cutoff=Math.acos((entryHeight-base)/rad),polar=Array.from({length:41},(_,i)=>i*Math.PI/80);
  polar.push(cutoff);polar.sort((a,b)=>a-b);
  const p=[],uv=[],indices=[];
  for(const t of polar){
   const rr=rad*Math.sin(t),yy=rad*Math.cos(t);
   for(const a of angles){p.push(rr*Math.cos(a),yy,rr*Math.sin(a));uv.push(a*rad*.55,yy*.55)}
  }
  if(fullWall)for(const a of angles){p.push(rad*Math.cos(a),-base,rad*Math.sin(a));uv.push(a*rad*.55,-base*.55)}
  const last=polar.length+(fullWall?1:0)-1;
  for(let j=0;j<last;j++)for(let i=0;i<stride-1;i++){
   const midpoint=(angles[i]+angles[i+1])/2;
   if(polar[j]>=cutoff-1e-8&&midpoint>doorStart&&midpoint<doorEnd)continue;
   const k=j*stride+i;
   if(j!==0)indices.push(k,k+1,k+stride);
   indices.push(k+1,k+stride+1,k+stride)
  }
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(p,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(indices);geo.computeVertexNormals();geo.computeBoundingSphere();return geo
 }
 const domeGranite=exteriorFinish('dome',THREE.FrontSide);
 for(const quadrant of [0,1,2,3]){
  const domeShell=new THREE.Mesh(domeSurface(r+.15,true,quadrant),domeGranite);domeShell.position.set(0,base,z);domeShell.castShadow=true;domeShell.receiveShadow=true;domeShell.name='Weathered dome quadrant '+(quadrant+1);scene.add(domeShell);normalizedSurfaceUV(domeShell);
  // Mirror alternate quadrants for continuous texture edges; the film stays on one continuous optical shell.
  if(quadrant%2){const u=domeShell.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,1-u.getX(i));u.needsUpdate=true;}
  // Analytic outward normals keep all four quadrants smooth along the seams.
  const p=domeShell.geometry.attributes.position,n=domeShell.geometry.attributes.normal,normal=new THREE.Vector3();for(let i=0;i<p.count;i++){normal.set(p.getX(i),Math.max(0,p.getY(i)),p.getZ(i)).normalize();n.setXYZ(i,normal.x,normal.y,normal.z);}n.needsUpdate=true;
 }
 const screenGeo=domeSurface(radius,true);
 // The original circular 180-degree master is remapped continuously over the
 // slightly larger angular field. Its outer edge now reaches the floor, without
 // repeating pixels, cropping the image, or mirroring it on the lower walls.
 const uniforms={uFilm:{value:null},uReady:{value:0},uClock:{value:0},uRotation:{value:0},uMaxTheta:{value:Math.atan2(radius,-base)}};
 domeMaterial=new THREE.ShaderMaterial({side:THREE.BackSide,uniforms,toneMapped:false,
  vertexShader:'varying vec3 vDome;void main(){vDome=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 vDome;uniform sampler2D uFilm;uniform float uReady;uniform float uClock;uniform float uRotation;uniform float uMaxTheta;
  void main(){vec3 n=normalize(vDome);float t=acos(clamp(n.y,-1.,1.));float a=atan(n.z,n.x)+uRotation;vec2 uv=vec2(.5)+(.5*clamp(t/uMaxTheta,0.,1.))*vec2(cos(a),sin(a));
  vec3 c=vec3(.012,.017,.025);if(uReady>.5){c=texture2D(uFilm,uv).rgb;}else{float fade=pow(max(0.,n.y),5.);c+=vec3(.022,.035,.055)*fade;}gl_FragColor=vec4(c,1.);}`});
 const screen=new THREE.Mesh(screenGeo,domeMaterial);screen.position.set(0,base,z);screen.name='floor-to-zenith projection';scene.add(screen);
 // Discreet floor wayfinding: no portal frame or large signage in the dome.
 const doorwayGap=Math.asin(2.75/(r-.22)),edge=ringArc(r-.22,r-.22,.035,0,Math.PI*1.5+doorwayGap,Math.PI*3.5-doorwayGap).map(p=>{p.z+=z;return p});tube(edge,.012,amber);
 const exitMarker=document.createElement('canvas');exitMarker.width=512;exitMarker.height=512;const ec=exitMarker.getContext('2d');
 ec.fillStyle='#e7d8af';ec.strokeStyle='#e7d8af';ec.lineWidth=18;ec.lineCap='round';ec.lineJoin='round';
 ec.beginPath();ec.moveTo(256,210);ec.lineTo(256,77);ec.moveTo(202,132);ec.lineTo(256,77);ec.lineTo(310,132);ec.stroke();
 ec.font='600 74px Arial';ec.textAlign='center';ec.fillText('EXIT',256,335);
 const exitTex=new THREE.CanvasTexture(exitMarker);exitTex.colorSpace=THREE.SRGBColorSpace;
 const marker=new THREE.Mesh(new THREE.PlaneGeometry(2.05,2.05),new THREE.MeshBasicMaterial({map:exitTex,transparent:true,opacity:.94,depthWrite:false,toneMapped:false}));marker.rotation.x=-Math.PI/2;marker.position.set(0,.026,z-r+2.35);scene.add(marker);
 
 const plaque=makePlane(4.0,1.1,new THREE.MeshBasicMaterial({map:textTexture(['The Light Machine','FULLDOME EXHIBITION'],1024,256,{dark:true}),transparent:true,depthWrite:false}),0,2.2,z+r-.18,Math.PI);plaque.userData.film=films[0];targets.push(plaque);
 // Optional first-party square video source. The original catalogue remains untouched.
 domeVideo=document.createElement('video');domeVideo.preload='metadata';domeVideo.playsInline=true;domeVideo.crossOrigin='anonymous';domeVideo.loop=true;domeVideo.volume=0;
 const setSource=cfg=>{if(!cfg||!cfg.source)return;const url=cfg.local?cfg.source:safeURL(cfg.source);if(!url)return;
  saveDomePosition(true);domeVideo.pause();domeReady=false;domeLoadError='';domeMaterial.uniforms.uReady.value=0;domeSource=url;domeHosted=!cfg.local;domePlaybackKey='elsewhere-dome-position:'+ (cfg.local?cfg.identity:url);domeLastSave=0;domeSeekPending=true;domeMaterial.uniforms.uRotation.value=Number(cfg.rotationRadians)||0;
  if(cfg.local)domeVideo.removeAttribute('crossorigin');else domeVideo.crossOrigin='anonymous';domeVideo.src=url;domeVideo.load();updateDomeUI();if(domeInside)playDome()
 };
 domeVideo.addEventListener('loadedmetadata',()=>{try{const resume=Number(localStorage.getItem(domePlaybackKey));if(Number.isFinite(resume)&&resume>0&&resume<domeVideo.duration-.15)domeVideo.currentTime=resume}catch{}domeSeekPending=false});
 domeVideo.addEventListener('timeupdate',()=>saveDomePosition(false));
 domeVideo.addEventListener('pause',()=>{saveDomePosition(true);updateDomeUI()});
 domeVideo.addEventListener('play',updateDomeUI);
 window.addEventListener('pagehide',()=>saveDomePosition(true));
 document.addEventListener('visibilitychange',()=>{if(document.hidden){saveDomePosition(true);if(!domeVideo.paused){domeVideo.pause();domePlayTried=false}}else if(domeInside&&!domePlayTried&&domeSource)playDome()});
 domeVideo.addEventListener('loadeddata',()=>{if(domeVideo.videoWidth!==domeVideo.videoHeight){domeLoadError='The dome requires a square video master.';domeVideo.pause();updateDomeUI();return}if(domeMaterial.uniforms.uFilm.value)domeMaterial.uniforms.uFilm.value.dispose();const texture=new THREE.VideoTexture(domeVideo);texture.colorSpace=THREE.SRGBColorSpace;domeMaterial.uniforms.uFilm.value=texture;domeMaterial.uniforms.uReady.value=1;domeReady=true;updateDomeUI()});
 domeVideo.addEventListener('error',()=>{domeLoadError='Projection temporarily unavailable.';domeReady=false;domeMaterial.uniforms.uReady.value=0;updateDomeUI()});
 $('dome-file').addEventListener('change',e=>{const file=e.target.files?.[0];if(!file)return;if(domeObjectURL)URL.revokeObjectURL(domeObjectURL);domeObjectURL=URL.createObjectURL(file);setSource({source:domeObjectURL,local:true,identity:file.name+':'+file.size+':'+file.lastModified,rotationRadians:0});e.target.value=''});
 fetch('elsewhere-dome-film.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(setSource).catch(()=>{});
}
function saveDomePosition(force=false){
 if(!domeVideo||!domePlaybackKey||domeSeekPending||domeVideo.readyState<1||!Number.isFinite(domeVideo.currentTime))return;
 const now=Date.now();if(!force&&now-domeLastSave<1500)return;domeLastSave=now;
 try{localStorage.setItem(domePlaybackKey,String(domeVideo.currentTime))}catch{}
}
function isDome(x,z){return Math.hypot(x,z-DOME.z)<DOME.r-.25&&z>12}
function playDome(){
 if(!domeSource||!domeVideo||document.hidden)return;
 domePlayTried=true;domeVideo.play().then(()=>updateDomeUI()).catch(()=>updateDomeUI())
}
function updateDomeUI(){
 const dock=$('dome-hud'),b=$('dome-play'),status=$('dome-status');
 if(!dock||!domeVideo)return;dock.hidden=!domeInside;$('dome-load').hidden=domeHosted&&!domeLoadError;
 if(!domeSource){status.textContent='The Light Machine';b.textContent='Watch';b.title='Watch film';b.hidden=false}else if(domeLoadError){status.textContent=domeLoadError;b.textContent='Watch';b.title='Watch film';b.hidden=false}
 else if(domeReady){status.textContent='The Light Machine';b.textContent=domeVideo.ended?'Replay':domeVideo.paused?'Play':'Pause';b.title=domeVideo.ended?'Replay film':domeVideo.paused?'Start projection':'Pause projection';b.hidden=false}
 else{status.textContent='Preparing film…';b.textContent='Play';b.title='Start projection';b.hidden=false}
}
function updateDome(dt,now){
 if(!domeVideo)return;const inside=!level&&!liftTravel&&stairProgress===null&&isDome(camera.position.x,camera.position.z);
 if(inside!==domeInside){domeInside=inside;if(inside){if(domeSource)playDome()}else{domePlayTried=false;domeVideo.pause();domeVideo.volume=0;saveDomePosition(true)}}
 const volume=domeInside&&!dialog.open&&soundEnabled&&!document.hidden?1:0;domeVideo.volume=THREE.MathUtils.clamp(domeVideo.volume+(volume-domeVideo.volume)*Math.min(1,dt*3),0,1);
 if(!domeInside&&domeVideo.volume<.025&&!domeVideo.paused){domeVideo.pause();domeVideo.volume=0}
 if(domeMaterial)domeMaterial.uniforms.uClock.value=now*.001;if(inside)updateDomeUI();else if(!$('dome-hud').hidden)$('dome-hud').hidden=true
}
function buildWorld(){
 const highTerrain=!mobileVisitor&&!lowRes,lawnTex=surfaceMap(highTerrain?'grass-macro-hd':'grass-macro',meadowTexture,false),meadowDetail=surfaceMap(highTerrain?'grass-detail-hd':'grass-detail',()=>gardenGroundTexture('grass'));
 const lawn=material(0xffffff,.93,0,{map:lawnTex,transparent:true,depthWrite:true,alphaTest:.02,fog:false});
 lawn.onBeforeCompile=shader=>{
  shader.uniforms.uMeadowDetail={value:meadowDetail};shader.uniforms.uGroundContact={value:passGroundContact()};shader.uniforms.uGardenPhotoReady=gardenPhotoReady;
  shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vGardenWorld;').replace('#include <begin_vertex>','#include <begin_vertex>\nvGardenWorld=(modelMatrix*vec4(position,1.)).xyz;');
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vGardenWorld;\nuniform sampler2D uMeadowDetail;\nuniform sampler2D uGroundContact;\nuniform float uGardenPhotoReady;\nvec3 meadowHash(vec2 p){\n return fract(sin(vec3(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)),dot(p,vec2(419.2,371.9))))*43758.5453);\n}\nvec3 meadowSample(vec2 id,vec2 uv,vec2 dx,vec2 dy){\n vec3 h=meadowHash(id);float angle=h.z*6.2831853;\n float c=cos(angle),s=sin(angle);float scale=mix(.82,1.18,h.x);\n mat2 r=mat2(c,s,-s,c)*scale;vec2 p=r*uv+h.xy;\n #if __VERSION__ >= 300\n  return textureGrad(uMeadowDetail,p,r*dx,r*dy).rgb;\n #else\n  return texture2D(uMeadowDetail,p).rgb;\n #endif\n}\nvec3 meadowStochastic(vec2 worldP){\n vec2 uv=worldP*1.25;vec2 dx=dFdx(uv),dy=dFdy(uv);\n vec2 grid=vec2(worldP.x-worldP.y*.57735027,worldP.y*1.15470054)*.64;\n vec2 id=floor(grid),f=fract(grid);\n vec2 a,b,c;vec3 w;\n if(f.x+f.y<1.){\n  a=id;b=id+vec2(1.,0.);c=id+vec2(0.,1.);w=vec3(1.-f.x-f.y,f.x,f.y);\n }else{\n  a=id+vec2(1.,1.);b=id+vec2(0.,1.);c=id+vec2(1.,0.);w=vec3(f.x+f.y-1.,1.-f.x,1.-f.y);\n }\n w=w*w;w/=dot(w,vec3(1.));\n return meadowSample(a,uv,dx,dy)*w.x+meadowSample(b,uv,dx,dy)*w.y+meadowSample(c,uv,dx,dy)*w.z;\n}').replace('#include <map_fragment>','#include <map_fragment>\nvec2 meadowP=vGardenWorld.xz;vec3 macroColor=diffuseColor.rgb;float macroLuma=dot(macroColor,vec3(.2126,.7152,.0722));float variation=smoothstep(.025,.20,macroLuma);vec3 detailColor=meadowStochastic(meadowP)*mix(.74,1.24,variation);float farBlend=.30*smoothstep(20.,100.,distance(cameraPosition.xz,meadowP));diffuseColor.rgb=mix(detailColor,macroColor,farBlend)*texture2D(uGroundContact,(meadowP-vec2(-52.,-60.))/vec2(104.,138.)).r;').replace('#include <alphatest_fragment>','float edge=length(vGardenWorld.xz-vec2(0.,-7.));float verge=smoothstep(46.,76.,edge);diffuseColor.rgb*=mix(vec3(1.),vec3(.64,.71,.58),verge);float approach=(1.-smoothstep(9.,22.,abs(vGardenWorld.x)))*smoothstep(49.,57.,-vGardenWorld.z);float bank=1.-smoothstep(82.5,91.,-vGardenWorld.z);float retreat=(1.-smoothstep(18.,26.,abs(vGardenWorld.x-10.)))*smoothstep(40.,48.,vGardenWorld.z)*(1.-smoothstep(74.,84.,vGardenWorld.z));float alpha=max(max(1.-smoothstep(54.,104.,edge),approach*bank),retreat);float photoEdge=approach*smoothstep(82.5,91.,-vGardenWorld.z)*uGardenPhotoReady;diffuseColor.a*=alpha*(1.-photoEdge);\n#include <alphatest_fragment>');
 };
 lawn.customProgramCacheKey=()=> 'meadow-photographic-garden-v10';
 // A single terrain mesh uses 1m resolution around walkable grounds, and
 // broad outer skirts beyond the walkable boundary where the lawn fades out.
 const xs=[-109,-80,...Array.from({length:109},(_,i)=>i-54),80,109],zs=[-116,...Array.from({length:169},(_,i)=>i-114),80,102],verts=[],uv=[],indices=[];
 for(const z of zs)for(const x of xs){verts.push(x,terrainHeight(x,z)-.08,z);uv.push((x+109)/218,(z+116)/218)}
 // Keep both the lift and the descending fire escape clear of the terrain.
 // Subdivide only cells overlapping an opening, retaining the original mesh
 // everywhere else, including the garden over the buried stair corridor.
 const openings=[liftShaft,{x0:UG.stair.x0-.12,x1:UG.stair.x1+.12,z0:exitNorth(),z1:exitSouth()+.10},
  // Remove lawn beneath the stone cross-shaped building and its door sill.
  {x0:-10,x1:10,z0:-27,z1:9},{x0:-30,x1:30,z0:-9,z1:9},{x0:-2.52,x1:2.52,z0:-28,z1:-27}];
 const terrainVertex=(x,z)=>{const k=verts.length/3;verts.push(x,terrainHeight(x,z)-.08,z);uv.push((x+109)/218,(z+116)/218);return k};
 for(let j=0;j<zs.length-1;j++)for(let i=0;i<xs.length-1;i++){
  const x0=xs[i],x1=xs[i+1],z0=zs[j],z1=zs[j+1];
  const cuts=openings.filter(o=>x1>o.x0&&x0<o.x1&&z1>o.z0&&z0<o.z1);
  if(!cuts.length){
   const a=j*xs.length+i,b=a+1,c=a+xs.length,d=c+1;indices.push(a,c,b,b,c,d);continue;
  }
  const split=(a,b,values)=>[a,...new Set(values.filter(v=>v>a&&v<b)),b].sort((a,b)=>a-b);
  const xc=split(x0,x1,cuts.flatMap(o=>[o.x0,o.x1])),zc=split(z0,z1,cuts.flatMap(o=>[o.z0,o.z1]));
  for(let m=0;m<zc.length-1;m++)for(let n=0;n<xc.length-1;n++){
   const l=xc[n],r=xc[n+1],f=zc[m],b=zc[m+1],x=(l+r)/2,z=(f+b)/2;
   if(cuts.some(o=>x>o.x0&&x<o.x1&&z>o.z0&&z<o.z1))continue;
   const a=terrainVertex(l,f),c=terrainVertex(l,b),d=terrainVertex(r,b),q=terrainVertex(r,f);indices.push(a,c,q,q,c,d);
  }
 }
 const groundGeo=new THREE.BufferGeometry();groundGeo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));groundGeo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));groundGeo.setIndex(indices);groundGeo.computeVertexNormals();groundGeo.computeBoundingSphere();const ground=new THREE.Mesh(groundGeo,lawn);ground.name='Gently contoured garden landscape';ground.receiveShadow=true;scene.add(ground);v9Terrain=ground;
 const pathMat=material(0xffffff,.86,0,{map:gardenGroundTexture('gravel'),side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
 floorPlane(5.04,.8,0,-.006,-27.6,exteriorFinish('trim',THREE.FrontSide));floorPlane(5.04,.2,0,-.006,-27.1,stone);
 // A continuous, walkable courtyard circuit surrounds the actual museum footprint.
 gardenPath([[0,-32],[-21,-30],[-38,-15],[-35,-2],[-37,9],[-29,19],[-17,34],[0,38],[16,34],[24,22],[39,9],[39,-15],[22,-30]],2.7,pathMat,true);
 gardenPath([[0,-32],[-6.2,-35],[-8.8,-44],[-6.2,-51.3],[0,-54.3],[6.2,-51.3],[8.8,-44],[6.2,-35]],2.7,pathMat,true);
 passGroundOnPath(pathMat);
 // No path to the meditation area: walk naturally across the lawn.
 setupSky();
 // The distant forest is the photograph. Leave the lawn open and let
 // the slightly darker woodland verge merge smoothly with that horizon.

}
// Architectural sliding doors, synchronized with distance from the listener.
function buildGrandEntrance(){
 // The existing five-metre masonry arch remains unchanged. The two leaves
 // follow its elliptical head and turn inward on their outer jambs.
 const g=new THREE.Group();g.name='Elsewhere ceremonial entrance';g.position.set(0,0,-27.15);scene.add(g);
 const steel=material(0x92999b,.32,.78,{envMapIntensity:.8}),darkSteel=material(0x485152,.39,.66,{envMapIntensity:.65});
 const glazing=new THREE.MeshPhysicalMaterial({color:0x344348,roughness:.23,metalness:.28,clearcoat:.65,clearcoatRoughness:.14,transparent:false,opacity:1,depthWrite:true,side:THREE.DoubleSide,envMapIntensity:.62});
 const hinge=2.41,span=2.38,bottom=.045,archY=x=>2.85+2.20*Math.sqrt(Math.max(0,1-(x/2.5)**2))-.085;
 const curve=(parent,points,r,mat)=>{const m=tube(points.map(p=>new THREE.Vector3(...p)),r,mat,parent);m.castShadow=false;return m};
 const outer=[];for(let i=0;i<=36;i++){const a=i/36*Math.PI;outer.push([2.45*Math.cos(a),2.85+2.15*Math.sin(a),0])}
 curve(g,outer,.055,darkSteel);
 for(const sign of [-1,1])box(.13,2.85,.19,sign*2.445,1.425,0,darkSteel,{parent:g,shadow:false});
 box(4.98,.035,.28,0,.0175,0,darkSteel,{parent:g,shadow:false});
 const leaves=[];
 for(const sign of [-1,1]){
  const pivot=new THREE.Group();pivot.position.x=sign*hinge;g.add(pivot);leaves.push({pivot,sign});
  const X=t=>-sign*t,Y=t=>archY(hinge-t);
  const shape=new THREE.Shape();shape.moveTo(X(.025),bottom);shape.lineTo(X(span),bottom);shape.lineTo(X(span),Y(span)-.035);
  for(let i=24;i>=0;i--){const t=.025+(span-.025)*i/24;shape.lineTo(X(t),Y(t)-.035)}shape.closePath();
  // Photo-baked brushed steel and opaque smoked glass. Left/right are
  // named from the outside viewpoint (world +X is screen left).
  const texture=v9Texture(sign>0?'door-left.webp':'door-right.webp');
  const leafMat=new THREE.MeshStandardMaterial({map:texture,color:0xffffff,roughness:.72,metalness:.10,alphaTest:.32,side:THREE.DoubleSide,envMapIntensity:.12});
  const geo=new THREE.ShapeGeometry(shape,24),p=geo.attributes.position,uv=geo.attributes.uv;
  for(let i=0;i<p.count;i++){const t=Math.abs(p.getX(i));uv.setXY(i,sign>0?t/span:1-t/span,(p.getY(i)-bottom)/(archY(0)-bottom));}
  const pane=new THREE.Mesh(geo,leafMat);pane.castShadow=false;pane.receiveShadow=false;pivot.add(pane);
  // One overlapping dark meeting stile seals the 60mm closed seam. It
  // is attached to the leaf and swings away with it, never a fixed mullion.
  if(sign===1){
   const h=archY(0)-.035-bottom,seal=material(0x323437,.48,.36,{envMapIntensity:.22});
   box(.125,h,.076,-hinge,bottom+h/2,0,seal,{parent:pivot,shadow:false});
  }
  batchFurniture(pivot);
 }
 batchFurniture(g);grandDoor={g,leaves,open:0,want:false};
}
function grandEntranceBlocked(x,z,r){
 return !!grandDoor&&grandDoor.open<.72&&Math.abs(z-grandDoor.g.position.z)<r+.11&&Math.abs(x)<2.47+r;
}
function updateGrandEntrance(dt){
 if(!grandDoor||!camera)return;
 const d=grandDoor,p=camera.position,q=Math.hypot(p.x,p.z-d.g.position.z);
 const ready=level!==0||liftTravel||prepareEntranceArt(p);
 const want=level===0&&!liftTravel&&q<(d.want?6.4:5.1)&&(d.open>.02||ready);
 if(want!==d.want){d.want=want;playDoorSound()}
 d.open+=((want?1:0)-d.open)*Math.min(1,dt*3.1);
 if(!want&&d.open<.001)d.open=0;const smooth=d.open*d.open*(3-2*d.open);
 for(const {pivot,sign} of d.leaves)pivot.rotation.y=sign*Math.PI*.48*smooth;
}
function buildSlidingDoors(){
 function pair(x,y,z,rot,width,height,terrace=false){
  const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=rot;scene.add(g);
  const glazing=terrace?new THREE.MeshPhysicalMaterial({color:0x98c8cb,transparent:true,opacity:.30,roughness:.14,metalness:.18,depthWrite:false,side:THREE.DoubleSide}):material(0x171b1c,.78,.20,{envMapIntensity:.12});
  const leaves=[];for(const sign of [-1,1]){const leaf=new THREE.Group();leaf.position.x=sign*width/4;g.add(leaf);box(width/2-.055,height,.072,0,height/2,0,glazing,{parent:leaf,shadow:false});for(const xx of [-width/4+.035,width/4-.035])box(.063,height,.10,xx,height/2,0,metal,{parent:leaf});box(width/2,.055,.10,0,height-.032,0,metal,{parent:leaf});box(width/2,.055,.10,0,.03,0,metal,{parent:leaf});box(.045,.53,.065,-sign*(width/4-.18),height*.48,.073,metal,{parent:leaf});leaves.push(leaf)}
  box(width+.23,.13,.23,0,height+.06,0,metal,{parent:g});box(width+.10,.025,.18,0,.018,0,metal,{parent:g});
  for(const sign of [-1,1])box(.13,height+.14,.22,sign*(width/2+.065),height/2,0,metal,{parent:g});
  if(!terrace){box(width+.20,.055,.23,0,height+.1525,0,darkWall,{parent:g});for(const sign of [-1,1])box(.28,height+.12,.26,sign*(width/2+.10),height/2,0,darkWall,{parent:g});}else{box(width+.30,.20,.40,0,height+.237,0,archStone,{parent:g});for(const sign of [-1,1])box(.40,height+.336,.55,sign*(width/2+.17),(height+.336)/2,0,archStone,{parent:g});}
  if(!terrace){for(const leaf of leaves)batchFurniture(leaf);batchFurniture(g);g.traverse(o=>o.layers.enable(2))}
  slidingDoors.push({g,leaves,width,terrace,open:0,want:false})
 }
 pair(0,0,10.98,0,4.90,3.55,false);pair(0,LEVEL*2,-8.34,0,5.55,3.40,true)
}
function updateSlidingDoors(dt){
 if(!camera)return;
 updateGrandEntrance(dt);
 for(const d of slidingDoors){
  const p=camera.position,q=Math.hypot(p.x-d.g.position.x,p.z-d.g.position.z),allowed=d.terrace?level===2:level===0&&stairProgress===null;
  const want=allowed&&!liftTravel&&q<(d.want?4.1:3.3);
  if(want!==d.want){d.want=want;playDoorSound()}
  d.open+=((want?1:0)-d.open)*Math.min(1,dt*3.7);
  for(let i=0;i<2;i++){const sign=i?1:-1,leaf=d.leaves[i];
   if(d.terrace){leaf.position.x=sign*(d.width/4+(d.width/2+.045)*d.open);}
   else{const span=Math.max(.001,1-d.open);leaf.scale.x=span;leaf.position.x=sign*(d.width/2-d.width/4*span);leaf.visible=d.open<.999;}
  }
 }
}
let ambienceAudio=[],doorSample=null,doorGain=null,liftHum=null;
// Native motor vibration: gentle low harmonics, shaped by the lift's actual travel clock.
function updateLiftHum(){
 const ctx=pondCtx;if(!ctx)return;const ride=liftTravel,travel=ride?4.2*Math.abs(ride.to-ride.from):0;
 const progress=ride?ride.elapsed-.85:0,moving=!!ride&&progress>0&&progress<travel;
 const speed=moving?THREE.MathUtils.smoothstep(progress,0,.62)*(1-THREE.MathUtils.smoothstep(progress,travel-.75,travel)):0;
 const volume=soundEnabled&&!document.hidden&&!dialog.open&&!gardenActive?speed*.085*fxLevel:0;
 if(!liftHum&&volume>0)try{const gain=ctx.createGain(),filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=245;gain.gain.value=0;filter.connect(gain);gain.connect(ctx.destination);const osc=[];for(const [f,type,amp] of [[54,'triangle',.65],[108,'sine',.22],[162,'sine',.08]]){const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=f;g.gain.value=amp;o.connect(g).connect(filter);o.start();osc.push({o,f})}liftHum={gain,osc,last:-1}}catch{return}
 if(liftHum&&Math.abs(volume-liftHum.last)>.0005){liftHum.gain.gain.setTargetAtTime(volume,ctx.currentTime,.11);for(const {o,f} of liftHum.osc)o.frequency.setTargetAtTime(f*(.82+.18*speed),ctx.currentTime,.16);liftHum.last=volume}
}
// Shared independent FX master: 0.5 means half the original source gain.
const fxKey='elsewhere-fx-level-v1';
function readFxLevel(){try{const v=localStorage.getItem(fxKey);if(v!==null&&Number.isFinite(Number(v)))return Math.max(0,Math.min(1,Number(v)))}catch{}return .5}
let fxLevel=readFxLevel();
function setFxLevel(v){if(!Number.isFinite(Number(v)))return;fxLevel=Math.max(0,Math.min(1,Number(v)));try{localStorage.setItem(fxKey,String(fxLevel))}catch{}if(doorGain&&pondCtx)doorGain.gain.setTargetAtTime(.38*fxLevel,pondCtx.currentTime,.03);else if(doorSample){doorSample.volume=.38*fxLevel;doorSample.muted=fxLevel===0}updateAmbience(0);updatePondAudio();updateLiftHum()}
window.ElsewhereFX={get:()=>fxLevel,set:setFxLevel,unlock(){initPondAudio();unlockAmbience();updateAmbience(0);updatePondAudio()},enabled:()=>soundEnabled};window.addEventListener('storage',e=>{if(e.key===fxKey)setFxLevel(readFxLevel())});
function environmentAudio(){
 if(pondCtx)return pondCtx;
 const Context=window.AudioContext||window.webkitAudioContext;if(!Context)return null;
 try{pondCtx=new Context();return pondCtx}catch{return null}
}
function seamlessBuffer(ctx,decoded,seconds){
 const n=decoded.length,m=Math.min(Math.floor(n/4),Math.max(2,Math.round(seconds*decoded.sampleRate)));
 if(m<2)return decoded;
 const output=ctx.createBuffer(decoded.numberOfChannels,n-m,decoded.sampleRate);
 for(let c=0;c<decoded.numberOfChannels;c++){
  const input=decoded.getChannelData(c),out=output.getChannelData(c);
  out.set(input.subarray(m,n-m),m);
  for(let i=0;i<m;i++){const t=i/(m-1)*Math.PI*.5;out[i]=Math.max(-1,Math.min(1,input[n-m+i]*Math.cos(t)+input[i]*Math.sin(t)))}
 }
 return output;
}
function startSeamlessLoop(state,seconds){
 if(state.source||state.pending||!pondCtx)return;
 const ctx=pondCtx;
 state.pending=fetch(state.url).then(r=>{if(!r.ok)throw Error('Audio unavailable');return r.arrayBuffer()})
 .then(data=>ctx.decodeAudioData(data)).then(decoded=>{
  const src=ctx.createBufferSource();src.buffer=seamlessBuffer(ctx,decoded,seconds);src.loop=true;src.loopStart=0;src.loopEnd=src.buffer.duration;src.connect(state.gain);src.start();state.source=src
 }).catch(e=>console.warn('Environment loop unavailable:',e.message)).finally(()=>{state.pending=null});
}
function unlockAmbience(){
 const ctx=environmentAudio();
 if(ctx){if(ctx.state==='suspended')ctx.resume().catch(()=>{});
  if(!ambienceAudio.length){for(const name of ['day','night']){const gain=ctx.createGain();gain.gain.value=0;gain.connect(ctx.destination);ambienceAudio.push({url:'assets/audio/elsewhere-garden-'+name+'.mp3',gain,source:null,pending:null,last:-1})}}
  for(const a of ambienceAudio)startSeamlessLoop(a,1.5);
 }
 if(!doorSample){doorSample=new Audio('assets/audio/elsewhere-sliding-door.mp3');doorSample.preload='auto';if(ctx)try{const source=ctx.createMediaElementSource(doorSample);doorGain=ctx.createGain();doorGain.gain.value=.38*fxLevel;source.connect(doorGain).connect(ctx.destination)}catch(e){console.warn('Door FX gain unavailable',e)}if(!doorGain){doorSample.volume=.38*fxLevel;doorSample.muted=fxLevel===0}}
}
function playDoorSound(){if(!doorSample||!soundEnabled||document.hidden||fxLevel===0||gardenActive)return;try{doorSample.currentTime=0;doorSample.play().catch(()=>{})}catch{}}
function outsideAcousticGain(){
 if(!camera||liftTravel||stairProgress!==null)return 0;
 const p=camera.position;
 if(room==='terrace')return 1;
 if(level!==0)return 0;
 if(room==='garden'||room==='meditation'||room==='sauna'&&!isSaunaInterior(p.x,p.z))return 1;
 if(room==='north'&&grandDoor){
  const distance=Math.hypot(p.x,p.z-grandDoor.g.position.z);
  return THREE.MathUtils.smoothstep(grandDoor.open,.02,1)*(1-THREE.MathUtils.smoothstep(distance,1,7));
 }
 return 0;
}
function updateAmbience(dt){
 if(!pondCtx||!ambienceAudio.length)return;const target=!journey&&soundEnabled&&!dialog.open&&!document.hidden?.58*(gardenActive?1:outsideAcousticGain())*fxLevel:0;
 const weights=[daylight,1-daylight];for(let i=0;i<ambienceAudio.length;i++){const a=ambienceAudio[i],v=target*weights[i];if(Math.abs(v-a.last)>.002){a.gain.gain.setTargetAtTime(v,pondCtx.currentTime,.45);a.last=v}}
}
const gallerySession=new URL(location.href).searchParams.get('gallerySession');
function getUpstreamAudioBridge(){try{const p=window.opener&&!window.opener.closed?window.opener:window.parent!==window?window.parent:null;return p?.ElsewhereGalleryAudio||null}catch{return null}}
const upstreamAudio=getUpstreamAudioBridge();
if(upstreamAudio&&gallerySession)window.ElsewhereGalleryAudio=upstreamAudio;
function getAudioBridge(){try{return upstreamAudio&&gallerySession?upstreamAudio:gardenFrame?.contentWindow?.__gardenPlayer||null}catch{return null}}
let galleryGain=1,lastGalleryGain=-1,bridge=getAudioBridge();
function updateGalleryMusic(dt){
 const currentBridge=getAudioBridge();if(bridge!==currentBridge){bridge=currentBridge;lastGalleryGain=-1}if(!bridge)return;
 const filmPlaying=(domeInside&&domeVideo&&!domeVideo.paused&&!domeVideo.ended)||(dialog.open&&dialog.classList.contains('film-view'));
 const target=journey||filmPlaying?0:room==='cinema'?.22:room==='garden'||room==='meditation'||room==='terrace'||room==='sauna'?.42:1;
 galleryGain+=(target-galleryGain)*Math.min(1,dt*3);if(Math.abs(galleryGain-target)<.006)galleryGain=target;
 if(Math.abs(galleryGain-lastGalleryGain)>.006||galleryGain===target&&lastGalleryGain!==target){try{bridge.setGain(gallerySession,galleryGain);lastGalleryGain=galleryGain}catch{}}
}
function leaveGallery(e){
 const b=getUpstreamAudioBridge();if(b&&gallerySession){e.preventDefault();try{b.close(gallerySession);if(window.opener&&!window.opener.closed){window.opener.focus();window.close()}}catch{}}
}
document.querySelectorAll('a[href="elsewhere.html#gallery"]').forEach(a=>a.addEventListener('click',leaveGallery));
window.addEventListener('pagehide',()=>{try{getAudioBridge()?.setGain(gallerySession,1)}catch{}});
if(gallerySession){let fullscreenTried=false;function enterFull(){if(fullscreenTried)return;fullscreenTried=true;try{if(!document.fullscreenElement&&window.parent===window)document.documentElement.requestFullscreen?.()?.catch(()=>{})}catch{}}window.addEventListener('pointerdown',enterFull,{once:true});window.addEventListener('keydown',enterFull,{once:true})}

const weatheredFinish={};
function exteriorFinish(kind='trim',side=THREE.DoubleSide){
 const key=kind+':'+side;if(weatheredFinish[key])return weatheredFinish[key];
 const mapKey=kind+':map';let map=weatheredFinish[mapKey];
 if(!map){map=passGraniteMap(kind);map.colorSpace=THREE.SRGBColorSpace;if(kind==='trim')map.wrapS=map.wrapT=THREE.MirroredRepeatWrapping;map.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());weatheredFinish[mapKey]=map;}
 return weatheredFinish[key]=material(0xffffff,.98,0,{map,side,shadowSide:THREE.DoubleSide,envMapIntensity:0});
}
function directionalExterior(nx,nz,side=THREE.DoubleSide){return exteriorFinish(nz<-.5?'north':nz>.5?'south':'east-west',side);}
function twoSidedFacade(v,idx,uv,nx,nz,front){const outer=surface(v,idx,directionalExterior(nx,nz,front?THREE.FrontSide:THREE.BackSide),uv);const inner=concreteClone(wall);inner.side=front?THREE.BackSide:THREE.FrontSide;const lining=new THREE.Mesh(outer.geometry,inner);lining.receiveShadow=true;scene.add(lining);return outer;}
function weatherBox(mesh,faces,side=THREE.DoubleSide){const original=mesh.material;mesh.material=Array.from({length:6},(_,i)=>faces[i]?exteriorFinish(faces[i],side):original);const uv=mesh.geometry.attributes.uv;for(let i=0;i<uv.count;i++){if(faces[Math.floor(i/4)])uv.setXY(i,i%4%2, i%4<2?1:0)}uv.needsUpdate=true;return mesh;}
function weatherArch(mesh){
 const old=mesh.geometry,g=old.index?old.toNonIndexed():old,p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,groups=[[],[],[]],cut=-.15;
 const clip=(poly,outer)=>{const out=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],ina=outer?a[2]<=cut:a[2]>=cut,inb=outer?b[2]<=cut:b[2]>=cut;if(ina)out.push(a);if(ina!==inb){const t=(cut-a[2])/(b[2]-a[2]);out.push(a.map((v,k)=>v+(b[k]-v)*t))}}return out};
 const emit=(poly,mi)=>{for(let j=1;j<poly.length-1;j++)for(const a of [poly[0],poly[j],poly[j+1]])groups[mi].push(a)};
 for(let i=0;i<p.count;i+=3){const tri=[0,1,2].map(j=>{const k=i+j;return [p.getX(k),p.getY(k),p.getZ(k),n.getX(k),n.getY(k),n.getZ(k),u.getX(k),u.getY(k)]});const nz=tri.reduce((a,v)=>a+v[5],0)/3;emit(clip(tri,false),0);emit(clip(tri,true),nz<-.2?1:2);}
 const pos=[],norm=[],uv=[],geo=new THREE.BufferGeometry();for(let mi=0;mi<3;mi++){const start=pos.length/3;for(const a of groups[mi]){pos.push(...a.slice(0,3));const l=Math.hypot(...a.slice(3,6))||1;norm.push(...a.slice(3,6).map(v=>v/l));if(mi===1)uv.push((a[0]+10)/20,a[1]/7.55);else if(mi===2)uv.push((Math.abs(a[3])>.5?a[2]:a[0])/5.5,.45+a[1]/3.1);else uv.push(a[6],a[7]);}if(pos.length/3>start)geo.addGroup(start,pos.length/3-start,mi);}
 geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('normal',new THREE.Float32BufferAttribute(norm,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.computeBoundingSphere();mesh.geometry=geo;mesh.material=[archStone,exteriorFinish('north'),exteriorFinish('trim')];if(g!==old)g.dispose();old.dispose();
}
// Separate UV layouts for narrow structural trims and the dome, avoiding stretched wall images.
function inWingInterior(p,r){
 for(const [x,z] of [[-20,0],[20,0],[0,-18]]){if(Math.abs(p.x-x)>10+r||Math.abs(p.z-z)>9+r)continue;const dx=Math.max(0,Math.abs(p.x-x)-r),roof=7.18+2.55*Math.sqrt(Math.max(0,1-(dx/10)**2));if(p.y-r<roof+.09)return true;}return false;
}
function outsideTubeSections(points,r){if(points.length<2)return [];const curve=new THREE.CatmullRomCurve3(points),n=Math.max(2,Math.ceil(curve.getLength()/.06)),sections=[];let section=[];for(let i=0;i<=n;i++){const p=curve.getPointAt(i/n);if(inWingInterior(p,r+.07)){if(section.length>1)sections.push(section);section=[];}else section.push(p);}if(section.length>1)sections.push(section);return sections.filter(a=>a[0].distanceTo(a.at(-1))>r*1.5);}
function weatherTube(points,radius){for(const section of outsideTubeSections(points,radius))weatherTubeSection(section,radius);}
function weatherTubeSection(points,radius){const m=tube(points,radius,exteriorFinish('trim'));const u=m.geometry.attributes.uv,len=m.geometry.parameters.path.getLength();for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*len/5.5,.45+u.getY(i)*2*Math.PI*radius/3.1);u.needsUpdate=true;return m;}
function weatherTerraceExterior(mesh){
 const old=mesh.geometry,g=old.toNonIndexed(),p=g.attributes.position,u=g.attributes.uv,groups=[[],[]];
 const a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3(),n=new THREE.Vector3();
 for(let i=0;i<p.count;i+=3){a.fromBufferAttribute(p,i);b.fromBufferAttribute(p,i+1);c.fromBufferAttribute(p,i+2);n.subVectors(b,a).cross(c.sub(a)).normalize();
  const r0=Math.hypot(p.getX(i)/9.8,p.getZ(i)/8.75),r1=Math.hypot(p.getX(i+1)/9.8,p.getZ(i+1)/8.75),r2=Math.hypot(p.getX(i+2)/9.8,p.getZ(i+2)/8.75);
  const inside=n.y>.5||Math.max(r0,r1,r2)<1.001;groups[inside?0:1].push(i,i+1,i+2);
  if(!inside)for(let j=i;j<i+3;j++){const x=p.getX(j),y=p.getY(j),z=p.getZ(j);if(Math.abs(n.y)>.5)u.setXY(j,x/5.5,z/3.1);else u.setXY(j,(Math.abs(n.x)>Math.abs(n.z)?z:x)/5.5,.45+(y-LEVEL*2)/3.1);}
 }
 g.setIndex(groups.flat());g.clearGroups();g.addGroup(0,groups[0].length,0);g.addGroup(groups[0].length,groups[1].length,1);u.needsUpdate=true;mesh.geometry=g;mesh.material=[mesh.material,exteriorFinish('trim',THREE.FrontSide)];old.dispose();return mesh;
}
function normalizedSurfaceUV(mesh){
 const u=mesh.geometry.attributes.uv;let minU=Infinity,minV=Infinity,maxU=-Infinity,maxV=-Infinity;for(let i=0;i<u.count;i++){minU=Math.min(minU,u.getX(i));maxU=Math.max(maxU,u.getX(i));minV=Math.min(minV,u.getY(i));maxV=Math.max(maxV,u.getY(i));}for(let i=0;i<u.count;i++)u.setXY(i,(u.getX(i)-minU)/Math.max(.00001,maxU-minU),(u.getY(i)-minV)/Math.max(.00001,maxV-minV));u.needsUpdate=true;
}
function exteriorShell(){
 const outer=exteriorFinish('trim');
 // The wing roofs terminate in curved gables instead of open gaps.
 for(const [x,z] of [[-20,0],[20,0],[0,-18]]){
  for(const end of [-1,1]){
   const v=[],idx=[],uv=[];const n=112;
   for(let i=0;i<=n;i++){const t=i/n*Math.PI,xx=x+10*Math.cos(t),y=7.18+2.55*Math.sin(t);v.push(xx,7.15,z+end*9,xx,y,z+end*9);uv.push(i/n,0,i/n,1);if(i<n){const k=i*2;idx.push(k,k+1,k+2,k+1,k+3,k+2)}}
   if(x===0&&end===1){const partition=concreteClone(wall);partition.side=THREE.DoubleSide;const gable=surface(v,idx,partition,uv);gable.name='Gallery I solid interior upper gable'}else twoSidedFacade(v,idx,uv,0,end,end===1)
  }
  const perimeter=Array.from({length:129},(_,i)=>{const a=i*Math.PI*2/128,c=Math.cos(a),q=Math.sin(a);return new THREE.Vector3(x+10.37*Math.sign(c)*Math.pow(Math.abs(c),.42),7.4+.22*Math.sin(2*a),z+9.37*Math.sign(q)*Math.pow(Math.abs(q),.42))});
  const wingBand=(points,radius)=>{
   let section=[];for(const p of points){const crossesRoom=Math.abs(p.x-x)<10.02+radius&&Math.abs(p.z-z)<9.02+radius;const inside=crossesRoom||(x===20&&p.x>6.70-radius&&p.x<10.67+radius&&p.z>2.65-radius&&p.z<6.75+radius)||(x===0&&p.z>-9.3-radius)||(x!==0&&Math.abs(p.x)<10.3+radius);if(inside){if(section.length>1)weatherTube(section,radius);section=[]}else section.push(p)}
   if(section.length>1)weatherTube(section,radius)
  };
  wingBand(perimeter,.22);
  // The upper floating decorative band was removed; the continuous main eave remains.
 }
 // Curved white-concrete outer skins are real geometry, preserving the existing
 // flat internal exhibition surfaces. Their floor-level collision follows the skin.
 const facade=(a,b,nx,nz)=>{const v=[],idx=[],uv=[],n=96,rows=24;
  for(let i=0;i<=n;i++){const t=i/n,len=Math.hypot(b[0]-a[0],b[1]-a[1]),s=t+(.314*t-.157)/len,x=a[0]+(b[0]-a[0])*s,z=a[1]+(b[1]-a[1])*s;
   for(let j=0;j<=rows;j++){const h=j/rows,curve=Math.sin(t*Math.PI),bow=.157+curve*.19*Math.sin(h*Math.PI);v.push(x+nx*bow,h===0?-.22:h*7.40,z+nz*bow);uv.push(t,h)}
   if(i<n)for(let j=0;j<rows;j++){const k=i*(rows+1)+j,l=k+rows+1;idx.push(k,l,k+1,k+1,l,l+1)}
   if(i<n){const t2=(i+1)/n,x2=a[0]+(b[0]-a[0])*t2,z2=a[1]+(b[1]-a[1])*t2;let d=.157+Math.sin((t+t2)*Math.PI/2)*.19;
    walls.push({mesh:null,x0:Math.min(x,x2)+Math.min(0,nx*d)-.09,x1:Math.max(x,x2)+Math.max(0,nx*d)+.09,z0:Math.min(z,z2)+Math.min(0,nz*d)-.09,z1:Math.max(z,z2)+Math.max(0,nz*d)+.09})}
  }const front=(b[0]-a[0])*nz-(b[1]-a[1])*nx>0;twoSidedFacade(v,idx,uv,nx,nz,front)
 };
 for(const side of [-1,1]){
  const lo=Math.min(side*10.15,side*30.15),hi=Math.max(side*10.15,side*30.15);
  facade([lo,-9.15],[hi,-9.15],0,-1);facade([lo,9.15],[hi,9.15],0,1);
  facade([side*30.15,-9.15],[side*30.15,9.15],side,0);
  facade([side*10.15,-27.15],[side*10.15,-9.15],side,0);
  facade([side*2.85,-27.15],[side*10.15,-27.15],0,-1)
 }
 // No detached exterior flares: the arch and gable define the garden entry.
}
// Atmosphere, real-time reflections and positional water audio.
const localGalleryTime=()=>{const now=new Date();return now.getHours()+now.getMinutes()/60};
const gardenClockKey='elsewhere-gallery-clock-v1';
const galleryClockParams=new URL(location.href).searchParams;
function readGalleryClock(){try{const c=JSON.parse(localStorage.getItem(gardenClockKey)||'null');if(c&&Number.isFinite(c.hour)&&c.hour>=0&&c.hour<24)return c}catch{}return null}
const requestedGardenHour=galleryClockParams.get('hour');const inheritedGardenClock=readGalleryClock();
let galleryClockMode=galleryClockParams.get('clock')==='manual'||(requestedGardenHour===null&&inheritedGardenClock?.mode==='manual')?'manual':'auto';
let dayHour=galleryClockMode==='manual'?(requestedGardenHour!==null&&Number.isFinite(Number(requestedGardenHour))?Number(requestedGardenHour):inheritedGardenClock?.hour??localGalleryTime()):localGalleryTime(),daylight=1,nightAmount=0,skyUniforms=null,sunLight=null,ambientLight=null;
function saveGalleryClock(){try{localStorage.setItem(gardenClockKey,JSON.stringify({hour:dayHour,mode:galleryClockMode}))}catch{}}
window.ElsewhereGalleryClock={getState:()=>({hour:dayHour,mode:galleryClockMode}),setState(c){if(!c||!Number.isFinite(c.hour))return;galleryClockMode=c.mode==='manual'?'manual':'auto';setTimeOfDay(galleryClockMode==='manual'?c.hour:localGalleryTime());saveGalleryClock()}};
window.addEventListener('storage',e=>{if(e.key!==gardenClockKey)return;const c=readGalleryClock();if(!c)return;galleryClockMode=c.mode==='manual'?'manual':'auto';setTimeOfDay(galleryClockMode==='manual'?c.hour:localGalleryTime())});
let interiorLights=[],exteriorLights=[],gardenTint=null;
let pondAudio=null,pondCtx=null,pondGain=null,pondPan=null,soundEnabled=true,pondReflection=null;
const skyGLSL=`
uniform float uDay;uniform float uTwilight;uniform vec3 uSunDir;uniform vec3 uMoonDir;
float hash21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise2(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(hash21(i),hash21(i+vec2(1.,0.)),u.x),mix(hash21(i+vec2(0.,1.)),hash21(i+1.),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<3;i++){v+=noise2(p)*a;p=mat2(.8,-.6,.6,.8)*p*2.08+3.1;a*=.49;}return v;}
vec3 skyColor(vec3 d){
 float h=max(0.,d.y),fade=pow(h,.48);
 vec3 noon=mix(vec3(.64,.77,.91),vec3(.055,.25,.58),fade);
 float facing=pow(max(0.,dot(normalize(vec3(d.x,.08,d.z)),normalize(vec3(uSunDir.x,.08,uSunDir.z)))),4.);
 noon=mix(noon,mix(vec3(.84,.34,.105),vec3(.23,.24,.46),fade),uTwilight*(.28+.57*facing));
 vec3 night=mix(vec3(.030,.055,.10),vec3(.002,.006,.023),fade);
 vec3 col=mix(night,noon,uDay);col+=uTwilight*vec3(.10,.024,.004)*pow(1.-h,6.);
 float sd=max(0.,dot(d,uSunDir));col+=uDay*smoothstep(-.02,.06,uSunDir.y)*vec3(1.,.75,.39)*(pow(sd,1900.)*4.5+pow(sd,24.)*.20);
 vec3 moonDir=uMoonDir;float md=max(0.,dot(d,moonDir));
 col+=(1.-uDay)*smoothstep(0.,.18,uMoonDir.y)*vec3(.54,.65,.90)*(4.*pow(md,2600.)+.075*pow(md,60.));
 // Subtle, irregular stars with varied magnitude and subcell positions.
 vec2 st=d.xz/(1.+max(0.,d.y))*440.;
 vec2 cell=floor(st);
 float k=hash21(cell),mag=hash21(cell+vec2(71.3,19.7));
 vec2 center=.5+.62*(vec2(hash21(cell+vec2(13.7,51.2)),hash21(cell+vec2(87.1,6.3)))-.5);
 float radius=mix(.035,.115,pow(mag,4.)),aa=clamp(.65*length(fwidth(st)),.025,.18);
 float spot=(1.-smoothstep(max(0.,radius-aa),radius+aa,length(fract(st)-center)))*min(1.,radius*radius/max(.0001,aa*aa));
 vec3 starTint=mix(vec3(1.,.84,.68),vec3(.73,.85,1.),hash21(cell+vec2(31.5,91.)));
 float brightness=mix(.007,.16,pow(mag,4.));
 col+=(1.-uDay)*(1.-uTwilight)*smoothstep(.12,.42,h)*step(.997,k)*spot*starTint*brightness;
 // Soft multilayer clouds are generated over the entire sky; no horizon ring.
 vec2 q=d.xz/(max(.10,h)+.10)*1.45+vec2(1.7,-.9);
 float cloud=smoothstep(.55,.79,fbm(q))*smoothstep(.19,.42,h);
 col=mix(col,mix(vec3(.025,.043,.082),vec3(.80,.86,.92),uDay),cloud*(.62+.23*uDay));
 return col;
}
`;
// A little one-dimensional coverage texture defines the opaque woodland skyline.
// It is periodic around the horizon, so the panorama has no seam and no extra meshes.
function woodlandSkyline(){
 const size=4096,bytes=new Uint8Array(size);let seed=74121;
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const harmonic=n=>Array.from({length:n},rand);
 const bands=[harmonic(10),harmonic(37),harmonic(257),harmonic(809)];
 const sample=(a,x)=>{const u=x*a.length,i=Math.floor(u),f=u-i,t=f*f*(3-2*f);return a[i%a.length]*(1-t)+a[(i+1)%a.length]*t};
 const heights=new Float32Array(size);
 for(let i=0;i<size;i++){const x=i/size;heights[i]=.305+.085*sample(bands[0],x)+.027*sample(bands[1],x)}
 // Overlap narrow, uneven crowns: the ridge reads as trees rather than mountains.
 for(let j=0;j<175;j++){
  const center=Math.round((j+rand()*.65)*size/175)%size,broad=rand()>.42,radius=Math.round((broad?13:7)+rand()*19);
  const base=heights[center]-.014,peak=base+.022+rand()*(broad?.044:.064),power=.70+rand()*.55;
  for(let k=-radius;k<=radius;k++){const i=(center+k+size)%size,x=Math.abs(k/radius);
   const shape=broad?Math.pow(Math.max(0,1-x*x),.62):Math.pow(Math.max(0,1-x),power);
   const detail=(.003*Math.sin(k*1.7+j*2.9)+.0035*Math.sin(k*.59+j*1.9))*(1-x);
   heights[i]=Math.max(heights[i],base+(peak-base)*shape+detail)
  }
 }
 for(let i=0;i<size;i++){
  const x=i/size,h=heights[i]+.007*(sample(bands[2],x)-.5)+.004*(sample(bands[3],x)-.5);
  bytes[i]=Math.round(255*THREE.MathUtils.clamp((h-.27)/.32,0,1))
 }
 const tex=new THREE.DataTexture(bytes,size,1,THREE.RedFormat);tex.wrapS=THREE.RepeatWrapping;tex.minFilter=tex.magFilter=THREE.LinearFilter;tex.needsUpdate=true;return tex;
}
// Find a low-contrast seam through each pair of overlapping original plates.
 // This runs once at load on tiny previews; no extra per-frame render pass.
 function buildWoodlandSeams(textures){
  const N=128,W=41,H=128,offsets=[.34,.34,.39,.32],ratio=1.57079633/1.91986218;
  const previews=textures.map(t=>{const c=document.createElement('canvas');c.width=c.height=N;const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(t.image,0,0,N,N);return ctx.getImageData(0,0,N,N).data});
  const sample=(n,u,v)=>{const x=Math.max(0,Math.min(N-1,Math.round(u*(N-1)))),y=Math.max(0,Math.min(N-1,Math.round((1-v)*(N-1))));return (y*N+x)*4};
  const data=new Uint8Array(4*H);
  for(let n=0;n<4;n++){
   const next=(n+1)%4,A=previews[n],B=previews[next],back=new Int16Array(H*W);let prev=new Float32Array(W);
   for(let y=0;y<H;y++){
    const elev=-.50+1.42*y/(H-1),cost=new Float32Array(W);
    for(let x=0;x<W;x++){
     const t=.405+.19*x/(W-1),a=sample(n,.5+t*ratio,offsets[n]+elev/1.30),b=sample(next,.5+(t-1)*ratio,offsets[next]+elev/1.30);
     const aa=A[a+3]/255,ab=B[b+3]/255,common=Math.min(aa,ab);
     const diff=(Math.abs(A[a]-B[b])+Math.abs(A[a+1]-B[b+1])+Math.abs(A[a+2]-B[b+2]))/765;
     const pixel=3*Math.abs(aa-ab)+common*diff+.025*Math.abs(t-.5)/.095;
     let best=Infinity,idx=x;
     for(let q=Math.max(0,x-3);q<=Math.min(W-1,x+3);q++){const v=prev[q]+.018*Math.abs(q-x);if(v<best){best=v;idx=q}}
     cost[x]=pixel+(y?best:0);back[y*W+x]=idx;
    }
    prev=cost;
   }
   let x=0;for(let q=1;q<W;q++)if(prev[q]<prev[x])x=q;
   for(let y=H-1;y>=0;y--){data[y*4+n]=Math.round(255*x/(W-1));x=back[y*W+x]}
  }
  return {data,height:H};
 }
 // Bake a single wrapped alpha panorama at native-scale resolution.
 // The live sky shader never selects between panel samplers, even at a join.
 function buildWoodlandAtlas(textures){
  const seams=buildWoodlandSeams(textures),offsets=[.34,.34,.39,.32],ratio=1.57079633/1.91986218;
  const max=renderer.capabilities.maxTextureSize,W=Math.min(max,mobileVisitor?4096:6144),H=Math.min(max,mobileVisitor?768:1024),SW=Math.ceil(W/(4*ratio));
  const sources=textures.map((t,n)=>{
   const cv=document.createElement('canvas');cv.width=SW;cv.height=H;
   const ctx=cv.getContext('2d',{willReadFrequently:true});ctx.imageSmoothingQuality='high';
   const image=t.image,y0=(.92-(1-offsets[n])*1.30)/1.42*H,dy=1.30/1.42*H;
   ctx.drawImage(image,0,y0,SW,dy);
   if(y0+dy<H)ctx.drawImage(image,0,image.height-1,image.width,1,0,y0+dy,SW,H-y0-dy);
   return ctx.getImageData(0,0,SW,H).data;
  });
  const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;const ctx=canvas.getContext('2d'),im=ctx.createImageData(W,H),out=im.data;
  const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
  const xmap=Array.from({length:W},(_,x)=>{const s=4*(x+.5)/W,n=Math.floor(s),t=s-n;return [n,t,Math.min(SW-1,Math.max(0,Math.round((.5+t*ratio)*(SW-1)))),Math.min(SW-1,Math.max(0,Math.round((.5+(t-1)*ratio)*(SW-1))))]});
  for(let y=0;y<H;y++){
   const sy=(1-(y+.5)/H)*(seams.height-1),lo=Math.floor(sy),hi=Math.min(seams.height-1,lo+1),f=sy-lo;
   const cuts=Array.from({length:4},(_,n)=>.405+.19*((1-f)*seams.data[4*lo+n]+f*seams.data[4*hi+n])/255);
   for(let x=0;x<W;x++){
    const [n,t,xa,xb]=xmap[x],A=sources[n],B=sources[(n+1)%4],ia=4*(y*SW+xa),ib=4*(y*SW+xb),j=4*(y*W+x);
    // Keep the feather inside the real overlap; soften only opaque colour
    // transitions and do not expose hidden RGB in fully transparent sky.
    const aa=A[ia+3]/255,ab=B[ib+3]/255,band=(aa>.97&&ab>.97)?.017:.004;
    const w=smooth((t-cuts[n]+band)/(2*band)),wa=(1-w)*aa,wb=w*ab,coverage=wa+wb;
    if(coverage<.012)continue;
    for(let k=0;k<3;k++)out[j+k]=Math.round((A[ia+k]*wa+B[ib+k]*wb)/coverage);
    out[j+3]=Math.round(255*coverage);
   }
  }
  ctx.putImageData(im,0,0);
  const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
  texture.wrapS=THREE.RepeatWrapping;texture.wrapT=THREE.ClampToEdgeWrapping;
  // No derivative-dependent mip selection at the angular wrap. This removes
  // the thin vertical alpha bleed caused by discontinuous skybox coordinates.
  texture.generateMipmaps=false;texture.minFilter=texture.magFilter=THREE.LinearFilter;texture.needsUpdate=true;
  return texture;
 }
 function setupSky(){
 skyUniforms={uDay:{value:1},uTwilight:{value:0},uSunDir:{value:new THREE.Vector3(-.6,.7,.25).normalize()},uMoonDir:{value:new THREE.Vector3(.6,.7,-.42).normalize()},uPhoto:{value:null},uWoodAtlas:{value:null},uWoodlandReady:gardenPhotoReady,uCanopy:{value:woodlandSkyline()},uLoaded:{value:0}};
 const mat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:skyUniforms,toneMapped:false,
 vertexShader:'varying vec3 vWorld; varying vec2 vUV;void main(){vUV=uv;vWorld=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}',
 fragmentShader:`varying vec3 vWorld;varying vec2 vUV;uniform sampler2D uPhoto;uniform sampler2D uWoodAtlas;uniform float uWoodlandReady;uniform sampler2D uCanopy;uniform float uLoaded;${skyGLSL}
 void main(){vec3 dir=normalize(vWorld-vec3(0.,0.,-7.));vec3 ray=normalize(vWorld-cameraPosition);vec3 sky=skyColor(ray);
 // The sky (including stars and clouds) is completely occluded below the
 // irregular canopy. Only the tiny antialiased edge can blend with the sky.
 float top=.27+.32*texture2D(uCanopy,vec2(vUV.x,.5)).r;
 float edge=clamp(fwidth(dir.y)*.65,.0008,.0028);
 float mask=(1.-smoothstep(top-edge,top+edge,dir.y))*uLoaded;
 vec3 col=sky;
 if(uWoodlandReady<.5&&mask>0.){
  float h=asin(clamp(dir.y,-1.,1.));
  vec2 coord=vec2(vUV.x*4.+.50,clamp((h+.16)/.68,.015,.985));
  vec3 photo=texture2D(uPhoto,coord).rgb;
  // Close the cropped photographic trunks with textured foliage at the crown.
  float crown=smoothstep(top-.09,top-.015,dir.y);
  if(crown>0.){
   vec3 leaves=texture2D(uPhoto,vec2(coord.x,clamp(coord.y*.49,.14,.48))).rgb;
   photo=mix(photo,leaves*vec3(.54,.65,.53),crown);
  }
  vec3 forestDay=photo*vec3(.76,.81,.72);
  forestDay=mix(forestDay,vec3(.19,.25,.23),.10);
  vec3 forestNight=photo*vec3(.018,.035,.065)+vec3(.002,.003,.006);
  vec3 forest=mix(forestNight,forestDay,uDay);forest=mix(forest,forest*vec3(1.13,.85,.67),uTwilight*.35);
  col=mix(sky,forest,mask);
 }
 // No panoramic coordinates are evaluated near either pole. The sky is
 // a genuinely separate celestial layer and trees block it through alpha.
 if(uWoodlandReady>.5){
  float elev=asin(clamp(dir.y,-1.,1.));
  col=sky;
  if(elev<.92){
   float az=atan(dir.x,-dir.z);
   vec4 layer=texture2D(uWoodAtlas,vec2(az/6.2831853,clamp((elev+.50)/1.42,0.,1.)));
   layer.a=smoothstep(.035,.965,layer.a);
   vec3 day=layer.rgb*vec3(.91,.95,.89);
   vec3 night=layer.rgb*vec3(.018,.035,.065)+vec3(.002,.003,.006);
   vec3 wood=mix(night,day,uDay);
   wood=mix(wood,wood*vec3(1.13,.85,.67),uTwilight*.35);
   // Below the horizon the photograph gives way to the lawn; no nadir pinch.
   wood=mix(wood,mix(vec3(.006,.011,.008),vec3(.07,.105,.047),uDay),1.-smoothstep(-.40,-.26,elev));
   float coverage=layer.a*(1.-smoothstep(.76,.92,elev));
   col=mix(sky,wood,coverage);
  }
 }
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`});
 const sky=new THREE.Mesh(new THREE.SphereGeometry(235,64,32),mat);sky.position.set(0,0,-7);sky.renderOrder=-100;scene.add(sky);v9Sky=sky;
 textureLoader.load('assets/images/elsewhere-forest.webp',t=>{t.colorSpace=THREE.SRGBColorSpace;t.wrapS=THREE.MirroredRepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;skyUniforms.uPhoto.value=t;skyUniforms.uLoaded.value=1;pondReflection?.invalidate()});
 const plates=['front','right','back','left'],sources=new Array(4);let loaded=0;
 for(const [i,file] of plates.entries())textureLoader.load('assets/images/elsewhere-walk/woodland-'+file+'-v8.webp',t=>{
  sources[i]=t;
  if(++loaded===plates.length){
   try{skyUniforms.uWoodAtlas.value=buildWoodlandAtlas(sources);gardenPhotoReady.value=1;pondReflection?.invalidate()}
   catch(e){console.warn('Continuous woodland atlas unavailable; retaining original forest backdrop',e.message)}
   finally{for(const source of sources)source.dispose()}
  }
 },undefined,()=>console.warn('Woodland alpha plate unavailable; retaining original forest backdrop'));
}

// BUILD 45 DEV: compact rib-mounted gallery spots, library chandelier and brass lift detail.
const architecturalFixtureBanks=[],architecturalMounts=new Map();
function prepareArchitecturalMounts(){
 const ribMounts=[];
 for(const entry of interiorLights){
  const [light,base]=entry;
  if(light.userData.libraryReadingLamp||light.userData.saunaLight||light.userData.noLiveLight&&!light.userData.muralAccent||light.parent!==scene&&light.parent!==liftCabin)continue;
  if(light.userData.libraryDaylight&&!light.userData.libraryOverhead)continue;
  const p=light.position.clone(),lift=light.parent===liftCabin;
  const floor=light.userData.fixtureFloor??(lift?0:p.y>=LEVEL*2-.5?2:p.y>=LEVEL-.5?1:0);
  let anchor,zone,scale=lift?.72:1;
  if(lift){zone='lift';anchor=new THREE.Vector3(p.x,2.89,p.z)}
  else if(light.userData.libraryChandelier){zone='library-chandelier';anchor=new THREE.Vector3(0,LEVEL*2+3.68+6.6-.045,0)}
  else if(floor===2){
   zone='library';
   const radial=Math.hypot(p.x/9.8,p.z/8.75);
   const angle=Math.round(Math.atan2(p.z/8.75,p.x/9.8)/(Math.PI/8))*(Math.PI/8);
   anchor=new THREE.Vector3(9.8*radial*Math.cos(angle),LEVEL*2+3.68+6.6*Math.sqrt(Math.max(0,1-radial*radial))-.07,8.75*radial*Math.sin(angle));
  }else if(floor===1){zone='upper';anchor=new THREE.Vector3(p.x,LEVEL*2-.46,p.z)}
  else if(Math.abs(p.x)<10&&p.z>=-9&&p.z<=9){
   zone='atrium';anchor=new THREE.Vector3(p.x,LEVEL-.46,p.z);
  }else{
   const center=p.x<-10?-20:p.x>10?20:0;
   zone=center<0?'west':center>0?'shop':'north';
   const relative=(p.x-center)/9.84,roomZ=center===0?-18:0;
   const ribZ=light.userData.fixtureRibZ??(roomZ-8+4.5*Math.max(0,Math.min(3,Math.round((p.z-roomZ+8)/4.5))));
   anchor=new THREE.Vector3(p.x,7.10+2.48*Math.sqrt(Math.max(0,1-relative*relative))-.07,ribZ);
   // Stagger physically adjacent ceiling fittings along the rib as well as vertically.
   const offsets=[0,.58,-.58,1.16,-1.16,1.74,-1.74];
   for(const dx of offsets){const nx=anchor.x+dx;if(Math.abs(nx-center)>9.65)continue;
    if(ribMounts.every(m=>Math.abs(m.z-ribZ)>.12||Math.abs(m.x-nx)>.49)){anchor.x=nx;break}
   }
   const q=(anchor.x-center)/9.84;anchor.y=7.10+2.48*Math.sqrt(Math.max(0,1-q*q))-.07;
   ribMounts.push({x:anchor.x,z:anchor.z,zone});
  }
  if(!lift&&zone!=='atrium'&&!light.userData.libraryChandelier){
   // Move the emitter itself, not just its visible housing. Keep the rear cap
   // directly beneath the rib and retain a short (18 cm) mounting knuckle.
   const reference=light.isSpotLight?light.target.position.clone():new THREE.Vector3(p.x,floor*LEVEL+1.65,p.z);
   const stagger=floor===0&&light.isSpotLight?[.20,.38,.58,.76][(ribMounts.filter(m=>m.zone===zone).length-1+4)%4]:.18;
   const bracket=anchor.clone().add(new THREE.Vector3(0,-stagger,0));
   const aim=light.isSpotLight?reference.clone().sub(bracket).normalize():new THREE.Vector3(0,-1,0);
   const raised=bracket.clone().addScaledVector(aim,.25);
   const originalDistance=Math.max(.5,p.distanceTo(reference)),newDistance=raised.distanceTo(reference);
   // Inverse-square attenuation needs compensation for the higher mounting.
   // Keep the existing daylight/dimmer/room banks and aim at the original targets.
   const gain=Math.max(.75,Math.min(light.userData.sculptureAccent?10:5,(newDistance/originalDistance)**2));
   entry[1]=base*gain;light.intensity=entry[1];
   if(light.distance>0)light.distance=Math.max(light.distance,Math.min(24,newDistance*1.85));
   light.position.copy(raised);light.userData.fixtureFloor=floor;
  }
  architecturalMounts.set(light,{anchor,zone,scale});
 }
}
function liftBrushedBrass(){
 const c=document.createElement('canvas');c.width=256;c.height=128;
 const ctx=c.getContext('2d'),im=ctx.createImageData(c.width,c.height);let seed=71;
 const rand=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
 for(let y=0;y<c.height;y++){
  const grain=(rand()-.5)*27;
  for(let x=0;x<c.width;x++){
   const v=197+grain+(rand()-.5)*8+6*Math.sin(x*.027+y*.085),i=(y*c.width+x)*4;
   im.data[i]=v;im.data[i+1]=v;im.data[i+2]=v;im.data[i+3]=255;
  }
 }
 ctx.putImageData(im,0,0);
 const map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
 const bump=new THREE.CanvasTexture(c);
 return material(0xc9a464,.40,.82,{map,bumpMap:bump,bumpScale:.0018,envMapIntensity:.65});
}
function buildArchitecturalFixtures(){
 if(new URLSearchParams(location.search).get('fixtures')==='off')return;
 const banks=new Map(),up=new THREE.Vector3(0,1,0),down=new THREE.Vector3(0,-1,0);
 const frame=material(0x394342,.42,.76,{envMapIntensity:.35}),brass=liftBrushedBrass();
 function bankFor(key,parent,light,base){
  if(banks.has(key))return banks.get(key);
  const group=new THREE.Group();group.name='Opal glass architectural fittings: '+key;parent.add(group);
  const opal=material(0xe4e1d7,.38,.04,{emissive:0xffe6bf,emissiveIntensity:0,envMapIntensity:.15});
  const green=material(0xece6d9,.32,.035,{emissive:0xffe6bf,emissiveIntensity:0,envMapIntensity:.18});
  const bank={group,opal,green,light,base};banks.set(key,bank);architecturalFixtureBanks.push(bank);return bank;
 }
 function mountedPart(group,geometry,mat,position,axis){
  const mesh=new THREE.Mesh(geometry,mat);mesh.position.copy(position);
  if(axis)mesh.quaternion.setFromUnitVectors(up,axis);
  mesh.castShadow=false;mesh.receiveShadow=false;group.add(mesh);return mesh;
 }
 function along(group,mat,radius,length,center,axis,radius2=radius){
  return mountedPart(group,new THREE.CylinderGeometry(radius,radius2,length,12),mat,center,axis);
 }
 function support(group,a,b,mat=frame,r=.022){
  const d=b.clone().sub(a),len=d.length();if(len<.025)return;
  along(group,mat,r,len,a.clone().addScaledVector(d,.5),d.normalize());
 }
 function horizontalRing(group,mat,center,radius,tubeRadius){
  const geo=new THREE.TorusGeometry(radius,tubeRadius,6,48);geo.rotateX(-Math.PI/2);
  return mountedPart(group,geo,mat,center,up);
 }
 function buildLibraryChandelier(group,opal,green,p,anchor){
  // A single contemporary Art Deco-style chandelier, suspended from the library dome apex.
  // Eight opal lanterns are geometry only; one point light illuminates the reading room.
  const hub=p.clone().addScaledVector(up,.17);
  along(group,frame,.17,.08,anchor.clone().addScaledVector(down,.045),up);
  support(group,hub.clone().addScaledVector(up,.05),anchor,frame,.055);
  along(group,frame,.22,.16,hub,up);
  horizontalRing(group,frame,hub,1.12,.038);
  horizontalRing(group,frame,hub.clone().addScaledVector(up,.25),.68,.026);
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4,radial=new THREE.Vector3(Math.cos(a),0,Math.sin(a));
   const rim=hub.clone().addScaledVector(radial,1.12);
   const inner=hub.clone().addScaledVector(radial,.68).addScaledVector(up,.25);
   support(group,hub,inner,frame,.025);support(group,inner,rim,frame,.023);
   along(group,opal,.115,.22,rim.clone().addScaledVector(down,.105),up);
   along(group,frame,.132,.045,rim.clone().addScaledVector(up,.025),up);
   along(group,frame,.132,.045,rim.clone().addScaledVector(down,.235),up);
   along(group,green,.107,.018,rim.clone().addScaledVector(down,.263),up);
  }
  // The actual emitter sits inside the central opal/green downward diffuser.
  along(group,opal,.18,.18,p.clone().addScaledVector(up,.045),up);
  along(group,frame,.195,.035,p.clone().addScaledVector(down,.055),up);
  along(group,green,.17,.018,p.clone().addScaledVector(down,.079),up);
 }
 for(const [light,base] of interiorLights){
  const mount=architecturalMounts.get(light);if(!mount||light.userData.noLiveLight)continue;
  const {anchor,zone,scale}=mount,p=light.position.clone();
  const axis=light.isSpotLight?light.target.position.clone().sub(p).normalize():down.clone();
  const key=zone+(light.userData.sculptureAccent?'-sculpture':light.userData.muralAccent||light.userData.rackAccent?'-art':'');
  const {group,opal,green}=bankFor(key,light.parent,light,base);
  if(light.userData.libraryChandelier){
   buildLibraryChandelier(group,opal,green,p,anchor);
   loadRewireLibraryChandelier(banks.get(key),anchor);continue
  }
  const trim=zone==='lift'?brass:frame,at=t=>p.clone().addScaledVector(axis,t*scale);
  along(group,opal,.144*scale,.18*scale,at(-.135),axis);
  along(group,trim,.155*scale,.052*scale,at(-.245),axis,.148*scale);
  along(group,trim,.160*scale,.04*scale,at(-.035),axis);
  along(group,green,.133*scale,.018*scale,at(-.008),axis);
  const rim=new THREE.TorusGeometry(.144*scale,.012*scale,6,24);
  rim.rotateX(-Math.PI/2);mountedPart(group,rim,trim,at(.004),axis);
  support(group,at(-.245),anchor,trim);
  along(group,trim,.10*scale,.045*scale,anchor.clone().addScaledVector(up,-.018),up);
 }
 for(const {group} of banks.values()){
  batchFurniture(group);group.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=false;if(group.parent===liftCabin)o.layers.enable(3)}});
 }
}

// The optimized author-supplied GLB contains only indexed POSITION/NORMAL meshes
// and three opaque PBR materials. Parse that fixed asset layout locally: no
// extra GLTFLoader/Three instance, textures, transparency or additional lamps.
async function loadRewireLibraryChandelier(bank,anchor){
 const path='assets/models/elsewhere-dev/rewire-orb-chandelier-v45.glb',manager=galleryLoadingManager;
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),12000);manager?.itemStart(path);
 try{
  const response=await fetch(path,{signal:controller.signal});
  if(!response.ok)throw Error('Chandelier asset HTTP '+response.status);
  const buffer=await response.arrayBuffer(),view=new DataView(buffer);
  if(buffer.byteLength<28||view.getUint32(0,true)!==0x46546c67||view.getUint32(4,true)!==2||view.getUint32(8,true)!==buffer.byteLength)throw Error('Invalid chandelier GLB');
  const jsonLength=view.getUint32(12,true),binHeader=20+jsonLength;
  if(view.getUint32(16,true)!==0x4e4f534a||binHeader+8>buffer.byteLength||view.getUint32(binHeader+4,true)!==0x004e4942)throw Error('Invalid chandelier chunks');
  const doc=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,20,jsonLength))),binOffset=binHeader+8;
  function attribute(index,size){
   const a=doc.accessors[index],v=doc.bufferViews[a.bufferView],offset=binOffset+(v.byteOffset||0)+(a.byteOffset||0);
   const C=a.componentType===5126?Float32Array:a.componentType===5123?Uint16Array:a.componentType===5125?Uint32Array:null;
   if(!C||v.buffer!==0||v.byteStride&&v.byteStride!==size*C.BYTES_PER_ELEMENT||offset+a.count*size*C.BYTES_PER_ELEMENT>buffer.byteLength)throw Error('Unsupported chandelier accessor');
   return new THREE.BufferAttribute(new C(buffer,offset,a.count*size),size);
  }
  const glows=[],materials=doc.materials.map(m=>{
   const p=m.pbrMetallicRoughness||{},rgb=p.baseColorFactor||[1,1,1,1],e=m.emissiveFactor;
   const mat=new THREE.MeshStandardMaterial({color:new THREE.Color().setRGB(rgb[0],rgb[1],rgb[2]),metalness:p.metallicFactor??0,roughness:p.roughnessFactor??.65,envMapIntensity:.55,side:THREE.FrontSide});
   if(e&&e.some(v=>v>0)){mat.emissive.setRGB(e[0],e[1],e[2]);mat.emissiveIntensity=0;glows.push(mat)}
   return mat;
  });
  const model=new THREE.Group();model.name='Rewire Custom Orb Chandelier';model.position.copy(anchor);model.scale.setScalar(3.2);
  for(const primitive of doc.meshes[0].primitives){
   const geo=new THREE.BufferGeometry();
   geo.setAttribute('position',attribute(primitive.attributes.POSITION,3));geo.setAttribute('normal',attribute(primitive.attributes.NORMAL,3));geo.setIndex(attribute(primitive.indices,1));
   geo.computeBoundingSphere();const mesh=new THREE.Mesh(geo,materials[primitive.material]);mesh.castShadow=false;mesh.receiveShadow=false;model.add(mesh);
  }
  // The cover and suspension are already part of the authored model;
  // replace the procedural fallback only after the actual model has loaded.
  for(const child of [...bank.group.children]){bank.group.remove(child);child.geometry?.dispose()}
  bank.group.add(model);bank.importedGlows=glows;
  lastLibraryLighting=-1;lastMaterialScanFloor=null;syncArchitecturalFixtures();
 }catch(error){console.warn('Library chandelier model unavailable; using built-in fallback',error)}finally{clearTimeout(timeout);manager?.itemEnd(path)}
}
function syncArchitecturalFixtures(){
 for(const {light,base,green,opal,importedGlows} of architecturalFixtureBanks){
  const brightness=light.visible?Math.min(1.25,Math.max(0,light.intensity/Math.max(.001,base))):0;
  green.emissiveIntensity=.9*brightness;opal.emissiveIntensity=1.6*brightness;if(importedGlows)for(const m of importedGlows)m.emissiveIntensity=2.2*brightness;
 }
}

function consolidateGroundLighting(){
 // Keep all individual sculpture accents and the existing atrium/library/lift.
 // Other ground-floor rooms use one broad ceiling emitter rather than pairs
 // of point lights plus wall/rack spot banks.
 if(leanGalleryLighting){
  const pairs=new Map();
  for(const entry of interiorLights){
   const [l]=entry;if(l.userData.ceilingFill){
    const p=l.position,key=p.x<-10?'west':p.x>10?'shop':p.z<-9?'north':null;
    if(key){if(!pairs.has(key))pairs.set(key,[]);pairs.get(key).push(entry)}
   }
   if(l.userData.wallWash||l.userData.rackAccent)l.userData.noLiveLight=true;
  }
  for(const list of pairs.values()){
   if(list.length<2)continue;
   const [first]=list[0],sum=list.reduce((a,[,power])=>a+power,0);
   first.position.z=list.reduce((a,[l])=>a+l.position.z,0)/list.length;
   list[0][1]=sum*.90;first.intensity=list[0][1];first.distance=25;
   for(const [l] of list.slice(1))l.userData.noLiveLight=true;
  }
 }
 if(muralMode!=='original')for(const [l] of interiorLights)if(l.userData.muralAccent)l.userData.noLiveLight=true;
 for(const [l] of interiorLights)if(l.userData.noLiveLight)l.visible=false;
}
function addNightLighting(){
 // Retain the original bank as a diagnostic option, with the lean mode default.
 scene.traverse(o=>{if((o.isPointLight||o.isSpotLight)&&!o.userData.saunaLight)interiorLights.push([o,o.intensity])});
 consolidateGroundLighting();prepareArchitecturalMounts();bakeQuietmanWash();buildArchitecturalFixtures();
 const points=[[-31.6,-5,-29.6,-3],[-31.6,5,-29.6,3],[31.6,-5,29.6,-3],[31.6,5,29.6,3],[-12,-20,-9.6,-20],[12,-20,9.6,-20],[-6.5,-29,-6,-26.8],[6.5,-29,6,-26.8],[-12,21,-9.2,21],[12,21,9.2,21],[0,34,0,30.5]];
 const fixtureMat=material(0x393e3d,.46,.25);const glowMat=new THREE.MeshBasicMaterial({color:0xffe6b5});glowMat.userData.nightFixture=true;
 for(const [x,z,tx,tz] of points){const l=new THREE.SpotLight(0xffdca2,0,19,Math.PI/4,.88,1.6);l.position.set(x,.32,z);l.target.position.set(tx,6.1,tz);scene.add(l,l.target);exteriorLights.push([l,115]);
  const b=new THREE.Mesh(new THREE.CylinderGeometry(.13,.17,.22,14),fixtureMat);b.position.set(x,.12,z);scene.add(b);
  const a=new THREE.Mesh(new THREE.SphereGeometry(.055,10,8),glowMat);a.position.set(x,.25,z);scene.add(a)
 }
 // Warm pathway pools, kept small and unobtrusive.
 for(const [x,z] of [[-8,-34],[8,-34],[-10,-44],[10,-44],[-5,-54],[5,-54],[-34,-16],[34,-16],[-22,31],[22,31]]){
  const l=new THREE.PointLight(0xffcb82,0,7,2);l.position.set(x,.65,z);scene.add(l);exteriorLights.push([l,13]);
  const stem=new THREE.Mesh(new THREE.CylinderGeometry(.045,.065,.75,12),fixtureMat);stem.position.set(x,.375,z);scene.add(stem);
  const glow=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),glowMat);glow.position.set(x,.77,z);scene.add(glow)
 }
}
let activeLightLevel='',libraryDimmerOverride=1,buildingLightLevel=.45,readingLampOn=false,sunBaseIntensity=0,sculptureFade=0;
try{const saved=localStorage.getItem('elsewhere-ambient-light-v2');if(saved!==null&&Number.isFinite(Number(saved)))buildingLightLevel=Math.max(0,Math.min(1,Number(saved)))}catch{}
function syncBuildingDimmer(){const value=Math.round(buildingLightLevel*100),input=$('building-light-slider'),output=$('building-light-value');if(input)input.value=String(value);if(output)output.textContent=value+'%'}
function syncReadingLamp(){const b=$('reading-lamp');if(!b)return;const hidden=level!==2||!!liftTravel||room==='terrace';if(b.hidden!==hidden)b.hidden=hidden;const label=readingLampOn?'Reading lamp on':'Reading lamp off';if(b.textContent!==label){b.textContent=label;b.setAttribute('aria-pressed',String(readingLampOn))}}
function setBuildingDimmer(value){buildingLightLevel=THREE.MathUtils.clamp(Number(value)/100,0,1);try{localStorage.setItem('elsewhere-ambient-light-v2',String(buildingLightLevel))}catch{}applyBuildingLights();activeLightLevel='';lastLibraryLighting='';updateLightVisibility();syncBuildingDimmer();if(pondReflection)pondReflection.invalidate();if(undergroundRoot)setUgLighting(ugMode)}
const libraryDayFactor=()=>THREE.MathUtils.smoothstep(daylight,.015,.80);
const libraryOverheadLevel=()=>libraryDimmerOverride??(.25+.75*libraryDayFactor());
function syncLibraryDimmer(){
 const value=Math.round(libraryOverheadLevel()*100),input=$('library-light-slider'),output=$('library-light-value');
 if(input)input.value=String(value);if(output)output.textContent=value+'%';
}
function setLibraryDimmer(value){
 libraryDimmerOverride=THREE.MathUtils.clamp(Number(value)/100,0,1);
 applyBuildingLights();
 activeLightLevel='';lastLibraryLighting=-1;updateLightVisibility();syncLibraryDimmer();
}

const originalEnvironmentIntensity=new Map(),libraryLabels=new Set(),libraryShades=new Set(),readingGlows=new Map();
let lastLibraryLighting=-1,lastMaterialScanFloor=null;
function registerLightingMaterials(root){
 root.traverse(o=>{if(!o.isMesh)return;for(const m of Array.isArray(o.material)?o.material:[o.material]){
  if(m?.isMeshStandardMaterial&&!originalEnvironmentIntensity.has(m))originalEnvironmentIntensity.set(m,m.envMapIntensity);
  if(m?.userData.libraryBookLabel)libraryLabels.add(m);
  if(m?.userData.libraryLampShade)libraryShades.add(m);if(m?.userData.readingGlow&&!readingGlows.has(m))readingGlows.set(m,m.color.clone());
 }});
}
function updateLibraryLighting(){
 const floor=liftVisibleFloor(),master=buildingLightLevel;
 const lightFactor=floor===2&&room!=='terrace'?Math.max(libraryDayFactor(),libraryOverheadLevel()):1,key=[master,lightFactor,daylight,readingLampOn].join('|');
 if(key===lastLibraryLighting)return;
 lastLibraryLighting=key;
 // At zero overhead light, retain the reading lamp and tiny navigation fill.
 // Update material scalars on floor or time-of-day changes, never on every animation frame.
 if(lastMaterialScanFloor===null||!originalEnvironmentIntensity.size){lastMaterialScanFloor=floor;registerLightingMaterials(scene);}
 for(const [m,base] of originalEnvironmentIntensity)m.envMapIntensity=base*master*(.035+.965*lightFactor);
 for(const m of libraryLabels)m.color.setScalar(.12+.88*master*lightFactor);
 for(const m of libraryShades)m.emissiveIntensity=readingLampOn?.33*nightAmount:0;
 for(const [m,base] of readingGlows)m.color.copy(base).multiplyScalar(readingLampOn?1:.08);
 if(ambientLight)ambientLight.intensity=(.32+1.38*daylight)*master*(.14+.86*lightFactor);
 if(sunLight)sunLight.intensity=sunBaseIntensity;
 if(glass)glass.emissiveIntensity=.20*nightAmount*master*lightFactor;
}
function sculptureLightTarget(){
 if(liftVisibleFloor()!==0)return 0;
 if(!leanGalleryLighting||room==='west')return 1;
 if(room!=='atrium')return 0;
 // Start well before the Gallery II arch, reaching full brightness before
 // the visitor crosses the threshold. No hard cutoff at the doorway.
 const p=camera.position;
 return (1-THREE.MathUtils.smoothstep(p.x,-7.5,-1))*(1-THREE.MathUtils.smoothstep(Math.abs(p.z),4,8));
}
function updateSculptureLighting(dt,snap=false){
 const target=sculptureLightTarget(),old=sculptureFade;
 if(snap||liftVisibleFloor()!==0||!leanGalleryLighting)sculptureFade=target;
 else {
  const delta=target-old,step=Math.max(0,dt)*1.3;
  sculptureFade=Math.abs(delta)<=step?target:old+Math.sign(delta)*step;
 }
 let changed=Math.abs(old-sculptureFade)>.000001;
 for(const [l,base] of interiorLights){
  if(!l.userData.sculptureAccent)continue;
  const visible=liftVisibleFloor()===0&&sculptureFade>.0001;
  if(l.visible!==visible){l.visible=visible;changed=true}
  const intensity=base*sculptureFade;if(l.intensity!==intensity){l.intensity=intensity;changed=true}
 }
 if(changed)syncArchitecturalFixtures();
}
function updateLightVisibility(){
 // Keep each landing lit exactly as it is when visited on foot. Switch the light
 // bank only in the enclosed part of the shaft, not while a doorway is visible.
 const activeFloor=liftVisibleFloor(),floorVisible=f=>f===activeFloor;
 const p=camera.position;
 const exteriorAllowed=!leanGalleryLighting||['garden','terrace','sauna','meditation','library','escape'].includes(room)||room==='north'&&p.z<-21&&Math.abs(p.x)<6;
 const key=activeFloor+'|'+(nightAmount>.015)+'|'+(daylight>.015)+'|'+(libraryOverheadLevel()>.001)+'|'+room+'|'+exteriorAllowed+'|'+buildingLightLevel+'|'+readingLampOn;if(activeLightLevel===key)return;activeLightLevel=key;
 for(const [l] of interiorLights){
  if(l.parent===liftCabin){l.visible=true;continue}
  if(l.userData.noLiveLight){l.visible=false;continue}
  if(l.userData.sculptureAccent){l.visible=floorVisible(0)&&sculptureFade>.0001;continue}
  const pos=l.getWorldPosition(new THREE.Vector3()),floor=l.userData.fixtureFloor??(pos.y>=LEVEL*2-.5?2:pos.y>=LEVEL-.5?1:0);
  l.visible=floorVisible(floor)&&(!(l.userData.muralAccent||l.userData.rackAccent)||room==='shop')&&(l.userData.sculptureAccent||l.userData.libraryReadingLamp?(!l.userData.libraryReadingLamp||readingLampOn):buildingLightLevel>.001)&&(l.userData.libraryOverhead?libraryOverheadLevel()>.001:(!l.userData.libraryDaylight||daylight>.015));
 }
 // Keep the facade bank outdoors and before the entrance opens. Do not spend
 // its light-loop cost inside opaque exhibition rooms.
 // The front entrance pair (indices 6 and 7) must not disappear behind the side-bank cap.
 for(let i=0;i<exteriorLights.length;i++)exteriorLights[i][0].visible=activeFloor>=0&&nightAmount>.015&&(i<8)&&exteriorAllowed&&(!leanGalleryLighting||buildingLightLevel>.001);
 syncArchitecturalFixtures();
 updateLibraryLighting();
}
function applyBuildingLights(){
 ugFloorLightUniform.value=buildingLightLevel;ugMarbleReflection?.invalidate();
 if(entranceSignMaterial)entranceSignMaterial.emissiveIntensity=.20*nightAmount*buildingLightLevel;
 for(const sign of roomSignLighting){sign.mat.emissiveIntensity=(.13+.24*nightAmount)*buildingLightLevel;sign.glow.opacity=(.25+.49*nightAmount)*buildingLightLevel}
 for(const [light,base] of interiorLights){
  if(light.parent===liftCabin){light.intensity=base;continue}
  if(light.userData.sculptureAccent){light.intensity=base*sculptureFade;continue}
  if(light.userData.libraryReadingLamp){light.intensity=readingLampOn?base*(.94+nightAmount*.62):0;light.visible=level===2&&readingLampOn;continue}
  const factor=light.userData.libraryOverhead?.94*libraryOverheadLevel():light.userData.libraryDaylight?.94*libraryDayFactor():.94+nightAmount*.25;
  light.intensity=base*factor*buildingLightLevel;
 }
 for(let i=0;i<exteriorLights.length;i++){const [light,base]=exteriorLights[i];light.intensity=base*nightAmount*.55*buildingLightLevel}
 if(v9Skylight)v9Skylight.color.setRGB(.74+.26*daylight,.80+.20*daylight,.85+.15*daylight);if(panel)panel.color.setRGB(.86+.10*daylight,.76+.12*daylight,.62+.15*daylight).multiplyScalar(buildingLightLevel);
 if(amber)amber.color.setRGB(1,.65+.16*daylight,.31+.24*daylight).multiplyScalar(buildingLightLevel);
 syncArchitecturalFixtures();syncQuietmanWash();
}
function setTimeOfDay(hour){
 dayHour=((Number(hour)%24)+24)%24;const theta=(dayHour-6)/24*Math.PI*2,alt=Math.sin(theta);
 daylight=THREE.MathUtils.smoothstep(alt,-.18,.34);nightAmount=1-daylight;
 const twilight=Math.max(0,1-Math.abs(alt)/.38);
 const dir=new THREE.Vector3(Math.cos(theta)*.88,Math.max(-.25,alt),-.42).normalize();
 if(skyUniforms){skyUniforms.uDay.value=daylight;skyUniforms.uTwilight.value=twilight;skyUniforms.uSunDir.value.copy(dir);skyUniforms.uMoonDir.value.set(Math.cos(theta+Math.PI)*.88,Math.max(-.25,Math.sin(theta+Math.PI)),-.42).normalize()}
 if(sunLight){sunLight.position.copy(dir).multiplyScalar(44).add(new THREE.Vector3(0,5,-12));sunLight.position.y=Math.max(4,sunLight.position.y);sunBaseIntensity=2.3*THREE.MathUtils.smoothstep(alt,-.04,.5);sunLight.intensity=sunBaseIntensity;sunLight.color.setRGB(1,.89+.10*daylight,.72+.24*daylight);sunLight.castShadow=alt>-.025;if(passSunDirection)passSunDirection.copy(sunLight.position).sub(sunLight.target.position).normalize()}
 if(ambientLight){ambientLight.intensity=.32+1.38*daylight;ambientLight.color.setRGB(.42+.49*daylight,.55+.40*daylight,.85+.15*daylight);ambientLight.groundColor.setRGB(.17+.49*daylight,.19+.44*daylight,.25+.33*daylight)}
 applyBuildingLights();activeLightLevel='';updateLightVisibility();updateAmbience(0);
 if(glass){glass.color.setRGB(.70+.15*daylight,.78+.17*daylight,.79+.17*daylight);glass.emissive=new THREE.Color(0xffcf88);glass.emissiveIntensity=.20*nightAmount}
 // Refresh the library's night-only indirect fill even when the floor has not changed.
 lastLibraryLighting=-1;updateLibraryLighting();syncLibraryDimmer();syncBuildingDimmer();
 if(panel)panel.color.setRGB(.86+.10*daylight,.76+.12*daylight,.62+.15*daylight).multiplyScalar(buildingLightLevel);
 if(amber)amber.color.setRGB(1,.65+.16*daylight,.31+.24*daylight).multiplyScalar(buildingLightLevel);
 if(!gardenTint)gardenTint=new THREE.Color();gardenTint.setRGB(.055+.745*daylight,.075+.805*daylight,.12+.68*daylight);
 if(scene.fog)scene.fog.color.setRGB(.009+.11*daylight,.014+.17*daylight,.025+.13*daylight);
 if(pondReflection){pondReflection.uniforms.uDay.value=daylight;pondReflection.invalidate()}
 if(renderer)renderer.shadowMap.needsUpdate=true;
 $('time-slider').value=String(dayHour);
 const mins=Math.round(dayHour*60)%1440;const text=String(Math.floor(mins/60)).padStart(2,'0')+':'+String(mins%60).padStart(2,'0');$('time-display').textContent=text;
}
function makeReflectingWater(geo,x,z,rx,rz){
 const waterY=.055;
 const rt=new THREE.WebGLRenderTarget(384,240,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:true});
 const matrix=new THREE.Matrix4(),mirror=new THREE.PerspectiveCamera();
 const uniforms={uTime:{value:0},uDay:{value:daylight},uLiveReflection:{value:0},uReflection:{value:rt.texture},uMatrix:{value:matrix}};
 const mat=new THREE.ShaderMaterial({uniforms,toneMapped:false,
 vertexShader:`uniform mat4 uMatrix;varying vec3 vWorld;varying vec4 vReflect;void main(){vWorld=(modelMatrix*vec4(position,1.)).xyz;vReflect=uMatrix*vec4(vWorld,1.);gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}`,
 fragmentShader:`uniform float uTime;uniform float uDay;uniform float uLiveReflection;uniform sampler2D uReflection;varying vec3 vWorld;varying vec4 vReflect;
 void main(){vec2 p=vWorld.xz;float a=sin(dot(p,vec2(2.4,1.2))+uTime*.68),b=sin(dot(p,vec2(-1.3,3.8))-uTime*.52),c=sin(dot(p,vec2(5.,-2.9))+uTime*.86);
 vec3 n=normalize(vec3(.031*a+.010*c,1.,.026*b+.012*c));vec3 v=normalize(cameraPosition-vWorld);
 vec2 uv=vReflect.xy/max(.001,vReflect.w);uv+=vec2(.008*a+.003*c,.007*b-.003*c);
 vec3 refl=texture2D(uReflection,clamp(uv,vec2(.003),vec2(.997))).rgb;
 float edge=smoothstep(.0,.018,uv.x)*smoothstep(.0,.018,uv.y)*smoothstep(.0,.018,1.-uv.x)*smoothstep(.0,.018,1.-uv.y)*step(.001,vReflect.w);
 float f=.27+.70*pow(1.-clamp(dot(n,v),0.,1.),4.);
 vec3 deep=mix(vec3(.007,.016,.028),vec3(.027,.115,.14),uDay);
 vec3 sky=mix(vec3(.019,.032,.054),vec3(.21,.35,.42),uDay);vec3 color=mix(deep,mix(sky,refl,uLiveReflection*edge),f);color+=.006*uDay*(a+b);
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
 }`});
 const pond=new THREE.Mesh(geo,mat);pond.rotation.x=-Math.PI/2;pond.scale.set(rx,rz,1);pond.position.set(x,waterY,z);scene.add(pond);gardenWater=uniforms.uTime;
 const normal=new THREE.Vector3(0,1,0),plane=new THREE.Plane(),clip=new THREE.Vector4(),q=new THREE.Vector4(),direction=new THREE.Vector3(),up=new THREE.Vector3(),target=new THREE.Vector3();
 const frustum=new THREE.Frustum(),viewProj=new THREE.Matrix4();let lastReflection=-1,previousPos=new THREE.Vector3(1e6,0,0),previousQuat=new THREE.Quaternion(),dirty=true,reflectionCost=0,nextRetry=0,frameAverage=16.7,resolution=640,lastAspect=0,lastResize=0,insideView=false;
 const refresh=(viewCamera,force=false)=>{
  // A desktop-only live mirror pass. Mobile/low-res retains analytic water.
  if(lowRes||mobileVisitor){uniforms.uLiveReflection.value=0;dirty=true;insideView=false;return;}
  if(!force&&(viewCamera.position.y<waterY||viewCamera.position.y>5||viewCamera.position.distanceTo(pond.position)>44)){uniforms.uLiveReflection.value=0;insideView=false;return;}
  viewCamera.updateMatrixWorld(true);if(!force){frustum.setFromProjectionMatrix(viewProj.multiplyMatrices(viewCamera.projectionMatrix,viewCamera.matrixWorldInverse));if(!frustum.intersectsObject(pond)){uniforms.uLiveReflection.value=0;insideView=false;return;}}
  const now=performance.now();if(now<nextRetry)return;
  if(!insideView){dirty=true;insideView=true}
  const moved=previousPos.distanceToSquared(viewCamera.position)>.0007||1-Math.abs(previousQuat.dot(viewCamera.quaternion))>.00001;
  // Refresh while the water is visible, increasing cadence as the visitor moves.
  // Limit reflection GPU/CPU cost dynamically; no skipped main-scene frames.
  const interval=Math.min(250,Math.max(moved||dirty?42:100,reflectionCost*4,frameAverage>30?frameAverage*2.7:0));
  if(!force&&lastReflection>=0&&now-lastReflection<interval)return;
  const aspect=viewCamera.aspect||1;
  if(now-lastResize>2200||aspect!==lastAspect||lastReflection<0){
   const desired=frameAverage>36||reflectionCost>18?384:frameAverage>25||reflectionCost>9?512:640;
   if(lastReflection<0||Math.abs(aspect-lastAspect)>.001||desired!==resolution){resolution=desired;const w=aspect>=1?resolution:Math.max(180,Math.round(resolution*aspect)),h=aspect>=1?Math.max(180,Math.round(resolution/aspect)):resolution;if(rt.width!==w||rt.height!==h){rt.setSize(w,h);uniforms.uLiveReflection.value=0;}lastAspect=aspect}
   lastResize=now;
  }
  const reflectionStart=performance.now();lastReflection=now;dirty=false;previousPos.copy(viewCamera.position);previousQuat.copy(viewCamera.quaternion);
  mirror.position.copy(viewCamera.position);mirror.position.y=2*waterY-viewCamera.position.y;
  viewCamera.getWorldDirection(direction);direction.reflect(normal);
  up.set(0,1,0).applyQuaternion(viewCamera.quaternion).reflect(normal);mirror.up.copy(up);
  target.copy(mirror.position).add(direction);mirror.lookAt(target);mirror.updateMatrixWorld(true);
  mirror.far=viewCamera.far;mirror.near=viewCamera.near;mirror.projectionMatrix.copy(viewCamera.projectionMatrix);
  matrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(mirror.projectionMatrix).multiply(mirror.matrixWorldInverse);
  // Oblique near-plane clip, keeping only scenery above the reflected water surface.
  plane.setFromNormalAndCoplanarPoint(normal,pond.position).applyMatrix4(mirror.matrixWorldInverse);
  clip.set(plane.normal.x,plane.normal.y,plane.normal.z,plane.constant);const p=mirror.projectionMatrix.elements;
  q.set((Math.sign(clip.x)+p[8])/p[0],(Math.sign(clip.y)+p[9])/p[5],-1.,(1.+p[10])/p[14]);
  const denom=clip.dot(q);if(Math.abs(denom)<.00001){uniforms.uLiveReflection.value=0;return}clip.multiplyScalar(2./denom);p[2]=clip.x;p[6]=clip.y;p[10]=clip.z+1.-.003;p[14]=clip.w;mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert();
  const prior=renderer.getRenderTarget(),shadow=renderer.shadowMap.autoUpdate,shadowDirty=renderer.shadowMap.needsUpdate,xr=renderer.xr.enabled;
  const atmosphericObjects=gardenNature?[gardenNature.fireflies,gardenNature.birds]:[],atmosphericVisibility=atmosphericObjects.map(o=>o.visible);
  for(const o of atmosphericObjects)o.visible=false;
  pond.visible=false;renderer.xr.enabled=false;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=false;mirror.layers.set(0);
  try{renderer.setRenderTarget(rt);renderer.state.buffers.depth.setMask(true);renderer.clear();renderer.render(scene,mirror);uniforms.uLiveReflection.value=1}
  catch(e){uniforms.uLiveReflection.value=0;dirty=true;nextRetry=performance.now()+2400;console.warn('Pond reflection will retry:',e)}
  finally{renderer.setRenderTarget(prior);renderer.xr.enabled=xr;renderer.shadowMap.autoUpdate=shadow;renderer.shadowMap.needsUpdate=shadowDirty;pond.visible=true;atmosphericObjects.forEach((o,i)=>o.visible=atmosphericVisibility[i]);reflectionCost=.75*reflectionCost+.25*(performance.now()-reflectionStart)}
 };
 pondReflection={pond,uniforms,target:rt,refresh,invalidate:()=>{dirty=true},sampleFrame:ms=>{if(ms>0&&ms<150)frameAverage=frameAverage*.92+ms*.08}};return pond;
}
// Warm the persistent render target before opening the gallery, not at the doorway.
function warmPondReflection(){if(lowRes||mobileVisitor||!pondReflection)return;try{const view=camera.clone();view.position.set(0,1.68,-30.5);view.rotation.set(0,0,0);view.updateMatrixWorld(true);scene.updateMatrixWorld(true);pondReflection.refresh(view,true)}catch(e){console.warn('Pond reflection warm-up:',e)}}
function initPondAudio(){
 const ctx=environmentAudio();if(!ctx)return;
 if(!pondGain)try{
  pondGain=ctx.createGain();pondGain.gain.value=0;
  pondPan=ctx.createPanner();pondPan.panningModel='equalpower';pondPan.distanceModel='linear';pondPan.rolloffFactor=0;
  pondGain.connect(pondPan).connect(ctx.destination);pondAudio={url:'assets/audio/elsewhere-pond.mp3',gain:pondGain,source:null,pending:null};
 }catch(e){console.warn('Pond audio unavailable',e)}
 if(pondAudio)startSeamlessLoop(pondAudio,.85);if(ctx.state==='suspended')ctx.resume().catch(()=>{});
}
function updatePondAudio(){
 if(!pondCtx||!pondGain||!pondPan||!camera)return;
 const p=camera.position,dx=p.x,dz=p.z+44,d=Math.hypot(dx/5.34,dz/7.34);
 const reach=Math.max(0,(d-1)*Math.min(5.34,7.34));
 const volume=!journey&&soundEnabled&&!dialog.open&&!document.hidden&&!gardenActive&&!level&&!liftTravel&&stairProgress===null&&reach<22?outsideAcousticGain()*.32*fxLevel*Math.pow(1-THREE.MathUtils.clamp(reach/22,0,1),2.3):0;
 const t=pondCtx.currentTime;pondGain.gain.setTargetAtTime(volume,t,.35);
 const sx=gardenActive?p.x:0,sz=gardenActive?p.z-1:-44;
 if(pondPan.positionX){pondPan.positionX.value=sx;pondPan.positionY.value=.16;pondPan.positionZ.value=sz}
 else pondPan.setPosition(sx,.16,sz);
 const l=pondCtx.listener;const f=new THREE.Vector3();camera.getWorldDirection(f);
 if(l.positionX){l.positionX.value=p.x;l.positionY.value=p.y;l.positionZ.value=p.z;l.forwardX.value=f.x;l.forwardY.value=f.y;l.forwardZ.value=f.z;l.upX.value=0;l.upY.value=1;l.upZ.value=0}
 else{l.setPosition(p.x,p.y,p.z);l.setOrientation(f.x,f.y,f.z,0,1,0)}
}

function build(products){
 const detail=pbrSet('wall'),marble={map:pbrTexture('marble-color',true)},timber=pbrSet('wood');detail.map.userData.wallFinish=true;detail.normalMap=null;detail.roughnessMap=null;
 stone=concreteMaterial(0xffffff,.55,marble);stone.normalScale.set(.21,.21);stone.envMapIntensity=.55;
 wall=concreteMaterial(0xe5e2dc,.90,detail);ceiling=concreteMaterial(0xece7df,.91,detail,THREE.DoubleSide);archStone=concreteMaterial(0xd0cdc6,.85,detail);
 glass=new THREE.MeshPhysicalMaterial({color:0xc9d2d0,roughness:.08,metalness:.08,transparent:true,opacity:.16,depthWrite:false,side:THREE.DoubleSide,envMapIntensity:.7});
 wood=material(0xdfc9af,.70,.0,{...timber,normalScale:new THREE.Vector2(.25,.25),envMapIntensity:.45});wood.userData.wood=true;
 metal=material(0x494845,.35,.60,{envMapIntensity:.55});plinth=material(0xe5dece,.72);panel=new THREE.MeshBasicMaterial({color:0xe9deca,side:THREE.DoubleSide});amber=new THREE.MeshBasicMaterial({color:0xeccba3});
 darkWall=concreteMaterial(0x272725,.93,detail,THREE.DoubleSide);darkFloor=concreteMaterial(0x393631,.89,detail);softShadow=new THREE.MeshBasicMaterial({map:shadowTexture(),transparent:true,depthWrite:false});
 // Structural foundation below the finish planes joins the building to the lawn.
 const foot=concreteClone(archStone);foot.fog=true;
 for(const [w,d,x,z] of [[60.38,18.38,0,0],[20.38,18.18,0,-18],[5.04,1.04,0,-27.5],[5.6,2.95,0,10.1]]){const f=box(w,.36,d,x,-.22,z,foot,{shadow:false});f.name='Grounded gallery foundation';}
 floor(20,18,0,0);for(const [x,z] of [[0,-18],[-20,0],[20,0]]){floor(20,18,x,z);overhead(x,z,20,18)}
 horizontal(9.15,-30,-10);horizontal(9.15,10,30);horizontal(9,-10,10,5.2,'south');horizontal(-27.15,-10,10,5.2,'north');archPortal(0,-27.15,0);vertical(-10.15,-27,-9);vertical(10.15,-27,-9);
 horizontal(-9.15,-30,-10);horizontal(-9.15,10,30);vertical(-30.15,-9,9);vertical(30.15,-9,9);
 horizontal(-9,-10,10,5.2);vertical(-10,-9,9,5.2);vertical(10,-9,9,5.2);archPortal(0,-9,0);archPortal(-10,0,Math.PI/2);archPortal(10,0,-Math.PI/2);

 // Eye-level directional signage, mounted on the correct side of each portal.
 doorwayPlaque(['GALLERY I'],5.05,2.08,-8.79,0);
 doorwayPlaque(['GALLERY II'],-9.79,2.08,-5.05,Math.PI/2);
 doorwayPlaque(['GIFT SHOP'],9.79,2.08,-5.05,-Math.PI/2);
 const domeLabel=makePlane(2.35,.42,new THREE.MeshBasicMaterial({map:textTexture(['PROJECTION DOME'],1024,256,{gold:true}),transparent:true,depthWrite:false,toneMapped:false}),0,4.60,8.83,Math.PI);domeLabel.name='Projection dome arch sign';domeLabel.userData.bakeFlat=true;
 passWallPoster('light-machine-poster.webp','Light Machine film poster',1.40,2.10,5.05,2.65,8.83,Math.PI);
 doorwayPlaque(['ATRIUM'],5.05,2.08,-9.21,Math.PI);
 doorwayPlaque(['ATRIUM'],-10.21,2.08,-5.05,-Math.PI/2);
 doorwayPlaque(['ATRIUM'],10.21,2.08,-5.05,Math.PI/2);

 // Gallery I: larger rectangular works, with clear wall and portal spacing.
 const northSlots=[
  [-6.65,-26.91,0],[6.65,-26.91,0],
  ...[-24,-20,-16,-12].map(z=>[-9.91,z,Math.PI/2]),
  ...[-24,-20,-16,-12].map(z=>[9.91,z,-Math.PI/2]),
  [-7.3,-9.19,Math.PI],[7.3,-9.19,Math.PI]
 ];
 northSlots.forEach(([x,z,r],i)=>artFrame(northArtwork[i],x,z,r));
 // Gallery II: reclaimed timber and sculptures. The two works moved away from the front entrance hang on the north wall.
 const woodSlots=[[-26,-8.91,0],[-20,-8.91,0],[-14,-8.91,0],[-26,8.91,Math.PI],[-20,8.91,Math.PI],[-14,8.91,Math.PI],[-29.91,-5.7,Math.PI/2],[-29.91,0,Math.PI/2],[-29.91,5.7,Math.PI/2]];
 woodSlots.forEach(([x,z,r],i)=>artFrame(westArtwork[i],x,z,r));
 scottArt.forEach((item,i)=>artFrame(item,-8.25+i*1.72,-8.78,0,0,scene,{room:"atrium",maxW:1.35,maxH:1.35}));
 buildWilfDriftwood();buildWilfBioSign();buildOwl();
 for(const [x,z,r] of [[-9.91,-18,Math.PI/2],[9.91,-18,-Math.PI/2],[0,-26.91,0],[-20,-8.91,0],[-20,8.91,Math.PI]])exhibitionWallWash(x,z,r);
 

 buildQuietmanMural();buildPostcardRack();
 {
 const albums=products.filter(p=>p.category==='Album'),others=products.filter(p=>p.category!=='Album');
 productShelf(28.9,-4.4,-Math.PI/2,'Black Unicorn Records',albums.slice(0,8));
 productShelf(28.9,4.0,-Math.PI/2,'Black Unicorn Albums',albums.slice(8,16));
 productShelf(15.6,-7.7,0,'Music & merchandise',others.slice(0,8));
 productShelf(23.0,-7.7,0,'Editions & collections',others.slice(8,16));
 renderer.shadowMap.needsUpdate=true
 }buildWorld();buildGarden();closeAtriumRoofCorners();buildUpperGallery();buildLibrary();carveLiftShaft(liftShaft,true);carveLiftShaft({x0:UG.stair.x0,x1:UG.stair.x1,z0:UG.stair.z0,z1:exitSouth(),y0:-.24,y1:.18},true);const beforeLift=new Set(scene.children);buildLift();passWallPoster('sunleaf-poster.webp','Sunleaf Saunas poster',1.52,1.90,10.655,2.50,LIFT.z,Math.PI/2);for(const obj of scene.children)if(!beforeLift.has(obj))obj.traverse(o=>o.layers.enable(3));buildExitPavilion();const beforeDome=new Set(scene.children);buildDome();for(const obj of scene.children)if(!beforeDome.has(obj))obj.traverse(o=>o.layers.enable(2));buildSlidingDoors();buildGrandEntrance();exteriorShell();
 // Architectural sky: a single soft directional source and diffuse environmental fill.
 for(const [x,z] of [[-5,-4],[5,-4],[-5,4],[5,4]]){const lamp=new THREE.PointLight(0xffe9cf,39,12,2);lamp.position.set(x,5.75,z);scene.add(lamp)}const hemi=new THREE.HemisphereLight(0xeaf4ff,0xb6aea1,1.7);ambientLight=hemi;hemi.layers.enable(2);scene.add(hemi);const sun=new THREE.DirectionalLight(0xfff4df,2.1);sunLight=sun;sun.position.set(-25,40,5);sun.target.position.set(0,0,-23);sun.castShadow=true;sun.shadow.mapSize.set(mobileVisitor?1024:1536,mobileVisitor?1024:1536);Object.assign(sun.shadow.camera,{left:-59,right:59,top:59,bottom:-59,near:1,far:145});sun.shadow.normalBias=.012;sun.shadow.bias=-.00004;sun.shadow.radius=2;scene.add(sun,sun.target);addNightLighting();setTimeOfDay(dayHour);updateLightVisibility()
}
function groundBuilding(x,z){return (Math.abs(x)<10.3&&z>-27.35&&z<9.3)||(Math.abs(x)<30.3&&Math.abs(z)<9.3)||(Math.abs(x)<2.85&&z>8.6&&z<13.1)||Math.hypot(x,z-DOME.z)<DOME.r+.25}
function walkable(x,z,planning=false){
 const r=.33;if(liftTravel)return false;
 if(level===-1)return basementWalkable(x,z,r,planning);
 if(level===0&&escapeGroundZone(x,z)){if(planning&&z>UG.stair.z0)return false;if(!escapeGroundWalkable(x,z,r))return false;return true}
 if(level===2)return libraryWalkable(x,z);
 if(level){const b=v9UpperBenchBounds;if(b&&x>b.x0-r&&x<b.x1+r&&z>b.z0-r&&z<b.z1+r)return false;const d=ellipse(x,z,9.8,8.75),annex=x>6.70&&x<10.1&&z>3.43&&z<5.96;return annex||(d>.48+r/8.75&&d<1-r/8.75&&!(x>7.23&&z>3.0&&z<3.43)&&!(x>7.23&&z>5.96&&z<6.45))}
 if(x<-47||x>47||z<-83.1||z>74||(z>47&&Math.abs(x-SAUNA.x)>18))return false; // stop on the photographic bank, never walk into a flat image
 
 const d=Math.hypot(x,z-DOME.z),inDoor=Math.abs(x)<2.26&&z<DOME.z&&z>8.6;
 if(!inDoor&&Math.abs(d-DOME.r)<.43)return false;
 if((x/5.65)**2+((z+44)/7.65)**2<1)return false;
 if((!planning&&(saunaDoorBlocked(x,z,r)||grandEntranceBlocked(x,z,r)))||saunaBenchBlocked(x,z,r))return false;
 return !walls.some(b=>b.radius!==undefined?Math.hypot(x-b.cx,z-b.cz)<b.radius+r:x>b.x0-r&&x<b.x1+r&&z>b.z0-r&&z<b.z1+r)
}
function getArtworkOrbitCandidate(){
 if(!started||!camera||dialog.open||liftTravel||seated||stairProgress!==null)return null;
 const p=camera.position;let best=null,bestDist=Infinity;
 for(const t of artworkOrbits){
  if(t.room!==room||t.level!==level)continue;
  const dx=p.x-t.x,dz=p.z-t.z,d=Math.hypot(dx,dz);
  if(d>t.near||d<.01)continue;
  if(t.kind==='wall'&&(Math.cos(Math.atan2(dx,dz)-t.rot)<.32||(Math.sin(yaw)*dx+Math.cos(yaw)*dz)/d<.15))continue;
  if(d<bestDist){best=t;bestDist=d}
 }
 return best;
}
function orbitPoint(t,angle,r){return {x:t.x+Math.sin(angle)*r,z:t.z+Math.cos(angle)*r}}
function orbitPathClear(x1,z1,x2,z2){
 const n=Math.max(1,Math.ceil(Math.hypot(x2-x1,z2-z1)/.18));
 for(let i=1;i<=n;i++){const u=i/n;if(!walkable(x1+(x2-x1)*u,z1+(z2-z1)*u))return false}
 return true;
}
function planArtworkOrbit(t){
 const p=camera.position,dx=p.x-t.x,dz=p.z-t.z,initial=Math.atan2(dx,dz),d=Math.hypot(dx,dz);
 const radii=[Math.max(t.min,Math.min(t.max,d)),(t.min+t.max)/2,t.min,t.max];
 for(const radius of radii)for(const arc of t.kind==='round'?[Math.PI]:[t.arc,t.arc*.65,t.arc*.38]){
  const wall=t.kind==='wall',a=wall?t.rot+Math.max(-arc,Math.min(arc,angDiff(initial,t.rot))):initial;
  const first=orbitPoint(t,a,radius);if(!orbitPathClear(p.x,p.z,first.x,first.z))continue;
  let valid=true;const start=wall?t.rot-arc:a,span=wall?2*arc:Math.PI*2;
  let prev=orbitPoint(t,start,radius);if(!walkable(prev.x,prev.z))continue;
  for(let i=1;i<=48;i++){const q=orbitPoint(t,start+span*i/48,radius);if(!orbitPathClear(prev.x,prev.z,q.x,q.z)){valid=false;break}prev=q}
  if(valid)return {target:t,angle:a,radius,arc,phase:'approach',dir:1};
 }
 return null;
}
function stopArtworkOrbit(){artworkOrbit=null}
function startArtworkOrbit(){
 if(artworkOrbit){stopArtworkOrbit();updateArtworkOrbitUI();return}
 const t=getArtworkOrbitCandidate();if(!t)return;
 const plan=planArtworkOrbit(t);if(!plan){$('art-orbit').title='Move to a clearer position to orbit this artwork';return}
 clearMovement();artworkOrbit=plan;updateArtworkOrbitUI();
}
function advanceArtworkOrbit(dt){
 const o=artworkOrbit;if(!o)return;
 if(dialog.open||liftTravel||seated||stairProgress!==null||level!==o.target.level){stopArtworkOrbit();return}
 const p=camera.position,t=o.target;
 if(o.phase==='approach'){
  const q=orbitPoint(t,o.angle,o.radius),d=Math.hypot(q.x-p.x,q.z-p.z),u=d<.025?1:Math.min(1,dt*1.6/d),x=p.x+(q.x-p.x)*u,z=p.z+(q.z-p.z)*u;
  if(!orbitPathClear(p.x,p.z,x,z)||!tryWalk(x,z)){stopArtworkOrbit();return}
  if(u===1)o.phase='orbit';
 }else{
  let next=o.angle+dt*.27*o.dir;
  if(t.kind==='wall'){
   const lo=t.rot-o.arc,hi=t.rot+o.arc;
   if(next>hi){next=hi;o.dir=-1}else if(next<lo){next=lo;o.dir=1}
  }
  const q=orbitPoint(t,next,o.radius);
  if(!orbitPathClear(p.x,p.z,q.x,q.z)||!tryWalk(q.x,q.z)){stopArtworkOrbit();return}
  o.angle=next;
 }
 const dx=p.x-t.x,dz=p.z-t.z,aimYaw=Math.atan2(dx,dz),aimPitch=Math.atan2(t.y-p.y,Math.hypot(dx,dz)),blend=1-Math.exp(-dt*5);
 yaw+=angDiff(aimYaw,yaw)*blend;pitch+=(aimPitch-pitch)*blend;
}
function updateArtworkOrbitUI(){
 const b=$('art-orbit');if(!b)return;
 orbitCandidate=artworkOrbit?.target||getArtworkOrbitCandidate();
 b.hidden=!orbitCandidate;
 const active=!!artworkOrbit,label=active?'Stop orbit':orbitCandidate?.kind==='wall'?'View angles':'Orbit';
 const key=active+'|'+(orbitCandidate?.title||'')+'|'+label;
 if(key===orbitUIKey)return;orbitUIKey=key;
 b.setAttribute('aria-pressed',String(active));b.setAttribute('aria-label',active?'Stop artwork orbit':label+' · '+(orbitCandidate?.title||'artwork'));b.title=b.getAttribute('aria-label');
 $('orbit-symbol').textContent=active?'■':'⟳';$('orbit-label').textContent=label;
}
function openWomenAndWords(){
 const root=new URL('./',location.href),content=el('div','women-and-words-reader'),status=el('p','women-book-status','Preparing the book…');content.append(status);showDialog('Women and Words',content);dialog.classList.add('reading-view');
 fetch(new URL('manifest.json',root),{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('Book not published');return r.json()}).then(m=>{
  const pages=m.pages.map(p=>p.file),all=[m.cover,...pages,m.back];if(!pages.length)throw Error('No pages');const narrow=matchMedia('(max-width: 700px) or (orientation: portrait)').matches;
  const spreads=narrow?all.map(p=>[p]):[[m.cover],[null,pages[0]],...Array.from({length:Math.ceil((pages.length-1)/2)},(_,i)=>pages.slice(1+i*2,3+i*2)),[m.back]];
  let index=0;const stage=el('div','women-book-stage'),nav=el('div','women-book-nav'),prev=el('button','pill','← Previous'),next=el('button','pill','Next →'),counter=el('span','');prev.type=next.type='button';counter.setAttribute('aria-live','polite');nav.append(prev,counter,next);content.replaceChildren(stage,nav);
  function update(){stage.replaceChildren();const spread=spreads[index];stage.classList.toggle('single',spread.length===1);for(const path of spread){if(!path){stage.append(el('div','women-book-blank'));continue}const img=el('img');img.alt=path===m.cover?'Front cover':path===m.back?'Back cover':'Page '+(pages.indexOf(path)+1);img.decoding='async';img.src=new URL(path,root).href;img.draggable=false;stage.append(img)}prev.disabled=index===0;next.disabled=index===spreads.length-1;counter.textContent=(index+1)+' / '+spreads.length;}
  prev.onclick=()=>{if(index>0){index--;update()}};next.onclick=()=>{if(index<spreads.length-1){index++;update()}};content.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();prev.click()}if(e.key==='ArrowRight'){e.preventDefault();next.click()}});update();
 }).catch(()=>{status.textContent='The restored book is unavailable. Please try again shortly.'});
}
function placeWomenAndWords(table){
 const bounds=new THREE.Box3().setFromObject(table),center=bounds.getCenter(new THREE.Vector3()),w=.23,d=.325,h=.026;
 const cover=textureLoader.load('assets/elsewhere-v10/women-and-words-cover.webp?v=10.0.3',t=>limitSceneTexture(t,mobileVisitor||lowRes?512:1024));cover.colorSpace=THREE.SRGBColorSpace;
 const edge=material(0xd8d2bf,.89),back=material(0x424238,.92),front=material(0xffffff,.9,0,{map:cover});
 const book=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),[edge,edge,front,back,edge,edge]);
 book.position.set(center.x,bounds.max.y+h/2+.004,center.z);book.rotation.y=.16;book.name='Women and Words — restored edition';book.userData.womenAndWords=true;scene.add(book);targets.push(book);
}
function pick(x,y){if(journey||dialog.open||!renderer)return;const rect=renderer.domElement.getBoundingClientRect(),ray=new THREE.Raycaster();ray.layers.mask=camera.layers.mask;ray.setFromCamera(new THREE.Vector2(x/rect.width*2-1,-y/rect.height*2+1),camera);const hit=ray.intersectObjects([...targets,...walls.map(w=>w.mesh).filter(Boolean)],false)[0];if(hit?.object.userData.externalLink){window.open(hit.object.userData.externalLink,'_blank','noopener');return}if(hit?.object.userData.techKeypad){playDoorSound();showDialog('Technical room',el('p',null,'Access is currently locked.'));return}if(hit?.object.userData.expressiveBio){showDialog('Expressive Arts',el('p',null,expressiveBio));return}if(hit?.object.userData.journeyPanel){openJourneyPanel();return}if(hit?.object.userData.liftFloor!==undefined){selectLiftFloor(hit.object.userData.liftFloor);return}else if(hit?.object.userData.postcard&&room==='shop')openPostcard(hit.object.userData.postcard);else if(hit?.object.userData.rackSpin&&room==='shop'&&postcardRack)postcardRack.velocity=3.0;else if(hit?.object.userData.wilfBio)showWilfBio();else if(hit?.object.userData.amandaBio)showAmandaBio();else if(hit?.object.userData.producerDeck&&level===2)openProducerDeck();else if(hit?.object.userData.womenAndWords)openWomenAndWords();else if(hit?.object.userData.book)readBook(hit.object.userData.book);else if(hit?.object.userData.seat)sitAt(hit.object.userData.seat);else if(hit?.object.userData.item)inspect(hit.object.userData.item);else if(hit?.object.userData.product)openProduct(hit.object.userData.product);else if(hit?.object.userData.film)openFilm(hit.object.userData.film);else if(hit?.object.userData.shop)openShop(hit.object.userData.shop)}
function controls(){
 const canvas=renderer.domElement;
 $('art-orbit').onclick=startArtworkOrbit;
 const sit=document.createElement('button');sit.className='pill';sit.id='meditation-seat';sit.textContent='Sit by the pool';sit.hidden=true;sit.style.cssText='position:fixed;left:50%;bottom:88px;transform:translateX(-50%);z-index:28';sit.onclick=enterMeditationGarden;document.body.append(sit);
 $('guided-walk-cancel').onclick=()=>stopGuidedWalk();
 const saunaSelect=$('sauna-lighting'),setSaunaMood=e=>{saunaMood=['blue','green','amber','off'].includes(e.target.value)?e.target.value:'blue'};saunaSelect.addEventListener('change',setSaunaMood);saunaSelect.addEventListener('input',setSaunaMood);saunaSelect.addEventListener('pointerdown',clearMovement);
 $('building-light-slider').addEventListener('input',e=>setBuildingDimmer(e.target.value));
 $('reading-lamp').onclick=()=>{readingLampOn=!readingLampOn;applyBuildingLights();lastLibraryLighting='';updateLightVisibility();syncReadingLamp()};
 const theatreSelect=$('theatre-lighting');theatreSelect.addEventListener('change',e=>setUgLighting(e.target.value));theatreSelect.addEventListener('input',e=>setUgLighting(e.target.value));theatreSelect.addEventListener('pointerdown',clearMovement);
 $('time-slider').addEventListener('input',e=>{galleryClockMode='manual';setTimeOfDay(e.target.value);saveGalleryClock()});
 const clockReset=document.createElement('button');clockReset.type='button';clockReset.className='pill';clockReset.textContent='Local time';clockReset.onclick=()=>window.ElsewhereGalleryClock.setState({hour:localGalleryTime(),mode:'auto'});$('time-slider').closest('.time-control')?.append(clockReset);
 setInterval(()=>{if(galleryClockMode==='auto'&&Math.abs(localGalleryTime()-dayHour)>.015)setTimeOfDay(localGalleryTime())},1000);saveGalleryClock();
 $('water-sound').onclick=()=>{soundEnabled=!soundEnabled;initPondAudio();unlockAmbience();$('water-sound').textContent=soundEnabled?'Sound on':'Sound off';$('water-sound').setAttribute('aria-pressed',String(soundEnabled))};
 $('dome-load').onclick=()=>$('dome-file').click();
 const unlock=()=>{initPondAudio();if(pondCtx?.state==='suspended')pondCtx.resume().catch(()=>{});unlockAmbience()};
 document.addEventListener('visibilitychange',()=>{if(document.hidden){updateAmbience(0);updateLiftHum();if(pondGain&&pondCtx)pondGain.gain.setTargetAtTime(0,pondCtx.currentTime,.1)}});
 window.addEventListener('pointerdown',unlock,{passive:true});window.addEventListener('keydown',unlock,{passive:true});
 $('library-light-slider').addEventListener('input',e=>setLibraryDimmer(e.target.value));
 $('fov-slider').addEventListener('input',e=>{fovTransition=null;setCameraFov(Number(e.target.value))});$('sit-control').onclick=()=>seated?standUp():sitAt(nearestSeat());

 const view=$('view');
 view.addEventListener('contextmenu',e=>{e.preventDefault();clearTouchMovement()});
 canvas.addEventListener('touchstart',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
 canvas.addEventListener('touchmove',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
 canvas.addEventListener('dragstart',e=>e.preventDefault());
 canvas.addEventListener('touchcancel',clearTouchMovement,{passive:true});
 canvas.addEventListener('touchend',e=>{if(!e.touches.length)clearTouchMovement()},{passive:true});
 canvas.addEventListener('pointerdown',e=>{
  if(e.button!==0&&e.pointerType==='mouse')return;if(sceneGesture){if(e.pointerType!=='mouse')cancelSceneGesture();return}
  closeMobileMenus();stopArtworkOrbit();stopGuidedWalk();if(dialog.open)return;
  try{canvas.setPointerCapture(e.pointerId)}catch{}
  const touch=e.pointerType==='touch'||e.pointerType==='pen';if(touch&&e.cancelable)e.preventDefault();const g={id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,moved:false,walking:false,touch,rack:rackHit(e.clientX,e.clientY)};sceneGesture=g;
  if(g.rack)postcardRack.velocity=0;
  if(touch&&!g.rack){holdTimer=setTimeout(()=>{holdTimer=null;if(sceneGesture!==g||g.moved||document.hidden||dialog.open||liftTravel||seated)return;g.walking=true;touchMoves.set(g.id,'w')},260)}
 });
 canvas.addEventListener('pointermove',e=>{
  const g=sceneGesture;if(!g||g.id!==e.pointerId)return;
  if(e.pointerType==='mouse'&&e.buttons===0){cancelSceneGesture();return}
  if(Math.hypot(e.clientX-g.x,e.clientY-g.y)>(g.touch?9:5)){g.moved=true;if(holdTimer!==null){clearTimeout(holdTimer);holdTimer=null}}
  if(g.moved&&g.rack){const d=(e.clientX-g.lastX)*.013;postcardRack.spin.rotation.y+=d;postcardRack.velocity=THREE.MathUtils.clamp(d*28,-5,5)}else if(g.moved&&!liftTravel){const sensitivity=4.014/Math.max(500,canvas.clientWidth);yaw-=(e.clientX-g.lastX)*sensitivity;pitch=Math.max(-1.52,Math.min(1.52,pitch-(e.clientY-g.lastY)*sensitivity))}
  g.lastX=e.clientX;g.lastY=e.clientY;
 });
 canvas.addEventListener('pointerup',e=>{const g=sceneGesture;if(!g||g.id!==e.pointerId)return;const tap=!g.moved&&!g.walking;cancelSceneGesture();if(tap){const r=canvas.getBoundingClientRect();pick(e.clientX-r.left,e.clientY-r.top)}});
 for(const ev of ['pointercancel','lostpointercapture'])canvas.addEventListener(ev,e=>{if(sceneGesture?.id===e.pointerId)cancelSceneGesture()});

}
const quality='standard';
let fovDomeZone=false,fovTransition=null,normalCameraFov=mobileVisitor?90:(Number($('fov-slider').value)||60),visionFovBlend=window.ElsewhereVision?.active()?1:0;
function applyCameraFov(){const u=visionFovBlend*visionFovBlend*(3-2*visionFovBlend),base=normalCameraFov+(120-normalCameraFov)*u,blend=journey?Math.max(0,Math.min(1,journey.fadeEnvelope)):0,fov=journey?journey.fovFrom+(90-journey.fovFrom)*blend:base;if(Math.abs(camera.fov-fov)>.0005){camera.fov=fov;camera.updateProjectionMatrix()}const label=Math.round(fov)+'°';if($('fov-value').textContent!==label)$('fov-value').textContent=label;}
function setCameraFov(value){normalCameraFov=THREE.MathUtils.clamp(value,45,90);$('fov-slider').value=String(Math.round(normalCameraFov));applyCameraFov()}
function updateCameraFov(dt){
 const inside=!level&&!liftTravel&&stairProgress===null&&isDome(camera.position.x,camera.position.z);
 if(inside!==fovDomeZone){fovDomeZone=inside;fovTransition={from:normalCameraFov,to:inside?90:60,elapsed:0}}
 if(fovTransition){const t=fovTransition;t.elapsed+=dt;const u=Math.min(1,t.elapsed/.8);setCameraFov(t.from+(t.to-t.from)*u*u*(3-2*u));if(u===1)fovTransition=null}
 // The virtual vision overrides the active camera in every room, including the dome.
 const target=window.ElsewhereVision?.active()?1:0,step=Math.max(0,dt)/.65;visionFovBlend=target?Math.min(1,visionFovBlend+step):Math.max(0,visionFovBlend-step);applyCameraFov();
}
// Build 50: match the public canvas resolution; low-res remains available independently.
function resize(){if(!renderer)return;const w=window.innerWidth,h=window.innerHeight;renderer.setPixelRatio((mobileVisitor||lowRes)?Math.min(window.devicePixelRatio||1,.75,Math.sqrt(620000/(w*h))):Math.min(window.devicePixelRatio||1,1.5,Math.sqrt(3600000/(w*h))));renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix()}
let last=0,renderBusyUntil=0,lastRenderMask=null,lastRenderZone=null,lastRenderLift=false;
// Store a lightweight checkpoint, not textures or GPU state. Keeping the page
// resident preserves the live scene; an OS-evicted tab can reconstruct its view.
let savedVisit=null,lastVisitWrite=0,lastVisitJSON='';
if(mobileVisitor)try{savedVisit=JSON.parse(localStorage.getItem(visitKey)||'null')}catch{}
function saveGalleryVisit(force=false){
 if(!mobileVisitor||!started||!camera)return;
 const now=performance.now();if(!force&&now-lastVisitWrite<1000)return;lastVisitWrite=now;
 const p=camera.position;
 const data={floor:level,x:p.x,y:p.y,z:p.z,yaw,pitch,fov:normalCameraFov,room,seat:!!seated,escape:escapeActive,
  lift:liftTravel?{from:liftTravel.from,to:liftTravel.to,elapsed:liftTravel.elapsed,startX:liftTravel.startX,startZ:liftTravel.startZ}:null};
 const json=JSON.stringify(data);if(json===lastVisitJSON)return;
 try{localStorage.setItem(visitKey,json);lastVisitJSON=json}catch{}
}
window.addEventListener('pagehide',()=>saveGalleryVisit(true));
document.addEventListener('visibilitychange',()=>{if(document.hidden)saveGalleryVisit(true)});
function currentGalleryRoom(){
 const p=camera.position;
 return liftTravel?'lift':stairProgress!==null?'stairs':level===-1?basementRoom(p.x,p.z):level===2?(ellipse(p.x,p.z,9.8,8.75)>1?'terrace':'library'):level?'upper':isSaunaArea(p.x,p.z)?'sauna':p.z<-77?'meditation':!(groundBuilding(p.x,p.z)||entranceInterior(p))?'garden':p.z>9?'cinema':p.x>10?'shop':p.x<-10?'west':p.z<-9?'north':'atrium';
}
// Stable room deep links; transient lift/stair states retain the last room URL.
const roomSlugs={atrium:'atrium',north:'gallery-1',west:'gallery-2',shop:'gift-shop',cinema:'projection-dome',garden:'gardens',meditation:'meditation-garden',sauna:'sunleaf-sauna',upper:'upper-gallery',library:'library',terrace:'library-terrace',underground:'amanda-frank-exhibition',extra:'underground-gallery-2',theatre:'black-box-theatre',escape:'fire-escape'};
function syncRoomURL(n){
 const slug=roomSlugs[n];if(!slug)return;
 try{const u=new URL(location.href);if(u.searchParams.get('room')===slug)return;u.searchParams.set('room',slug);history.replaceState(history.state,'',u)}catch{}
}
function restoreRoomLink(){
 const slug=new URL(location.href).searchParams.get('room');
 if(slug==='meditation-return'){const q=new URL(location.href).searchParams;placeGardenReturn({yaw:q.get('gardenYaw')??180,pitch:q.get('gardenPitch')??0});return true;}
 if(slug==='entrance'){level=0;escapeActive=false;const [x,z]=places.garden;camera.position.set(x,1.68+terrainHeight(x,z),z);yaw=Math.PI;pitch=0;camera.rotation.order='YXZ';camera.rotation.set(pitch,yaw,0);return true;}
 const n=(slug==='linde-gallery'||slug==='underground-exhibition')?'underground':Object.keys(roomSlugs).find(k=>roomSlugs[k]===slug);if(!n)return false;
 const d=n==='terrace'?{floor:2,point:[9.8*1.1*Math.cos(TERRACE_A),8.75*1.1*Math.sin(TERRACE_A),-TERRACE_A]}:n==='escape'?{floor:-1,point:[(UG.stair.x0+UG.stair.x1)/2,UG.stair.z1-2,0]}:guideDestination(n);
 if(!d)return false;
 const [x,z,heading]=d.point;level=d.floor;escapeActive=false;
 // Prefer existing guide destinations; find a nearby valid point if obstructed.
 for(let radius=0;radius<=5;radius+=.25){
  for(let i=0;i<(radius===0?1:24);i++){
   const a=i*Math.PI/12,px=x+radius*Math.cos(a),pz=z+radius*Math.sin(a);
   if(!walkable(px,pz,true))continue;
   camera.position.set(px,level*LEVEL+1.68+(level===0?terrainHeight(px,pz):0),pz);
   if(currentGalleryRoom()!==n)continue;
   if(level===-1)updateEscapeElevation(px,pz);
   yaw=heading;pitch=0;camera.rotation.order='YXZ';camera.rotation.set(pitch,yaw,0);return true;
  }
 }
 level=0;escapeActive=false;camera.position.set(places.atrium[0],1.68,places.atrium[1]);return false;
}
function restoreGalleryVisit(){
 const v=savedVisit;if(!v||![-1,0,1,2].includes(v.floor)||![v.x,v.y,v.z,v.yaw,v.pitch,v.fov].every(Number.isFinite)||Math.abs(v.x)>60||Math.abs(v.z)>83.1)return false;
 level=v.floor;escapeActive=!!v.escape&&level===-1;seated=null;
 if(v.seat){const pool=level===0?saunaSeats:level===2?librarySeats:[];seated=pool.find(s=>Math.hypot(s.x-v.x,s.z-v.z)<.06)||null}
 if(v.lift&&[-1,0,1,2].includes(v.lift.from)&&[-1,0,1,2].includes(v.lift.to)&&v.lift.from!==v.lift.to&&Number.isFinite(v.lift.elapsed)){
  const from=v.lift.from,to=v.lift.to;
  level=from;escapeActive=false;seated=null;liftTravel={from,to,elapsed:Math.max(0,v.lift.elapsed),start:performance.now(),guided:false,destination:null,opened:false,closingSound:true,startX:Number.isFinite(v.lift.startX)?v.lift.startX:LIFT.x,startZ:Number.isFinite(v.lift.startZ)?v.lift.startZ:LIFT.z};
  const m=liftMotion(liftTravel);liftTravel.elapsed=Math.min(liftTravel.elapsed,m.done-.001);const pos=liftMotion(liftTravel);liftTravel.opened=pos.arrived;camera.position.set(pos.x,pos.height+1.68,pos.z);
 }else{
  const valid=!!seated||walkable(v.x,v.z,true)||(escapeGroundZone(v.x,v.z)&&v.room==='escape');
  if(!valid){const d=guideDestination(v.room);if(!d||d.floor!==level){level=0;escapeActive=false;return false}camera.position.set(d.point[0],level*LEVEL+1.68,d.point[1]);yaw=d.point[2];pitch=0}
  else {const y=seated?(seated.sauna?seated.y:LEVEL*2+1.13):level*LEVEL+1.68+(level===0?terrainHeight(v.x,v.z):0);camera.position.set(v.x,y,v.z);yaw=v.yaw;pitch=THREE.MathUtils.clamp(v.pitch,-1.45,1.45);if(level===-1&&!seated)updateEscapeElevation(v.x,v.z)}
 }
 if(liftTravel){yaw=Math.PI/2;pitch=0}
 camera.rotation.order='YXZ';camera.rotation.set(pitch,yaw,0);
 fovDomeZone=level===0&&!liftTravel&&isDome(camera.position.x,camera.position.z);setCameraFov(v.fov);
 return true;
}
function prepareGalleryView(now){
 setRoom(currentGalleryRoom());updateLift(now,0);updateUgDoors(1);updateSlidingDoors(1);updateSunleaf(1);updateSeatUI();syncReadingLamp();updateLightVisibility();updateSculptureLighting(0,true);
 const ug=updateUnderground(),p=camera.position;camera.layers.set(ug.below?3:0);
 if(ug.needed&&(ug.nearExit||escapeActive)){camera.layers.enable(3);if(escapeActive&&p.y>-1.8)camera.layers.enable(0)}
 v9HideInactiveGarden();v9BakeSaunaExterior(now);isolateSaunaView();scene.background.set(ug.below&&!escapeActive?0x101416:0xc9dce7);camera.updateMatrixWorld(true);
}
// Non-modal, composited indicator. Announce real long frames and give the browser a paint before known heavy transitions.
function markRenderBusy(ms=300){if(!started||document.hidden)return;renderBusyUntil=Math.max(renderBusyUntil,performance.now()+ms);const el=$('render-busy');if(el&&el.hidden)el.hidden=false;}
function updateRenderBusy(now){const el=$('render-busy');if(el&&!el.hidden&&now>=renderBusyUntil)el.hidden=true;}
// Prewarm library textures in proximity order, including behind the camera.
const galleryWarmQueue=[];const galleryWarmSeen=new Set();let galleryWarmPrepared=false;
function prepareGalleryWarmQueue(){
 if(galleryWarmPrepared)return;galleryWarmPrepared=true;scene.updateMatrixWorld(true);
 const p=new THREE.Vector3(),rank=new Map();
 const collect=root=>root?.traverse(o=>{if(!o.isMesh||!o.material)return;o.getWorldPosition(p);
 const inLibrary=p.y>=LEVEL*2-.65&&p.y<=LEVEL*2+8;if(!inLibrary)return;const distance=p.distanceToSquared(camera.position);
 for(const m of (Array.isArray(o.material)?o.material:[o.material]))for(const key of ['map','normalMap','roughnessMap','metalnessMap','aoMap','emissiveMap','alphaMap','bumpMap']){const t=m[key];if(t?.isTexture&&!galleryWarmSeen.has(t))rank.set(t,Math.min(rank.get(t)??Infinity,distance))}
 });
 collect(scene);
 for(const [t,d] of [...rank].sort((a,b)=>a[1]-b[1])){galleryWarmSeen.add(t);galleryWarmQueue.push(t)}
}
let galleryWarmLast=0;
function warmGalleryTexture(){
 if(mobileVisitor)return;
 if(!galleryWarmQueue.length||!renderer.initTexture||performance.now()-galleryWarmLast<120)return;
 galleryWarmLast=performance.now();const t=galleryWarmQueue.shift();if(t.image)try{renderer.initTexture(t)}catch(e){console.warn('Texture prewarm skipped:',e)}
}
let saunaIsolationReady=false;
function isolateSaunaView(){
 if(!saunaRoot||!camera)return false;
 if(!saunaIsolationReady){
  saunaRoot.traverse(o=>o.layers.enable(4));
  ambientLight?.layers.enable(4);sunLight?.layers.enable(4);
  scene.traverse(o=>{if(o.material?.uniforms===skyUniforms)o.layers.enable(4)});
  v9Terrain?.layers.enable(4);saunaIsolationReady=true;
 }
 const inside=level===0&&!liftTravel&&isSaunaInterior(camera.position.x,camera.position.z);
 // Restore the exterior *before* light can pass through an opening door.
 // During a sound journey the door is held shut and the room stays isolated.
 const isolated=inside&&(!mobileVisitor?!!journey||!!v9Bake:!!journey);
 if(isolated)camera.layers.set(4);
 return isolated;
}
// Local crash breadcrumbs: no network transmission.
const crashKey='elsewhere-dev-crash-v1';let crashHistory=[],previousCrashHistory=[],crashLast=0;
try{previousCrashHistory=JSON.parse(localStorage.getItem(crashKey)||'[]');if(!Array.isArray(previousCrashHistory))previousCrashHistory=[]}catch{}
function crashNote(event,detail='',elapsed=0){
 try{const p=camera?.position,info=renderer?.info;crashHistory.push({at:new Date().toISOString(),build:'10.3.0-mobile-bake',event,detail:String(detail).slice(0,240),room,position:p?[p.x,p.y,p.z].map(v=>Math.round(v*10)/10):null,floor:level,textures:info?.memory?.textures,geometries:info?.memory?.geometries,programs:info?.programs?.length,drawCalls:info?.render?.calls,triangles:info?.render?.triangles,pixelRatio:renderer?.getPixelRatio(),frameMs:Math.round(elapsed),...(mobileVisitor&&event==='frame'?residencyStats():{}),hidden:document.hidden});if(crashHistory.length>40)crashHistory.shift();localStorage.setItem(crashKey,JSON.stringify(crashHistory))}catch{}
}
function installCrashReport(){
 const b=document.createElement('button');b.textContent='Report a crash';b.className='pill';b.hidden=true;b.style.cssText='margin-top:12px;user-select:none;-webkit-user-select:none;touch-action:manipulation';const loading=$('loading');loading.firstElementChild.append(b);
 b.onclick=()=>{const entries=[...previousCrashHistory.slice(-8),...crashHistory.slice(-4)].map(({at,build,event,detail,room,floor,textures,geometries,frameMs})=>({at,build,event,detail:String(detail||'').slice(0,100),room,floor,textures,geometries,frameMs}));const report=JSON.stringify({browser:navigator.userAgent,entries});location.href='mailto:blackunirecords@gmail.com?subject='+encodeURIComponent('Elsewhere crash report V10.0.6')+'&body='+encodeURIComponent(report)};
 const sync=()=>{const hide=loading.hidden||!(/restor|WebGL|failed/i.test($('load-status').textContent));if(b.hidden!==hide)b.hidden=hide};new MutationObserver(sync).observe(loading,{attributes:true,childList:true,subtree:true,characterData:true});sync();
}
window.addEventListener('error',e=>crashNote('error',e.message));window.addEventListener('unhandledrejection',e=>crashNote('rejection',e.reason));window.addEventListener('pagehide',()=>crashNote('pagehide'));document.addEventListener('visibilitychange',()=>crashNote('visibility',document.visibilityState));
installCrashReport();
// Preserve the existing light-bank decisions, but keep shader light counts stable on mobile.
// Mobile GPU residency: retain CPU sources and evict cold GPU buffers/maps.
const residentResources=new Map(),residencyHooks=new WeakSet();let residencyScan=0,residencySweep=0,residencyEvicted=0;
function touchResident(resource,now){
 if(!resource||resource.isRenderTargetTexture||resource.isVideoTexture||resource.isDepthTexture)return;
 let entry=residentResources.get(resource);if(!entry){entry={last:now,evicted:false};residentResources.set(resource,entry)}
 entry.last=now;entry.evicted=false;
}
const mobileTextureBudget=128*1048576,mobileTextureSoft=112*1048576;
const budgetSized=new WeakMap();
function budgetTexture(t){
 if(!t||t.isRenderTargetTexture||t.isVideoTexture||t.isDepthTexture||t.isCompressedTexture||t.isDataTexture||t.isCubeTexture)return;
 const im=t.image;if(!im?.width||!im?.height||budgetSized.get(t)===im)return;
 try{const max=t.userData.mobileSurfaceAtlas?1536:768;if(Math.max(im.width,im.height)>max)limitSceneTexture(t,max);budgetSized.set(t,t.image)}catch{}
}
function touchMaterialMaps(m,now){
 if(!m)return;
 for(const v of Object.values(m))if(v?.isTexture){budgetTexture(v);touchResident(v,now)}
 if(m.uniforms)for(const u of Object.values(m.uniforms))if(u?.value?.isTexture){budgetTexture(u.value);touchResident(u.value,now)}
}
function residencyPrepare(now,root=null){
 if(!mobileVisitor)return;
 if(root||now-residencyScan>3000||!residencyScan){
  if(!root)residencyScan=now;(root||scene).traverse(o=>{
   if(!(o.isMesh||o.isPoints||o.isLine)||residencyHooks.has(o))return;
   residencyHooks.add(o);const prior=o.onBeforeRender;
   o.onBeforeRender=function(r,sc,cam,g,m,group){
    const t=performance.now();touchResident(g,t);touchMaterialMaps(m,t);
    if(prior)prior.call(this,r,sc,cam,g,m,group);
   };
  });
 }
}
function resourceBytes(r){
 if(r.isTexture){const im=r.image;if(!im||!im.width||!im.height)return 0;return im.width*im.height*4*(r.generateMipmaps?4/3:1)}
 if(r.isBufferGeometry){const seen=new Set();let n=0;for(const a of [...Object.values(r.attributes),r.index]){const arr=a?.array||a?.data?.array;if(arr&&!seen.has(arr)){seen.add(arr);n+=arr.byteLength}}return n}return 0
}
function residencyStats(){
 let tex=0,geo=0;const largest=[];
 for(const [r,e] of residentResources){if(e.evicted)continue;const n=resourceBytes(r);if(r.isTexture){tex+=n;largest.push({name:r.name||r.image?.src?.split('/').pop()||'unnamed texture',MiB:Math.round(n/104857.6)/10})}else geo+=n}
 largest.sort((a,b)=>b.MiB-a.MiB);return {textureBudgetMiB:128,trackedTextureMiB:Math.round(tex/1048576),trackedGeometryMiB:Math.round(geo/1048576),largestTextures:largest.slice(0,5)}
}
function residencyTrim(now){
 if(!mobileVisitor||now-residencySweep<750)return;residencySweep=now;
 let tex=0;for(const [r,e] of residentResources)if(r.isTexture&&!e.evicted)tex+=resourceBytes(r);
 const pressure=tex>mobileTextureSoft||renderer.info.memory.geometries>=650;
 const over=tex>mobileTextureBudget,candidates=[];
 for(const [r,e] of residentResources){
  if(e.evicted||activeFinishResources.has(r)||now-e.last<(over&&r.isTexture?2500:pressure?8000:20000))continue;
  if(regionalProtected.has(r)&&!(over&&r.isTexture&&now-e.last>8000))continue;
  if(r.isTexture&&(!r.image||r===scene.environment||r===scene.background))continue;
  if(r.isTexture||r.isBufferGeometry)candidates.push([r,e,resourceBytes(r)]);
 }
 candidates.sort((a,b)=>Number(b[0].isTexture)-Number(a[0].isTexture)||b[2]-a[2]);let count=0,bytes=0;
 for(const [r,e,n] of candidates){
  if(count>=32||bytes>=16*1048576)break;
  if(r.isTexture&&tex<=mobileTextureSoft&&regionalProtected.has(r))continue;
  r.dispose();if(r.isTexture){r.needsUpdate=true;tex-=n}e.evicted=true;count++;bytes+=n;residencyEvicted++;
 }
 if(count)crashNote('GPU cold eviction',count+' resources; estimated '+Math.round(bytes/1048576)+' MiB; total '+residencyEvicted);
 if(over&&tex>mobileTextureBudget)crashNote('texture budget pressure',Math.round(tex/1048576)+' MiB; target 128 MiB');
}
const exteriorInteriorMeshes=new Set(),activeFinishResources=new Set();
function artworkFloor(o){for(let p=o;p;p=p.parent)if(Number.isInteger(p.userData.exhibitionFloor))return p.userData.exhibitionFloor;return null}
function entranceInterior(p){return Math.abs(p.x)<6.5&&p.z>=-34&&p.z<=-26.8}
let entranceArtMaps=null;const entranceArtFailed=new Set();
function prepareEntranceArt(p){
 if(!mobileVisitor||p.z>=-27.15||p.z<-39||Math.abs(p.x)>10)return true;
 if(!entranceArtMaps){const maps=new Set();scene.traverse(o=>{if(!o.isMesh||o.userData.bakeDone)return;for(let p=o;p;p=p.parent)if(!p.visible)return;for(const m of Array.isArray(o.material)?o.material:[o.material]){if(artworkFloor(o)===0&&m?.map?.image)maps.add(m.map);if(m?.mobileWallAtlas&&o.getWorldPosition(new THREE.Vector3()).y<LEVEL)maps.add(m.mobileWallAtlas)}});entranceArtMaps=[...maps];}
 let remaining=0,uploaded=0;for(const t of entranceArtMaps){if(entranceArtFailed.has(t))continue;const e=residentResources.get(t);if(e&&!e.evicted){touchResident(t,performance.now());continue;}if(uploaded>=2){remaining++;continue;}try{budgetTexture(t);renderer.initTexture(t);touchResident(t,performance.now());uploaded++;}catch(e){if(renderer.getContext().isContextLost())return false;entranceArtFailed.add(t);console.warn('Entrance texture upload unavailable',e);}}
 return remaining===0;
}
const regionalMeshes=new Map(),regionalProtected=new Set();let regionalScan=0,lastSpatialZone='',protectedZone='',protectedScan=0;
function renderStableGallery(view=camera,preparing=false){
 if(!mobileVisitor){renderer.render(scene,view);return}
 const now=performance.now();residencyPrepare(now);
 if(!regionalScan||now-regionalScan>3000){
  regionalScan=now;scene.updateMatrixWorld(true);scene.traverse(o=>{
   if(!o.isMesh||regionalMeshes.has(o)||!o.geometry||o.userData.passArtBake||o.userData.libraryRoofBake||o.userData.mobileWallBaked)return;
   for(let p=o;p;p=p.parent)if(p===liftCabin||p===saunaRoot||p===undergroundRoot)return;
   const b=new THREE.Box3().setFromObject(o);if(b.isEmpty())return;
   const size=b.getSize(new THREE.Vector3()),c=b.getCenter(new THREE.Vector3());
   // Exterior proxy: suppress enclosed furnishings and installations, retaining the architectural envelope.
   const enclosed=[b.min.x,b.max.x].every(x=>[b.min.z,b.max.z].every(z=>groundBuilding(x-.35,z-.35)&&groundBuilding(x+.35,z+.35)));
   const glass=(Array.isArray(o.material)?o.material:[o.material]).some(m=>m?.transparent||m?.transmission>0);
   if(enclosed&&!glass&&size.x<9&&size.z<9&&size.y<14&&b.min.y>.025&&b.max.y<LEVEL*3)exteriorInteriorMeshes.add(o);
   // Retain structural shell, tall installations, glazing and floor slabs.
   if(size.y>3.1||size.x>5||size.z>5)return;
   if(o.material?.transparent||Array.isArray(o.material)&&o.material.some(m=>m.transparent))return;
   const f=Math.floor((b.min.y+.12)/LEVEL);
   if(f>=0&&f<=2&&b.max.y<(f+1)*LEVEL-.15&&groundBuilding(c.x,c.z))regionalMeshes.set(o,f);
  });
 }
 const floor=liftVisibleFloor(),muted=[],closedRide=!preparing&&!!liftTravel&&liftDoorTime<.02;
 const exterior=room==='garden'||room==='meditation'||room==='sauna'||room==='terrace';
 const outsideShell=(room==='garden'||room==='meditation'||room==='sauna')&&!entranceInterior(camera.position);
 passSyncArtBakes(floor,outsideShell||closedRide);
 const zone=closedRide?'closed lift':outsideShell?'exterior shell':exterior?'exterior':String(floor);
 if(zone!==lastSpatialZone){lastSpatialZone=zone;crashNote('spatial zone',zone)}
 if(zone!==protectedZone||now-protectedScan>3000){
  protectedZone=zone;protectedScan=now;regionalProtected.clear();activeFinishResources.clear();
  const protect=m=>{if(!m)return;for(const v of Object.values(m))if(v?.isTexture)regionalProtected.add(v);if(m.uniforms)for(const u of Object.values(m.uniforms))if(u?.value?.isTexture)regionalProtected.add(u.value)};
  scene.traverse(o=>{
   if(!o.geometry)return;
   for(let p=o;p;p=p.parent)if(!p.visible)return;
   const af=artworkFloor(o);
   const activeArt=!outsideShell&&af===floor;
   const activeBasement=!outsideShell&&floor===-1&&o.layers.isEnabled(3);
   if(activeArt||activeBasement){activeFinishResources.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material])if(m)for(const v of Object.values(m))if(v?.isTexture)activeFinishResources.add(v);}
   if(outsideShell&&exteriorInteriorMeshes.has(o))return;
   const f=regionalMeshes.get(o);
   if(f!==undefined&&f!==floor&&(!liftTravel||f!==liftTravel.to))return;
   if(f!==undefined&&exterior&&room!=='terrace')return;
   if(f===undefined){const y=o.getWorldPosition(new THREE.Vector3()).y;if(!exterior&&Math.abs(y-floor*LEVEL)>LEVEL+2)return}
   regionalProtected.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material])protect(m);
  });
 }
 const hide=o=>{if(o.visible){o.visible=false;muted.push(o)}};
 if(closedRide){
  // Keep the cabin, shaft architecture and existing lighting; exclude other scene meshes.
  scene.traverse(o=>{
   if(!(o.isMesh||o.isPoints||o.isLine))return;
   for(let p=o;p;p=p.parent)if(p===liftCabin)return;
   // Shaft geometry remains visible through the glazed cabin doors.
   if(o.layers.isEnabled(3)&&!regionalMeshes.has(o)){for(let p=o;p;p=p.parent)if(p===undergroundRoot){hide(o);return}return}
   hide(o);
  });
 }else for(const [o,f] of regionalMeshes){
  const af=artworkFloor(o);
  if(!outsideShell&&af===floor)continue;
  if(outsideShell||(af!==null?af!==floor:f!==floor))hide(o);
 }
 if(outsideShell&&!closedRide)for(const o of exteriorInteriorMeshes)hide(o);
 try{renderer.render(scene,view)}finally{for(const o of muted)o.visible=true}
 residencyTrim(performance.now());
}
const libraryRoofBakes=[];let libraryBakeStep=0;
function resetLibraryRoofBakes(){for(const b of libraryRoofBakes){scene.remove(b.mesh);b.mesh.geometry.dispose();b.mesh.material.dispose();b.target.dispose();}libraryRoofBakes.length=0;libraryBakeStep=0;}
function prepareLibraryRoofBakes(){
 if(!mobileVisitor)return;
 const library=level===2&&!liftTravel;
 for(const b of libraryRoofBakes)b.mesh.visible=library;
 if((!library&&liftTravel?.to!==2)||libraryBakeStep>=3)return;
 if(!shopAssetsReady){preloadShopAssets();return;}
 const [x,z]=[[-20,0],[20,0],[0,-18]][libraryBakeStep++],prev=renderer.getRenderTarget(),hidden=[],lights=[],shadow=renderer.shadowMap.needsUpdate;
 let target;
 try{
  // Top-down capture from under the vault, not from above the roof.
  target=new THREE.WebGLRenderTarget(512,512,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:true});
  for(const b of [...libraryRoofBakes,...passArtBakes]){hidden.push([b.mesh,b.mesh.visible]);b.mesh.visible=false;}
  for(const [l] of interiorLights){if(l.parent===liftCabin)continue;lights.push([l,l.visible]);const p=l.getWorldPosition(new THREE.Vector3());l.visible=p.y>0&&p.y<LEVEL&&!l.userData.noLiveLight;}
  const c=new THREE.OrthographicCamera(-10,10,9,-9,.02,7.23);c.position.set(x,7.17,z);c.up.set(0,0,-1);c.lookAt(x,0,z);c.layers.set(0);c.updateMatrixWorld(true);
  renderer.shadowMap.needsUpdate=false;renderer.setRenderTarget(target);renderer.clear();renderer.render(scene,c);
  const mesh=new THREE.Mesh(new THREE.PlaneGeometry(19.96,17.96),new THREE.MeshBasicMaterial({map:target.texture,depthWrite:true}));mesh.rotation.x=-Math.PI/2;mesh.position.set(x,.045,z);mesh.name='Baked lower gallery view from library skylights';mesh.visible=library;mesh.userData.libraryRoofBake=true;scene.add(mesh);libraryRoofBakes.push({mesh,target});target=null;
 }catch(e){console.warn('Library interior bake unavailable',e);target?.dispose();}
 finally{renderer.setRenderTarget(prev);renderer.shadowMap.needsUpdate=shadow;for(const [o,v] of hidden)o.visible=v;for(const [l,v] of lights)l.visible=v;}
}
let landingTarget=null;
function prepareLiftLanding(){
 const ride=liftTravel;if(!ride?.prepareLanding||ride.landingReady)return;if(ride.to===-1&&!undergroundAssetsReady)return;if(mobileVisitor&&ride.to===2&&libraryBakeStep<3)return;
 const view=camera.clone();view.position.set(6.48,ride.to*LEVEL+1.68,LIFT.z);view.layers.set(ride.to===-1?3:0);view.updateMatrixWorld(true);
 const prior=renderer.getRenderTarget();
 try{landingTarget ||= new THREE.WebGLRenderTarget(128,128,{depthBuffer:true});renderer.setRenderTarget(landingTarget);renderStableGallery(view,true);if(renderer.getContext().isContextLost())return;ride.landingReady=true;ride.prepareLanding=false;crashNote('lift landing prepared',String(ride.to));}
 catch(e){crashNote('lift landing preparation failed',String(e));}
 finally{renderer.setRenderTarget(prior)}
}
function frame(now){requestAnimationFrame(frame);if(!started||document.hidden||gardenActive||gardenRequested){last=now;return}const elapsed=now-(last||now),dt=Math.min(.05,elapsed/1000);last=now;if(now-crashLast>=1500){crashLast=now;crashNote('frame','',elapsed)}if(elapsed>180&&elapsed<3500&&!dialog.open&&!liftTravel&&!lastRenderLift)markRenderBusy(300);updateRenderBusy(now);
 if(guideStatusUntil&&now>=guideStatusUntil){guideStatusUntil=0;showGuideStatus('');guideStatusUntil=0}
 if(guidedWalk)advanceGuidedWalk(dt);else if(artworkOrbit)advanceArtworkOrbit(dt);
 if(!gardenReturning&&!guidedWalk&&!artworkOrbit&&!dialog.open&&!liftTravel&&!seated){const forward=Number(moving('w'))-Number(moving('s')),strafe=Number(moving('d'))-Number(moving('a'));if(forward||strafe){const v=dt*3.35/Math.max(1,Math.hypot(forward,strafe)),dx=(-Math.sin(yaw)*forward+Math.cos(yaw)*strafe)*v,dz=(-Math.cos(yaw)*forward-Math.sin(yaw)*strafe)*v;const p=camera.position;tryWalk(p.x+dx,p.z);tryWalk(p.x,p.z+dz)}}
 camera.rotation.order='YXZ';camera.rotation.set(pitch,yaw,0);
 if(journey){updateGalleryMusic(dt);updateAmbience(dt);updatePondAudio();renderJourney(now,dt);return}if(!mobileVisitor&&!galleryWarmPrepared&&elapsed<25)prepareGalleryWarmQueue();if(elapsed<25&&!journeyStarting&&!isSaunaInterior(camera.position.x,camera.position.z))warmGalleryTexture();updateLift(now,liftTravel?Math.min(.2,elapsed/1000):dt);updateUgDoors(dt);const p=camera.position;setRoom(currentGalleryRoom());updateSlidingDoors(dt);updatePostcardRack(dt);updateSunleaf(dt);updateSeatUI();updateArtworkOrbitUI();syncReadingLamp();updateGalleryMusic(dt);updateAmbience(dt);updateGarden(now);v9HideInactiveGarden();v9UpdateFountain(now);updateOutlooks();updateDome(dt,now);updateCameraFov(dt);updatePondAudio();updateLightVisibility();updateSculptureLighting(dt);saveGalleryVisit();const domeDoor=slidingDoors[0],projectionOnly=level===0&&domeInside&&p.z>15.2&&domeDoor&&!domeDoor.want&&domeDoor.open<.02;const ug=updateUnderground();if(ug.pending)return;camera.layers.set(ug.below?3:projectionOnly?2:0);if(ug.needed&&(ug.nearExit||escapeActive)){camera.layers.enable(3);if(escapeActive&&camera.position.y>-1.8)camera.layers.enable(0)}v9BakeSaunaExterior(now);const saunaIsolated=isolateSaunaView();if(!dialog.open){const zone=(room==='garden'||room==='meditation'||room==='sauna')?'garden':room==='escape'?'escape':'interior',mask=camera.layers.mask;const inLift=!!liftTravel,wasLift=lastRenderLift;const transition=lastRenderMask!==null&&(mask!==lastRenderMask||zone!==lastRenderZone),saunaTransition=transition&&(lastRenderMask===(1<<4)||mask===(1<<4));lastRenderMask=mask;lastRenderZone=zone;lastRenderLift=inLift;if(transition&&!inLift&&!wasLift&&!saunaTransition){markRenderBusy(300);return}if(level===0&&!liftTravel&&!projectionOnly&&!saunaIsolated&&!isSaunaArea(p.x,p.z)){pondReflection?.sampleFrame(elapsed);pondReflection?.refresh(camera)}scene.background.set(ug.below&&!escapeActive?0x101416:0xc9dce7);if(ug.below&&!escapeActive&&(room==='underground'||(room==='extra'&&ugDoors.some(d=>Math.abs(d.z+7.08)<.2&&d.open>.015))||inLift||room==='lift'||(room==='theatre'&&ugDoors.some(d=>Math.abs(d.x+12.08)<.2&&d.open>.015)))){ugMarbleReflection?.sampleFrame(elapsed);ugMarbleReflection?.refresh(camera,false,inLift||room==='lift'||room==='theatre'||room==='extra')}prepareLibraryRoofBakes();prepareLiftLanding();renderStableGallery();if(gardenReturnPending)fadeGardenReturn();window.ElsewhereVision?.paint(renderer.domElement);if(!projectionOnly&&!ug.below&&!inLift)updateProjected();else if(ug.below||inLift)for(const a of projected)if(a.img.style.display!=='none')a.img.style.display='none'}
}
// Loading progress is driven by actual preparation phases and tracked assets.
let galleryLoadingManager=null,loadingPercent=0,returningGallery=false;
try{returningGallery=sessionStorage.getItem('elsewhere-gallery-public-ready')==='1'||!!savedVisit}catch{}
if(returningGallery){$('gallery-load-meter').hidden=false;$('load-status').textContent='Restoring the gallery…'}
// Actual settled loader requests, independently of the overall startup stages.
let startupAssetTotal=0,startupAssetDone=0,startupAssetPaintPending=false;
const startupAssetPending=new Map();
function startupAssetName(url){
 if(!url)return '';
 if(url.startsWith('data:')||url.startsWith('blob:'))return 'Embedded model resource';
 try{const u=new URL(url,location.href);return decodeURIComponent(u.pathname.split('/').pop())||'Asset resource';}catch{return 'Asset resource';}
}
function countStartupAssets(added=0,done=0,url=null,activeDelta=0){
 if(started)return;
 startupAssetTotal+=added;startupAssetDone+=done;
 if(url&&activeDelta){const n=(startupAssetPending.get(url)||0)+activeDelta;if(n>0)startupAssetPending.set(url,n);else startupAssetPending.delete(url);}
 if(startupAssetPaintPending)return;startupAssetPaintPending=true;
 requestAnimationFrame(()=>{startupAssetPaintPending=false;const bar=$('asset-load-progress'),label=$('asset-load-count');if(bar){bar.max=Math.max(1,startupAssetTotal);bar.value=Math.min(startupAssetDone,startupAssetTotal);}const percentage=startupAssetTotal?Math.min(100,Math.round(100*startupAssetDone/startupAssetTotal)):0;if(label)label.textContent='Assets · '+percentage+'% ('+startupAssetDone+' / '+startupAssetTotal+')';const name=$('asset-load-name'),active=startupAssetPending.keys().next().value;if(name){const value=active?'Loading: '+startupAssetName(active):startupAssetTotal>0&&startupAssetDone>=startupAssetTotal?'Asset requests complete':'Waiting for assets…';name.textContent=value;name.title=value;}});
}
function monitorStartupManager(manager,sentinel){
 const begin=manager.itemStart.bind(manager),end=manager.itemEnd.bind(manager);
 manager.itemStart=url=>{if(url!==sentinel)countStartupAssets(1,0,url,1);begin(url);};
 manager.itemEnd=url=>{if(url!==sentinel)countStartupAssets(0,1,url,-1);end(url);};
}
function galleryProgress(value,label){
 loadingPercent=Math.max(loadingPercent,Math.min(100,Math.round(value)));
 const meter=$('load-progress'),number=$('load-percent'),status=$('load-status');
 if(meter)meter.value=loadingPercent;if(number)number.textContent=loadingPercent+'%';if(status&&label)status.textContent=returningGallery&&loadingPercent<100?'Restoring gallery · '+label:label;
}
function loadProjectedAsset(img,src){
 const manager=!started?galleryLoadingManager:null;
 if(manager){manager.itemStart(src);let done=false;const finish=()=>{if(!done){done=true;manager.itemEnd(src)}};img.addEventListener('load',finish,{once:true});img.addEventListener('error',finish,{once:true})}
 img.src=src;
}
const paintLoading=()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
async function start(){
 try{
  galleryProgress(5,'Starting the gallery…');const catalogue=getProducts();
  try{THREE=await import('https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js')}catch{THREE=await import('https://unpkg.com/three@0.160.1/build/three.module.js')}
  galleryProgress(12,'Loading the shop catalogue…');const products=await catalogue;
  renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.10;renderer.shadowMap.enabled=!mobileVisitor;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=!mobileVisitor;
  const manager=new THREE.LoadingManager();monitorStartupManager(manager,'gallery-scene-preparation');galleryLoadingManager=manager;let assetErrors=0,resolveAssets;const assetsReady=new Promise(r=>resolveAssets=r);
  manager.onProgress=(_url,loaded,total)=>galleryProgress(32+44*loaded/Math.max(1,total),'Loading artwork and materials…');
  manager.onError=()=>assetErrors++;manager.onLoad=()=>resolveAssets();
  // A sentinel keeps the manager open until the build and asynchronous
  // catalogue callbacks have registered all their image requests.
  manager.itemStart('gallery-scene-preparation');
  scene=new THREE.Scene();scene.background=new THREE.Color(0xc9dce7);scene.fog=new THREE.Fog(0x65746a,38,112);$('fov-slider').value=String(normalCameraFov);camera=new THREE.PerspectiveCamera(normalCameraFov,innerWidth/innerHeight,.10,310);textureLoader=new THREE.TextureLoader(manager);$('view').append(renderer.domElement);
  galleryProgress(26,'Building the exhibition spaces…');await paintLoading();build(products);architecturalEnvironment();
  // Prepare the underground geometry now, but keep it out of the main
  // scene until the lift or escape route requires it.
  const requestedSlug=new URL(location.href).searchParams.get('room');
  const requestedRoom=Object.keys(roomSlugs).find(k=>roomSlugs[k]===requestedSlug)||(['linde-gallery','underground-exhibition'].includes(requestedSlug)?'underground':(!requestedSlug?savedVisit?.room:null))||'atrium';
  const needBasement=['underground','extra','theatre','escape'].includes(requestedRoom)||savedVisit?.floor===-1||savedVisit?.lift?.from===-1||savedVisit?.lift?.to===-1;
  if(needBasement){ensureUnderground();scene.remove(undergroundRoot);ugBuildPrimed=true;}
  const immediateModels=['sculpture-v91','lift-panel','atrium-table','plants','atrium-bench-v912'];
  if(['library','terrace'].includes(requestedRoom)||savedVisit?.floor===2)immediateModels.push('library-table-v91');
  if(['garden','sauna','meditation'].includes(requestedRoom)||requestedSlug==='entrance')immediateModels.push('fountain','park-bench-v913');
  const laterModels=['library-table-v91','fountain','park-bench-v913'].filter(n=>!immediateModels.includes(n));
  await loadV9Assets(immediateModels);await passLoadCabinet();passRoundArtwork();
  await Promise.resolve();manager.itemEnd('gallery-scene-preparation');
  await assetsReady;galleryLoadingManager=null;if(mobileVisitor){galleryProgress(75,'Baking mobile exhibition surfaces…');await paintLoading();try{bakeMobileSurfaces(scene);}catch(e){console.warn('Wall atlas fallback',e);}passBuildArtBakes();}
  if(needBasement)await undergroundAssetsPromise;
  if(requestedRoom==='shop'||requestedRoom==='library'||requestedRoom==='terrace'||savedVisit?.floor===2){galleryProgress(77,'Preparing destination images…');await preloadShopAssets();}
  lastMaterialScanFloor=null;lastLibraryLighting=-1;activeLightLevel='';
  galleryProgress(86,assetErrors?'Preparing the gallery with available images…':'Preparing lighting and reflections…');await paintLoading();
  resize();window.addEventListener('resize',resize);camera.position.set(places.atrium[0],1.68,places.atrium[1]);if(!(new URL(location.href).searchParams.get('resumeMps')==='1'&&restoreGalleryVisit())&&!restoreRoomLink())restoreGalleryVisit();controls();if(level===-1||(liftTravel&&(liftTravel.from===-1||liftTravel.to===-1))){ensureUnderground();await undergroundAssetsPromise;}
  if(level===2||currentGalleryRoom()==='shop')await preloadShopAssets();prepareGalleryView(performance.now());
  // Build shader programs and upload visible assets before exposing the viewport.
  galleryProgress(92,'Preparing the destination room…');await paintLoading();
  if(typeof renderer.compileAsync==='function')await renderer.compileAsync(scene,camera);else renderer.compile(scene,camera);
  if(room==='garden')warmPondReflection();if(mobileVisitor&&level===2){for(let i=0;i<3;i++)prepareLibraryRoofBakes();}renderer.shadowMap.needsUpdate=!mobileVisitor;renderStableGallery();
  galleryProgress(100,'Gallery ready');await paintLoading();
  started=true;crashNote('startup ready');$('loading').hidden=true;try{sessionStorage.setItem('elsewhere-gallery-public-ready','1')}catch{}saveGalleryVisit(true);requestAnimationFrame(frame);
  // Let the first interactive frame paint before downloading distant assets.
  setTimeout(()=>{if(started)preloadShopAssets().catch(e=>console.warn('Shop background loading',e));},250);
  setTimeout(warmUndergroundInBackground,1200);
  setTimeout(()=>{if(laterModels.length)loadV9Assets(laterModels).then(()=>{galleryWarmPrepared=false;lastMaterialScanFloor=null;lastLibraryLighting=-1;}).catch(e=>console.warn('Background models unavailable',e));},2400);
  setTimeout(warmMeditationGarden,mobileVisitor?6000:4500);
  renderer.domElement.addEventListener('webglcontextlost',e=>{crashNote('WebGL context lost',e.statusMessage);e.preventDefault();if(journeyStarting)cancelJourneyStart(true);if(journey)stopJourney(true);started=false;try{getAudioBridge()?.setGain(gallerySession,1)}catch{};returningGallery=true;loadingPercent=0;$('gallery-load-meter').hidden=false;galleryProgress(0,'Waiting for WebGL graphics…');$('loading').hidden=false});
  let lightingRecoveryToken=0;
  const restoreLightingState=()=>{
   if(document.hidden||!started||renderer.getContext().isContextLost())return;
   renderer.setRenderTarget(null);
   activeLightLevel='';lastLibraryLighting=-1;
   for(const light of [ambientLight,sunLight])if(light){light.visible=true;light.layers.enable(0);light.layers.enable(2);light.layers.enable(4);if(!light.parent)scene.add(light);}
   if(sunLight&&!sunLight.target.parent)scene.add(sunLight.target);
   setTimeOfDay(galleryClockMode==='auto'?localGalleryTime():dayHour);
   prepareGalleryView(performance.now());
   activeLightLevel='';lastLibraryLighting=-1;applyBuildingLights();updateLightVisibility();updateLibraryLighting();
   renderer.shadowMap.needsUpdate=true;pondReflection?.invalidate();ugMarbleReflection?.invalidate();
  };
  const refreshAfterResume=()=>{
   if(document.hidden||!started)return;
   const token=++lightingRecoveryToken;
   restoreLightingState();
   requestAnimationFrame(()=>requestAnimationFrame(()=>{if(token===lightingRecoveryToken)restoreLightingState()}));
  };
  renderer.domElement.addEventListener('webglcontextrestored',async()=>{resetLibraryRoofBakes();entranceArtMaps=null;entranceArtFailed.clear();residentResources.clear();regionalProtected.clear();protectedScan=0;residencySweep=0;crashNote('WebGL context restored');
   try{galleryProgress(35,'Rebuilding graphics resources…');await paintLoading();v9BakeKey='';v9BakeLast=0;resize();started=true;
   restoreLightingState();started=false;galleryProgress(70,'Preparing the destination room…');await paintLoading();
   if(typeof renderer.compileAsync==='function')await renderer.compileAsync(scene,camera);else renderer.compile(scene,camera);
   renderStableGallery(camera,true);galleryProgress(100,'Gallery ready');await paintLoading();started=true;$('loading').hidden=true;
   }catch(e){started=false;crashNote('Graphics restoration failed',String(e));$('load-status').textContent='Graphics restoration failed. Reload the gallery or browse without 3D.';}
  });
  document.addEventListener('visibilitychange',refreshAfterResume);window.addEventListener('pageshow',refreshAfterResume);
 }catch(e){console.warn('Elsewhere gallery:',e);$('load-status').textContent='3D graphics could not start. You can still browse the exhibition and shop.';$('gallery-load-meter').hidden=true}
}
// V9 environment pass. All additions live in this preview, never the public build.
const V9_ASSETS='assets/elsewhere-v9/';
let v9Terrain=null,v9Sky=null,v9Bake=null,v9BakeBusy=false,v9BakeLast=0,v9BakeKey='',v9Skylight=null,v9Fountain=null;
const v9ModelWarnings=[];let v9TheatreLighting=null,v9UpperBenchBounds=null;
function v9Texture(file,repeat=false){
 const tex=textureLoader.load(V9_ASSETS+file,t=>{if(mobileVisitor)limitSceneTexture(t,1024)});tex.colorSpace=THREE.SRGBColorSpace;
 if(repeat)tex.wrapS=tex.wrapT=THREE.RepeatWrapping;
 tex.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());return tex;
}
function v9GrassEdge(root,deck){
 // One irregular geometry strip, textured with the existing nearby grass map.
 // The inner edge is alpha feathered; the exterior terrain remains unmodified.
 const geo=new THREE.BufferGeometry(),verts=[],uv=[],alpha=[],indices=[],N=70;
 for(let i=0;i<=N;i++){
  const t=i/N,x=-4.175+t*8.35,w=.11+.16*(.5+.5*Math.sin(i*2.39))+.10*(.5+.5*Math.cos(i*.77));
  for(const [z,y,a] of [[6.807-w,.116,0],[6.81,.116,1],[6.81+w,.055,1],[6.81+w+.12,-.005,0]]){verts.push(x,y,z);uv.push(x*.56,z*.56);alpha.push(a)}
  if(i<N)for(let k=0;k<3;k++){const j=i*4+k;indices.push(j,j+4,j+1,j+1,j+4,j+5)}
 }
 geo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setAttribute('edgeAlpha',new THREE.Float32BufferAttribute(alpha,1));geo.setIndex(indices);geo.computeVertexNormals();
 const m=material(0xffffff,.96,0,{map:surfaceMap('grass-detail',()=>gardenGroundTexture('grass')),transparent:true,depthWrite:false,side:THREE.DoubleSide});
 m.onBeforeCompile=s=>{s.vertexShader='attribute float edgeAlpha;varying float grassEdgeAlpha;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ngrassEdgeAlpha=edgeAlpha;');s.fragmentShader='varying float grassEdgeAlpha;\n'+s.fragmentShader.replace('#include <alphatest_fragment>','diffuseColor.a*=grassEdgeAlpha;\n#include <alphatest_fragment>')};
 m.customProgramCacheKey=()=> 'v9-grass-edge';
 const edge=new THREE.Mesh(geo,m);edge.name='Sunleaf irregular grass decking seam';edge.castShadow=false;edge.receiveShadow=true;root.add(edge)
}
function v9PondRim(){
 // Closed modulo-indexed elliptical tube: continuous geometry and world-space UVs.
 const pos=[],uv=[],idx=[],N=160,M=12;
 for(let i=0;i<N;i++){const a=i/N*Math.PI*2,x=5.43*Math.sin(a),z=-44+7.43*Math.cos(a),normal=new THREE.Vector2(Math.sin(a)/5.43,Math.cos(a)/7.43).normalize();
  for(let j=0;j<M;j++){const b=j/M*2*Math.PI,X=x+normal.x*.15*Math.cos(b),Z=z+normal.y*.15*Math.cos(b);pos.push(X,.12+.15*Math.sin(b),Z);uv.push(X/5.5,Z/3.1)}
  for(let j=0;j<M;j++){const k=i*M+j,k2=i*M+(j+1)%M,l=((i+1)%N)*M+j,l2=((i+1)%N)*M+(j+1)%M;idx.push(k,k2,l,l,k2,l2)}
 }
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
 const mat=exteriorFinish('trim');
 const ring=new THREE.Mesh(geo,mat);ring.name='Weathered concrete pond coping';ring.receiveShadow=true;ring.castShadow=false;scene.add(ring);
}
function v9SkylightMat(){
 if(!v9Skylight){v9Skylight=new THREE.MeshBasicMaterial({map:v9Texture('skylight.webp'),side:THREE.DoubleSide,transparent:true,depthWrite:false,alphaTest:.02,forceSinglePass:true,toneMapped:true});}
 return v9Skylight
}
function v9Model(source,{height,width,depth,rot=0,tip=0,finish=null}={}){
 const g=new THREE.Group(),model=source.clone(true);model.rotation.x+=tip;g.add(model);g.updateMatrixWorld(true);
 let b=new THREE.Box3().setFromObject(model),s=b.getSize(new THREE.Vector3()),k=height?height/s.y:width?width/s.x:depth?depth/s.z:1;
 if(!Number.isFinite(k)||k<=0)throw Error('Invalid model bounds');
 model.scale.multiplyScalar(k);g.updateMatrixWorld(true);b.setFromObject(model);const mid=b.getCenter(new THREE.Vector3());model.position.sub(new THREE.Vector3(mid.x,b.min.y,mid.z));
 g.rotation.y=rot;g.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=true;if(finish)o.material=finish;for(const m of Array.isArray(o.material)?o.material:[o.material]){if(m){if(!finish)m.envMapIntensity=.18;if(m.transparent)m.forceSinglePass=true}}}});
 g.updateMatrixWorld(true);return g
}
// Bake a static top-down geometry silhouette once at asset placement.
function v9BakedContact(g,b,y){
 const w=b.max.x-b.min.x+.7,d=b.max.z-b.min.z+.7,c=b.getCenter(new THREE.Vector3());
 if(w<=.7||d<=.7)return;
 const cv=document.createElement('canvas');cv.width=256;cv.height=256;
 const ctx=cv.getContext('2d');if(!ctx)return;
 const raw=document.createElement('canvas');raw.width=256;raw.height=256;
 const rc=raw.getContext('2d');if(!rc)return;rc.fillStyle='#000';
 const v=new THREE.Vector3(),pts=[];
 g.traverse(o=>{if(!o.isMesh||!o.geometry?.attributes.position)return;
 const p=o.geometry.attributes.position,ix=o.geometry.index,n=ix?ix.count:p.count;
 rc.beginPath();
 for(let i=0;i+2<n;i+=3){pts.length=0;for(let j=0;j<3;j++){v.fromBufferAttribute(p,ix?ix.getX(i+j):i+j).applyMatrix4(o.matrixWorld);pts.push([(v.x-c.x)/w*256+128,(v.z-c.z)/d*256+128]);}
 const [a,b,c0]=pts;if((b[0]-a[0])*(c0[1]-a[1])-(b[1]-a[1])*(c0[0]-a[0])<0){pts[1]=c0;pts[2]=b;}
 rc.moveTo(...pts[0]);rc.lineTo(...pts[1]);rc.lineTo(...pts[2]);rc.closePath();}rc.fill();
 });
 // Explicit alpha-only decal: preserve the floor's colour and grain.
 ctx.filter='blur(12px)';ctx.globalAlpha=.55;ctx.drawImage(raw,0,0);
 ctx.filter='blur(3px)';ctx.globalAlpha=.42;ctx.drawImage(raw,0,0);
 const map=new THREE.CanvasTexture(cv);
 const mat=new THREE.MeshBasicMaterial({color:0x000000,map,transparent:true,depthWrite:false,depthTest:true,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,toneMapped:false});
 const sh=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat);sh.rotation.x=-Math.PI/2;sh.position.set(c.x,y+.045,c.z);sh.renderOrder=5;sh.name='Static baked furniture alpha floor decal';scene.add(sh);
}
function v9Place(source,name,x,y,z,opts,parent=scene,collide=false){
 const g=v9Model(source,opts);g.name=name;g.position.set(x,y,z);parent.add(g);g.updateMatrixWorld(true);
 const b=new THREE.Box3().setFromObject(g),s=b.getSize(new THREE.Vector3()),c=b.getCenter(new THREE.Vector3());
 if(collide==='ground')walls.push({mesh:null,x0:b.min.x,x1:b.max.x,z0:b.min.z,z1:b.max.z});
 if(collide==='library')libraryBlock(c.x,c.z,0,s.x,s.z);
 if(collide==='upper')v9UpperBenchBounds={x0:b.min.x,x1:b.max.x,z0:b.min.z,z1:b.max.z};
 if(collide)v9BakedContact(g,b,y);
 return g
}
// The central installation is deliberately traversable: no collision grid,
 // no AABB, no physical footprint in the navigation system.
function v9SculptureShadow(){
 const map=v9Texture('sculpture-shadow-v91.webp');
 const mat=new THREE.MeshBasicMaterial({map,transparent:true,opacity:.85,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,toneMapped:false});
 const shadow=new THREE.Mesh(new THREE.PlaneGeometry(12,12),mat);
 shadow.rotation.x=-Math.PI/2;shadow.position.set(0,.014,0);
 shadow.name='Baked central steel sculpture floor shadow';shadow.castShadow=false;shadow.receiveShadow=false;scene.add(shadow);
}
function v9SyncTheatrePanels(){
 if(!v9TheatreLighting)return;
 const dark=ugMode==='blackout',show=ugMode==='show',dim=buildingLightLevel;
 v9TheatreLighting.halo.opacity=dark?0:(show?.24:.84)*Math.sqrt(dim);
 v9TheatreLighting.face.emissiveIntensity=dark?0:(show?.11:.42)*Math.sqrt(dim);
 v9TheatreLighting.haloMesh.visible=!dark&&dim>.001;
}
function v9TheatrePanels(){
 const theatre=ugRooms.theatre;if(!theatre)return;
 // One shared precomputed 2700K perimeter wash, a matte shadow-gap carcass,
 // and a photographic relief face. No live light or shadow render.
 const W=6.56,H=4.14,pw=6.10,ph=3.55;
 const canvas=document.createElement('canvas');canvas.width=768;canvas.height=486;
 const ctx=canvas.getContext('2d'),im=ctx.createImageData(canvas.width,canvas.height);
 for(let y=0;y<canvas.height;y++)for(let x=0;x<canvas.width;x++){
  const u=Math.abs((x+.5)/canvas.width*W-W*.5)-pw*.5,v=Math.abs((y+.5)/canvas.height*H-H*.5)-ph*.5;
  const d=Math.hypot(Math.max(0,u),Math.max(0,v)),edge=Math.max(u,v);
  const a=edge<-.025?0:.90*Math.exp(-Math.pow((d-.036)/.105,2))*(1-THREE.MathUtils.smoothstep(d,.15,.23));
  const k=(y*canvas.width+x)*4,t=THREE.MathUtils.clamp(d/.18,0,1);
  im.data[k]=255;im.data[k+1]=Math.round(207-61*t);im.data[k+2]=Math.round(153-77*t);im.data[k+3]=Math.round(a*255);
 }
 ctx.putImageData(im,0,0);const haloTex=new THREE.CanvasTexture(canvas);haloTex.colorSpace=THREE.SRGBColorSpace;
 const halo=new THREE.MeshBasicMaterial({map:haloTex,transparent:true,opacity:.6,depthWrite:false,toneMapped:false,side:THREE.FrontSide});
 const tex=v9Texture('theatre-relief.webp'),face=material(0xffffff,.94,0,{map:tex,emissiveMap:tex,emissive:0xffe6ce,emissiveIntensity:.3,envMapIntensity:0,side:THREE.FrontSide,fog:false});
 const back=material(0x171516,.9,0,{envMapIntensity:0,fog:false});
 const loc=[];for(const z of [-8.30,8.79])for(const x of [-30,-23.4,-16.8])loc.push([x,-LEVEL+2.55,z,z<0?0:Math.PI]);
 for(const z of [-4.7,2.1])loc.push([-38.28,-LEVEL+2.55,z,Math.PI/2]);
 function instances(geo,mat,offset,name){
  const mesh=new THREE.InstancedMesh(geo,mat,loc.length),m=new THREE.Matrix4();loc.forEach(([x,y,z,rot],i)=>{m.makeRotationY(rot).setPosition(x+Math.sin(rot)*offset,y,z+Math.cos(rot)*offset);mesh.setMatrixAt(i,m)});
  mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingSphere();mesh.name=name;mesh.layers.set(3);mesh.castShadow=false;mesh.receiveShadow=false;theatre.add(mesh);return mesh
 }
 // Halo plane just in front of existing acoustic lining, then a 65mm
 // dark-edged panel mounted forward. The glow remains concealed behind it.
 const haloMesh=instances(new THREE.PlaneGeometry(W,H),halo,-.035,'Warm concealed theatre LED wall wash');
 instances(new THREE.BoxGeometry(pw,ph,.065),back,.065,'Theatre floating panel shadow-gap return');
 instances(new THREE.PlaneGeometry(pw-.025,ph-.025),face,.099,'Baked supplied theatre relief panels');
 v9TheatreLighting={halo,haloMesh,face};v9SyncTheatrePanels();
}
function v9LibraryTable(source){
 const top=source.getObjectByName('Circle.003');if(top)top.removeFromParent();
 const black=new THREE.MeshPhysicalMaterial({color:0x151619,metalness:.70,roughness:.16,clearcoat:1,clearcoatRoughness:.10,envMapIntensity:.85});
 const x=3.45,z=-6.42,y=LEVEL*2;
 const g=v9Place(source,'Black gloss sculptural glass book table',x,y,z,{height:.748,finish:black});
 // Clear 1.12m tabletop, real glass edge thickness, no transmission pass.
 const glassTop=new THREE.MeshPhysicalMaterial({color:0xd9e7e5,roughness:.065,metalness:.05,transparent:true,opacity:.23,depthWrite:false,envMapIntensity:.92,clearcoat:1,clearcoatRoughness:.08,side:THREE.FrontSide,forceSinglePass:true});
 const edge=glassTop.clone();edge.color.set(0xa6c8c0);edge.opacity=.57;edge.roughness=.12;
 const disk=new THREE.Mesh(new THREE.CylinderGeometry(.56,.56,.020,64),[edge,glassTop,glassTop]);disk.position.y=.758;disk.name='Clear glass top - reserved for book';disk.castShadow=false;disk.receiveShadow=false;g.add(disk);
 libraryBlock(x,z,0,1.12,1.12);
 const shadow=new THREE.Mesh(new THREE.PlaneGeometry(1.40,1.40),softShadow);shadow.rotation.x=-Math.PI/2;shadow.position.set(x,y+.013,z);scene.add(shadow)
}
function v9Plants(source){
 const types=source.children.filter(o=>o.isMesh||o.children.length);if(!types.length)return;
 const put=(i,x,y,z,h,rot,parent=scene)=>v9Place(types[i%types.length],'Botanical '+types[i%types.length].name,x,y,z,{height:h,rot},parent);
 // All seven varieties around the sauna privacy screens, without blocking the pod, gate or bench exits.
 const saunaSlots=[[-3.97,0,-3.65,.85,.2],[3.91,0,-3.65,1.10,1.6],[-4.0,0,-.96,.72,2.1],[4.0,0,-.80,.96,3.8],[-3.90,0,3.53,.81,4.2],[3.90,0,3.53,1.18,5.1],[2.95,0,5.72,.66,.8]];
 for(let i=0;i<types.length;i++){const a=saunaSlots[i%saunaSlots.length];put(i,a[0],.115,a[2],a[3],a[4],saunaRoot)}
 // Triple the original indoor plant heights, concentrating them in room
 // corners / perimeter bays, not in portal approaches or on the lift landing.
 for(const [i,x,z,h,rot] of [[1,-7.9,6.9,3.30,1.1],[3,7.85,-7.0,3.75,2.3],[6,5.45,7.1,3.03,3.4],[2,12.0,7.2,2.22,.5],[4,26.8,7.05,3.06,1.6]])put(i,x,0,z,h,rot);
 // Library's 'corners' are the curved glass perimeter, clear of the balcony route.
 for(const [i,x,z,h,rot] of [[1,-5.25,-4.75,2.79,.6],[5,7.85,1.65,1.45,2.5]])put(i,x,LEVEL*2,z,h,rot);
}
// The three local spot beams are evaluated only in the fountain marble
// shader: no new scene-global lights, shadow maps, or reflection passes.
const v9FountainSpotPower={value:0};
const v9FountainSpotAngles=[Math.PI/2,-Math.PI/6,-5*Math.PI/6];
function v9MarbleFountain(weathered=false){
 // Match the gallery exterior using the shared trim albedo. Keep world-scale
 // triplanar UVs and the existing fountain-local uplight shader.
 const map=weathered?exteriorFinish('trim').map:amandaFinishTexture(textureV1+'concrete.webp');
 const mat=material(weathered?0xffffff:0xc5c2bb,weathered?.98:.78,0,{map,envMapIntensity:weathered?0:.15,emissive:0x000000,emissiveIntensity:0});
 mat.onBeforeCompile=shader=>{
  shader.uniforms.v9FountainSpotPower=v9FountainSpotPower;
  shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vV9MarbleWorld; varying vec3 vV9MarbleNormal;').replace('#include <project_vertex>','#include <project_vertex>\nvV9MarbleWorld=(modelMatrix*vec4(transformed,1.0)).xyz;vV9MarbleNormal=normalize(mat3(modelMatrix)*objectNormal);');
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vV9MarbleWorld; varying vec3 vV9MarbleNormal; uniform float v9FountainSpotPower;').replace('#include <map_fragment>',`
  vec3 p=vV9MarbleWorld*${weathered?".28":".72"};
  vec3 blend=pow(abs(normalize(vV9MarbleNormal)),vec3(5.));blend/=max(dot(blend,vec3(1.)),.001);
  vec4 marble=texture2D(map,p.yz)*blend.x+texture2D(map,p.xz)*blend.y+texture2D(map,p.xy)*blend.z;
  diffuseColor*=marble;
  `).replace('#include <emissivemap_fragment>',`
  #include <emissivemap_fragment>
  if(v9FountainSpotPower>0.001 && vV9MarbleWorld.y>1.84 && vV9MarbleWorld.y<2.66){
   vec3 norm=normalize(vV9MarbleNormal);
   float wash=0.;
   for(int i=0;i<3;i++){
    float a=1.57079632679-float(i)*2.09439510239;
    vec2 dir=vec2(cos(a),sin(a));
    vec3 loc=vec3(dir.x*.70,1.914,-44.+dir.y*.70);
    vec3 aim=normalize(vec3(-dir.x*.44,.47,-dir.y*.44));
    vec3 delta=vV9MarbleWorld-loc;
    float dist=max(length(delta),.08);
    vec3 ray=delta/dist;
    float cone=smoothstep(.70,.94,dot(ray,aim));
    float face=max(0.,dot(norm,-ray));
    wash+=cone*(.12+.88*face)*.52/(.16+dist*dist);
   }
   totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.72,.43)*min(wash,2.1)*v9FountainSpotPower*1.65;
  }
  `);
 };
 mat.customProgramCacheKey=()=>weathered?'v1005-fountain-weathered-three-uplights':'v915-fountain-cement-three-uplights';return mat
}
function v9FountainWater(model){
 const group=new THREE.Group();group.position.set(0,0,-44);group.name='Fountain continuous water and filled basin';scene.add(group);
 const uniforms={time:{value:0},night:{value:0}};
 // GPU animated soft water droplets, six ballistic streams.
 const pos=[],params=[];
 for(let jet=0;jet<6;jet++)for(let i=0;i<100;i++){pos.push(0,0,0);params.push(jet,i/100,((i*37+jet*13)%101)/101);}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('drop',new THREE.Float32BufferAttribute(params,3));
 const mat=new THREE.ShaderMaterial({uniforms,transparent:true,depthWrite:false,toneMapped:false,vertexShader:`uniform float time;uniform float waterPixelScale;attribute vec3 drop;varying float seed;void main(){float j=drop.x;bool upper=j<3.;float t=fract(drop.y+time*(upper?.64:.52));float a=mod(j,3.)*2.0943951+(upper?.23:1.2772);float r=mix(upper?.69:2.43,upper?2.16:1.04,t);float y=mix(upper?1.90:1.075,1.054,t)+4.*(upper?.28:.70)*t*(1.-t);float spread=(drop.z-.5)*(.035+.12*t*t);vec3 p=vec3(cos(a)*r-sin(a)*spread,y+spread*.3,sin(a)*r+cos(a)*spread);vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp((35.+drop.z*24.)/max(1.,-mv.z),2.,24.)*max(1.,waterPixelScale);seed=drop.z;}`,fragmentShader:`uniform float night;varying float seed;void main(){float r=length(gl_PointCoord-.5)*2.;float a=(1.-smoothstep(.15,1.,r))*(.42+.35*seed);vec3 c=mix(vec3(.86,.95,.98),vec3(.65,.78,.85),night);gl_FragColor=vec4(c,a);}`});
 uniforms.waterPixelScale={get value(){const w=window.innerWidth,h=window.innerHeight;return renderer.getPixelRatio()/Math.min(window.devicePixelRatio||1,.75,Math.sqrt(620000/(w*h)));}};const streams=new THREE.Points(geo,mat);streams.frustumCulled=false;streams.renderOrder=10; streams.name='Soft flowing water sprites';group.add(streams);
 // Water in the actual raised basin, below the marble coping. Cheap
 // directional reflection and concentric ripples in a single shader draw.
 const waterMat=new THREE.ShaderMaterial({uniforms,toneMapped:false,side:THREE.DoubleSide,vertexShader:`varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`uniform float time,night;varying vec3 w;void main(){vec2 p=w.xz-vec2(0.,-44.);float a=sin(dot(p,vec2(8.7,6.1))+time*2.9),b=sin(dot(p,vec2(-10.2,12.5))-time*2.1);float ring=sin(length(p-vec2(.55,.3))*36.-time*7.);vec3 N=normalize(vec3(.048*a+.020*ring,1.,.049*b+.018*ring));vec3 V=normalize(cameraPosition-w);float f=.13+.77*pow(1.-clamp(dot(N,V),0.,1.),3.);vec3 deep=mix(vec3(.070,.23,.25),vec3(.017,.048,.067),night),sky=mix(vec3(.52,.72,.76),vec3(.11,.18,.26),night);float g=pow(max(dot(reflect(-normalize(vec3(-.4,.85,.35)),N),V),0.),26.);vec3 c=mix(deep,sky,f)+g*mix(vec3(.28,.29,.26),vec3(.16,.11,.06),night);c+=.012*(a+b)+.008*ring;gl_FragColor=vec4(c,1.);}`});
 const pool=new THREE.Mesh(new THREE.CircleGeometry(2.68,96),waterMat);pool.rotation.x=-Math.PI/2;pool.position.y=1.054;pool.name='Filled rippling marble fountain basin';group.add(pool);
 // A small water film in the upper bowl around the figures.
 const upperPool=new THREE.Mesh(new THREE.CircleGeometry(.74,48),waterMat);upperPool.rotation.x=-Math.PI/2;upperPool.position.y=1.86;upperPool.name='Water in upper fountain bowl';group.add(upperPool);
 // Three tiny recessed, tilted fixtures around the upper bowl.
 const housing=new THREE.InstancedMesh(new THREE.CylinderGeometry(.067,.067,.026,14),material(0x302a23,.45,.65),3);
 const lensMaterial=new THREE.MeshBasicMaterial({color:0x120f08,toneMapped:false,side:THREE.DoubleSide});
 const lenses=new THREE.InstancedMesh(new THREE.CircleGeometry(.051,14),lensMaterial,3);
 housing.name='Three discreet fountain uplight housings';lenses.name='Three warm fountain spotlight lenses';
 const body=new THREE.Object3D(),disc=new THREE.Object3D();
 for(let i=0;i<3;i++){
  const a=v9FountainSpotAngles[i],x=Math.cos(a),z=Math.sin(a),aim=new THREE.Vector3(-x*.44,.47,-z*.44).normalize();
  body.position.set(x*.70,1.90,z*.70);body.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),aim);body.updateMatrix();housing.setMatrixAt(i,body.matrix);
  disc.position.copy(body.position).addScaledVector(aim,.014);disc.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),aim);disc.updateMatrix();lenses.setMatrixAt(i,disc.matrix);
 }
 housing.instanceMatrix.needsUpdate=lenses.instanceMatrix.needsUpdate=true;group.add(housing,lenses);
 v9Fountain={group,uniforms,lensMaterial,frustum:new THREE.Frustum(),matrix:new THREE.Matrix4(),bounds:new THREE.Sphere(new THREE.Vector3(0,1.25,-44),5.5)};
}
function v9UpdateFountain(now){
 if(!v9Fountain||!camera)return;const f=v9Fountain,p=camera.position;
 const near=level===0&&!liftTravel&&!isSaunaArea(p.x,p.z)&&p.distanceToSquared(f.bounds.center)<85*85;
 if(!near){f.group.visible=false;f.lastVisibleTime=null;return}
 camera.updateMatrixWorld(true);f.frustum.setFromProjectionMatrix(f.matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
 f.group.visible=f.frustum.intersectsSphere(f.bounds);
 if(!f.group.visible){f.lastVisibleTime=null;return}
 if(f.lastVisibleTime!=null)f.uniforms.time.value+=Math.min(.05,Math.max(0,(now-f.lastVisibleTime)*.001));
 f.lastVisibleTime=now;
 v9FountainSpotPower.value=(.075+.925*nightAmount)*Math.sqrt(buildingLightLevel);
 f.lensMaterial.color.setRGB(1,.74,.43).multiplyScalar(.045+1.6*v9FountainSpotPower.value);
 f.uniforms.night.value=nightAmount;
}
function v9OutdoorBenches(source){
 for(const [x,z,rot,side] of [[-12.4,-39,-Math.PI/2,true],[12.1,-49,Math.PI/2,true]]){
  if(source){
   const g=v9Place(source,"Burri Maro outdoor bench",x,terrainHeight(x,z),z,{height:.80,rot},scene,"ground");
   const timber=material(0xb28b60,.78,0),cement=material(0xd0cec6,.92,0);
   const bounds=new THREE.Box3().setFromObject(g),height=bounds.max.y-bounds.min.y;
   g.traverse(o=>{if(!o.isMesh)return;const b=new THREE.Box3().setFromObject(o);const label=(o.name+' '+(o.material?.name||'')).toLowerCase();o.material=/wood|slat|timber|seat|back/.test(label)?timber:/concrete|leg|support|base/.test(label)?cement:b.min.y>bounds.min.y+height*.28?timber:cement;});
  }else bench(x,z,side);
 }
}
async function loadV9Assets(names){
 // Use the same Three module as the existing renderer through the page import map.
 let Loader;try{Loader=(await import('https://cdn.jsdelivr.net/npm/three@0.160.1/examples/jsm/loaders/GLTFLoader.js')).GLTFLoader}catch(e){console.warn('V9 model loader unavailable',e);if(names.includes('park-bench-v913'))v9OutdoorBenches(null);return}
 const loader=new Loader(galleryLoadingManager||undefined);
 const loadOne=async n=>{crashNote('model loading',n);const root=(await loader.loadAsync(V9_ASSETS+n+'.glb')).scene;crashNote('model loaded',n);return [n,root]};
 const results=[];if(mobileVisitor){for(const n of names){try{results.push({status:'fulfilled',value:await loadOne(n)})}catch(reason){results.push({status:'rejected',reason})}}}else results.push(...await Promise.allSettled(names.map(loadOne)));
 const assets={};results.forEach((v,i)=>{if(v.status==='fulfilled')assets[v.value[0]]=v.value[1];else{v9ModelWarnings.push(names[i]);console.warn('V9 model unavailable',names[i],v.reason)}});
 const use=(key,fn)=>{try{if(assets[key])fn(assets[key]);}catch(e){v9ModelWarnings.push(key);console.warn('V9 model placement skipped',key,e)}};
 use('sculpture-v91',a=>{
  // True centre, 1.05m above the upper gallery floor. Slender members
  // are already baked into the new GLB; the entire installation is walk-through.
  const steel=material(0xc0c7ca,.31,.67,{side:THREE.DoubleSide,envMapIntensity:.80});
  v9Place(a,'8.7m walk-through satin steel sculpture',0,0,0,{height:8.7,finish:steel});
  v9SculptureShadow();
  const l=new THREE.SpotLight(0xfff4e8,85,13,Math.PI/5,.8,2);l.position.set(-5.1,5.75,3.7);l.target.position.set(0,3.4,0);l.userData.sculptureAccent=true;l.castShadow=false;scene.add(l,l.target);interiorLights.push([l,85]);
 });
 use('atrium-table',a=>{const table=v9Place(a,'Atrium corner table',-8.0,0,-7.35,{height:.57,tip:-Math.PI/2},scene,'ground');placeWomenAndWords(table);});
 // Three shared copies of the supplied curved bench, opposite the lift.
 // Keep the near sides of the archways and the main cross-axis clear.
 use('atrium-bench-v912',a=>{
  for(const [x,z,rot] of [[-9.00,-5.20,Math.PI/2],[-9.00,5.20,Math.PI/2],[5.65,-7.95,0]])
   v9Place(a,'Curved oak and aluminium atrium bench',x,0,z,{width:3.0,rot},scene,'ground');
  v9Place(a,'Upper gallery curved bench beside lift wall',8.95,LEVEL,-.30,{width:3.0,rot:-Math.PI/2},scene,'upper');
  // Four shared benches tangent to the library glazing, facing inward.
  for(const angle of [-.78,-.18,2.38,3.22]){
   const x=8.15*Math.cos(angle),z=7.20*Math.sin(angle);
   const rot=-Math.atan2(8.75*Math.cos(angle),-9.8*Math.sin(angle));
   v9Place(a,'Library perimeter curved oak bench',x,LEVEL*2,z,{width:2.6,rot},scene,'library');
  }
 });
 use('lift-panel',a=>{
  // 3.40m tall (was 5.74m), centred on the lift side, wholly within the
  // pier's free width before the shop wall at x=9.85. Back is flush with z=2.87.
  const panel=v9Place(a,'Reduced lift side relief',8.42,.58,2.82,{height:3.40,rot:Math.PI},scene);
  const b=new THREE.Box3().setFromObject(panel);panel.position.z+=2.862-b.max.z;
 });
 use('library-table-v91',v9LibraryTable);
 use('plants',v9Plants);
 if(names.includes('park-bench-v913'))v9OutdoorBenches(assets['park-bench-v913']);
 use('fountain',a=>{const g=v9Place(a,'Three figures fountain',0,.02,-44,{width:7.8,finish:v9MarbleFountain(true)});const marble=v9MarbleFountain(),statues=new Set(['sitti1','sitting_bo','sitti']);g.traverse(o=>{if(o.isMesh&&statues.has(o.name))o.material=marble;});v9FountainWater(g)});
 renderer.shadowMap.needsUpdate=true;
}
// A render-once impostor derived from the genuine gallery geometry, not the
// meditation viewer. Its fixed world-space placement gives positional parallax
// against the real sauna courtyard, lawn and celestial background.
function v9BakeSaunaExterior(now=performance.now(),force=false){
 if(mobileVisitor)return;
 if(!renderer||!scene||!camera||!saunaRoot||!v9Terrain||!v9Sky||v9BakeBusy||journey||(gardenActive||gardenRequested))return;
 const key=Math.round(daylight*12)+'/'+Math.round(dayHour*2)+'/'+Math.round(buildingLightLevel*8),near=Math.hypot(camera.position.x-SAUNA.x,camera.position.z-SAUNA.z)<19;
 if(!force&&!near)return;if(v9Bake&&v9BakeKey===key)return;if(v9BakeLast&&now-v9BakeLast<1300)return;
 v9BakeBusy=true;const old=renderer.getRenderTarget(),clear=renderer.getClearColor(new THREE.Color()),clearA=renderer.getClearAlpha(),bg=scene.background,shadow=renderer.shadowMap.needsUpdate,auto=renderer.shadowMap.autoUpdate,xr=renderer.xr.enabled;
 const hidden=[saunaRoot,v9Terrain,v9Sky,undergroundRoot,v9Fountain?.group,v9Bake?.mesh].filter(Boolean),vis=hidden.map(o=>o.visible);
 let target;
 try{
  const w=mobileVisitor||lowRes?1024:1536,h=w/2;target=new THREE.WebGLRenderTarget(w,h,{depthBuffer:true,stencilBuffer:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});
  const capture=new THREE.PerspectiveCamera(65,2,13,98);capture.position.set(SAUNA.x,1.68,SAUNA.z);capture.lookAt(SAUNA.x,1.68,0);capture.layers.set(0);capture.updateMatrixWorld(true);
  scene.background=null;hidden.forEach(o=>o.visible=false);renderer.xr.enabled=false;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=false;
  renderer.setRenderTarget(target);renderer.setClearColor(0,0);renderer.clear(true,true,true);renderer.render(scene,capture);
  const dist=37,hh=2*Math.tan(65*Math.PI/360)*dist;
  const mesh=new THREE.Mesh(new THREE.PlaneGeometry(hh*2,hh),new THREE.MeshBasicMaterial({map:target.texture,transparent:true,alphaTest:.025,depthWrite:true,side:THREE.DoubleSide}));
  mesh.name='Cached true gallery exterior from sauna';mesh.position.set(SAUNA.x,1.68,SAUNA.z-dist);mesh.layers.set(4);mesh.castShadow=false;mesh.receiveShadow=false;scene.add(mesh);
  if(v9Bake){scene.remove(v9Bake.mesh);v9Bake.mesh.geometry.dispose();v9Bake.mesh.material.dispose();v9Bake.target.dispose()}
  v9Bake={mesh,target};v9BakeKey=key;v9BakeLast=now;target=null;
 }catch(e){console.warn('Sauna exterior bake unavailable; using live exterior',e);target?.dispose();v9BakeLast=now}
 finally{hidden.forEach((o,i)=>o.visible=vis[i]);renderer.setRenderTarget(old);renderer.setClearColor(clear,clearA);scene.background=bg;renderer.shadowMap.autoUpdate=auto;renderer.shadowMap.needsUpdate=shadow;renderer.xr.enabled=xr;v9BakeBusy=false}
}
// DOM visibility must not leak the separately rendered meditation garden into
// a sauna transition. Keep its audio bridge resident, as before.
function v9HideInactiveGarden(){
 if(gardenFrame&&!gardenActive&&!gardenRequested&&!gardenReturning&&gardenFrame.style.visibility!=='hidden'){
  gardenFrame.style.opacity='0';gardenFrame.style.visibility='hidden';gardenFrame.style.pointerEvents='none';gardenFrame.setAttribute('aria-hidden','true');
 }
}

// V10.1 texture pass: all extra work is static and scoped to dev.
const passArtFrames=[],passArtBakes=[];
let passContactMap=null,passGraniteSource=null;
const passGraniteRequests=[];
function passMap(file,done){
 const t=textureLoader.load(PASS_ASSETS+file,t=>{if(mobileVisitor||lowRes)limitSceneTexture(t,768);done?.(t)});
 t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());return t;
}
function passWallPoster(file,name,w,h,x,y,z,rot){
 const mesh=makePlane(w,h,new THREE.MeshBasicMaterial({map:passMap(file),toneMapped:false}),x,y,z,rot);mesh.name=name;mesh.userData.bakeFlat=true;mesh.userData.exhibitionFloor=0;residencyPrepare(performance.now(),mesh);return mesh;
}
function passCanvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function passGraniteMap(kind){
 const c=passCanvas(32,32),ctx=c.getContext('2d');ctx.fillStyle='#a5a59d';ctx.fillRect(0,0,32,32);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
 const regions={north:[8,2,961,650],south:[984,2,959,650],'east-west':[984,20,959,630],dome:[984,20,959,630],trim:[1311,711,205,177]};
 const rect=regions[kind]||regions.trim;
 const update=im=>{const [x,y,w,h]=rect,scale=Math.min(1,(mobileVisitor||lowRes?640:1024)/Math.max(w,h));c.width=Math.round(w*scale);c.height=Math.round(h*scale);c.getContext('2d').drawImage(im,x,y,w,h,0,0,c.width,c.height);t.needsUpdate=true;};
 if(passGraniteSource?.image?.width)update(passGraniteSource.image);else passGraniteRequests.push(update);
 if(!passGraniteSource)passGraniteSource=textureLoader.load(PASS_ASSETS+'granite-atlas.webp',tex=>{for(const update of passGraniteRequests.splice(0))update(tex.image)});
 return t;
}
function passSaunaPine(inner){
 const c=passCanvas(mobileVisitor?768:1536,mobileVisitor?512:768),ctx=c.getContext('2d');
 const fallback=saunaInteriorTimberTexture(inner);ctx.drawImage(fallback.image,0,0,c.width,c.height);fallback.dispose();
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.MirroredRepeatWrapping;t.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
 for(let i=0;i<6;i++)textureLoader.load(PASS_ASSETS+'sauna-pine-panel-'+(i+1)+'.webp',src=>{ctx.drawImage(src.image,Math.round(c.width*i/6),0,Math.round(c.width*(i+1)/6)-Math.round(c.width*i/6),c.height);t.needsUpdate=true;src.dispose()});
 return t;
}
// Baked ground contact mask aligned to the same architectural plan as the terrain cuts.
// No added geometry, lights or live shadows; one texture lookup in the existing terrain shader.
function passGroundContact(){
 if(passContactMap)return passContactMap;
 const W=512,H=680,p=new Uint8Array(W*H*4),rects=[
  [-30.32,30.32,-9.32,9.32],[-10.32,10.32,-27.32,-9.0],[-2.8,2.8,-28, -27],
  [-2.85,2.85,8.7,13.2],[UG.stair.x0-.30,UG.stair.x1+.30,exitNorth()-.15,exitSouth()+.15],
  [SAUNA.x-4.19,SAUNA.x+4.19,SAUNA.z-6.82,SAUNA.z+4.1]
 ];
 const rdist=(x,z,r)=>Math.hypot(Math.max(r[0]-x,0,x-r[1]),Math.max(r[2]-z,0,z-r[3]));
 const sd=(d,range)=>{const u=Math.max(0,Math.min(1,d/range));return 1-u*u*(3-2*u)};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const X=-52+(x+.5)/W*104,Z=-60+(y+.5)/H*138;
  const noise=.18*Math.sin(X*2.7+Math.sin(Z*1.7))+.13*Math.cos(Z*3.1+X*.9);
  let dark=0;
  for(const r of rects)dark=1-(1-dark)*(1-.46*sd(rdist(X,Z,r),2.65+noise));
  const dome=Math.max(0,Math.hypot(X,Z-DOME.z)-DOME.r-.25);
  dark=1-(1-dark)*(1-.43*sd(dome,2.65+noise));
  // Pond lip and fountain base, not an artificial black line.
  const pond=Math.abs(Math.hypot(X/5.43,(Z+44)/7.43)-1)*5.7;
  dark=1-(1-dark)*(1-.26*sd(pond,.90+noise*.3));
  dark=1-(1-dark)*(1-.32*sd(Math.max(0,Math.hypot(X,Z+44)-3.9),1.25));
  const i=(y*W+x)*4,v=Math.round(255*(1-Math.min(.67,dark)));
  p[i]=p[i+1]=p[i+2]=v;p[i+3]=255;
 }
 const t=new THREE.DataTexture(p,W,H,THREE.RGBAFormat);t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;t.name='Static gallery, fire escape and sauna ground contact';return passContactMap=t;
}
function passGroundOnPath(m){
 const old=m.onBeforeCompile; m.onBeforeCompile=s=>{old?.(s);s.uniforms.passContact={value:passGroundContact()};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 passGroundXZ;').replace('#include <begin_vertex>','#include <begin_vertex>\npassGroundXZ=(modelMatrix*vec4(position,1.)).xz;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 passGroundXZ;uniform sampler2D passContact;').replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb*=texture2D(passContact,(passGroundXZ-vec2(-52.,-60.))/vec2(104.,138.)).r;');};
 m.customProgramCacheKey=()=> 'v101-ground-path';
}
function passTextCard(text,w=1024,h=640){
 const c=passCanvas(w,h),ctx=c.getContext('2d');ctx.fillStyle='#10100f';ctx.fillRect(0,0,w,h);ctx.fillStyle='#d8bd83';ctx.font='30px Georgia';ctx.textBaseline='top';
 let size=30,lines=[],leading=38;
 do{ctx.font=size+'px Georgia';lines=[];for(const par of text.split('\n')){let line='';for(const word of par.split(/\s+/)){const n=line?line+' '+word:word;if(line&&ctx.measureText(n).width>w-70){lines.push(line);line=word}else line=n;}lines.push(line);}leading=size*1.23;if(lines.length*leading<h-56)break;size--;}while(size>14);
 lines.forEach((l,i)=>ctx.fillText(l,35,28+i*leading));const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return new THREE.MeshBasicMaterial({map:t,toneMapped:false});
}
function passAmandaAliens(g,y,dark){
 // Double-depth room: retain four individually mounted light-box paintings on the central island.
 const I=iKnowIsland;
 const island=box(I.w,3.8,I.d,I.x,y+1.9,I.z,dark,{parent:g,shadow:false});island.name='I KNOW YOU central exhibition island';targets.push(island);
 const slots=[[I.x,I.z+I.d/2+.03,0],[I.x,I.z-I.d/2-.03,Math.PI],[I.x-I.w/2-.03,I.z,-Math.PI/2],[I.x+I.w/2+.03,I.z,Math.PI/2],
 [-11.94,-12.2,Math.PI/2],[-11.94,-19.1,Math.PI/2],[-11.94,-26.4,Math.PI/2],[7.19,-12.2,-Math.PI/2],[7.19,-19.1,-Math.PI/2],[-2.2,-30.94,0],[7.19,-26.4,-Math.PI/2],[-8.3,-30.94,0],[3.9,-30.94,0]];
 const backing=material(0x4f5355,.74,0,{emissive:0x9ca5b0,emissiveIntensity:.13,envMapIntensity:0});
 alienArt.forEach((item,i)=>{const [x,z,r]=slots[i],maxW=i<4?2.16:3.0,maxH=i<4?2.55:3.05;
  const frame=artFrame(item,x,z,r,y,g,{room:'extra',maxW,maxH,lit:true,backlit:i<4,bodyMat:dark});
  if(i<4){const h=Math.min(maxH,maxW/item.ratio),w=h*item.ratio;box(w+.11,h+.11,.022,0,0,.011,backing,{parent:frame,shadow:false});}
 });
 // Discrete ceiling spot banks. No shadow maps or live reflections; only these room-local lights are enabled when visited.
 const spots=[
  [-7.5,-13.6,-11.65,-13.4,0xffe6ca,245,.49],
  [-7.7,-23.4,-11.7,-24.3,0xd3e0ff,280,.56],
  [3.3,-13.5,6.95,-13.3,0xf7decd,245,.49],
  [3.1,-24.1,6.95,-24.8,0xcbded7,280,.56],
  [-2.2,-25.1,-2.2,-30.7,0xffe2c2,360,.76],
  [-2.2,-16.0,-2.2,-19.1,0xe2d6ff,150,.52]
 ];
 const fixture=material(0x353439,.68,.12,{envMapIntensity:.06}),down=new THREE.Vector3(0,-1,0);
 const reduced=mobileVisitor||lowRes;
 spots.forEach(([x,z,tx,tz,color,power,angle],i)=>{
  // Five on mobile (central light boxes already glow), six on desktop.
  if(reduced&&i===5)return;
  const target=new THREE.Vector3(tx,y+2.35,tz),origin=new THREE.Vector3(x,y+5.30,z);
  const pivot=new THREE.Group();pivot.position.copy(origin);pivot.quaternion.setFromUnitVectors(down,target.clone().sub(origin).normalize());g.add(pivot);
  const body=new THREE.Mesh(new THREE.CylinderGeometry(.13,.095,.24,10),fixture);pivot.add(body);
  const lens=new THREE.Mesh(new THREE.CircleGeometry(.091,10),new THREE.MeshBasicMaterial({color,toneMapped:false}));lens.rotation.x=Math.PI/2;lens.position.y=-.126;pivot.add(lens);
  const light=new THREE.SpotLight(color,power,11,angle,.83,2);light.position.copy(origin);light.target.position.copy(target);light.castShadow=false;light.visible=false;g.add(light,light.target);iKnowSpots.push({light,power});
 });
 // Entry wall description with a proper dark raised plaque, gold title and text.
 const cardGroup=new THREE.Group();cardGroup.name='I KNOW YOU entrance information plinth';cardGroup.position.set(3.55,y+2.45,-7.22);cardGroup.rotation.y=Math.PI;g.add(cardGroup);
 const c=passCanvas(1400,800),ctx=c.getContext('2d');ctx.fillStyle='#141316';ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle='#d8bd83';ctx.textBaseline='top';
 ctx.font='400 112px Georgia';ctx.fillText('I KNOW YOU',64,48);ctx.font='400 56px Georgia';ctx.fillText('Amanda Frank',67,181);ctx.fillStyle='#8c754b';ctx.fillRect(65,275,1270,3);ctx.fillStyle='#d8bd83';ctx.font='400 46px Arial';
 let line='',yy=321;for(const word of iKnowBio.replace(/^I KNOW YOU — Amanda Frank\. /,'').split(/\s+/)){const next=line?line+' '+word:word;if(line&&ctx.measureText(next).width>1266){ctx.fillText(line,67,yy);yy+=62;line=word}else line=next;}ctx.fillText(line,67,yy);
 const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
 box(3.1,1.77,.067,0,0,.028,dark,{parent:cardGroup,shadow:false});const bioFace=makePlane(3.02,1.70,new THREE.MeshBasicMaterial({map:tex,toneMapped:false}),0,0,.064,0,cardGroup);bioFace.userData.bakeFlat=true;bioFace._bakeHide=cardGroup;
 const link=makePlane(1.05,.48,passTextCard('Quietman\nI KNOW YOU — 2024 REMASTER\nListen on Bandcamp',640,300),3.55,y+1.16,-7.29,Math.PI,g);link.userData.bakeFlat=true;link.userData.externalLink='https://quietmanmusic.bandcamp.com/track/i-know-you-2024-remaster';targets.push(link);
}
async function passLoadCabinet(){
 try{
  const {OBJLoader}=await import('https://cdn.jsdelivr.net/npm/three@0.160.1/examples/jsm/loaders/OBJLoader.js');
  const obj=await new OBJLoader(galleryLoadingManager).loadAsync(PASS_ASSETS+'stand_ts.obj');
  const solid=material(0x4a4b47,.74,.15,{envMapIntensity:.12}),reflect=passCanvas(128,128),r=reflect.getContext('2d'),grad=r.createLinearGradient(0,0,128,128);grad.addColorStop(0,'rgba(215,232,230,.12)');grad.addColorStop(.38,'rgba(255,255,255,.025)');grad.addColorStop(.48,'rgba(235,247,246,.32)');grad.addColorStop(.65,'rgba(220,232,231,.05)');grad.addColorStop(1,'rgba(205,226,223,.12)');r.fillStyle=grad;r.fillRect(0,0,128,128);
  const t=new THREE.CanvasTexture(reflect);t.colorSpace=THREE.SRGBColorSpace;
  const glazing=mobileVisitor?new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:.6,depthWrite:false,side:THREE.DoubleSide}):new THREE.MeshPhysicalMaterial({color:0xb6d0cc,transparent:true,opacity:.16,roughness:.13,metalness:.1,depthWrite:false,side:THREE.DoubleSide,envMapIntensity:.55});
  obj.traverse(o=>{if(o.isMesh){o.material=o.name==='Box008'?glazing:solid;o.castShadow=false;o.receiveShadow=false;}});
  // Six separate glass cases from the supplied OBJ (two on each long face, one at each end).
  // Cabinet origin/scale follow the measured model bounds: x -185.6998..114.3002,
  // z -97.7079..82.2921, y 0..109.984. Work faces sit behind the OUTER glazing.
  const g=v9Place(obj,'Expressive Arts glass display cabinet',0,0,-18,{width:2.65},scene,'ground');
  g.userData.exhibitionFloor=0;
  const k=2.65/300,cx=-35.6998,cz=-7.7079;
  const local=(x,y,z)=>new THREE.Vector3((x-cx)*k,y*k,(z-cz)*k);
  // Crop each black card to its photographic black field, not the white collage gutter.
  const crops=[[.052,.018,.052,.015],[.045,.012,.018,.015],[.043,.012,.018,.015],[.055,.025,.048,.015],[.080,.025,.035,.015],[.072,.035,.062,.015],[.060,.035,.112,.015],[.069,.035,.065,.015],[.065,.038,.090,.018],[.068,.040,.105,.018],[.125,.060,.045,.015]];
  const paintings=expressiveArt.filter(a=>!a.id.includes('photo')),photos=expressiveArt.filter(a=>a.id.includes('photo'));
  // Each glass bay has a shallow raised display tray, physically supported
  // from its original floor (65.272 cm), rather than hanging art on glass.
  const bays=[
   {a:-146.09,b:-40.64,fixed:82.2921,rot:0,items:[photos[0],paintings[0],photos[1]]},
   {a:-30.76,b:74.69,fixed:82.2921,rot:0,items:[photos[2],photos[3]]},
   {a:-57.54,b:42.12,fixed:114.3002,rot:Math.PI/2,items:[photos[4],photos[5]]},
   {a:-30.76,b:74.69,fixed:-97.7079,rot:Math.PI,items:[photos[6],paintings[1],photos[7]]},
   {a:-146.09,b:-40.64,fixed:-97.7079,rot:Math.PI,items:[photos[8],paintings[2]]},
   {a:-57.54,b:42.12,fixed:-185.6998,rot:-Math.PI/2,items:[photos[9],photos[10]]}
  ];
  const tilt=5*Math.PI/180,deckY=84*k,baseY=65.2723*k,deckH=deckY-baseY,deckD=34*k;
  const trayMat=material(0x393834,.79,0,{envMapIntensity:.04});
  for(const bay of bays){
   const acrossX=Math.abs(Math.sin(bay.rot))<.5,n=bay.items.length;
   const span=(bay.b-bay.a-10)*k,slot=span/n,margin=5,mid=(bay.a+bay.b)/2,inset=20.084;
   const at=(along,y)=>acrossX?local(along,y,bay.fixed-Math.cos(bay.rot)*inset):local(bay.fixed-Math.sin(bay.rot)*inset,y,along);
   const geo=new THREE.BoxGeometry(span,deckH,deckD),p=geo.attributes.position;
   for(let i=0;i<p.count;i++)if(p.getY(i)>0)p.setY(i,p.getY(i)-p.getZ(i)*Math.tan(tilt));
   geo.computeVertexNormals();
   const tray=new THREE.Mesh(geo,trayMat);tray.name='Raised near-flat display tray';tray.userData.bakeReceiver=true;tray.position.copy(at(mid,(65.2723+84)/2));tray.rotation.y=bay.rot;tray.castShadow=false;tray.receiveShadow=false;g.add(tray);
   bay.items.forEach((item,i)=>{
    const crop=photos.includes(item)?crops[photos.indexOf(item)]:[0,0,0,0];
    const [l,r,t,b]=crop,ratio=item.ratio*(1-l-r)/(1-t-b);
    const hh=Math.min(.267,(slot-.025)/ratio),ww=hh*ratio;
    const map=passMap(item.src.split('/').pop());map.repeat.set(1-l-r,1-t-b);map.offset.set(l,b);map.needsUpdate=true;
    const mesh=new THREE.Mesh(new THREE.PlaneGeometry(ww,hh),new THREE.MeshBasicMaterial({map,toneMapped:false,side:THREE.FrontSide}));
    const along=bay.a+margin+(i+.5)*(bay.b-bay.a-2*margin)/n;
    mesh.position.copy(at(along,84));mesh.position.y+=.003;mesh.rotation.order='YXZ';mesh.rotation.set(-Math.PI/2+tilt,bay.rot,0);
    mesh.userData.item=item;mesh.userData.bakeFlat=true;mesh.name=item.title;g.add(mesh);targets.push(mesh);
   });
  }
  // The card is mounted flush on the solid front corner; full original bio opens on select.
  const bioPos=local(94.495,109.984,62.207);
  const bio=makePlane(.31,.30,passTextCard("Expressive Arts\n\nI have a passion for fashion and an eye for the unusual. Upcycling is my favourite kind of alchemy.\n\nSelect for the full artist biography.",640,620),bioPos.x,bioPos.y+.004,bioPos.z,0,g);
  bio.rotation.x=-Math.PI/2;bio.name='Expressive Arts top-corner biography card';bio.userData.expressiveBio=true;bio.userData.bakeFlat=true;targets.push(bio);residencyPrepare(performance.now(),g);
 }catch(e){console.warn('Expressive Arts cabinet unavailable:',e);}
}
function passRoundArtwork(){
 const g=new THREE.Group();g.name='Expressive Arts circular painting';g.position.set(8.27,LEVEL*2+2.03,2.855);g.rotation.y=Math.PI;scene.add(g);
 const radius=.56,profile=[[radius-.003,.016],[radius-.003,.048],[radius+.007,.060],[radius+.035,.060],[radius+.045,.050],[radius+.045,.016],[radius-.003,.016]].map(([r,z])=>new THREE.Vector2(r,z));
 const ringGeo=new THREE.LatheGeometry(profile,48).rotateX(Math.PI/2);
 const ring=new THREE.Mesh(ringGeo,material(0xb8754d,.37,.73,{side:THREE.DoubleSide,envMapIntensity:.65}));ring.name='Bevelled copper circular frame';ring.receiveShadow=true;g.add(ring);
 const tex=passMap('expressive-round-framed.webp');tex.repeat.set(.88,.88);tex.offset.set(.06,.06);
 const face=new THREE.Mesh(new THREE.CircleGeometry(radius,64),new THREE.MeshBasicMaterial({map:tex,toneMapped:false}));face.position.z=.035;face.userData.item=expressiveRound;g.add(face);targets.push(face);g.userData.exhibitionFloor=2;residencyPrepare(performance.now(),g);
}
// Shared static artwork atlas: original art stays interactive on its own floor;
// distant levels use just one unlit baked mesh per floor instead of many separate materials.
function passBuildArtBakes(){
 scene.updateMatrixWorld(true);
 for(const floor of [0,1]){
  const list=passArtFrames.filter(o=>o.floor===floor&&!o.g.children.some(c=>c.userData.bakeDone&&c.userData.item)),cols=8,dim=256,rows=Math.ceil(list.length/cols);
  if(!list.length)continue;
  const c=passCanvas(cols*dim,rows*dim),ctx=c.getContext('2d'),v=[],uv=[],idx=[];
  list.forEach(({item,g,w,h},i)=>{
   const im=exhibitionTextures.get(item.src)?.texture.image;if(!im?.width)return;
   const x=i%cols*dim,y=Math.floor(i/cols)*dim;
   // Same size and position as each original, including frame outline.
   const ar=w/h,ww=ar>1?dim-8:(dim-8)*ar,hh=ar>1?(dim-8)/ar:dim-8;
   const px=x+(dim-ww)/2,py=y+(dim-hh)/2;
   if(!item.poly){ctx.fillStyle='#534a3b';ctx.fillRect(px-2,py-2,ww+4,hh+4);}
   ctx.drawImage(im,px,py,ww,hh);
   const k=v.length/3,depth=.145;
   for(const [xx,yy] of [[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]]){const p=new THREE.Vector3(xx,yy,depth).applyMatrix4(g.matrixWorld);v.push(p.x,p.y,p.z);}
   uv.push(px/c.width,1-(py+hh)/c.height,(px+ww)/c.width,1-(py+hh)/c.height,(px+ww)/c.width,1-py/c.height,px/c.width,1-py/c.height);idx.push(k,k+1,k+2,k,k+2,k+3);
  });
  const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;tex.name='Mobile baked gallery artwork level '+floor;
  const mat=new THREE.MeshBasicMaterial({map:tex,toneMapped:false,alphaTest:.1,side:THREE.FrontSide});
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
  const mesh=new THREE.Mesh(geo,mat);mesh.visible=false;mesh.userData.passArtBake=true;mesh.name='Mobile distant artwork wall bake level '+floor;scene.add(mesh);passArtBakes.push({mesh,floor});
 }
}
function passSyncArtBakes(floor,muted){for(const b of passArtBakes)b.mesh.visible=!muted&&(b.floor===1&&floor===0&&room==='atrium'||b.floor===0&&floor===2);}

// MOBILE ONLY: composite flat artwork directly into architectural surface
// materials. Unmatched surfaces use shared static atlas batches, not separate
// artwork draw calls. Original geometry remains invisible as inspection targets.
function bakeMobileSurfaces(root){
 if(!mobileVisitor||!root)return;
 root.updateMatrixWorld(true);
 const candidates=[],records=[],vec=(x,y,z)=>new THREE.Vector3(x,y,z),ray=new THREE.Raycaster();
 root.traverse(o=>{
  if(!o.isMesh||!o.geometry)return;
  if(o.userData.bakeFlat&&!o.userData.bakeDone&&o.material?.map?.image?.width){
   const p=o.geometry.parameters;if(!p?.width||!p?.height)return;
   const right=vec(1,0,0).transformDirection(o.matrixWorld),up=vec(0,1,0).transformDirection(o.matrixWorld),normal=vec(0,0,1).transformDirection(o.matrixWorld),pos=o.getWorldPosition(vec(0,0,0)),scale=o.getWorldScale(vec(0,0,0));
   const b=o._bakeBacking;
   records.push({o,right,up,normal,pos,w:p.width*scale.x,h:p.height*scale.y,b,em:o.material.isMeshStandardMaterial?(o.material.emissiveIntensity||0):0,unlit:o.material.isMeshBasicMaterial?1:0,floor:artworkFloor(o)??Math.floor((pos.y+.01)/LEVEL)});
   return;
  }
  if(o.userData.bakeCurve||o.userData.bakeReceiver){candidates.push(o);return;}
  if(o.geometry.type!=='BoxGeometry'||o.userData.item||artworkFloor(o)!==null)return;
  const p=o.geometry.parameters;
  if(p.height>=1.9&&Math.max(p.width,p.depth)>=1.3&&Math.min(p.width,p.depth)<=.8&&!([...(Array.isArray(o.material)?o.material:[o.material])].some(m=>m.transparent||m.transmission>0)))candidates.push(o);
 });
 const groups=new Map(),unmatched=[];
 const angle=(p,a)=>{let t=Math.atan2(p.z/8.67,p.x/9.72);while(t<a)t+=2*Math.PI;return t;};
 for(const r of records){
  ray.set(r.pos.clone().addScaledVector(r.normal,.002),r.normal.clone().negate());ray.far=.8;
  const hit=ray.intersectObjects(candidates,false).find(h=>{
   if(!h.face)return false;
   const n=h.face.normal.clone().applyMatrix3(new THREE.Matrix3().getNormalMatrix(h.object.matrixWorld)).normalize();
   return n.dot(r.normal)>.90&&h.distance>.001;
  });
  const receiver=hit?.object;
  if(!receiver){unmatched.push(r);continue;}
  const face=receiver.userData.bakeCurve?0:hit.face.materialIndex;
  const key=receiver.uuid+':'+face;
  let g=groups.get(key);
  if(!g){g={receiver,face,right:r.right,up:r.up,curve:receiver.userData.bakeCurve,list:[]};groups.set(key,g);}
  if(!g.curve&&(g.right.dot(r.right)<.98||g.up.dot(r.up)<.98)){unmatched.push(r);continue;}
  g.list.push(r);
 }
 function draw(ctx,r,x,y,w,h){
  const map=r.o.material.map,im=map.image;map.updateMatrix();
  const e=map.matrix.clone().invert().elements;
  ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
  ctx.transform(w*e[0]/im.width,-h*e[1]/im.width,-w*e[3]/im.height,h*e[4]/im.height,x+w*(e[3]+e[6]),y+h*(1-e[4]-e[7]));ctx.drawImage(im,0,0);ctx.restore();
 }
 function hide(r){r.o.visible=false;r.o.userData.bakeDone=true;if(r.b)r.b.visible=false;if(r.o._bakeHide)r.o._bakeHide.visible=false;}
 function texture(c,name,color=true){const t=new THREE.CanvasTexture(c);t.name=name;t.colorSpace=color?THREE.SRGBColorSpace:THREE.NoColorSpace;t.userData.mobileSurfaceAtlas=true;t.anisotropy=2;return t;}
 for(const g of groups.values()){
  try{
   const {receiver,face,right,up,curve,list}=g,co=p=>curve?[angle(p,curve.a)*9.2,p.y]:[p.dot(right),p.dot(up)];
   const rects=list.map(r=>{const [u,v]=co(r.pos);return {r,u,v,w:r.w,h:r.h};});
   const minU=Math.min(...rects.map(q=>q.u-q.w/2))-.04,maxU=Math.max(...rects.map(q=>q.u+q.w/2))+.04,minV=Math.min(...rects.map(q=>q.v-q.h/2))-.04,maxV=Math.max(...rects.map(q=>q.v+q.h/2))+.04;
   const spanU=maxU-minU,spanV=maxV-minV,scale=Math.min(220,1536/Math.max(spanU,spanV));
   const W=Math.max(32,Math.ceil(spanU*scale)),H=Math.max(32,Math.ceil(spanV*scale)),c=passCanvas(W,H),ctx=c.getContext('2d');
   const mixed=list.some(r=>r.em||!r.unlit),mode=mixed?passCanvas(W,H):null,mc=mode?.getContext('2d');
   for(const q of rects){
    const x=(q.u-q.w/2-minU)/spanU*W,y=(maxV-q.v-q.h/2)/spanV*H,w=q.w/spanU*W,h=q.h/spanV*H;
    if(q.r.b&&q.r.o.material.transparent){ctx.fillStyle='#10100f';ctx.fillRect(x-1,y-1,w+2,h+2);}
    draw(ctx,q.r,x,y,w,h);
    if(mc){mc.fillStyle='rgb('+Math.round(Math.min(1,q.r.em)*255)+','+(q.r.unlit?255:0)+',0)';mc.fillRect(x,y,w,h);}
   }
   const tex=texture(c,'Mobile surface artwork atlas'),mask=mode?texture(mode,'Mobile surface emission mask',false):null;
   const geo=receiver.geometry,p=geo.attributes.position;
   let a=geo.attributes.mobileWallUV;if(!a){a=new THREE.BufferAttribute(new Float32Array(p.count*2),2);geo.setAttribute('mobileWallUV',a);}
   const first=curve?0:face*4,last=curve?p.count:Math.min(p.count,first+4);
   for(let i=first;i<last;i++){let point=vec(p.getX(i),p.getY(i),p.getZ(i)).applyMatrix4(receiver.matrixWorld);const [u,v]=co(point);a.setXY(i,(u-minU)/spanU,(v-minV)/spanV);}a.needsUpdate=true;
   const base=Array.isArray(receiver.material)?receiver.material[face]:receiver.material;
   const mat=base.clone(),prior=base.onBeforeCompile,key=base.customProgramCacheKey();
   mat.mobileWallAtlas=tex;if(mask)mat.mobileWallMode=mask;
   mat.onBeforeCompile=function(shader,renderer){
    prior.call(this,shader,renderer);
    shader.uniforms.mobileWallAtlas={value:tex};if(mask)shader.uniforms.mobileWallMode={value:mask};
    shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 mobileWallUV; varying vec2 vMobileWallUV;').replace('#include <begin_vertex>','#include <begin_vertex>\nvMobileWallUV=mobileWallUV;');
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D mobileWallAtlas; varying vec2 vMobileWallUV;'+(mask?'\nuniform sampler2D mobileWallMode;':''));
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
      vec4 wb=texture2D(mobileWallAtlas,clamp(vMobileWallUV,0.0,1.0));
      wb.a*=step(0.0,vMobileWallUV.x)*step(vMobileWallUV.x,1.0)*step(0.0,vMobileWallUV.y)*step(vMobileWallUV.y,1.0);
      vec2 wm=${mask?'texture2D(mobileWallMode,clamp(vMobileWallUV,0.0,1.0)).rg':'vec2(0.0,1.0)'};
      diffuseColor.rgb=mix(diffuseColor.rgb,wb.rgb,wb.a);`);
    shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=wb.rgb*wb.a*wm.r;');
    shader.fragmentShader=shader.fragmentShader.replace('#include <tonemapping_fragment>','#include <tonemapping_fragment>\ngl_FragColor.rgb=mix(gl_FragColor.rgb,wb.rgb,wb.a*wm.g);');
   };
   mat.customProgramCacheKey=()=>key+'-mobile-wall-bake-'+(mask?1:0);
   if(curve)receiver.material=mat;else{if(!Array.isArray(receiver.material))receiver.material=Array(6).fill(receiver.material);receiver.material[face]=mat;}
   receiver.userData.mobileWallBaked=true;list.forEach(hide);
  }catch(e){console.warn('Surface atlas skipped',e);unmatched.push(...g.list);}
 }
 // Curved fittings, imported cabinet corners and other irregular receivers
 // retain a shared static surface sheet. Batch by level and original light mode.
 const bins=new Map();
 for(const r of unmatched){const key=r.floor+':'+r.em+':'+r.unlit+':'+r.o.layers.mask;let b=bins.get(key);if(!b)bins.set(key,b=[]);b.push(r);}
 for(const rows of bins.values())for(let offset=0;offset<rows.length;offset+=16){
  const list=rows.slice(offset,offset+16),cell=256,cols=4,c=passCanvas(cols*cell,Math.ceil(list.length/cols)*cell),ctx=c.getContext('2d'),v=[],uv=[],idx=[],inverse=root.matrixWorld.clone().invert();
  for(let i=0;i<list.length;i++){
   const r=list[i],scale=(cell-8)/Math.max(r.w,r.h),w=r.w*scale,h=r.h*scale,x=i%cols*cell+(cell-w)/2,y=Math.floor(i/cols)*cell+(cell-h)/2;
   if(r.b&&r.o.material.transparent){ctx.fillStyle='#10100f';ctx.fillRect(x-1,y-1,w+2,h+2);}
   draw(ctx,r,x,y,w,h);
   const p=r.o.geometry.parameters,k=v.length/3;
   for(const [xx,yy] of [[-p.width/2,-p.height/2],[p.width/2,-p.height/2],[p.width/2,p.height/2],[-p.width/2,p.height/2]]){const q=vec(xx,yy,0).applyMatrix4(r.o.matrixWorld).applyMatrix4(inverse);v.push(q.x,q.y,q.z);}
   uv.push(x/c.width,1-(y+h)/c.height,(x+w)/c.width,1-(y+h)/c.height,(x+w)/c.width,1-y/c.height,x/c.width,1-y/c.height);idx.push(k,k+1,k+2,k,k+2,k+3);
  }
  const t=texture(c,'Mobile shared flat exhibition surface'),r=list[0],m=r.unlit?new THREE.MeshBasicMaterial({map:t,toneMapped:false,alphaTest:.05}):new THREE.MeshStandardMaterial({map:t,emissiveMap:t,emissive:0xffffff,emissiveIntensity:r.em,roughness:.76,envMapIntensity:0,alphaTest:.05});
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
  const mesh=new THREE.Mesh(geo,m);mesh.name='Mobile baked flat surface batch';mesh.layers.mask=r.o.layers.mask;mesh.userData.mobileWallBaked=true;mesh.userData.exhibitionFloor=r.floor;root.add(mesh);list.forEach(hide);
 }
 registerLightingMaterials(root);residencyPrepare(performance.now(),root);
 console.info('Mobile surface bake:',records.length,'flat items; ',groups.size,'wall faces;',unmatched.length,'batched surface items');
}

start();


