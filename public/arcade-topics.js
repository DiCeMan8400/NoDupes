// Arcade Afterparty: curated answers and one-word bot associations.
// Each topic has sixteen answers; hints deliberately avoid the answer itself.
window.NODUPES_ARCADE = {
  'Nintendo heroes': 'mario=plumber luigi=green peach=princess yoshi=dinosaur kirby=pink link=sword zelda=royalty samus=armor pikachu=electric donkey=barrels fox=pilot ness=psychic inkling=paint isabelle=assistant bowser=villain wario=greedy',
  'Pokemon starters': 'bulbasaur=seed charmander=flame squirtle=shell chikorita=leaf cyndaquil=ember totodile=crocodile treecko=gecko torchic=chick mudkip=swamp turtwig=sapling chimchar=monkey piplup=penguin snivy=serpent tepig=boar oshawott=otter froakie=bubbles',
  'Video game worlds': 'hyrule=triforce minecraft=blocks mushroom=kingdom kanto=badges skyrim=dragons rapture=underwater midgar=reactor paldea=academy tamriel=elder cyrodiil=imperial yharnam=hunter pandora=vault elden=ring nightcity=cyberpunk aperture=portal stardew=farm',
  'Arcade classics': 'pacman=pellets tetris=blocks galaga=spaceship frogger=traffic pong=paddle centipede=segments asteroids=rocks digdug=inflate qbert=tilt outrun=driving defender=aliens joust=ostrich breakout=bricks tempest=vector bubble=dragons rampage=monsters',
  'Gaming gear': 'controller=buttons headset=audio keyboard=typing mouse=cursor joystick=lever monitor=display console=hardware cartridge=plastic disc=optical arcade=cabinet handheld=portable webcam=video microphone=voice charger=power router=network battery=energy',
  'Fantasy party': 'wizard=spells rogue=stealth bard=music cleric=healing ranger=bow paladin=holy druid=nature barbarian=rage sorcerer=magic monk=fists fighter=weapon warlock=pact alchemist=potions knight=armor necromancer=undead artificer=inventions',
  'Anime heroes': 'naruto=ninja goku=saiyan luffy=pirate ichigo=soul tanjiro=slayer deku=quirk edward=alchemy gon=hunter sailor=moon spike=cowboy ash=trainer mob=psychic eren=titan light=notebook saitama=punch inuyasha=demon',
  'Anime companions': 'totoro=forest pikachu=thunder chopper=doctor eevee=evolution appa=sky beemo=console kero=guardian jiji=witch happy=cat puck=fairy akamaru=dog kon=plush luna=moon hawk=pig penpen=penguin calcifer=fire',
  'Superhero identities': 'batman=gotham superman=krypton spiderman=webs thor=hammer hulk=smash ironman=armor wonderwoman=lasso flash=speed aquaman=ocean blackpanther=wakanda daredevil=blind wolverine=claws deadpool=mercenary storm=weather hawkeye=arrows antman=shrinking',
  'Movie creatures': 'godzilla=kaiju gremlin=mogwai xenomorph=alien predator=hunter ewok=forest chewbacca=wookiee gizmo=ears kong=ape toothless=dragon shrek=ogre stitch=experiment groot=tree yoda=jedi jabba=slug sulley=monster dobby=elf',
  'Space adventures': 'jedi=force sith=dark lightsaber=blade droid=robot falcon=ship vulcan=logic klingon=warrior tribble=fluffy warp=faster federation=fleet tardis=telephone dalek=exterminate spice=desert fremen=dunes borg=collective nebula=cloud',
  'Tabletop night': 'dice=roll meeple=wooden dungeon=explore dragon=fire quest=adventure treasure=loot potion=elixir spell=magic dungeonmaster=narrator miniature=figure campaign=story initiative=order critical=success armor=defense goblin=monster tavern=inn'
};
// Strip invisible formatting characters, then expose the same deck at each level.
for (const [topic, line] of Object.entries(window.NODUPES_ARCADE)) window.NODUPES_ARCADE[topic] = line.replace(/[\u200b-\u200d\ufeff\s]+/g, ' ').trim();
