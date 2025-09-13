import React, { useState } from "react";
import {
  Utensils,
  Scissors,
  Heart,
  GraduationCap,
  Play,
  Volume2,
  FileText,
  Clock,
  Dog,
  Cat,
  ToiletIcon,
  Info,
} from "lucide-react";

const PetCare = () => {
  const [activeTab, setActiveTab] = useState("feeding");

  const feedingGuides = [
    {
      category: "Puppy (2-12 months)",
      meals: "3-4 times daily",
      amount: "1/2 to 2 cups",
      notes: "High-protein puppy formula",
    },
    {
      category: "Adult Dog (1-7 years)",
      meals: "2 times daily",
      amount: "1 to 3 cups",
      notes: "Based on weight and activity level",
    },
    {
      category: "Senior Dog (7+ years)",
      meals: "2 times daily",
      amount: "1 to 2.5 cups",
      notes: "Senior formula with joint support",
    },
    {
      category: "Kitten (2-12 months)",
      meals: "3-4 times daily",
      amount: "1/4 to 1 cup",
      notes: "Kitten formula for growth",
    },
    {
      category: "Adult Cat (1-7 years)",
      meals: "2 times daily",
      amount: "1/2 to 1 cup",
      notes: "Maintenance formula",
    },
  ];

  const groomingVideos = [
    {
      title: "Brushing Techniques for Long-Haired Dogs",
      description:
        "Learn proper brushing techniques to prevent matting and keep your pet's coat healthy.",
      url: "https://youtube.com/embed/vWGfOuHZbDU?si=qIumMQyDgvTVdtmT",
    },
    {
      title: "How to Bathe Your Cat Safely",
      description:
        "Step-by-step guide to bathing cats with minimal stress for both you and your pet.",
      url: "https://youtube.com/embed/ORtlZG_RU1s?si=N1ecZTw7jfF3pLZu",
    },
    {
      title: "Nail Trimming Made Easy",
      description:
        "Professional techniques for safe and stress-free nail trimming at home.",
      url: "https://youtube.com/embed/VnJafu_NMoQ?si=Q_yBO16FTcO9Wk4Q",
    },
    {
      title: "Dental Care for Pets",
      description:
        "Essential dental hygiene practices to keep your pet's teeth and gums healthy.",
      url: "https://www.youtube.com/embed/VBHsYhQTHWQ?si=HKA7VI96fwdZTpOn",
    },
  ];

  const healthTips = [
    {
      id: 1,
      type: "video",
      title: "Oral Care for Pets",
      description:
        "Learn brushing and dental hygiene techniques to keep your pet’s teeth healthy.",
      mediaUrl: "https://www.youtube.com/embed/abcd12345XY",
      duration: "4:30",
    },
    {
      id: 2,
      type: "audio",
      title: "Managing Pet Weight",
      description:
        "Vet-approved tips for maintaining your pet’s healthy weight.",
      mediaUrl: "/audio/pet-weight-tips.mp3",
      duration: "3:15",
    },
    {
      id: 3,
      type: "article",
      title: "Common Pet Health Conditions",
      description:
        "A quick guide to common issues like fleas, ticks, and digestive problems.",
      link: "/articles/common-conditions",
    },
  ];

  const oralCareTips = [
    {
      title: "Brushing Techniques",
      description: "Learn proper brushing techniques for dogs & cats.",
      mediaUrl: "https://youtube.com/embed/vWGfOuHZbDU?si=qIumMQyDgvTVdtmT",
      duration: "4:20",
    },
  ];

  const weightTips = [
    {
      title: "Maintaining a Healthy Weight",
      description: "Vet-approved advice on pet diets and exercise.",
      mediaUrl: "/audio/weight-tips.mp3",
      duration: "3:15",
    },
  ];

  const conditionTips = [
    {
      title: "Fleas & Ticks",
      description: "How to spot and treat flea or tick infestations.",
      link: "/articles/fleas-and-ticks",
    },
    {
      title: "Digestive Issues",
      description: "What to do when your pet has tummy troubles.",
      link: "/articles/digestive-issues",
    },
  ];

  const trainingTips = [
    {
      title: "Basic Commands Training",
      type: "Audio + Text",
      level: "Beginner",
      description:
        "Master sit, stay, come, and down commands with positive reinforcement techniques.",
      duration: "20 minutes",
    },
    {
      title: "House Training Fundamentals",
      type: "Audio + Text",
      level: "Beginner",
      description:
        "Effective strategies for house training puppies and adult dogs.",
      duration: "15 minutes",
    },
    {
      title: "Leash Training Techniques",
      type: "Audio + Text",
      level: "Intermediate",
      description:
        "Teach your dog to walk properly on a leash without pulling.",
      duration: "18 minutes",
    },
    {
      title: "Socializing Your Pet",
      type: "Audio + Text",
      level: "All Levels",
      description:
        "Safe and effective socialization techniques for pets of all ages.",
      duration: "25 minutes",
    },
  ];

  return (
    <div className="container mx-auto lg:px-4 py-8 overflow-x-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold  mb-4">
            Pet Care Center
          </h1>
          <p className=" text-lg">
            Everything you need to keep your pet healthy and happy
          </p>
        </div>

        <div className="w-full ">
          <div className="flex lg:grid lg:grid-cols-4 p-1  max-lg:overflow-x-scroll lg:bg-surface lg:rounded max-lg:border-b border-sage-500 mb-8">
            <button
              className={`flex items-center justify-center lg:rounded space-x-2 px-4 py-2 ${
                activeTab === "feeding"
                  ? "lg:bg-foreground max-lg:border-b-2 border-sage-500 text-sage-500"
                  : ""
              }`}
              onClick={() => setActiveTab("feeding")}
            >
              <Utensils className="w-4 h-4" />
              <span>Feeding</span>
            </button>
            <button
              className={`flex items-center justify-center lg:rounded space-x-2 px-4 py-2 ${
                activeTab === "grooming"
                  ? "lg:bg-foreground max-lg:border-b-2 border-sage-500 text-sage-500"
                  : ""
              }`}
              onClick={() => setActiveTab("grooming")}
            >
              <Scissors className="w-4 h-4" />
              <span>Grooming</span>
            </button>
            <button
              className={`flex items-center justify-center lg:rounded space-x-2 px-4 py-2 ${
                activeTab === "health"
                  ? "lg:bg-foreground max-lg:border-b-2 border-sage-500 text-sage-500"
                  : ""
              }`}
              onClick={() => setActiveTab("health")}
            >
              <Heart className="w-4 h-4" />
              <span>Health</span>
            </button>
            <button
              className={`flex items-center justify-center lg:rounded space-x-2 px-4 py-2 ${
                activeTab === "training"
                  ? "lg:bg-foreground max-lg:border-b-2 border-sage-500 text-sage-500"
                  : ""
              }`}
              onClick={() => setActiveTab("training")}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Training</span>
            </button>
          </div>
          {activeTab === "feeding" && (
            <div className="space-y-6">
              <div className="bg-surface rounded-lg shadow-md p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Utensils className="w-5 h-5 " />
                  <h2 className="text-xl font-semibold">Feeding Guidelines</h2>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {feedingGuides.map((guide, index) => (
                    <div
                      key={index}
                      className="p-4 border border-gray-200 rounded-lg  transition-all"
                    >
                      <h3 className="font-semibold  mb-3 flex items-center gap-3">
                        <Info className="size-4 stroke-gray-900" />{" "}
                        {guide.category}
                      </h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="">Frequency:</span>
                          <span className="font-medium">{guide.meals}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="">Amount:</span>
                          <span className="font-medium">{guide.amount}</span>
                        </div>
                        <div className="mt-3">
                          <p className=" italic">{guide.notes}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          {activeTab === "grooming" && (
            <div className="space-y-6">
              <div className="bg-surface rounded-lg shadow-md p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Scissors className="w-5 h-5" />
                  <h2 className="text-xl font-semibold">
                    Grooming Video Library
                  </h2>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  {groomingVideos.map((video, index) => (
                    <div
                      key={index}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all"
                    >
                      <div className="">
                        <div className="mb-4">
                          <iframe
                            width="100%"
                            height="240"
                            src={video.url}
                            title={video.title}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; "
                            allowFullScreen
                            referrerPolicy="strict-origin-when-cross-origin"
                          ></iframe>
                        </div>

                        <div className="flex-1">
                          <h3 className="font-semibold  mb-2">
                            {video.title}
                          </h3>
                          <p className="text-sm  mb-3">
                            {video.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "health" && (
            <div className="space-y-12">
              <section>
                <div className=" flex items-center gap-2">
                  <h2 className="text-2xl font-bold ">
                    Oral Care
                  </h2>
                </div>
                <p className="text-sm  mb-6">
                  Keep your pet’s teeth and gums healthy with these tips.
                </p>

                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {oralCareTips.map((tip, index) => (
                    <div
                      key={index}
                      className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-all"
                    >
                      <h3 className="font-semibold  mb-2">
                        {tip.title}
                      </h3>
                      <p className="text-sm  mb-3">
                        {tip.description}
                      </p>
                      <iframe
                        width="100%"
                        height="200"
                        src={tip.mediaUrl}
                        title={tip.title}
                        className="rounded-lg mb-3"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                      <span className="text-xs ">
                        {tip.duration}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-bold ">
                    Weight Management
                  </h2>
                </div>
                <p className="text-sm  mb-6">
                  Help your pets stay fit and avoid obesity-related issues.
                </p>

                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {weightTips.map((tip, index) => (
                    <div
                      key={index}
                      className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-all"
                    >
                      <h3 className="font-semibold  mb-2">
                        {tip.title}
                      </h3>
                      <p className="text-sm  mb-3">
                        {tip.description}
                      </p>
                      <audio controls className="w-full rounded-md mb-3">
                        <source src={tip.mediaUrl} type="audio/mpeg" />
                        Your browser does not support the audio element.
                      </audio>
                      <span className="text-xs ">
                        {tip.duration}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-bold ">
                    Common Conditions
                  </h2>
                </div>
                <p className="text-sm  mb-6">
                  Learn how to spot, prevent, and treat common health issues.
                </p>

                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {conditionTips.map((tip, index) => (
                    <div
                      key={index}
                      className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-all"
                    >
                      <h3 className="font-semibold  mb-2">
                        {tip.title}
                      </h3>
                      <p className="text-sm  mb-3">
                        {tip.description}
                      </p>
                      <a
                        href={tip.link}
                        className="text-sage-600 font-medium hover:underline"
                      >
                        Read more 
                      </a>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}
          {activeTab === "training" && (
            <div className="space-y-6">
              <div className="bg-surface rounded-lg shadow-md p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <GraduationCap className="w-5 h-5 " />
                  <h2 className="text-xl font-semibold">Training Guides</h2>
                </div>
                <div className="grid gap-4">
                  {trainingTips.map((tip, index) => (
                    <div
                      key={index}
                      className="p-4 border border-gray-200 rounded-lg transition-all"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold ">
                          {tip.title}
                        </h3>
                        <span
                          className={`inline-block text-xs px-2 py-1 rounded-md ${
                            tip.level === "Beginner"
                              ? "bg-surface-1 "
                              : tip.level === "Intermediate"
                              ? "border border-gray-300 "
                              : "bg-surface-1 "
                          }`}
                        >
                          {tip.level}
                        </span>
                      </div>
                      <p className=" mb-3">{tip.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm ">
                          <span>{tip.type}</span>
                          <span>•</span>
                          <span>{tip.duration}</span>
                        </div>
                        <button className="px-3 py-1 border border-gray-300 rounded-md   hover:text-white">
                          <Volume2 className="w-4 h-4 mr-2 inline" />
                          Start Training
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PetCare;
