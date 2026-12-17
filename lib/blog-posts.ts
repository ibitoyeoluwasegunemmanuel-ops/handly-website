export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  datePublished: string;
  author: string;
  sections: { heading: string; paragraphs: string[] }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'why-handly-is-building-a-connected-services-and-local-commerce-marketplace',
    title: 'Why HANDLY Is Building a Connected Services and Local-Commerce Marketplace',
    excerpt: 'Founder Ibitoye Oluwasegun Emmanuel explains the thinking behind HANDLY’s current marketplace focus and its longer-term ecosystem direction.',
    category: 'Founder’s Note',
    datePublished: '2026-12-17',
    author: 'Ibitoye Oluwasegun Emmanuel',
    sections: [
      { heading: 'A practical problem worth solving', paragraphs: [
        'My professional journey has taken me through Urban and Regional Planning, customer-facing banking operations and digital product development. Each area has a different focus, but all require people to navigate systems, make decisions and get things done.',
        'I have worked in transaction and teller operations and have also spent time shaping digital products, writing requirements and coordinating development work. Those experiences have influenced the way I think about building technology: it has to make sense in the real world, not only in a presentation.'
      ]},
      { heading: 'Why HANDLY starts with services and businesses', paragraphs: [
        'HANDLY is being built around a simple starting point. People need to find service providers. They also need to discover local businesses and the products those businesses sell. Today, those two marketplace experiences are the centre of the live product.',
        'A customer should be able to explore service providers around a selected location, review the information available and decide who to contact. A business should be able to create a presence, explain what it offers and list products so customers can find them.'
      ]},
      { heading: 'Discovery needs trust and clear transaction terms', paragraphs: [
        'A marketplace is not only a directory. Customers need useful information to compare options, while providers and businesses need a fair way to present their work. Nearby discovery, clear listings and escrow-supported payment flows for eligible transactions are important parts of the HANDLY experience.',
        'Payment protection must never be described as a magic guarantee. People should review the transaction amount, release conditions, fees and dispute terms shown in the app before committing.'
      ]},
      { heading: 'The wider ecosystem will come in stages', paragraphs: [
        'The long-term HANDLY vision includes mobility through HANDLY Ride, delivery through HANDLY Logistics, residential rental discovery through HANDLY Housing and everyday payment services through HANDLY Pay. These are planned modules, not services being represented as live today.',
        'I believe the right way to build a broad platform is to make the current services useful, strengthen the foundation and introduce each new module when its product, operational, partner and regulatory requirements are ready.'
      ]},
      { heading: 'Build honestly, then keep improving', paragraphs: [
        'HANDLY is a work in progress. I want the public story to be clear about what people can use now and what is still being built. That is how customers, businesses, potential partners and future team members can understand the product and decide whether they want to be part of it.',
        'The ambition is broad, but the execution starts with practical value: helping people find service providers, helping businesses get discovered and making local commerce easier to navigate.'
      ]}
    ]
  },
  {
    slug: 'how-to-find-a-service-provider-near-you-in-nigeria',
    title: 'How to Find a Service Provider Near You in Nigeria',
    excerpt: 'A practical checklist for comparing service providers, discussing a job clearly and agreeing payment terms before work begins.',
    category: 'Guides',
    datePublished: '2026-12-17',
    author: 'HANDLY Editorial',
    sections: [
      { heading: 'Start with a clear description of the job', paragraphs: [
        'Before contacting a provider, write down what needs to be done, where the work will happen, when you need it and any important constraints. Photos can help explain repairs, installations or other work where the condition of an item or space matters.',
        'A clear request makes it easier for providers to understand the job and give a useful response.'
      ]},
      { heading: 'Compare more than the headline price', paragraphs: [
        'Look at the provider’s stated skills, experience, service area and profile information. Where ratings, reviews or verification details are displayed, read what they actually say and check whether they relate to the service you need.',
        'Ask whether materials, transport, call-out fees or additional labour are included. A low initial quote may not cover the full job.'
      ]},
      { heading: 'Agree the scope before work starts', paragraphs: [
        'Confirm the exact work, price or quotation method, expected completion time, what counts as completion and how changes will be handled. Keep important agreements in the platform’s available communication or transaction record where possible.',
        'Do not share unnecessary personal or financial information. Be cautious about requests to move payments outside the agreed process.'
      ]},
      { heading: 'Understand payment protection', paragraphs: [
        'Where an escrow-supported option is available, read the terms that explain how funds are held, when they may be released and what to do if there is a disagreement. Escrow does not remove the need to inspect the work and understand the rules.',
        'Keep receipts and evidence of agreed changes. Contact the platform’s support channel where the transaction requires assistance.'
      ]}
    ]
  },
  {
    slug: 'how-local-businesses-can-get-discovered-and-list-products-online',
    title: 'How Local Businesses Can Get Discovered and List Products Online',
    excerpt: 'A practical guide for Nigerian shops, vendors and service businesses preparing clear online listings for nearby customers.',
    category: 'For Businesses',
    datePublished: '2026-12-17',
    author: 'HANDLY Editorial',
    sections: [
      { heading: 'Make the business profile understandable', paragraphs: [
        'A useful business profile should tell visitors the business name, what it sells or does, where it operates and how customers can make an enquiry. Use a concise description that explains the real offer rather than relying only on slogans.',
        'Choose the most relevant business category and keep contact, opening-hour and location information accurate wherever those fields are supported.'
      ]},
      { heading: 'Create product listings that answer customer questions', paragraphs: [
        'Use clear photos taken from useful angles. Write a specific product title, explain the condition and important features, and show a current price where the platform asks for one. State sizes, colours, quantities or variations when they matter.',
        'Do not use photos or descriptions that misrepresent the item. Update a listing when the product is no longer available or its price changes.'
      ]},
      { heading: 'Help nearby customers find you', paragraphs: [
        'Use accurate location details and service areas. Customers often search by what they need and where they are, so relevant categories and honest location information can make a listing easier to understand.',
        'Respond to enquiries clearly. Confirm availability, delivery or collection arrangements, payment terms and any return or after-sales conditions before accepting an order.'
      ]},
      { heading: 'Build trust through consistent information', paragraphs: [
        'Keep your business details consistent across your website, marketplace profiles and other public channels. Explain any conditions that affect a purchase before the customer commits.',
        'HANDLY’s business marketplace is designed to help local businesses present services and list products for customers to discover. Listing availability and transaction options depend on the features enabled in the app.'
      ]}
    ]
  }
];
