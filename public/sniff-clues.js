// Broad, one-word associations shared by both roles. These are not evidence for any particular grid answer.
window.NODUPES_SNIFF_TOPICS = Object.fromEntries(`fruit: ripe juicy orchard harvest sweetness peel tropical seasonal fresh tangy nectar produce
vegetables: produce roasted saute garden harvest chopped steamed crisp seasonal earthy savory fiber
farm animals: barn pasture hay livestock feed paddock grazing shelter flock pen hooves bedding
pets: companion playful grooming feeding domesticated affectionate adoption enclosure treats bedding training sociable
zoo animals: enclosure wildlife keeper habitat safari conservation exhibit feeding captive mammal sanctuary outdoors
ocean animals: marine aquatic saltwater reef depths current shoreline predator fins tide underwater coastal
breakfast foods: morning brunch diner syrup butter griddle toasted fluffy hearty early warm savory
desserts: sweet indulgent creamy rich chilled baked celebration decadent bakery sugar aftertaste treat
kitchen tools: cooking countertop prep utensil stainless handle grip drawer dishwasher washable chef recipe
clothes: wearable outfit wardrobe fabric seams laundry fitting fashion stitching casual closet layers
toys: playtime colorful childhood pretend fun playroom plastic wooden gift collectible durable amusement
at the beach: coastal sunny seaside shoreline vacation summer salty waterfront breezy swimming sandy tides
school supplies: classroom homework desk stationery lessons study supplies writing projects organization educational daily
in the bathroom: hygiene washing vanity rinsing cleansing grooming tiles routine freshness scrubbing drying toiletries
colors: hue shade tone palette vibrant pigment spectrum tint pastel mixture saturation contrast
furniture: furnishing interior room decor upholstery wooden assembly cushions household layout storage comfort
bugs: insects crawling antennae exoskeleton tiny garden wings molts larva legs buzzing nests
drinks: beverage sipping refreshing chilled thirst glass pouring bubbly liquid flavor icy hydration
in the office: workplace meetings paperwork supplies business clerical deskbound organization productivity cubicle scheduling typing
camping: outdoors overnight campsite wilderness trail supplies packed campfire forest portable rugged shelter
birthday party: celebration guests presents festive invitations decorations games music surprises gathering cheerful candles
flowers: petals bouquet bloom fragrant nectar garden vase seasonal blossom pollen buds perennial
in the garden: planting soil seasonal growth outdoor seedlings mulch watering foliage cultivation compost pruning
snacks: munching quick portion crunchy nibble portable cravings pantry salty bite treat convenience
jobs: career shifts workplace training salary occupation skills duties employment professional labor expertise
sports: competition training scoreboard team referee athletics tournament spectators practice endurance playing league
countries: nation borders citizenship passport capital flag territory travel population sovereignty languages government
musical instruments: melody musician ensemble notes acoustics playing rehearsal resonance rhythm performance tuning concert
weather: forecast atmosphere temperatures conditions clouds pressure climate outdoors precipitation visibility changing seasonal
holiday traditions: celebration seasonal customs family festive gathering annual decorations rituals heritage nostalgia occasions
body parts: anatomy tissue movement structure joints physical bones muscles human function exercise nerves
vehicles: transport journey roadway engine passengers travel wheels transit commute speed fuel steering
hobbies: leisure pastime skills practice enjoyment relaxing projects creative weekend interest enthusiasts spare
birds: feathers wings beaks flight nesting eggs wildlife migration chirping flock plumage aviary
parts of a car: mechanical vehicle driving assembly garage replacement repair automotive movement maintenance components chassis
toolbox: hardware workshop repair grip durable metal fastening assembly construction portable equipment maintenance
us states: American region borders legislature governor counties union territory geography residents capital interstate
trees: forest timber foliage bark branches canopy roots woody shade growth perennial lumber
geography: landscape terrain feature mapping earth landforms natural region environment elevation formations borders
outer space: cosmic astronomy telescopes galaxy orbit vacuum starlight distant gravity solar celestial exploration
spice rack: seasoning cooking aroma flavor dried ground pinch pantry fragrant savory recipe cuisine
dog breeds: canine pedigree grooming training paws companionship playful temperament kennel coats loyal pets
pasta shapes: noodles Italian dough sauce boiling wheat cooking texture fork flour serving cuisine
at the airport: travel departure aviation screening boarding terminal passengers transatlantic itinerary delays layover longhaul international connection customs jetlag
emotions: feeling reaction mood expression affect inner response intense personal sensation psychology experience
shapes: geometry outline sides angles figure dimension edges symmetry vertices flat curve pattern
units of measure: quantity scale conversion standard metric notation amount measuring magnitude precision interval value
gemstones: jewelry polished mineral clarity faceted sparkle rare carat luster crystalline prized hardness
dances: steps rhythm choreography partner movement performance music tempo routine stage footwork timing
art supplies: creative studio artist materials canvas drawing colors technique media crafting design illustration
mythical creatures: folklore legend fantasy fable magic ancient storytelling monster supernatural imagined heroic lore
music terms: notation performance composition score rhythm sound musicians notes dynamics pitch expressive arrangement
parts of a book: pages reading publishing printed sections manuscript reader binding text story volume literary
time words: duration moment interval sequence temporal passing chronology schedule fleeting period reference relative
parts of a building: architecture structural construction property building interior exterior rooms support access built design
personality traits: disposition temperament behavior character habits attitude social qualities tendencies interpersonal consistent individual
cheeses: dairy curds milk aging creamy tangy cultured rennet wheel rind savory richness
math terms: numbers calculation symbols solving mathematical equation formula reasoning operation abstract quantity notation
fabrics: textile woven fibers clothing soft material texture stitching garments drape thread weight
greek letters: alphabet symbols ancient notation typography mathematics characters uppercase lowercase science script spelling`.split('\n').map(line => {
  const [topic, hints] = line.split(': ');
  return [topic, hints.split(' ')];
}));

// Topic-specific associations for uncovered or ambiguous grid words. Keep these suggestive, not definitions.
window.NODUPES_SNIFF_WORDS = {
  desserts: { eclair: ['choux', 'glazed', 'filled', 'pastry'] },
  vegetables: { zucchini: ['squash', 'spiralized', 'grilled', 'summer'] },
  pets: { gerbil: ['burrowing', 'rodent', 'bedding', 'tunnels'] },
};
