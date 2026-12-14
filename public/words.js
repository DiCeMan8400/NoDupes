// No Dupes word decks, one per level.
// Each entry is word:clue,clue,clue. The game plays the secret word that comes first; the three clues
// beside it are not used, and show the word can be clued in one word.
// To add a word, put it in the right level with three one-word clues that don't contain it.
//   easy:   everyday things anyone knows
//   medium: less common things, places, jobs and events
//   hard:   abstract ideas and rarer words
window.NODUPES_DECKS = {
  easy: `
    airport:plane,flight,luggage alligator:swamp,teeth,crocodile ambulance:siren,hospital,emergency
    anchor:ship,sea,heavy angel:wings,halo,heaven ant:insect,colony,picnic apple:fruit,pie,orchard
    apron:cook,kitchen,tie arm:hand,elbow,muscle arrow:bow,target,archer avocado:guacamole,green,toast
    axe:chop,wood,lumberjack baby:crib,diaper,cry backpack:school,straps,hiking bagel:breakfast,bakery,hole
    bakery:bread,cake,croissant ball:bounce,throw,round balloon:party,helium,pop banana:yellow,monkey,peel
    bandage:wound,cut,plaster barn:farm,hay,cow baseball:bat,pitch,glove basket:picnic,weave,eggs
    basketball:hoop,dribble,court bat:cave,night,baseball bath:tub,bubbles,soak battery:power,charge,phone
    beach:sand,sun,waves bear:grizzly,honey,teddy beard:chin,hair,shave bed:sleep,pillow,mattress
    bee:honey,sting,hive bell:ring,church,chime belt:pants,buckle,waist bench:park,sit,seat
    bicycle:wheels,pedal,ride bird:fly,tweet,nest birthday:cake,party,candles blanket:warm,bed,cozy
    blueberry:muffin,purple,pancake boat:water,sail,oar bone:skeleton,dog,skull book:read,pages,library
    boot:shoe,rain,cowboy bottle:water,glass,cap bow:arrow,ribbon,violin bowl:soup,cereal,dish
    box:cardboard,package,square bracelet:wrist,charm,jewelry brain:think,head,smart bread:toast,loaf,bakery
    brick:wall,house,red bridge:river,cross,span broccoli:green,vegetable,tree broom:sweep,witch,dust
    brush:hair,teeth,paint bubble:soap,pop,float bucket:water,pail,sand bus:school,stop,driver
    butter:toast,churn,yellow butterfly:wings,caterpillar,colorful button:shirt,press,sew
    cabbage:coleslaw,green,leafy cactus:desert,spiky,plant cage:bird,zoo,lock cake:birthday,candles,frosting
    camel:desert,hump,sand camera:photo,picture,lens camp:tent,fire,summer candle:wax,flame,light
    candy:sweet,sugar,halloween cap:baseball,hat,bottle car:drive,wheels,road carpet:floor,rug,magic
    carrot:orange,rabbit,vegetable castle:king,tower,moat cat:meow,kitten,whiskers
    caterpillar:butterfly,crawl,cocoon cave:dark,bat,rock cereal:milk,breakfast,bowl chain:link,metal,lock
    chair:sit,seat,furniture cheese:mouse,cheddar,pizza cherry:red,fruit,pie chess:king,checkmate,board
    chicken:egg,cluck,hen chocolate:sweet,candy,cocoa circle:round,shape,ring circus:clown,tent,juggler
    city:town,buildings,busy clay:pottery,mold,mud cliff:edge,fall,rock clock:time,tick,hands
    closet:clothes,hanger,door cloud:sky,rain,fluffy clown:circus,nose,funny coat:winter,warm,jacket
    coconut:palm,tropical,milk coffee:morning,caffeine,mug coin:money,penny,flip comb:hair,teeth,brush
    computer:laptop,screen,keyboard cookie:chocolate,biscuit,jar corn:cob,yellow,maize cotton:candy,shirt,soft
    couch:sofa,sit,living cow:milk,moo,farm cowboy:horse,hat,lasso crab:claws,beach,shell crayon:color,draw,wax
    crocodile:teeth,swamp,alligator crow:black,bird,caw crown:king,queen,jewels cucumber:pickle,salad,green
    cup:tea,mug,drink cupboard:kitchen,shelf,dishes cupcake:frosting,muffin,sprinkles curtain:window,stage,drape
    dance:music,ballet,party deer:antlers,forest,bambi dentist:teeth,drill,floss desert:sand,hot,camel
    desk:office,drawer,homework diamond:ring,gem,sparkle diaper:baby,change,nappy dice:roll,game,six
    dinner:meal,evening,table dinosaur:fossil,extinct,jurassic dirt:mud,soil,dig dish:plate,wash,sink
    doctor:hospital,nurse,medicine dog:bark,puppy,leash doll:toy,barbie,porcelain dolphin:ocean,smart,flipper
    donkey:mule,shrek,ears door:knock,open,handle dragon:fire,wings,knight dream:sleep,night,nightmare
    dress:skirt,gown,wear drum:beat,sticks,band duck:quack,pond,feathers eagle:bird,soar,talon
    ear:hear,listen,lobe earth:planet,world,globe egg:chicken,yolk,breakfast elbow:arm,joint,bend
    elephant:trunk,ivory,big engine:car,motor,train envelope:letter,mail,stamp eraser:pencil,rubber,mistake
    eye:see,vision,blink fairy:wings,tooth,magic fan:breeze,cool,spin farm:cow,tractor,barn
    farmer:tractor,crops,overalls feather:bird,quill,light fence:garden,yard,wood finger:hand,ring,point
    fire:hot,flame,smoke firefighter:hose,ladder,rescue fireworks:bang,sky,celebration fish:water,swim,fins
    flag:country,pole,wave flame:fire,candle,hot flashlight:dark,battery,beam flower:petal,bloom,garden
    flute:music,wind,silver fly:buzz,insect,wings fog:mist,gray,cloud foot:toes,shoe,kick
    football:goal,soccer,touchdown forest:trees,woods,green fork:spoon,knife,eat fountain:water,coin,park
    fox:sly,orange,tail fridge:cold,kitchen,magnet fries:potato,ketchup,salty frog:green,jump,pond
    fruit:apple,banana,healthy garden:flowers,plants,grow gate:fence,entrance,open ghost:boo,spooky,sheet
    giant:big,beanstalk,tall gift:present,wrap,birthday gingerbread:cookie,house,man giraffe:neck,tall,spots
    glasses:eyes,see,lenses globe:earth,map,world glove:hand,winter,baseball glue:sticky,paste,stick
    goat:horns,milk,cheese gold:metal,treasure,yellow goldfish:bowl,pet,orange goose:honk,feather,gander
    gorilla:ape,jungle,banana grape:wine,purple,vine grass:green,lawn,mow guitar:strings,rock,music
    hair:comb,head,shampoo hamburger:bun,patty,grill hammer:nail,tool,hit hamster:wheel,pet,cage
    hand:finger,glove,wave hanger:closet,clothes,coat hat:head,cap,top headphones:music,ears,listen
    heart:love,valentine,beat hedgehog:spikes,prickly,cute helmet:head,bike,safety hero:brave,cape,rescue
    hill:slope,climb,green hippo:river,africa,hungry home:house,family,sweet honey:bee,sweet,jar
    horse:ride,gallop,saddle hose:garden,water,spray hospital:doctor,nurse,sick hotel:room,vacation,stay
    house:home,roof,door ice:cold,cube,frozen iceberg:titanic,cold,arctic igloo:snow,arctic,house
    island:ocean,palm,tropical jacket:coat,zipper,leather jam:toast,jelly,strawberry jar:jam,lid,cookie
    jeans:denim,pants,blue jellybean:candy,easter,colorful jellyfish:sting,ocean,tentacles jet:plane,fast,fly
    juice:orange,apple,drink jungle:tarzan,tropical,vines kangaroo:australia,pouch,jump kettle:tea,boil,whistle
    key:lock,door,open king:crown,throne,queen kitchen:cook,oven,stove kite:wind,string,fly kitten:cat,meow,yarn
    kiwi:fruit,bird,green knee:leg,bend,scrape knife:cut,sharp,blade knot:rope,tie,sailor
    koala:australia,eucalyptus,bear ladder:climb,rungs,fireman ladybug:spots,red,beetle lake:water,boat,fish
    lamb:sheep,wool,mary lamp:light,bulb,desk lantern:light,camping,glow laptop:computer,keyboard,screen
    leaf:tree,green,autumn lemon:sour,yellow,citrus letter:mail,alphabet,write lettuce:salad,green,leaf
    library:books,quiet,read lime:green,sour,lemon lion:king,roar,mane lips:kiss,mouth,balm
    lizard:reptile,scales,gecko lock:key,safe,bolt log:wood,fire,cabin lollipop:candy,stick,lick
    lunch:noon,sandwich,meal magnet:metal,attract,fridge mailbox:letter,postman,flag mango:fruit,tropical,yellow
    map:directions,treasure,atlas marble:glass,roll,stone marshmallow:campfire,smores,fluffy
    mask:face,disguise,halloween mat:door,yoga,floor meat:beef,steak,butcher medal:gold,olympics,winner
    melon:fruit,cantaloupe,juicy microwave:popcorn,heat,kitchen milk:cow,white,cereal
    mirror:reflection,glass,vanity mitten:glove,winter,hand money:cash,dollar,bank monkey:banana,ape,jungle
    moon:night,lunar,crescent moose:antlers,canada,elk mop:floor,clean,bucket mosquito:bite,itch,buzz
    moth:light,wings,night motorcycle:bike,helmet,engine mountain:climb,peak,snow mouse:cheese,computer,squeak
    mouth:lips,teeth,talk mud:dirt,pig,puddle muffin:blueberry,bake,breakfast museum:art,history,exhibit
    mushroom:fungus,pizza,toadstool music:song,notes,radio mustache:lip,hair,beard nail:hammer,finger,polish
    nap:sleep,rest,afternoon neck:giraffe,throat,scarf necklace:jewelry,pearl,chain needle:thread,sew,haystack
    nest:bird,eggs,twigs net:fish,catch,tennis ninja:stealth,karate,sword noodle:pasta,ramen,soup
    nose:smell,face,sneeze nurse:hospital,doctor,care nut:squirrel,almond,shell oar:boat,row,paddle
    ocean:sea,waves,blue octopus:tentacles,ink,eight office:work,desk,computer onion:tears,layers,cry
    orange:fruit,juice,citrus oven:bake,hot,kitchen owl:hoot,wise,night paint:brush,color,canvas
    pajamas:sleep,bed,nightwear pan:fry,cook,pot pancake:syrup,breakfast,flip panda:bamboo,bear,china
    pants:legs,jeans,trousers paper:write,sheet,notebook park:swing,playground,trees parrot:talk,bird,pirate
    party:celebrate,balloons,fun pasta:italian,spaghetti,noodles peach:fruit,fuzzy,pit
    peanut:butter,elephant,shell pear:fruit,green,tree peas:pod,green,carrot pebble:stone,small,beach
    pen:ink,write,ballpoint pencil:write,lead,eraser penguin:antarctica,waddle,tuxedo pepper:salt,spicy,hot
    pet:dog,cat,animal phone:call,ring,mobile piano:keys,music,grand pickle:cucumber,jar,sour
    picnic:basket,blanket,park pie:apple,crust,pumpkin pig:oink,pink,mud pigeon:bird,city,coo
    pillow:bed,sleep,fluffy pilot:plane,fly,cockpit pineapple:tropical,fruit,hawaii pinecone:tree,forest,squirrel
    pirate:ship,treasure,parrot pizza:cheese,slice,italian plane:fly,airport,wings planet:space,orbit,mars
    plant:grow,pot,green plate:dinner,dish,food playground:swing,slide,park plum:purple,fruit,prune
    pocket:pants,jeans,wallet police:officer,siren,badge pond:duck,frog,lily pony:horse,small,ride
    pool:swim,water,dive popcorn:movie,butter,kernel popsicle:summer,stick,cold porcupine:quills,spiky,prickly
    pot:cook,stove,plant potato:fries,chips,mashed present:gift,birthday,wrap pretzel:twist,salty,knot
    prince:king,crown,frog princess:castle,crown,tiara puddle:rain,splash,mud pumpkin:halloween,orange,pie
    puppet:strings,hand,show puppy:dog,bark,cute purse:bag,wallet,handbag puzzle:pieces,jigsaw,solve
    pyramid:egypt,pharaoh,triangle queen:king,crown,royal rabbit:bunny,carrot,hop radio:music,station,listen
    rain:umbrella,wet,clouds rainbow:colors,arc,sky raincoat:wet,yellow,hood rake:leaves,garden,autumn
    reindeer:santa,antlers,sleigh rice:sushi,grain,white ring:finger,wedding,diamond river:water,flow,bridge
    road:car,street,drive robot:machine,metal,android rock:stone,roll,hard rocket:space,launch,nasa
    roof:house,top,shingles rooster:morning,crow,farm rope:tie,knot,climb rose:flower,red,thorns
    ruler:measure,inches,straight salad:lettuce,healthy,dressing salt:pepper,sea,shaker sand:beach,desert,castle
    sandal:beach,summer,toes sandwich:bread,lunch,ham santa:christmas,presents,beard sauce:tomato,pasta,ketchup
    saw:cut,wood,tool scarecrow:field,straw,farm scarf:neck,winter,wool school:teacher,class,students
    scissors:cut,paper,sharp scooter:ride,wheels,kick sea:ocean,waves,salty seahorse:ocean,tiny,curly
    seal:flipper,ocean,bark seesaw:playground,up,down shadow:dark,sun,silhouette shampoo:hair,wash,bottle
    shark:jaws,fin,teeth sheep:wool,baa,lamb shell:beach,ocean,snail ship:sea,boat,captain
    shirt:button,collar,sleeve shoe:foot,sock,lace shorts:summer,pants,legs shovel:dig,spade,garden
    shower:water,bath,soap sink:wash,kitchen,faucet skateboard:wheels,ollie,ramp skeleton:bones,skull,halloween
    skirt:dress,pleated,kilt skunk:smell,stripe,stinky sky:blue,clouds,high sled:snow,hill,winter
    sleep:bed,dream,night slide:playground,slip,down slipper:cinderella,foot,cozy sloth:slow,lazy,tree
    smile:happy,teeth,grin snack:chips,hungry,treat snail:slow,shell,slime snake:hiss,slither,venom
    sneeze:achoo,tissue,cold snow:cold,winter,flakes snowball:throw,fight,cold snowflake:winter,unique,ice
    snowman:carrot,frosty,winter soap:wash,bubbles,clean soccer:ball,goal,kick sock:foot,shoe,pair
    soda:fizzy,drink,can sofa:couch,sit,cushion soup:bowl,spoon,hot spaghetti:pasta,meatballs,italian
    spider:web,eight,tarantula spinach:popeye,green,leaves sponge:wash,yellow,absorb spoon:fork,stir,cutlery
    square:four,box,shape squid:ink,tentacles,calamari squirrel:nut,tree,tail stairs:climb,steps,up
    stapler:paper,office,clip star:sky,twinkle,sun starfish:ocean,five,arms statue:liberty,stone,sculpture
    steak:beef,grill,meat sticker:sticky,label,peel stone:rock,pebble,throw storm:thunder,lightning,rain
    stove:cook,hot,kitchen straw:drink,sip,hay strawberry:red,jam,shortcake street:road,car,city
    sugar:sweet,candy,cube suitcase:travel,luggage,pack sun:hot,bright,summer sunflower:yellow,seeds,tall
    sunglasses:shades,summer,eyes supermarket:groceries,shopping,cart swan:lake,white,bird sweater:wool,warm,knit
    swimsuit:beach,pool,bikini swing:playground,push,park sword:knight,blade,fight syrup:pancake,maple,sticky
    table:chair,dinner,furniture taco:mexican,shell,tuesday tail:dog,wag,fox tape:sticky,roll,measure
    taxi:yellow,cab,ride tea:cup,kettle,green teacher:school,class,student teapot:kettle,spout,china
    teddy:bear,toy,hug teeth:smile,dentist,bite television:watch,screen,remote tennis:racket,ball,court
    tent:camping,outdoors,sleep thumb:finger,hitchhike,war thunder:lightning,storm,loud ticket:concert,movie,train
    tie:neck,suit,knot tiger:stripes,cat,roar tissue:nose,sneeze,box toad:frog,warts,stool
    toast:bread,butter,breakfast toaster:bread,kitchen,pop toe:foot,nail,big toilet:bathroom,flush,paper
    tomato:red,ketchup,salad tooth:dentist,fairy,smile toothbrush:teeth,paste,dentist tornado:twister,wind,storm
    tortoise:shell,slow,hare towel:dry,bath,beach tower:tall,eiffel,castle toy:play,doll,game
    tractor:farm,field,green traffic:cars,jam,light train:rails,station,track trampoline:bounce,jump,spring
    trash:garbage,bin,rubbish treasure:chest,gold,pirate tree:leaves,wood,forest trophy:win,cup,gold
    truck:drive,big,dump trumpet:brass,jazz,horn tulip:flower,holland,spring tunnel:dark,underground,train
    turtle:shell,slow,sea twins:identical,two,double umbrella:rain,wet,open unicorn:horn,magic,horse
    vacuum:clean,dust,carpet valentine:heart,love,february vampire:dracula,fangs,blood van:car,drive,delivery
    vase:flowers,glass,pottery vegetable:carrot,green,healthy village:town,small,houses
    violin:strings,bow,orchestra volcano:lava,eruption,mountain waffle:syrup,breakfast,iron wagon:cart,wheels,pull
    wall:brick,paint,climb wallet:money,cash,purse wand:magic,wizard,spell watch:time,wrist,clock
    water:drink,wet,thirsty waterfall:niagara,cascade,cliff watermelon:seeds,summer,green wave:ocean,surf,hello
    web:spider,net,internet whale:ocean,big,blue wheel:car,tire,round whistle:blow,referee,loud
    wig:hair,fake,costume window:glass,view,open wing:bird,fly,feather witch:broom,hat,spell
    wizard:magic,wand,merlin wolf:howl,pack,moon woodpecker:tree,beak,bird worm:dirt,fish,wiggle
    yarn:knit,wool,kitten yogurt:cup,spoon,greek yolk:egg,yellow,runny yoyo:string,toy,spin
    zebra:stripes,horse,africa zipper:jacket,close,pants zombie:undead,brains,walk zoo:animals,cage,lion`,
  medium: `
    accordion:music,squeeze,polka acorn:oak,squirrel,nut acrobat:circus,flip,trapeze alarm:clock,wake,fire
    alien:ufo,space,mars antenna:signal,radio,insect anvil:blacksmith,iron,heavy applause:clap,audience,cheer
    aquarium:fish,tank,glass archery:bow,target,arrow architect:blueprint,building,design
    arena:stadium,gladiator,concert armor:knight,metal,shield asteroid:space,rock,crater
    astronaut:space,rocket,helmet atlas:map,world,book attic:roof,dusty,storage auction:bid,gavel,sold
    autumn:leaves,fall,harvest avalanche:snow,mountain,slide badge:police,sheriff,pin
    badminton:shuttlecock,racket,net bagpipes:scotland,kilt,music balcony:romeo,apartment,view
    ballet:dance,tutu,swan bamboo:panda,forest,stick bandit:robber,mask,outlaw banjo:country,strings,bluegrass
    bank:money,vault,river barbecue:grill,smoke,ribs barber:haircut,razor,shave barrel:wine,oak,monkey
    basement:cellar,stairs,dark beaver:dam,teeth,river beret:french,hat,artist bikini:swimsuit,beach,summer
    binoculars:birdwatching,zoom,lenses blacksmith:anvil,horseshoe,forge blender:smoothie,kitchen,mix
    blindfold:eyes,cover,game blizzard:snow,storm,cold blood:red,vampire,vein blueprint:plan,architect,house
    bobsled:ice,olympics,team bodyguard:protect,celebrity,security bonfire:flames,camp,beach
    boomerang:return,australia,throw bouncer:club,door,security bouquet:flowers,wedding,roses
    bowling:pins,strike,alley boxing:gloves,punch,ring bride:wedding,veil,groom bubblegum:chew,pink,pop
    buffet:food,plate,eat bulldozer:construction,dirt,push bullseye:target,dart,center bungee:jump,cord,bridge
    butler:mansion,servant,jeeves cabin:woods,log,lake cafe:coffee,croissant,table calculator:math,numbers,buttons
    calendar:date,month,year campfire:marshmallow,flames,songs cannon:pirate,ball,boom canoe:paddle,river,lake
    canteen:water,bottle,army canyon:grand,cliff,river cape:superhero,cloak,red captain:ship,leader,hook
    caravan:camel,desert,trailer cardboard:box,brown,recycle cardinal:bird,red,catholic
    cargo:ship,freight,container carnival:rides,parade,festival carousel:horses,spin,fair
    cartoon:animation,funny,saturday cartwheel:gymnastics,flip,spin cashier:checkout,register,store
    casino:gamble,poker,vegas castaway:island,stranded,shipwreck cathedral:church,stained,gothic
    caviar:fish,eggs,luxury ceiling:roof,fan,above cellar:basement,wine,dark cello:strings,orchestra,bow
    cemetery:graves,tombstone,halloween chainsaw:cut,trees,loud chalk:blackboard,dust,write
    champion:winner,trophy,title chandelier:crystal,ceiling,light chariot:horse,roman,race
    checkers:board,king,game cheerleader:pompoms,squad,football cheetah:fast,spots,africa chef:cook,kitchen,hat
    chili:spicy,pepper,bean chimney:smoke,santa,roof chimpanzee:monkey,ape,banana chopsticks:noodles,rice,asian
    cinema:movie,popcorn,screen cinnamon:spice,roll,brown clarinet:woodwind,reed,band coach:team,whistle,trainer
    cobra:snake,venom,hood cockpit:pilot,plane,controls cocktail:drink,bar,mixer cocoon:caterpillar,silk,butterfly
    comet:tail,space,star compass:north,direction,map compost:garden,worms,rot conductor:orchestra,train,baton
    coral:reef,ocean,pink costume:halloween,dress,disguise cottage:cabin,cozy,country court:judge,tennis,trial
    cowbell:more,ring,percussion coyote:howl,desert,wolf crane:bird,construction,lift crater:moon,meteor,hole
    crossword:puzzle,clues,newspaper cruise:ship,vacation,ocean crutches:broken,leg,walk crystal:clear,gem,ball
    cuckoo:clock,bird,crazy cupid:arrow,valentine,love cyclone:wind,storm,spin cyclops:eye,giant,monster
    dagger:knife,sword,stab daisy:flower,petal,white dam:beaver,river,water dandelion:wish,yellow,seeds
    dart:board,throw,bullseye dessert:sweet,cake,after detective:clues,mystery,sherlock dew:morning,grass,drops
    diary:secret,journal,lock dictionary:words,definition,book diploma:graduation,degree,school
    director:movie,film,boss disco:dance,ball,seventies diver:ocean,scuba,swim doorbell:ring,visitor,ding
    dough:bread,pizza,knead dragonfly:insect,wings,pond drawbridge:castle,moat,raise drought:dry,rain,desert
    dumbbell:gym,weight,lift dumpling:steamed,dough,chinese dungeon:prison,castle,dark dynamite:explosion,tnt,fuse
    earring:jewelry,lobe,pierced earthquake:shake,ground,richter easel:painting,canvas,artist
    eclipse:sun,moon,shadow eel:slippery,electric,fish elevator:lift,floor,button elf:santa,ears,christmas
    emerald:green,gem,jewel emoji:smiley,text,face emperor:king,rome,penguin encyclopedia:books,knowledge,facts
    engineer:build,bridge,train escalator:stairs,mall,moving espresso:coffee,italian,shot
    explorer:adventure,map,discover eyebrow:face,raise,pluck factory:workers,machines,assembly
    falcon:bird,hawk,speed fang:vampire,tooth,snake feast:banquet,food,thanksgiving fern:plant,forest,frond
    ferret:pet,weasel,sneaky ferry:boat,crossing,river festival:music,party,celebration
    fingerprint:detective,unique,crime firefly:glow,night,insect fireplace:hearth,logs,cozy flamingo:pink,leg,bird
    florist:flowers,bouquet,shop foam:bubbles,soap,cup forklift:warehouse,pallet,driver
    fortress:castle,walls,defense fossil:dinosaur,bone,rock frost:cold,ice,winter funeral:death,coffin,mourning
    furnace:heat,hot,basement galaxy:stars,milky,space gallery:art,museum,paintings gangster:mafia,crime,tommy
    garage:car,door,tools garlic:vampire,clove,breath gazebo:garden,park,roof gem:jewel,precious,stone
    genie:lamp,wish,aladdin geyser:yellowstone,steam,erupt glacier:ice,cold,melt gladiator:arena,rome,sword
    glider:fly,wings,silent gnome:garden,beard,hat goggles:swim,eyes,ski golf:club,hole,putt
    gondola:venice,boat,canal graduation:cap,diploma,gown graffiti:spray,wall,paint gravy:turkey,mashed,brown
    greenhouse:plants,glass,grow grenade:bomb,pin,explode guillotine:france,blade,head gum:chew,bubble,sticky
    gymnast:flip,olympics,balance hail:ice,storm,taxi halo:angel,ring,light hammock:relax,hang,beach
    handcuffs:police,arrest,wrists harbor:boats,port,dock harmonica:blues,mouth,instrument
    harp:angel,strings,music harvest:crops,farm,autumn hawk:bird,prey,talon haystack:needle,farm,straw
    hedge:bush,garden,maze heist:robbery,bank,vault helicopter:blades,fly,chopper hermit:alone,cave,crab
    hieroglyphics:egypt,symbols,pyramid highway:road,cars,freeway hiking:trail,boots,mountain
    hive:bees,honey,swarm hockey:puck,ice,stick honeymoon:wedding,trip,couple hood:jacket,car,robin
    hoop:basketball,hula,ring horseshoe:luck,iron,magnet hourglass:sand,time,timer hula:hawaii,hoop,dance
    hummingbird:tiny,wings,nectar hurricane:storm,wind,eye husky:dog,sled,snow hut:cabin,straw,small
    icicle:cold,drip,frozen iguana:lizard,green,reptile inventor:edison,patent,idea invitation:party,rsvp,card
    ivy:plant,climb,league jaguar:cat,spots,car jail:prison,bars,cell janitor:mop,clean,school
    javelin:throw,olympics,spear jester:king,joke,court jigsaw:puzzle,pieces,box jockey:horse,race,saddle
    journalist:news,reporter,write judge:court,gavel,trial judo:martial,belt,throw juggler:balls,circus,toss
    jukebox:music,diner,coins karaoke:sing,microphone,bar kayak:paddle,river,boat kennel:dog,cage,boarding
    ketchup:tomato,fries,red keyboard:typing,piano,computer kilt:scotland,skirt,bagpipes kimono:japan,robe,silk
    kingdom:realm,castle,queen knight:armor,horse,sword laboratory:science,experiment,chemistry
    labyrinth:maze,minotaur,lost lace:shoe,tie,fabric lagoon:island,blue,water laser:light,beam,pointer
    lasso:cowboy,rope,catch laundry:wash,clothes,dryer lava:volcano,hot,magma lawyer:court,attorney,suit
    leash:dog,walk,collar leech:blood,suck,swamp lemonade:stand,sour,summer leopard:spots,cat,africa
    lever:push,pull,machine lifeguard:pool,beach,whistle lighthouse:beacon,coast,ship lightning:thunder,bolt,storm
    lily:flower,pond,white limousine:stretch,celebrity,chauffeur llama:wool,spit,peru lobster:claws,red,maine
    locker:school,gym,combination locket:necklace,photo,heart locksmith:keys,door,pick
    luggage:suitcase,airport,bags lullaby:baby,sleep,song lumberjack:axe,trees,flannel macaroni:cheese,pasta,elbow
    magician:rabbit,hat,trick mall:shopping,stores,food mammoth:ice,tusks,extinct manatee:sea,cow,slow
    mansion:rich,big,house maple:syrup,canada,leaf marathon:run,race,miles marionette:puppet,strings,pinocchio
    mars:planet,red,rover mascot:team,costume,cheer match:fire,strike,game mattress:bed,sleep,spring
    mayor:city,election,town maze:labyrinth,lost,puzzle meadow:field,grass,flowers megaphone:loud,cheer,announce
    melody:song,tune,music menu:restaurant,order,food mercury:planet,thermometer,metal mermaid:tail,ocean,fish
    meteor:shooting,space,crater microphone:sing,speak,karaoke microscope:lab,tiny,science
    milkshake:straw,vanilla,diner mime:silent,invisible,box miner:coal,pickaxe,cave mint:fresh,gum,green
    missile:rocket,launch,war moat:castle,water,drawbridge mole:dig,underground,spy monk:robe,monastery,bald
    monsoon:rain,india,season mosaic:tiles,pattern,art motel:highway,room,cheap mule:donkey,stubborn,horse
    mummy:egypt,wrap,tomb muscle:strong,gym,flex nachos:cheese,chips,mexican nanny:babysitter,children,care
    nectar:flower,bee,sweet newspaper:headline,news,print nightmare:dream,scary,monster nugget:gold,chicken,small
    nun:church,habit,sister nutcracker:ballet,christmas,soldier oasis:desert,water,palm
    oatmeal:breakfast,porridge,bowl observatory:telescope,stars,dome olive:green,oil,martini
    omelet:eggs,breakfast,cheese opera:singing,soprano,theater orca:whale,killer,ocean orchard:apples,trees,fruit
    orchestra:symphony,conductor,violins origami:paper,fold,crane ostrich:bird,sand,head otter:river,cute,swim
    outlaw:bandit,cowboy,wanted oyster:pearl,shell,ocean pacifier:baby,suck,binky pagoda:temple,china,tower
    paintball:splatter,team,mask palace:royal,king,queen panther:black,cat,pink paparazzi:camera,celebrity,photos
    parachute:skydive,jump,fall parade:float,march,street paramedic:ambulance,emergency,rescue
    parka:coat,winter,hood passport:travel,stamp,border pawn:chess,shop,piece peacock:feathers,proud,blue
    pearl:oyster,necklace,white pedal:bike,piano,push pelican:beak,fish,bird pendulum:swing,clock,hypnosis
    pepperoni:pizza,salami,spicy perfume:smell,scent,bottle periscope:submarine,view,spy
    pharaoh:egypt,pyramid,king pharmacy:medicine,pills,prescription pillar:column,greek,support
    pinata:candy,party,stick pinball:flippers,arcade,machine pipe:smoke,plumber,water
    platypus:duck,beaver,australia plow:farm,field,snow plug:outlet,socket,electric plumber:pipes,leak,wrench
    podcast:audio,episode,listen podium:speech,winner,stand poison:toxic,bottle,snake poodle:dog,curly,french
    porch:house,front,swing porridge:oats,goldilocks,bowl postcard:vacation,stamp,mail poster:wall,print,movie
    potion:magic,witch,brew pottery:clay,vase,wheel prairie:grass,plains,wild prism:rainbow,light,glass
    prison:jail,cell,bars professor:university,lecture,teacher prom:dance,dress,school propeller:plane,spin,boat
    puck:hockey,ice,disc pudding:dessert,chocolate,spoon pulley:rope,lift,wheel python:snake,code,squeeze
    quarry:stone,mine,rock quarterback:football,throw,touchdown quicksand:sink,trap,desert
    quilt:blanket,patchwork,grandma quiver:arrows,shake,archer raccoon:mask,trash,night racket:tennis,noise,ball
    radar:screen,detect,plane raft:river,float,logs raisin:grape,dried,cookie ramen:noodles,soup,japan
    ranch:cattle,horses,dressing rattlesnake:tail,desert,venom raven:black,bird,poe razor:shave,sharp,blade
    recipe:cook,ingredients,book recycling:bin,plastic,green reef:coral,ocean,fish referee:whistle,game,stripes
    remote:control,tv,clicker reptile:snake,lizard,scales restaurant:menu,food,waiter rhinoceros:horn,africa,grey
    ribbon:bow,gift,prize rickshaw:bicycle,cart,asia riddle:puzzle,question,sphinx ringmaster:circus,whip,lions
    robber:steal,bank,mask robin:bird,red,batman rodeo:cowboy,bull,horse rollercoaster:ride,loop,thrill
    ruby:red,gem,slippers rug:carpet,floor,mat saddle:horse,ride,leather safari:africa,jeep,lion
    sailboat:wind,mast,regatta sailor:ship,navy,sea salmon:fish,pink,river saloon:cowboy,bar,western
    samurai:sword,japan,warrior sandbox:play,toys,kids sandpaper:rough,wood,smooth sardine:fish,tin,packed
    satellite:orbit,space,signal sauna:steam,hot,finland sausage:hotdog,meat,grill saxophone:jazz,brass,instrument
    scale:weigh,fish,music scorpion:sting,desert,tail scroll:paper,ancient,mouse scuba:dive,tank,ocean
    sculptor:statue,chisel,artist seagull:beach,bird,fries seaweed:ocean,green,sushi
    secretary:office,typing,assistant sewer:rats,underground,pipes sheriff:badge,cowboy,law
    shield:knight,protect,armor shipwreck:ocean,sunk,titanic shrimp:prawn,small,cocktail
    siren:alarm,police,mermaid ski:snow,slope,poles skull:bones,pirate,head skydiving:parachute,plane,jump
    skyscraper:tall,city,building sleigh:santa,snow,bells slime:green,gooey,sticky slingshot:rock,david,aim
    smog:pollution,city,haze smoothie:blender,fruit,drink snorkel:mask,dive,ocean soldier:army,war,uniform
    sombrero:mexico,hat,wide souvenir:gift,trip,shop spa:relax,massage,facial spaceship:alien,rocket,galaxy
    sparkler:fireworks,july,glow sparrow:bird,small,jack spatula:flip,pancake,kitchen spear:throw,hunt,weapon
    sphinx:egypt,riddle,pyramid spice:pepper,cinnamon,hot spine:back,bones,book spotlight:stage,beam,attention
    sprinkler:lawn,water,summer squash:vegetable,sport,yellow stable:horses,barn,steady stadium:sports,crowd,arena
    stage:theater,actor,performance stagecoach:western,horses,wagon stamp:letter,mail,postage
    stethoscope:doctor,heart,listen stew:beef,pot,slow stingray:ocean,flat,barb stopwatch:time,race,seconds
    stork:baby,bird,deliver stunt:double,dangerous,movie submarine:underwater,navy,periscope
    subway:train,underground,metro sunscreen:sunburn,beach,lotion superhero:cape,powers,save
    surfboard:wave,beach,ride surgeon:operation,hospital,scalpel sushi:japanese,fish,rice
    swamp:alligator,mud,shrek symphony:orchestra,beethoven,music tadpole:frog,pond,tail tailor:sew,suit,measure
    tambourine:shake,jingle,band tank:army,fish,water tarantula:spider,hairy,big tattoo:ink,skin,needle
    telescope:stars,astronomy,lens temple:worship,ancient,pray termite:wood,insect,eat
    thermometer:temperature,fever,degrees thimble:sewing,finger,needle throne:king,queen,chair
    tiara:princess,crown,jewels tide:ocean,moon,wave tightrope:circus,balance,walk toboggan:sled,snow,hill
    tomb:mummy,grave,ancient toolbox:hammer,wrench,screwdriver toothpick:teeth,wood,olive torch:fire,light,flame
    tortilla:taco,mexican,wrap totem:pole,carving,spirit toucan:beak,colorful,bird tourist:camera,vacation,map
    trailer:movie,camper,truck tram:city,rails,cable trapeze:circus,swing,acrobat treadmill:run,gym,belt
    trench:coat,war,ditch tribe:native,clan,chief tricycle:three,wheels,toddler trident:poseidon,fork,ocean
    tripod:camera,three,legs trolley:cart,tram,problem trombone:slide,brass,jazz trout:fish,river,stream
    tsunami:wave,earthquake,flood tuba:brass,big,band tugboat:harbor,pull,small tundra:arctic,cold,frozen
    turban:head,wrap,sikh turkey:thanksgiving,gobble,country tusk:elephant,ivory,walrus tuxedo:suit,formal,penguin
    typewriter:keys,letters,old typhoon:storm,pacific,wind ukulele:hawaii,strings,small
    umpire:baseball,referee,strike unicycle:circus,one,wheel uniform:school,soldier,police
    vacation:holiday,beach,relax valley:mountains,river,low vault:bank,safe,gold velvet:soft,red,fabric
    vending:machine,snacks,coins venom:snake,poison,bite ventriloquist:dummy,puppet,voice veteran:army,soldier,old
    viking:helmet,ship,norway villain:bad,evil,hero vineyard:wine,grapes,france visor:sun,cap,helmet
    volleyball:net,spike,beach vulture:bird,dead,desert waiter:restaurant,tray,tip walrus:tusks,arctic,whiskers
    warehouse:storage,boxes,forklift wasp:sting,yellow,insect weasel:sneaky,ferret,pop wedding:bride,ring,cake
    werewolf:moon,howl,fur wheelbarrow:garden,dirt,push whirlpool:spin,water,jacuzzi whiskers:cat,face,mustache
    windmill:holland,blades,farm wishbone:turkey,luck,break wok:stir,fry,chinese wreath:door,christmas,holly
    wrench:tool,bolt,plumber wrestling:mat,pin,ring xylophone:mallet,music,bars yacht:boat,rich,sail
    yak:tibet,hairy,ox yeti:snow,bigfoot,himalaya yoga:stretch,mat,pose zeppelin:blimp,airship,lead
    zipline:harness,cable,jungle`,
  hard: `
    abacus:count,beads,ancient absence:missing,gone,away accent:voice,british,speech
    addiction:habit,craving,hooked adrenaline:rush,thrill,heart alibi:excuse,crime,suspect
    allergy:sneeze,peanut,pollen alliance:team,allies,partnership almanac:calendar,farmer,yearly
    alphabet:letters,abc,spelling altitude:height,plane,mountain amateur:beginner,novice,hobbyist
    ambition:goal,drive,dream amnesia:memory,forget,head amulet:charm,protection,necklace
    anarchy:chaos,lawless,punk anatomy:body,biology,skeleton ancestor:family,tree,grandparent
    anniversary:wedding,years,celebrate antidote:poison,cure,remedy antique:old,vintage,collectible
    anxiety:worry,stress,nervous apocalypse:end,zombie,doomsday apology:sorry,forgive,mistake
    appetite:hunger,food,eat aqueduct:roman,water,arches archaeology:dig,fossil,ruins
    architecture:building,design,columns aroma:smell,coffee,scent arrogance:pride,ego,snob
    astrology:stars,horoscope,zodiac asylum:refuge,shelter,political atmosphere:air,sky,mood
    atom:tiny,nucleus,physics attention:focus,listen,span aurora:northern,lights,sky
    autograph:signature,celebrity,fan autopilot:plane,automatic,cruise avatar:profile,character,game
    balance:scale,tightrope,equal bankruptcy:debt,broke,money banter:joking,chat,teasing bargain:deal,cheap,haggle
    barometer:pressure,weather,gauge bazaar:market,stalls,bargain beauty:pretty,beast,eye
    benchmark:standard,test,measure betrayal:traitor,backstab,trust bias:prejudice,unfair,slant
    biography:life,book,story blackout:power,dark,faint blimp:airship,stadium,float blockbuster:movie,hit,summer
    bluff:poker,lie,cliff boredom:yawn,dull,nothing boulevard:avenue,street,wide boundary:limit,line,edge
    brainstorm:ideas,meeting,think bravery:courage,hero,lion breakthrough:discovery,progress,science
    bribe:money,corrupt,politician brunch:breakfast,lunch,mimosa budget:money,plan,spending buoy:float,sea,marker
    bureaucracy:paperwork,government,red burnout:exhausted,work,stress calligraphy:writing,pen,elegant
    calorie:food,diet,energy cameo:appearance,brief,movie camouflage:hide,army,chameleon
    candelabra:candles,holder,piano candidate:election,vote,applicant capitalism:market,money,economy
    caricature:drawing,exaggerate,cartoon cartographer:maps,mapmaker,explorer catalyst:reaction,spark,trigger
    catapult:launch,siege,medieval cauldron:witch,pot,brew ceasefire:truce,war,peace
    celebrity:famous,star,paparazzi censorship:ban,blackout,free chameleon:lizard,color,change
    chaos:mess,disorder,madness charisma:charm,leader,magnetic charity:donate,give,cause checkmate:chess,king,win
    chemistry:science,lab,elements chivalry:knight,manners,gentleman chorus:choir,song,refrain
    chrysalis:butterfly,cocoon,transform citizen:country,passport,vote civilization:society,ancient,culture
    claustrophobia:tight,enclosed,elevator cliche:overused,phrase,trite cliffhanger:suspense,ending,episode
    climate:weather,change,global clone:copy,sheep,identical closure:ending,resolve,healing
    coincidence:chance,luck,fate collision:crash,impact,car comeback:return,win,victory comedy:funny,laugh,standup
    commercial:tv,ad,break commitment:promise,dedication,marriage commute:traffic,train,work
    compromise:middle,deal,agree confession:admit,priest,secret confidence:self,belief,swagger
    conscience:guilt,cricket,inner consensus:agreement,everyone,vote conspiracy:theory,secret,plot
    constellation:stars,orion,pattern contagious:yawn,disease,spread context:background,situation,meaning
    contract:sign,agreement,legal controversy:debate,scandal,dispute cooperation:teamwork,together,help
    copyright:law,author,symbol corset:waist,tight,victorian cosmos:universe,space,stars
    countdown:rocket,midnight,ten courage:bravery,lion,heart craving:hunger,chocolate,desire
    creativity:imagination,art,ideas cringe:awkward,embarrassing,wince crisis:emergency,panic,midlife
    critic:review,movie,opinion crossbow:arrow,medieval,weapon crowbar:pry,tool,metal
    crypt:tomb,underground,vampire culture:art,customs,society curfew:late,night,home
    curiosity:cat,question,wonder currency:money,dollar,exchange cynic:skeptic,doubt,pessimist
    daydream:imagine,distracted,wander deadline:due,rush,late debate:argue,podium,politics debt:owe,loan,credit
    decade:ten,years,era decoy:duck,fake,distraction delusion:false,belief,crazy democracy:vote,people,election
    destiny:fate,future,meant detour:route,road,around detox:cleanse,juice,diet diagnosis:doctor,illness,symptoms
    dialect:accent,language,regional dilemma:choice,tough,problem diplomacy:negotiation,ambassador,tact
    disguise:costume,mask,hide distance:far,miles,space diversity:variety,different,inclusion
    dizzy:spin,faint,vertigo doodle:draw,scribble,margin doppelganger:double,lookalike,twin
    drama:theater,tension,queen dynasty:family,ruling,china dystopia:future,oppression,bleak
    echo:repeat,canyon,sound economy:money,market,jobs ecosystem:nature,habitat,balance
    efficiency:speed,productive,waste ego:self,pride,boost election:vote,ballot,candidate
    electricity:power,current,lightning elegance:grace,style,class embarrassment:blush,awkward,shame
    embassy:ambassador,foreign,diplomat emergency:help,ambulance,urgent empathy:feelings,understand,compassion
    encore:again,concert,applause energy:power,electric,battery engagement:ring,proposal,wedding
    enigma:mystery,puzzle,riddle envy:jealous,green,want epidemic:disease,outbreak,spread
    epiphany:realization,insight,lightbulb epitaph:tombstone,grave,inscription equation:math,solve,equals
    equator:line,earth,hot equilibrium:balance,stable,steady error:mistake,wrong,code
    eternity:forever,infinite,time ethics:morals,right,principles etiquette:manners,polite,dinner
    etymology:origin,words,history euphoria:joy,bliss,high eureka:discovery,archimedes,bath
    evidence:proof,crime,clue evolution:darwin,species,monkey exaggeration:overstate,stretch,fishing
    excuse:alibi,reason,late exile:banish,island,napoleon expedition:journey,explore,trek
    experiment:science,lab,test extinction:dinosaur,dodo,gone fable:story,moral,aesop faith:belief,trust,religion
    fame:celebrity,famous,spotlight famine:hunger,starvation,drought fantasy:dream,dragon,imagination
    fashion:clothes,style,runway fate:destiny,luck,future fatigue:tired,exhausted,sleepy
    feedback:criticism,comment,loop fiasco:disaster,failure,mess fiction:story,novel,fantasy
    filibuster:senate,talk,delay fitness:gym,exercise,healthy fjord:norway,inlet,cliffs
    flattery:compliment,praise,charm flavor:taste,spice,ice folklore:legend,myth,tale
    footnote:reference,page,bottom forecast:weather,predict,rain forgiveness:sorry,pardon,mercy
    formula:math,recipe,racing fortune:luck,money,cookie fraction:half,math,part
    freedom:liberty,independence,eagle friction:rub,heat,grip friendship:buddy,bond,loyalty
    frustration:annoyed,stuck,anger gargoyle:statue,cathedral,stone gauntlet:glove,challenge,armor
    gavel:judge,court,hammer generosity:giving,kind,charity genius:smart,einstein,brilliant
    geography:maps,countries,earth geometry:shapes,angles,math gesture:wave,hand,signal
    gibberish:nonsense,babble,jargon glamour:hollywood,glitz,fancy glitch:bug,error,computer
    gossip:rumor,whisper,chatter gramophone:record,music,vintage gratitude:thanks,grateful,thankful
    gravity:fall,newton,apple greed:money,selfish,more greyhound:dog,race,bus grief:sadness,loss,mourning
    grudge:resentment,hold,bitter guilt:shame,conscience,sorry habit:routine,nun,bad haiku:poem,syllables,japanese
    hallucination:mirage,see,dream handshake:greeting,deal,firm hangover:headache,party,morning
    harmony:music,peace,choir harpoon:whale,spear,fishing headline:news,newspaper,title
    heartbreak:breakup,sad,love heatwave:summer,hot,sweat heirloom:family,antique,inherit
    heritage:ancestry,culture,history hibernation:bear,winter,sleep hiccup:burp,glitch,breath
    hierarchy:ranking,boss,pyramid hindsight:vision,regret,twenty history:past,events,textbook
    hobby:pastime,stamps,leisure hologram:projection,laser,image homesick:missing,family,camp
    honesty:truth,lie,policy horizon:sunset,sky,edge horoscope:stars,zodiac,astrology
    hospitality:welcome,hotel,host humility:modest,humble,meek humor:funny,joke,laugh hunch:feeling,gut,guess
    hype:buzz,excitement,overrated hypnosis:trance,pendulum,sleepy hypothesis:theory,science,guess
    identity:name,self,id illusion:magic,trick,optical imagination:creative,dream,fantasy
    immortality:forever,vampire,eternal improv:comedy,spontaneous,theater infinity:endless,forever,eight
    inflation:prices,money,balloon influencer:instagram,followers,social inheritance:will,money,estate
    initials:letters,monogram,name inkwell:quill,desk,feather innovation:invention,new,idea
    insomnia:sleepless,night,awake inspiration:muse,idea,motivate instinct:gut,animal,intuition
    insurance:policy,claim,coverage integrity:honest,principles,moral intelligence:smart,iq,brain
    internet:web,online,wifi interview:job,questions,reporter intuition:gut,feeling,instinct
    irony:sarcasm,opposite,twist irrigation:water,farm,crops itinerary:travel,schedule,plan
    jackhammer:drill,road,construction jargon:lingo,slang,technical jealousy:envy,green,rival jinx:curse,bad,luck
    joke:laugh,funny,punchline journey:trip,travel,adventure jury:trial,verdict,twelve justice:law,fair,court
    kaleidoscope:colors,patterns,tube karma:fate,payback,deserve kindness:nice,gentle,caring
    knowledge:wisdom,learn,power kudos:praise,credit,congrats landmark:famous,monument,location
    language:words,speak,english latitude:longitude,equator,degrees laughter:giggle,joke,medicine
    legacy:inheritance,remember,heritage legend:myth,story,famous leisure:relax,free,time
    levitation:float,magic,hover liberty:freedom,statue,bell limerick:poem,funny,ireland logic:reason,think,spock
    loneliness:alone,isolated,sad loophole:legal,gap,trick loot:treasure,steal,pirate loyalty:faithful,dog,devoted
    luck:fortune,clover,chance luxury:expensive,rich,fancy majority:most,vote,more mannequin:store,dummy,display
    manners:polite,etiquette,please manuscript:handwritten,ancient,book marriage:wedding,husband,wife
    masquerade:mask,ball,costume masterpiece:art,mona,greatest maturity:adult,wise,growth
    mayhem:chaos,havoc,destruction meditation:calm,yoga,zen melancholy:sad,gloomy,blue
    memory:remember,forget,brain mentor:guide,teacher,coach meridian:longitude,greenwich,line
    metaphor:comparison,poetry,symbol metronome:tempo,tick,music migration:birds,south,travel
    milestone:achievement,birthday,marker minimalism:simple,less,clean minotaur:bull,labyrinth,greek
    mirage:desert,illusion,water mischief:trouble,prank,naughty momentum:speed,force,physics
    monarchy:king,queen,crown monocle:glass,eye,rich monopoly:board,game,company monument:statue,memorial,landmark
    morale:spirit,team,boost morse:code,dots,dashes mortgage:house,loan,bank motivation:drive,inspire,goal
    mutiny:pirates,rebellion,captain myth:legend,greek,story narrator:story,voice,book
    nature:outdoors,trees,environment negotiation:deal,bargain,talks nemesis:enemy,rival,archenemy
    nepotism:family,favoritism,unfair network:connection,social,computer nickname:alias,moniker,buddy
    nomad:wander,desert,tribe nonsense:gibberish,silly,absurd nostalgia:memories,past,longing
    nutrition:food,healthy,vitamins oath:promise,swear,pledge obelisk:egypt,stone,pillar
    oblivion:forgotten,nothing,void obsession:fixation,crazy,mania obstacle:barrier,hurdle,challenge
    odyssey:journey,homer,epic omen:sign,warning,future opinion:view,belief,think opportunity:chance,knock,door
    optimism:hope,positive,glass oracle:prophecy,delphi,predict orbit:circle,planet,satellite
    orchid:flower,exotic,purple origin:beginning,start,source overtime:extra,work,hours
    palette:colors,paint,artist pandemic:virus,lockdown,global panic:fear,alarm,attack
    pantomime:silent,gesture,act papyrus:egypt,paper,reed paradise:heaven,island,perfect
    paradox:contradiction,time,puzzle paranoia:suspicious,fear,conspiracy parchment:paper,scroll,old
    parody:spoof,satire,funny passion:love,fire,desire password:secret,login,security
    patent:invention,protect,idea patience:wait,virtue,calm patriotism:flag,country,pride peace:dove,calm,war
    pedestrian:walk,crossing,sidewalk pedigree:dog,ancestry,breed perfection:flawless,ideal,ten
    perspective:view,angle,point persuasion:convince,argue,sell phenomenon:wonder,event,unusual
    phobia:fear,spider,irrational phoenix:fire,rebirth,bird photosynthesis:plants,sun,leaves
    pilgrimage:journey,holy,mecca pinwheel:spin,wind,toy pixel:screen,dot,image placebo:sugar,pill,fake
    plagiarism:copy,cheat,steal planetarium:stars,dome,show plankton:ocean,tiny,whale plot:story,twist,garden
    pollution:smog,dirty,environment popularity:fame,cool,liked porcelain:china,ceramic,doll
    poverty:poor,hunger,money prejudice:pride,bias,unfair premonition:feeling,future,omen
    prestige:status,honor,elite pride:lion,proud,parade privacy:secret,private,curtain
    procrastination:delay,later,lazy profit:money,gain,business propaganda:spin,lies,government
    prophecy:prediction,oracle,future prosperity:wealth,success,thrive prototype:model,first,design
    proverb:saying,wisdom,phrase psychology:mind,brain,therapist puberty:teenager,growth,voice
    punctuality:time,late,early quarantine:isolation,virus,lockdown quest:journey,mission,knight
    quill:feather,pen,ink quota:limit,target,share rapids:river,whitewater,raft rapport:connection,bond,trust
    rebellion:revolt,uprising,teenager recession:economy,downturn,jobs reflex:knee,reaction,quick
    regret:sorry,mistake,remorse rehearsal:practice,play,dress relaxation:calm,rest,spa
    relic:ancient,artifact,holy religion:faith,god,church renaissance:rebirth,art,davinci
    reputation:image,fame,name resilience:bounce,tough,recover retirement:pension,old,golf
    reunion:family,class,together revenge:payback,vengeance,grudge revolution:rebellion,overthrow,spin
    rhetoric:speech,persuasion,question rhyme:poem,verse,rap rhythm:beat,music,drum
    ritual:ceremony,tradition,routine rivalry:competition,enemy,sports romance:love,date,novel
    rumor:gossip,whisper,hearsay sabotage:undermine,wreck,spy sacrifice:give,offering,lamb
    sanctuary:refuge,haven,birds sapphire:blue,gem,jewel sarcasm:irony,mocking,yeah sarcophagus:mummy,coffin,egypt
    satire:parody,mock,humor scandal:shame,gossip,politics scapegoat:blame,fault,victim
    scarcity:shortage,rare,limited scepter:king,royal,staff schedule:calendar,plan,timetable
    scholarship:college,money,award science:lab,experiment,biology secret:hidden,whisper,confidential
    sequel:part,two,movie serenity:calm,peace,tranquil sextant:navigation,stars,sailor
    siesta:nap,spanish,afternoon silhouette:shadow,outline,profile sincerity:honesty,genuine,truth
    skylight:window,roof,sun skyline:city,buildings,horizon slang:informal,words,street
    slogan:motto,catchphrase,brand solitude:alone,quiet,peace solstice:summer,longest,day sonar:submarine,echo,bat
    sorrow:sadness,grief,tears spectrum:rainbow,colors,range spiral:staircase,swirl,galaxy spirit:ghost,soul,team
    spoiler:ending,reveal,alert stalactite:cave,drip,ceiling stalemate:chess,deadlock,draw
    stamina:endurance,energy,marathon stampede:herd,rush,cattle statistics:numbers,data,math
    status:rank,update,symbol stencil:trace,spray,pattern stereotype:cliche,prejudice,label
    strategy:plan,chess,tactics stress:pressure,anxiety,tension strike:bowling,protest,lightning
    subtitle:caption,foreign,movie success:win,achievement,victory sundial:shadow,clock,garden
    suspense:tension,thriller,cliffhanger symmetry:mirror,balance,butterfly sympathy:pity,condolences,feelings
    synergy:teamwork,combined,cooperation synonym:same,meaning,thesaurus taboo:forbidden,banned,game
    talent:skill,gift,show tango:dance,argentina,two tantrum:toddler,screaming,fit tapestry:weave,wall,fabric
    tax:irs,money,income teamwork:cooperation,together,collaboration technology:computer,gadget,future
    telegraph:morse,wire,message telepathy:mind,reading,psychic teleport:beam,instant,scifi
    temptation:desire,sin,chocolate tension:stress,rope,suspense territory:land,border,claim
    theory:idea,hypothesis,science therapy:counseling,couch,healing thesaurus:synonyms,words,dinosaur
    threshold:door,limit,doorway thrill:excitement,rollercoaster,rush tolerance:acceptance,patience,limit
    tradition:custom,holiday,heritage tragedy:sad,shakespeare,disaster transparency:clear,glass,honest
    trauma:injury,shock,emotional treaty:agreement,peace,sign trend:fashion,popular,viral
    tribute:honor,respect,memorial trilogy:three,books,series trivia:quiz,facts,pub troll:bridge,internet,ugly
    trust:faith,fall,believe truth:honesty,lie,dare tuition:college,fees,school twilight:dusk,evening,vampire
    tyranny:dictator,oppression,rule underdog:upset,longshot,team universe:space,galaxy,cosmos
    utopia:perfect,ideal,paradise vacancy:hotel,empty,room vaccine:shot,needle,immunity vanity:mirror,ego,table
    velocity:speed,physics,fast verdict:jury,guilty,court vertigo:dizzy,heights,hitchcock veto:reject,president,no
    vibe:mood,feeling,energy victory:win,triumph,medal vintage:old,wine,retro virtue:moral,goodness,patience
    virus:germ,sick,computer vision:sight,eyes,future vocabulary:words,language,dictionary
    volunteer:help,charity,free vortex:whirlpool,spin,swirl vow:promise,wedding,oath
    vulnerability:weakness,exposed,open wanderlust:travel,adventure,roam warranty:guarantee,repair,product
    wealth:money,rich,fortune weathervane:rooster,roof,wind wildcard:joker,surprise,unknown
    wisdom:wise,owl,knowledge wit:humor,clever,sharp witness:testify,see,court wormhole:space,time,tunnel
    yearbook:school,photos,signature yodel:alps,singing,swiss zen:calm,buddhism,peace zenith:peak,top,sky
    zodiac:horoscope,signs,stars`,
};
