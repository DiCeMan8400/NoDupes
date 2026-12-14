// No Dupes phrase decks, one per level, for the Phrases mode.
// One phrase per line: the phrase, a colon, then three clues of one to three words, separated by commas.
// The game plays the phrase; the clues beside it are not used, and show the phrase can be clued. A clue must
// not use any word of its phrase (or a form of it), and a phrase's three clues must not share a key word.
//   easy:   everyday things and activities anyone knows
//   medium: sayings, idioms, places and events
//   hard:   rarer idioms and abstract ideas
window.NODUPES_PHRASES = {
  easy: `
    ice cream cone: scoop, sprinkles, brain freeze
    washing machine: laundry, spin cycle, soap suds
    brush your teeth: dentist, minty fresh, before bed
    fire truck: siren, ladder, dalmatian
    summer vacation: beach trip, no school, sunburn
    traffic jam: rush hour, gridlock, honking horns
    grocery store: checkout lane, produce aisle, coupons
    peanut butter: jelly sandwich, creamy or crunchy, sticky
    alarm clock: snooze button, wake up, bedside beeping
    paper airplane: fold and throw, classroom, pointy nose
    hot dog: bun, mustard, ballpark
    swimming pool: diving board, lifeguard, chlorine
    school bus: yellow, kids, morning pickup
    pizza delivery: pepperoni, doorbell, tip the driver
    teddy bear: stuffed animal, cuddle, bedtime
    frying pan: stove, eggs, spatula
    rubber duck: bathtub, squeak, floating toy
    picnic basket: blanket, sandwiches, ants
    car wash: suds, drive through, squeaky clean
    snow day: sledding, hot cocoa, school closed
    post office: stamps, packages, long line
    remote control: tv, channel, couch cushions
    vacuum cleaner: carpet, dust, loud noise
    garage sale: bargains, price tags, driveway
    movie theater: popcorn, big screen, tickets
    lemonade stand: kids, sidewalk, fifty cents
    birthday cake: candles, frosting, make a wish
    sand castle: beach, bucket, moat
    tooth fairy: pillow, money, wings
    pillow fight: sleepover, feathers, giggling
    bubble bath: foam, tub, relax
    dentist appointment: checkup, floss, waiting room
    parking lot: cars, spaces, painted lines
    shopping mall: stores, food court, escalator
    potato chips: salty snack, crunch, bag
    french fries: ketchup, salty, fast food
    chocolate chip cookie: milk, dough, oven
    apple pie: dessert, cinnamon, grandma
    grilled cheese: sandwich, tomato soup, melted
    scrambled eggs: breakfast, fluffy, whisk
    maple syrup: pancakes, sticky, tree sap
    spaghetti and meatballs: pasta, tomato sauce, italian
    fruit salad: grapes, melon, picnic
    mac and cheese: elbow noodles, orange, kids menu
    front door: knock, welcome mat, keys
    lawn mower: grass, push, saturday chore
    garden hose: water, sprinkler, nozzle
    fishing pole: hook, bait, lake
    camping trip: tent, marshmallows, bug spray
    roller coaster: loop, screaming, theme park
    ferris wheel: carnival, giant circle, view from top
    merry go round: carousel, horses, music
    hot air balloon: basket, floating, sky high
    police car: siren, flashing lights, speeding ticket
    traffic light: red green, intersection, stop and go
    bike ride: pedal, helmet, wheels
    jump rope: skip, playground, double dutch
    hide and seek: count to ten, ready or not, found you
    tic tac toe: x and o, grid, three straight
    board game: dice, spinner, family night
    video game: controller, joystick, high score
    treasure hunt: map, clues, buried chest
    coffee shop: barista, latte, wifi
    shopping list: groceries, fridge magnet, milk and eggs
    dirty laundry: hamper, smelly socks, wash day
    ice skating: rink, frozen pond, figure eight
    build a snowman: carrot nose, top hat, winter
    snowball fight: winter, throwing, mittens
    rainy day: umbrella, puddles, stay indoors
    beach towel: sand, sunbathe, pool
    flip flops: sandals, beach, rubber soles
    baseball game: home run, stadium, seventh inning
    bedtime story: once upon, tuck in, goodnight
    pajama party: sleepover, popcorn, pillows
    family dinner: kitchen table, pass the potatoes, home cooking
    trash can: garbage, lid, curbside
    living room: couch, tv, coffee table
    bunk beds: ladder, siblings, top or bottom
    ceiling fan: spinning blades, breeze, overhead
    light bulb: lamp, bright idea, watts
    piggy bank: coins, savings, oink
    lunch box: school, sandwich, juice pouch
    library card: books, borrow, due date
    report card: grades, teacher, honor roll
    fire alarm: smoke, beeping, evacuate
    first aid kit: bandages, emergency, scraped knee
    hot chocolate: marshmallows, mug, snowy afternoon
    orange juice: breakfast, pulp, citrus
    bowling alley: strike, pins, rented shoes
    mini golf: windmill, putter, hole in one
    water park: slides, wave pool, inner tube
    pet store: puppies, hamsters, leashes
    dog park: fetch, tennis balls, sniffing
    bird feeder: seeds, backyard, squirrels
    fish tank: aquarium, bubbles, pebbles
    walk the dog: leash, evening stroll, fire hydrant
    make the bed: sheets, tidy, morning chore
    wash the dishes: sink, sponge, after dinner
    take out the trash: garbage bags, curb, weekly chore
    road trip: highway, snacks, playlist
    sunday brunch: late breakfast, eggs benedict, weekend
    farmers market: fresh produce, stalls, local honey
    train station: platform, tickets, conductor
    airport security: metal detector, shoes off, boarding pass
    hotel room: key card, minibar, check in
    gas station: pump, fuel, fill the tank
    car keys: ignition, unlock, lost again
    jigsaw puzzle: pieces, corners, picture on box
    crossword puzzle: newspaper, black squares, pencil
    coloring book: crayons, markers, inside the lines
    microwave popcorn: movie night, kernels, butter
    banana split: ice cream, cherry on top, sundae
    hot sauce: spicy, buffalo wings, red pepper
    corn on the cob: barbecue, butter, yellow rows
    mashed potatoes: gravy, thanksgiving, creamy
    chicken soup: sick day, noodles, comfort
    fried chicken: drumstick, crispy, picnic
    sushi roll: chopsticks, raw fish, japanese
    breakfast in bed: tray, lazy morning, spoiled
    take a nap: sleepy, couch, afternoon
    tie your shoes: laces, bunny ears, double knot
    fly a kite: string, windy day, tail
    play catch: glove, backyard, father and son
    water the plants: garden, spray bottle, sunny window
    pay the bills: mail, checkbook, monthly
    wake up early: alarm, sunrise, rooster
    read a book: library, chapters, cozy chair
    go for a run: jogging, sneakers, morning
    plant a tree: shovel, arbor day, seedling
    carve a pumpkin: halloween, jack o lantern, seeds
    rake the leaves: autumn, big pile, yard work
    build a fort: blankets, couch cushions, keep out
    wrap a present: gift, tape, ribbon
    doctor's office: stethoscope, waiting room, flu shot
    high school: lockers, prom, teenagers
    amusement park: rides, long lines, souvenirs
    cotton candy: fluffy, pink, carnival
    candy cane: peppermint, red stripes, hook
    gingerbread house: icing, gumdrops, holiday baking
    snow globe: shake, glass dome, tiny village
    rain boots: puddles, rubber, galoshes
    winter coat: parka, puffy, keep warm
    baseball cap: hat, brim, backwards
    wedding ring: diamond, finger, marriage vows
    rocking chair: porch, back and forth, knitting
    air conditioner: cool breeze, summer heat, thermostat
    toilet paper: bathroom, roll, stock up
    field trip: permission slip, museum, chaperone
    show and tell: classroom, kindergarten, favorite toy
    lost and found: missing, office box, single glove
  `,
  medium: `
    piece of cake: easy, no problem, breeze
    break a leg: good luck, theater, opening night
    under the weather: sick, achy, stay in bed
    once in a blue moon: rarely, hardly ever, seldom
    an arm and a leg: expensive, pricey, big splurge
    hit the road: leave, depart, get moving
    spill the beans: reveal secret, gossip, blab
    cold feet: nervous, back out, wedding jitters
    couch potato: lazy, tv marathon, sofa
    early bird: worm, first in line, dawn
    bite the bullet: endure, grit your teeth, no choice
    hold your horses: wait, slow down, patience
    on cloud nine: happy, thrilled, walking on air
    raining cats and dogs: downpour, storm, umbrella
    call it a day: quit, clock out, go home
    the last straw: breaking point, enough, camel
    miss the boat: too late, lost chance, left behind
    ball's in your court: your turn, decision time, tennis
    beat around the bush: stall, dodge question, vague
    better late than never: finally, tardy, at last
    a dime a dozen: common, cheap, everywhere
    through thick and thin: loyal, always there, no matter what
    when pigs fly: never, impossible, yeah right
    easy as pie: simple, cinch, child's play
    a penny for your thoughts: what's up, share, you seem quiet
    go the extra mile: effort, above and beyond, overachieve
    jump the gun: too soon, premature, false start
    pull someone's leg: tease, joking, just kidding
    sit tight: stay put, don't move, hang on
    hang in there: keep going, don't quit, cat poster
    on the fence: undecided, torn, maybe
    out of the blue: suddenly, surprise, unexpected
    the best of both worlds: win win, perfect combo, have it all
    actions speak louder than words: prove it, deeds matter, walk the talk
    practice makes perfect: repetition, keep trying, piano lessons
    the more the merrier: everyone welcome, join us, big crowd
    time flies: so fast, having fun, already over
    better safe than sorry: caution, seatbelt, double check
    don't cry over spilled milk: move on, let it go, it happens
    look before you leap: think first, careful, plan ahead
    two peas in a pod: twins, inseparable, alike
    birds of a feather: flock together, similar, same kind
    the tip of the iceberg: just the start, much more below, hidden mass
    it takes two to tango: teamwork, both guilty, shared blame
    head over heels: in love, smitten, crush
    sleep on it: decide tomorrow, mull it over, pillow wisdom
    second nature: habit, automatic, instinct
    bend over backwards: try hard, accommodate, contortionist
    the whole nine yards: everything, full package, no limits
    in hot water: in trouble, busted, grounded
    cat got your tongue: speechless, silent, say something
    cool as a cucumber: calm, unflappable, chill
    busy as a bee: hardworking, nonstop, buzzing around
    sweet tooth: candy, dessert, sugar craving
    green thumb: gardener, houseplants, grows anything
    hit the books: study, cram, finals week
    fish out of water: awkward, out of place, new kid
    the apple of my eye: favorite, beloved, pride and joy
    cry wolf: false alarm, fable, nobody believes
    in the same boat: together, shared problem, all of us
    butterflies in your stomach: nervous, jitters, stage fright
    needle in a haystack: hard to find, lost cause, hopeless search
    icing on the cake: bonus, extra perk, cherry on top
    throw in the towel: give up, quit, surrender
    bury the hatchet: make peace, forgive, truce
    cut corners: skimp, sloppy, lazy job
    blow off steam: vent, unwind, rant
    down to earth: humble, grounded, no fuss
    strike it rich: lucky, big win, payday
    on thin ice: risky, warned, last chance
    walking on eggshells: tiptoe, tense, delicate
    life of the party: outgoing, social butterfly, center of attention
    bull in a china shop: clumsy, breaks things, careless
    dog days of summer: august, heat wave, lazy afternoons
    when in rome: local customs, blend in, travel advice
    honesty is the best policy: tell the truth, don't lie, be upfront
    patience is a virtue: wait, calm down, good things come
    slow and steady: tortoise, race, consistent
    lights camera action: director, film set, clapperboard
    ready set go: starting line, race, on your marks
    home sweet home: cozy, doormat, finally back
    rise and shine: wake up, good morning, breakfast
    sleep tight: bedbugs, goodnight, lullaby
    long time no see: reunion, old friend, it's been ages
    see you later: goodbye, alligator, farewell
    small talk: chit chat, weather, elevator
    penny pincher: cheapskate, frugal, coupons
    pain in the neck: annoying, nuisance, pest
    statue of liberty: torch, new york, green lady
    grand canyon: arizona, hiking, huge gorge
    mount rushmore: presidents, south dakota, carved faces
    golden gate bridge: san francisco, foggy, suspension
    eiffel tower: paris, france, iron lattice
    niagara falls: canada, honeymoon, barrel ride
    great wall of china: ancient, beijing, seen from space
    times square: ball drop, broadway, neon billboards
    central park: manhattan, jogging, carriage rides
    hollywood sign: los angeles, hills, movie stars
    empire state building: skyscraper, new york, observation deck
    leaning tower of pisa: italy, tilted, tourist pose
    yellowstone park: geysers, old faithful, bison
    big ben: london, clock tower, chimes
    the north pole: santa, arctic, frozen top
    pyramids of giza: egypt, pharaoh, desert tombs
    mount everest: tallest peak, himalayas, sherpa
    mardi gras: beads, parade, new orleans
    wild west: cowboys, saloon, frontier
    outer space: astronauts, stars, zero gravity
    the big apple: new york, skyscrapers, yellow cabs
    the windy city: chicago, deep dish, lake michigan
    sahara desert: sand dunes, camels, africa
    new year's eve: countdown, midnight, confetti
    fourth of july: fireworks, independence, barbecue
    thanksgiving dinner: turkey, stuffing, family
    trick or treat: candy, halloween, costumes
    valentine's day: hearts, roses, chocolates
    april fools day: prank, gotcha, whoopee cushion
    mother's day: flowers, brunch, thanks mom
    father's day: necktie, grilling, dad jokes
    baby shower: diapers, expecting, onesies
    wedding reception: first dance, toast, bouquet toss
    class reunion: old friends, yearbook, name tags
    graduation ceremony: cap and gown, diploma, speech
    surprise party: jump out, lights off, shh
    job interview: resume, nervous, firm handshake
    first day of school: new teacher, backpack, class photo
    spring break: beach, no classes, week off
    the big game: football, halftime, commercials
    talent show: singing, stage, juggling
    science fair: volcano, poster board, experiment
    county fair: livestock, funnel cake, blue ribbon
    bake sale: cupcakes, fundraiser, brownies
    office party: coworkers, break room, awkward dancing
    secret santa: gift exchange, name drawing, mystery present
    black friday: shopping, deals, doorbuster
    earth day: recycle, planet, trees
    first date: dinner, awkward, good impression
    blind date: set up, stranger, matchmaker
    housewarming party: new home, potted plant, first guests
    moving day: boxes, truck, heavy lifting
    prom night: corsage, limousine, slow dance
    spelling bee: dictionary, contestants, letter by letter
    summer camp: cabins, canoes, counselors
    retirement party: gold watch, farewell, cake
    tailgate party: grill, parking lot, football fans
    standing ovation: applause, bravo, on their feet
    grand opening: ribbon cutting, new store, balloons
    fire drill: single file, alarm, practice
    jury duty: courthouse, summons, verdict
    sweet sixteen: birthday, teenager, driver's license
  `,
  hard: `
    elephant in the room: ignored issue, awkward topic, unspoken
    devil's advocate: argue opposite, contrarian, debate role
    silver lining: bright side, hope, good news
    the benefit of the doubt: trust, fair chance, assume innocence
    barking up the wrong tree: mistaken, misguided, false lead
    burn the midnight oil: stay up late, cram, overtime
    a wolf in sheep's clothing: deceiver, fake friend, disguise
    red herring: distraction, false clue, mystery plot
    double edged sword: pros and cons, mixed bag, cuts both ways
    a moot point: irrelevant, doesn't matter, debatable
    slippery slope: downward spiral, bad precedent, gateway
    domino effect: chain reaction, toppling, cascade
    wild goose chase: pointless, futile search, dead end
    cut to the chase: skip ahead, be brief, no rambling
    dark horse: underdog, surprise winner, unknown
    chip on your shoulder: grudge, resentful, something to prove
    white lie: fib, harmless, polite untruth
    status quo: current situation, norm, business as usual
    paradigm shift: new model, revolution, big change
    butterfly effect: chaos theory, ripple, tiny cause
    placebo effect: sugar pill, belief, fake medicine
    mind over matter: willpower, determination, focus
    self fulfilling prophecy: expectations, come true, believe it
    labor of love: passion project, unpaid, devotion
    the golden rule: treat others, kindness, fairness
    leap of faith: trust, jump blindly, take a chance
    point of no return: committed, too late, past the edge
    necessary evil: unavoidable, taxes, dentist visit
    clean slate: fresh start, new beginning, erased
    turn over a new leaf: reform, improve, resolution
    the calm before the storm: eerie quiet, tension, uneasy peace
    perfect storm: disaster, bad timing, everything wrong
    rude awakening: harsh reality, shock, disillusion
    wake up call: warning, eye opener, alarm bells
    bottom line: net profit, conclusion, what matters
    hidden agenda: ulterior motive, secret plan, scheming
    the big picture: perspective, zoom out, context
    think outside the box: creative, innovative, unconventional
    game changer: breakthrough, disruptive, turning point
    moment of truth: decisive, showtime, big reveal
    peace of mind: calm, no worries, insurance
    common sense: practical, obvious, street smarts
    gut feeling: intuition, hunch, instinct
    guilty conscience: remorse, regret, sleepless
    wishful thinking: hoping, daydream, fingers crossed
    food for thought: ponder, interesting idea, reflection
    sour grapes: jealous, bitter loser, fox fable
    crocodile tears: fake crying, insincere, drama
    olive branch: peace offering, truce, make up
    can of worms: messy problem, complications, trouble
    achilles heel: weakness, flaw, greek warrior
    stiff upper lip: stoic, composure, keep calm
    cream of the crop: elite, top tier, the best
    drop in the bucket: tiny amount, insignificant, barely helps
    writing on the wall: warning sign, inevitable, doom
    skeleton in the closet: dark secret, scandal, hidden past
    loose cannon: unpredictable, wild card, reckless
    path of least resistance: easy way, shortcut, go with flow
    the grass is always greener: envy, other side, never satisfied
    ignorance is bliss: don't tell me, unaware, happy fool
    head in the sand: ostrich, denial, ignore it
    mountain out of a molehill: exaggerate, blow it up, overdramatic
    fly on the wall: eavesdrop, unseen, observer
    black sheep: outcast, rebel, odd one out
    cold shoulder: snub, ignore, frosty
    lion's share: majority, biggest portion, most of it
    baker's dozen: thirteen, one extra, bonus
    rule of thumb: guideline, rough estimate, general principle
    tip of my tongue: almost recall, forgotten word, so close
    deja vu: familiar feeling, been here, glitch
    eureka moment: aha, lightbulb, bathtub insight
    comfort zone: familiar, safe space, routine
    silent treatment: ignoring, sulking, no talking
    learning curve: new skill, beginner, steep climb
    trial and error: experiment, mistakes, tinkering
    rat race: corporate ladder, commute, endless hustle
    burn bridges: no going back, ruin ties, cut off
    pipe dream: fantasy, unrealistic, never happen
    spread too thin: overcommitted, swamped, burnout
    jump on the bandwagon: follow the crowd, trendy, join in
    peer pressure: fit in, dare, conformity
    moral compass: conscience, ethics, right and wrong
    poetic justice: irony, deserved, storybook ending
    what goes around comes around: karma, payback, boomerang
    the last laugh: vindication, final say, victory
    bone of contention: dispute, sore subject, sticking point
    midlife crisis: sports car, turning forty, panic
    the eleventh hour: last minute, deadline, nick of time
    sight for sore eyes: welcome view, relief, long awaited
    throw caution to the wind: reckless, yolo, go for it
    double standard: unfair, hypocritical, bias
    off the beaten path: remote, hidden gem, unexplored
    green eyed monster: jealousy, envy, possessive
    fork in the road: decision, two paths, which way
    glass half full: optimist, positive, bright outlook
    back to square one: start over, from scratch, reset
    slap on the wrist: light punishment, mild penalty, warning
    thorn in your side: irritation, nagging problem, rose bush
    taste of your own medicine: same treatment, turnabout, deserved
    luck of the draw: chance, random, lottery
    shot in the dark: wild guess, random try, unsure
    the jury is still out: undecided, unknown yet, pending
    gray area: ambiguous, unclear, in between
    white elephant: useless, gift swap, costly burden
    rite of passage: milestone, initiation, growing up
    change of heart: reconsider, new opinion, softened
    keep a straight face: serious, deadpan, no smiling
    tongue in cheek: joking, ironic, sarcastic
    let sleeping dogs lie: leave alone, don't stir, drop it
    eye of the storm: calm center, hurricane, middle of chaos
    heart of the matter: core issue, crux, essence
    bird's eye view: aerial, from above, drone shot
    a means to an end: stepping stone, just a tool, purpose
    middle ground: compromise, halfway, neutral
    turn a blind eye: ignore, look away, pretend
    culture shock: new country, disoriented, homesick
    rags to riches: success story, poor to wealthy, self made
    sweet spot: ideal zone, perfect balance, goldilocks
    bitter pill to swallow: hard truth, tough news, accept defeat
    knight in shining armor: rescuer, hero, chivalry
  `
};
