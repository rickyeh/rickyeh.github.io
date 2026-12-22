export interface Project {
  slug: string
  title: string
  tagline: string
  description: string
  techStack: string[]
  liveUrl: string
  liveLabel: string
  githubUrl: string
  thumbnail: string
  aboutImage: string
}

export const projects: Project[] = [
  {
    slug: 'nimblecode',
    title: 'Nimblecode',
    tagline: 'Improve your code-typing speed competitively, either alone or with friends.',
    description:
      'Nimblecode is a fun and educational code-typing game. In singleplayer mode, players compete against ghost replays of the best times. In multiplayer, players race against their friends to see who types code the fastest!',
    techStack: ['React', 'Redux', 'Bootstrap', 'NodeJS', 'Express', 'MySQL', 'Bookshelf', 'AWS EC2', 'Mocha', 'Webpack'],
    liveUrl: 'http://nimblecode.io',
    liveLabel: 'Play Now!',
    githubUrl: 'https://github.com/nimblecode/nimblecode',
    thumbnail: '/img/nimblecodeThumb.jpg',
    aboutImage: '/img/nimblecode_about.png',
  },
  {
    slug: 'cubejump',
    title: 'CubeJump',
    tagline: 'Addictive and challenging side-scrolling jumping game using the Phaser game engine.',
    description:
      'Simply press up, click the mouse, or tap your mobile screen to jump. You can also double jump to clear longer obstacles. Good luck!\n\nCubeJump is a fun side-scrolling game built with the Phaser game engine. Until this, I had only created turn-based games and wanted to make something faster and more challenging.',
    techStack: ['Phaser', 'jQuery', 'HTML5', 'JavaScript'],
    liveUrl: 'http://rickyeh.com/cubejump',
    liveLabel: 'Play Now!',
    githubUrl: 'https://github.com/rickyeh/cubejump',
    thumbnail: '/img/cubejumpThumb.jpg',
    aboutImage: '/img/cubejump_about.png',
  },
  {
    slug: 'lunchline',
    title: 'Lunchline',
    tagline: 'Crowd-sourced restaurant wait-time indicator to help people find great food, fast.',
    description:
      'Lunchline is a crowd-sourced restaurant finder that lists nearby restaurants and their wait times. This was a mobile-first, full-stack app built with Angular and a Heroku-hosted NodeJS backend. Please ensure geolocation is working and enabled for your web/mobile browser for this application.',
    techStack: ['Angular', 'Bootstrap', 'NodeJS', 'Express', 'Google Maps API', 'MongoDB', 'Heroku'],
    liveUrl: 'http://lunchline.herokuapp.com',
    liveLabel: 'Check it out',
    githubUrl: 'https://github.com/teamwolverine/lunchline',
    thumbnail: '/img/lunchlineThumb.jpg',
    aboutImage: '/img/lunchline_about.png',
  },
  {
    slug: 'minesweeper',
    title: 'Minesweeper',
    tagline: 'Play an old classic, with friends.',
    description:
      "Left click to reveal a square. Right click to mark a mine. Reveal all squares to win! If you'd like to play with a friend, click the Link icon on the bottom left and give them your URL — you'll play the same board.\n\nI have fond memories playing minesweeper on my old Windows machine and wanted to re-create it with an updated UI. To make it more interesting, I added a multiplayer feature using PeerJS, a WebRTC library.",
    techStack: ['PeerJS', 'jQuery'],
    liveUrl: 'http://rickyeh.com/minesweeper',
    liveLabel: 'Play Now!',
    githubUrl: 'https://github.com/rickyeh/minesweeper',
    thumbnail: '/img/minesweeperThumb.jpg',
    aboutImage: '/img/minesweeper_about.png',
  },
  {
    slug: 'drivewayshare',
    title: 'DrivewayShare',
    tagline: 'Find or rent out parking spots around your city.',
    description:
      'Drivewayshare is a proof of concept for an AirBnB for parking spots. Parking in a city can be tough, and at the same time there are residents with unused parking spaces — so why not match the two? I joined the team as a front-end developer and redesigned and enhanced many aspects of the site including the main search and results pages.',
    techStack: ['AngularJS', 'Bootstrap', 'NodeJS', 'Express', 'Knex', 'Bookshelf', 'MySQL', 'Heroku'],
    liveUrl: 'http://drivewayshareapp.herokuapp.com',
    liveLabel: 'Try Now',
    githubUrl: 'https://github.com/teamwolverine/drivewayshare',
    thumbnail: '/img/drivewayshareThumb.jpg',
    aboutImage: '/img/drivewayshare_about.jpg',
  },
  {
    slug: 'tictactoe',
    title: 'Tic Tac Toe',
    tagline: 'Classic turn-based game with an updated look.',
    description:
      'A remake of the classic game tic tac toe. I created this for practice and to build one of my first grid-based games. I learned tools like jQuery UI and used SVGs to create the game elements.',
    techStack: ['jQuery', 'jQuery UI', 'JavaScript'],
    liveUrl: 'http://rickyeh.com/tictactoe',
    liveLabel: 'Play Now!',
    githubUrl: 'https://github.com/rickyeh/tictactoe',
    thumbnail: '/img/tictactoeThumb.jpg',
    aboutImage: '/img/tictactoe_about.png',
  },
  {
    slug: 'hangman',
    title: 'Hangman',
    tagline: 'Classic word guessing game built in the browser.',
    description:
      'A browser-based implementation of the classic Hangman word guessing game. Guess the letters of the hidden word before you run out of chances!',
    techStack: ['JavaScript', 'HTML5', 'CSS3'],
    liveUrl: 'http://rickyeh.com/hangman',
    liveLabel: 'Play Now!',
    githubUrl: '',
    thumbnail: '/img/hangmanThumb.png',
    aboutImage: '/img/hangmanThumb.png',
  },
  {
    slug: 'cad',
    title: 'CAD',
    tagline: 'Browser-based 3D CAD tool built with WebGL.',
    description:
      'A browser-based Computer-Aided Design (CAD) tool built with WebGL. Create and manipulate 3D objects directly in your browser without any plugins.',
    techStack: ['WebGL', 'JavaScript', 'HTML5'],
    liveUrl: 'http://rickyeh.com/webgl/cad/',
    liveLabel: 'Try it out',
    githubUrl: '',
    thumbnail: '/img/cadThumb.png',
    aboutImage: '/img/cadThumb.png',
  },
  {
    slug: 'roulette',
    title: 'Roulette',
    tagline: 'Browser-based roulette card game.',
    description: 'A browser-based roulette card game. Place your bets and see if luck is on your side!',
    techStack: ['JavaScript', 'HTML5', 'CSS3'],
    liveUrl: 'http://rickyeh.com/roulette',
    liveLabel: 'Play Now!',
    githubUrl: '',
    thumbnail: '/img/rouletteThumb.png',
    aboutImage: '/img/rouletteThumb.png',
  },
]

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}
