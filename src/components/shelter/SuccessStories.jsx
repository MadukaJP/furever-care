import React from "react";
import { Dog, Cat, Rabbit } from "lucide-react";

const SuccessStories = () => {
  const successStories = [
    {
      id: 1,
      petName: "Buddy",
      adoptedDate: "2024-06-15",
      family: "The Johnson Family",
      story:
        "Buddy found his forever home with the Johnsons and now enjoys daily walks in the park and playing with their children.",
    },
    {
      id: 2,
      petName: "Mittens",
      adoptedDate: "2024-05-20",
      family: "Sarah & Mark",
      story:
        "Mittens is now the queen of her castle, enjoying sunny windowsills and cozy evening cuddles with her new family.",
    },
    {
      id: 3,
      petName: "Charlie",
      adoptedDate: "2024-07-01",
      family: "The Davis Family",
      story:
        "Charlie has his own garden space and loves munching on fresh herbs while basking in the sunshine.",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold  mb-4">Success Stories</h1>
          <p className="">
            Celebrating the wonderful adoptions that have changed lives
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {successStories.map((story) => (
            <div
              key={story.id}
              className="bg-surface rounded-lg shadow-md p-6 hover:shadow-lg transition-all"
            >
              <div className="text-center mb-4">
                <div className="aspect-square bg-gray-100 rounded-t-lg flex items-center justify-center text-6xl">
                  <div className="relative w-full h-full">
                    <img
                      src={`/images/pets/adopt${story.id}.jpg`}
                      alt={story.petName}
                      className="w-auto h-full absolute top-0 left-1/2 -translate-x-1/2 object-cover"
                    />
                  </div>
                </div>
                <h3 className="text-xl font-semibold ">{story.petName}</h3>
                <span className="inline-block bg-surface-1  text-xs px-2 py-1 rounded-md mt-2">
                  Adopted {new Date(story.adoptedDate).toLocaleDateString()}
                </span>
              </div>
              <div className="space-y-3">
                <div>
                  <span className="font-medium ">New Family:</span>
                  <span className="ml-2 ">{story.family}</span>
                </div>
                <p className="text-sm  italic">{story.story}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SuccessStories;
