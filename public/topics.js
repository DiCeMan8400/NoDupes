// No Dupes topic decks for Parameter Sniffing, one per level.
// One topic per line: the topic, a colon, then its 16 words separated by commas.
// Every word is one lowercase word; no two words in a topic are forms of each other.
//   easy:   everyday things anyone knows
//   medium: broader general knowledge
//   hard:   trickier or more abstract
window.NODUPES_TOPICS = {
  easy: `
    fruit: apple, banana, cherry, grape, lemon, mango, orange, peach, pear, pineapple, plum, strawberry, watermelon, kiwi, coconut, lime
    vegetables: carrot, potato, onion, broccoli, lettuce, tomato, cucumber, celery, pepper, spinach, cabbage, garlic, pumpkin, radish, zucchini, eggplant
    farm animals: cow, pig, horse, sheep, goat, chicken, duck, turkey, donkey, rooster, goose, llama, rabbit, pony, mule, alpaca
    pets: dog, cat, hamster, goldfish, parrot, turtle, gerbil, ferret, lizard, snake, canary, tortoise, iguana, chinchilla, parakeet, hedgehog
    zoo animals: lion, tiger, elephant, giraffe, zebra, monkey, gorilla, hippo, rhino, kangaroo, panda, bear, camel, penguin, flamingo, crocodile
    ocean animals: whale, shark, dolphin, octopus, jellyfish, starfish, crab, lobster, seal, squid, stingray, seahorse, clam, shrimp, oyster, walrus
    breakfast foods: pancake, waffle, bacon, egg, toast, cereal, oatmeal, sausage, bagel, muffin, yogurt, croissant, omelet, granola, donut, grits
    desserts: cake, pie, cookie, brownie, cupcake, pudding, sundae, fudge, cobbler, tart, custard, eclair, tiramisu, gelato, sorbet, cheesecake
    kitchen tools: spoon, fork, knife, spatula, whisk, ladle, pot, pan, kettle, toaster, blender, colander, grater, peeler, tongs, skillet
    clothes: shirt, pants, jacket, sweater, dress, skirt, jeans, shorts, socks, coat, hoodie, vest, scarf, gloves, hat, pajamas
    toys: doll, yoyo, kite, ball, puzzle, blocks, marbles, robot, puppet, balloon, scooter, wagon, rattle, pinwheel, bubbles, trampoline
    at the beach: sand, shell, towel, umbrella, sunscreen, bucket, shovel, wave, surfboard, sandcastle, seagull, sunglasses, cooler, lifeguard, pier, boardwalk
    school supplies: pencil, pen, eraser, ruler, notebook, backpack, crayon, marker, glue, scissors, stapler, binder, folder, calculator, highlighter, sharpener
    in the bathroom: toothbrush, toothpaste, soap, shampoo, mirror, sink, toilet, shower, bathtub, razor, comb, floss, sponge, plunger, mouthwash, lotion
    colors: red, blue, green, yellow, purple, pink, brown, black, white, gray, silver, gold, teal, maroon, navy, beige
    furniture: chair, table, sofa, bed, desk, dresser, bookshelf, stool, bench, cabinet, ottoman, recliner, wardrobe, nightstand, crib, futon
    bugs: ant, bee, butterfly, ladybug, mosquito, grasshopper, cricket, beetle, spider, caterpillar, dragonfly, moth, wasp, firefly, termite, cockroach
    drinks: water, milk, juice, coffee, tea, lemonade, soda, smoothie, cocoa, milkshake, cider, punch, eggnog, espresso, latte, seltzer
    in the office: printer, keyboard, monitor, laptop, calendar, whiteboard, cubicle, elevator, copier, lanyard, headset, paperclip, envelope, badge, notepad, webcam
    camping: tent, campfire, lantern, flashlight, marshmallow, canoe, compass, map, hammock, firewood, kayak, trail, cabin, binoculars, lake, matches
    birthday party: candle, present, card, pinata, confetti, streamer, ribbon, invitation, candy, clown, magician, banner, frosting, wish, noisemaker, guest
    flowers: rose, tulip, daisy, sunflower, lily, orchid, daffodil, lilac, carnation, poppy, violet, lavender, marigold, dandelion, iris, peony
    in the garden: rake, hose, seed, soil, worm, weed, sprinkler, wheelbarrow, fence, gnome, trowel, shed, birdbath, compost, scarecrow, mulch
    snacks: popcorn, pretzel, chips, cracker, peanut, almond, jerky, nachos, jellybean, hummus, raisin, cheese, pickle, cashew, pistachio, guacamole
  `,
  medium: `
    jobs: teacher, doctor, nurse, chef, pilot, firefighter, lawyer, farmer, plumber, dentist, mechanic, carpenter, astronaut, librarian, baker, electrician
    sports: soccer, baseball, basketball, football, tennis, golf, hockey, volleyball, bowling, lacrosse, rugby, badminton, softball, skiing, gymnastics, archery
    countries: canada, mexico, brazil, france, germany, italy, spain, japan, india, egypt, australia, kenya, greece, peru, ireland, sweden
    musical instruments: piano, guitar, violin, drums, flute, trumpet, saxophone, clarinet, cello, harp, trombone, tuba, banjo, ukulele, harmonica, accordion
    weather: rain, snow, sunshine, wind, fog, hail, thunder, lightning, tornado, hurricane, sleet, drizzle, blizzard, rainbow, cloud, frost
    holiday traditions: fireworks, costume, ornament, stocking, wreath, mistletoe, parade, gingerbread, caroling, dreidel, reindeer, valentine, shamrock, cornucopia, snowman, sparkler
    body parts: elbow, knee, shoulder, ankle, wrist, finger, thumb, nose, ear, chin, neck, heel, hip, eyebrow, forehead, knuckle
    vehicles: car, bus, truck, bicycle, motorcycle, train, airplane, helicopter, boat, submarine, tractor, taxi, ambulance, van, rocket, limousine
    hobbies: knitting, painting, gardening, fishing, hiking, reading, cooking, baking, photography, dancing, woodworking, scrapbooking, pottery, sewing, origami, juggling
    birds: robin, eagle, owl, hawk, sparrow, crow, pigeon, cardinal, vulture, hummingbird, woodpecker, pelican, ostrich, swan, peacock, toucan
    parts of a car: wheel, horn, radio, trunk, dashboard, windshield, wiper, tire, brake, pedal, headlight, airbag, bumper, engine, seatbelt, hood
    toolbox: hammer, screwdriver, wrench, pliers, saw, drill, chisel, sandpaper, crowbar, ladder, axe, clamp, mallet, level, nail, bolt
    us states: texas, florida, alaska, hawaii, california, oregon, maine, nevada, arizona, colorado, vermont, montana, kentucky, michigan, louisiana, tennessee
    trees: oak, maple, pine, birch, willow, palm, cedar, elm, spruce, redwood, aspen, magnolia, dogwood, cypress, hickory, walnut
    geography: mountain, valley, canyon, river, desert, island, volcano, glacier, waterfall, swamp, cave, cliff, peninsula, plateau, prairie, lagoon
    outer space: planet, star, moon, comet, asteroid, galaxy, meteor, telescope, orbit, nebula, satellite, eclipse, sun, mars, saturn, jupiter
    spice rack: cinnamon, salt, basil, oregano, ginger, nutmeg, paprika, cumin, thyme, rosemary, parsley, mint, dill, sage, vanilla, turmeric
    dog breeds: poodle, beagle, labrador, bulldog, chihuahua, dalmatian, collie, husky, terrier, boxer, pug, greyhound, dachshund, corgi, retriever, mastiff
    pasta shapes: spaghetti, penne, macaroni, lasagna, ravioli, fettuccine, linguine, rigatoni, tortellini, ziti, orzo, gnocchi, farfalle, rotini, manicotti, vermicelli
    at the airport: passport, luggage, suitcase, ticket, gate, runway, terminal, security, carousel, customs, departure, layover, tarmac, lounge, delay, standby
  `,
  hard: `
    emotions: happy, sad, angry, excited, nervous, proud, jealous, bored, lonely, grateful, curious, confused, embarrassed, hopeful, calm, surprised
    shapes: circle, square, triangle, rectangle, oval, heart, pentagon, hexagon, octagon, cube, sphere, cylinder, cone, pyramid, crescent, trapezoid
    units of measure: inch, foot, yard, mile, meter, gram, pound, ounce, gallon, quart, pint, liter, acre, ton, teaspoon, watt
    gemstones: ruby, emerald, sapphire, diamond, pearl, opal, amethyst, topaz, jade, garnet, onyx, turquoise, aquamarine, quartz, amber, citrine
    dances: waltz, tango, salsa, foxtrot, ballet, tap, polka, rumba, samba, swing, disco, jive, mambo, flamenco, conga, limbo
    art supplies: paintbrush, canvas, easel, pastel, charcoal, watercolor, clay, palette, sketchbook, chalk, glitter, stencil, ink, acrylic, smock, frame
    mythical creatures: dragon, unicorn, mermaid, phoenix, griffin, centaur, fairy, troll, goblin, giant, ogre, pegasus, yeti, sphinx, minotaur, leprechaun
    music terms: melody, rhythm, harmony, tempo, chorus, verse, lyric, beat, chord, octave, solo, duet, encore, pitch, crescendo, refrain
    parts of a book: cover, spine, page, chapter, index, title, glossary, preface, prologue, epilogue, footnote, appendix, dedication, paragraph, blurb, bibliography
    time words: second, minute, hour, week, month, decade, century, millennium, fortnight, season, moment, dawn, dusk, midnight, noon, era
    parts of a building: arch, column, dome, balcony, chimney, attic, basement, staircase, porch, roof, gutter, foundation, tower, spire, courtyard, skylight
    personality traits: honest, brave, patient, kind, loyal, generous, humble, stubborn, shy, polite, clever, lazy, bossy, cheerful, creative, reliable
    cheeses: cheddar, brie, gouda, swiss, mozzarella, parmesan, feta, provolone, ricotta, camembert, gruyere, havarti, muenster, colby, asiago, mascarpone
    math terms: fraction, decimal, equation, angle, radius, diameter, sum, product, percent, average, integer, exponent, variable, ratio, graph, prime
    fabrics: cotton, silk, wool, denim, linen, velvet, leather, satin, polyester, flannel, nylon, fleece, lace, suede, corduroy, cashmere
    greek letters: alpha, beta, gamma, delta, epsilon, zeta, eta, theta, iota, kappa, lambda, sigma, tau, phi, psi, omega
  `
};
