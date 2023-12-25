import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  git,
  figma,
  valk,
  merlin,
  odysea,
  nodejs,
  styled,
  web3,
  odyseaPage,
  merlinPage,
  vdealPage,
} from '../assets';

export const navLinks = [
  {
    id: 'about',
    title: 'About',
  },
  {
    id: 'work',
    title: 'Work',
  },
  {
    id: 'contact',
    title: 'Contact',
  },
];

const services = [
  {
    title: 'Front End Developer',
    icon: web,
  },
  {
    title: 'User Interface Specialist',
    icon: mobile,
  },
  {
    title: 'Client-Side Developer',
    icon: backend,
  },
  {
    title: 'User Interface Specialist',
    icon: creator,
  },
];

const technologies = [
  {
    name: 'HTML 5',
    icon: html,
  },
  {
    name: 'CSS 3',
    icon: css,
  },
  {
    name: 'JavaScript',
    icon: javascript,
  },
  {
    name: 'TypeScript',
    icon: typescript,
  },
  {
    name: 'React JS',
    icon: reactjs,
  },
  {
    name: 'Redux Toolkit',
    icon: redux,
  },
  {
    name: 'Tailwind CSS',
    icon: tailwind,
  },
  {
    name: 'Node JS',
    icon: nodejs,
  },
  {
    name: 'Web 3',
    icon: web3,
  },
  {
    name: 'Styled JS',
    icon: styled,
  },

  {
    name: 'git',
    icon: git,
  },
  {
    name: 'figma',
    icon: figma,
  },
];

const experiences = [
  {
    title: 'React.js Developer',
    company_name: 'Valk',
    icon: valk,
    iconBg: '#383E56',
    date: 'Jan 2021 - Jan 2022',
    points: [
      'Building and maintaining web applications using React.js and Redux and other related technologies ',
      'Collaborating with cross-functional teams, including designers, product managers, and fellow developers, to deliver high-quality products.',
      'Implementing responsive design principles and ensuring cross-browser compatibility.',
      'Participating in code reviews and offering constructive feedback to enhance team collaboration.',
      'Utilizing modern development tools and best practices for efficient and scalable code.',
      'Integrating RESTful APIs and handling data to create dynamic user interfaces.',
      'Optimizing web performance and addressing security considerations.',
      'Debugging and troubleshooting issues to ensure smooth user experiences.',
      'Staying updated on the latest front-end technologies and industry trends.',
    ],
  },
  {
    title: 'Front End Developer',
    company_name: 'Merlin',
    icon: merlin,
    iconBg: '#E6DEDD',
    date: 'Jan 2022 - Present',
    points: [
      'Building and maintaining web applications using React.js and Redux.',
      'Collaborating with cross-functional teams, including designers, product managers, and fellow developers, to deliver high-quality products.',
      'Implementing responsive design principles and ensuring cross-browser compatibility.',
      'Utilizing modern development tools and best practices for efficient and scalable code.',
      'Integrating RESTful APIs and GraphQL for dynamic user interfaces.',
      'Optimizing web performance and addressing security considerations.',
      'Debugging and troubleshooting issues to ensure smooth user experiences.',
      'Staying updated on the latest front-end technologies and industry trends.',
      'Applying TypeScript for static typing and improved code maintainability.',
      'Implementing (FSD) architecture for end-to-end solutions.',
      'Exploring decentralized applications with Web3 and Ethers.js for blockchain integration.',
      'Utilizing Redux Toolkit for state management and enhanced developer experience.',
    ],
  },
  {
    title: 'Front End Developer',
    company_name: 'Odysea',
    icon: odysea,
    iconBg: '#383E56',
    date: 'June 2023 - Present',
    points: [
      'Architecting and developing responsive web applications with React.js and Redux.',
      'Collaborating seamlessly within cross-functional teams, aligning with designers, product managers, and developers for project excellence.',
      'Ensuring optimal user experiences through the implementation of responsive design principles and cross-browser compatibility.',
      'Contributing to a culture of code excellence through active participation in code reviews and constructive feedback.',
      'Leveraging the latest development tools and adhering to best practices for crafting efficient and scalable code.',
      'Integrating RESTful APIs and GraphQL to seamlessly manage and present dynamic data within user interfaces.',
      'Prioritizing web performance optimization and addressing security considerations for robust applications.',
      'Diligently debugging and troubleshooting to guarantee a smooth and error-free user experience.',
      'Applying TypeScript to enhance code maintainability and ensure a reliable codebase.',
      'Implementing (FSD) architecture to deliver comprehensive end-to-end solutions.',
      'Exploring innovative possibilities, including decentralized applications with Web3 and Ethers.js for blockchain integration.',
    ],
  },
];

const projects = [
  {
    name: 'V-Deal',
    description:
      'V-Deal is a platform for seamless issuance and trading of unlisted real and infrastructure assets. We are building a global network of asset managers, brokers and financial institutions.',
    tags: [
      {
        name: 'react',
        color: 'blue-text-gradient',
      },
      {
        name: 'redux',
        color: 'green-text-gradient',
      },
      {
        name: 'styled-components',
        color: 'pink-text-gradient',
      },
    ],
    image: vdealPage,
    source_code_link: 'https://valkpro.dealroom-app.com',
  },
  {
    name: 'Merlin',
    description: `Merlin provides with unique on-chain portfolio analytics to level up your DeFi game.
Profitable trading, investing & DeFi decisions start with Merlin, VALK’s Smart DeFi Portfolio Tracker.`,
    tags: [
      {
        name: 'react',
        color: 'blue-text-gradient',
      },
      {
        name: 'web3',
        color: 'green-text-gradient',
      },
      {
        name: 'ethers',
        color: 'pink-text-gradient',
      },
    ],
    image: merlinPage,
    source_code_link: 'https://mymerlin.io/website/',
  },
  {
    name: 'Odysea',
    description:
      'Odysea introduces a user-friendly, on-chain asset management solution designed to provide seamless access to digital assets and DeFi through a unified and intuitive application.',
    tags: [
      {
        name: 'react',
        color: 'pink-text-gradient',
      },
      {
        name: 'web3',
        color: 'blue-text-gradient',
      },
      {
        name: 'ethers',
        color: 'green-text-gradient',
      },
    ],
    image: odyseaPage,
    source_code_link: 'https://odysea.finance/',
  },
];

export { services, technologies, experiences, projects };
