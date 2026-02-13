import type { Handler } from "@netlify/functions";

const handler: Handler = async () => {
  const photos = [
    {
      id: "1",
      url: "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d",
      width: 1200,
      height: 800,
      description: "תמונה ראשונה",
      creationTime: "2010-05-12",
    },
    {
      id: "2",
      url: "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
      width: 1200,
      height: 900,
      description: "תמונה שנייה",
      creationTime: "2012-08-20",
    },
    {
      id: "1",
      url: "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d",
      width: 1200,
      height: 800,
      description: "תמונה ראשונה",
      creationTime: "2010-05-12",
    },
    {
      id: "2",
      url: "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
      width: 1200,
      height: 900,
      description: "תמונה שנייה",
      creationTime: "2012-08-20",
    },
    {
      id: "1",
      url: "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d",
      width: 1200,
      height: 800,
      description: "תמונה ראשונה",
      creationTime: "2010-05-12",
    },
    {
      id: "2",
      url: "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
      width: 1200,
      height: 900,
      description: "תמונה שנייה",
      creationTime: "2012-08-20",
    },
  ];

  return {
    statusCode: 200,
    body: JSON.stringify(photos),
  };
};

export { handler };
