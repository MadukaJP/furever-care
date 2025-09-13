import {
  Heart,
  Users,
  Shield,
  Award,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import MapEmbed from "../common/MapEmbed";


const AboutUs = () => {
  const teamMembers = [
    {
      name: "Dr. Emily Rodriguez",
      role: "Chief Veterinarian",
      experience: "15+ years",
      specialty: "Small Animal Medicine",
      image: "1.jpg",
      email: "emily.rodriguez@furevercare.com",
    },
    {
      name: "Michael Chen",
      role: "Lead Developer",
      experience: "10+ years",
      specialty: "Pet Health Technology",
      image: "2.jpeg",
      email: "michael.chen@furevercare.com",
    },
    {
      name: "Sarah Thompson",
      role: "Pet Care Specialist",
      experience: "8+ years",
      specialty: "Animal Behavior",
      image: "3.jpg",
      email: "sarah.thompson@furevercare.com",
    },
    {
      name: "Dr. James Wilson",
      role: "Emergency Vet Consultant",
      experience: "12+ years",
      specialty: "Emergency Medicine",
      image: "4.jpg",
      email: "james.wilson@furevercare.com",
    },
  ];

  const values = [
    {
      icon: Heart,
      title: "Compassionate Care",
      description:
        "We believe every pet deserves the best possible care and attention from loving professionals.",
    },
    {
      icon: Shield,
      title: "Trust & Safety",
      description:
        "Your pet's safety and well-being is our top priority in everything we do.",
    },
    {
      icon: Users,
      title: "Community Focus",
      description:
        "Building a supportive community of pet owners, veterinarians, and animal lovers.",
    },
    {
      icon: Award,
      title: "Excellence",
      description:
        "Committed to providing the highest quality services and resources for pet care.",
    },
  ];

  const stats = [
    { number: "50,000+", label: "Happy Pet Owners" },
    { number: "1,200+", label: "Partner Veterinarians" },
    { number: "25,000+", label: "Pets Helped" },
    { number: "99.9%", label: "Uptime Reliability" },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center">
          <div className=" flex items-center justify-center mx-auto mb-6">
            <img
              src="/logo.png"
              alt="logo"
              className="size-24  rounded-full "
            />
          </div>
          <h1 className="text-5xl font-bold  mb-6">
            About FurEver Care
          </h1>
          <p className="text-xl  max-w-3xl mx-auto leading-relaxed">
            We're passionate about connecting pet owners with the best care,
            resources, and community to ensure every pet lives a healthy, happy
            life. Founded by pet lovers, for pet lovers.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center bg-surface rounded-lg shadow-md p-6"
            >
              <div className="text-3xl font-bold  mb-2">
                {stat.number}
              </div>
              <div className="text-sm ">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-surface rounded-lg h-96 overflow-hidden">
            <img
              src="/images/pets/rabbit.jpg"
              alt="dog"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="bg-surface rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-4">Our Story</h2>
            <div className="space-y-4">
              <p className="">
                Founded in 2020 by a team of veterinarians and technology
                enthusiasts, FurEver Care was born from a simple idea: pet care
                shouldn't be complicated.
              </p>
              <p className="">
                After witnessing the challenges pet owners faced in managing
                their pets' health records, finding reliable care, and accessing
                quality products, we set out to create a solution that puts pets
                and their families first.
              </p>
              <p className="">
                Today, we're proud to serve thousands of pet families across the
                country, connecting them with the resources and care they need.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-surface rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-center mb-4">
            Our Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div key={index} className="text-center space-y-3">
                  <div className="w-16 h-16 bg-sage-500 rounded-full flex items-center justify-center mx-auto">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold ">{value.title}</h3>
                  <p className="text-sm ">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-surface rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-center mb-4">
            Meet Our Team
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="text-center space-y-4 border border-gray-200 rounded-lg overflow-hidden"
              >
                <div className="aspect-square bg-gray-100 rounded-t-lg flex items-center justify-center">
                  <div className="relative w-full h-full">
                    <img
                      src={`/images/members/${member.image}`}
                      alt={member.name}
                      className="w-auto h-full absolute top-0 left-1/2 -translate-x-1/2 object-cover"
                    />
                  </div>
                </div>
                <div className="p-4 pt-0">
                  <h3 className="font-semibold ">{member.name}</h3>
                  <p className="text-sage-300 font-medium">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <h4 className="font-semibold text-xl">Find us here</h4>
          <div className="rounded-md mt-4 overflow-hidden">
            <MapEmbed />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-surface rounded-lg shadow-md p-6 text-center">
            <div className="w-16 h-16 bg-sage-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-semibold  mb-2">Call Us</h3>
            <p className="">(555) 123-PETS</p>
            <p className="text-sm  mt-1">Mon-Fri 8AM-6PM</p>
          </div>

          <div className="bg-surface rounded-lg shadow-md p-6 text-center">
            <div className="w-16 h-16 bg-sage-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-semibold  mb-2">Email Us</h3>
            <p className="">support@furevercare.com</p>
            <p className="text-sm  mt-1">24/7 Response</p>
          </div>

          <div className="bg-surface rounded-lg shadow-md p-6 text-center">
            <div className="w-16 h-16 bg-sage-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-semibold  mb-2">Visit Us</h3>
            <p className="">123 Pet Care Ave</p>
            <p className="text-sm  mt-1">City, State 12345</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
