'use client';

import { motion } from 'framer-motion';

const AboutCard = ({ icon, title, description, color }: any) => {
  const colorClasses = {
    yellow: 'bg-yellow-100 text-yellow-600',
    green: 'bg-green-100 text-green-600',
    pink: 'bg-pink-100 text-pink-600',
    cyan: 'bg-cyan-100 text-cyan-600',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-center"
    >
      <div className={`${colorClasses[color as keyof typeof colorClasses]} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
        <span className="text-3xl">{icon}</span>
      </div>
      <h3 className="text-xl font-bold mb-3 text-gray-900">{title}</h3>
      <p className="text-gray-600 text-justify">{description}</p>
    </motion.div>
  );
};

const About = () => {
  const cards = [
    {
      icon: '📊',
      title: 'इतिहास और उत्पत्ति',
      description:
        'वैश्य समाज का इतिहास प्राचीन वैदिक काल से जुड़ा हुआ है। \'वैश्य\' शब्द की उत्पत्ति वैदिक शब्द \'विश्\' से हुई है, जिसका अर्थ \'प्रजा\' या \'बसना\' होता है। पारंपरिक मान्यताओं के अनुसार, वैश्यों की उत्पत्ति ब्रह्मा के उदर (पेट) से हुई मानी जाती है। ऐतिहासिक रूप से, इस समुदाय में मुख्य रूप से किसान, पशुपालक और व्यापारी शामिल रहे हैं, जो समाज की आर्थिक व्यवस्था का एक महत्वपूर्ण स्तंभ थे। कुछ संदर्भों में इस समुदाय का संबंध सिंधु घाटी की सभ्यता के व्यापारिक कार्यों से भी जोड़ा जाता है।',
      color: 'yellow',
    },
    {
      icon: '🏛️',
      title: 'धार्मिक और सांस्कृतिक पहचान',
      description:
        'वैश्य समाज के लोग मुख्य रूप से सनातन हिंदू धर्म की परंपराओं का पालन करते हैं और उन्हें अक्सर "लक्ष्मी पुत्र" कहा जाता है। इस समुदाय के लिए धन की देवी माँ लक्ष्मी और भगवान विष्णु प्रमुख पूज्य माने जाते हैं। उनकी सांस्कृतिक पहचान में शाकाहार, अहिंसा, परिश्रम और दानशीलता जैसे मूल्य गहराई से समाहित हैं। समाज सुधारक और समाजवाद के प्रणेता महाराजा अग्रसेन को वैश्य समुदाय में एक प्रतिष्ठित व्यक्ति के रूप में सम्मान दिया जाता है।',
      color: 'green',
    },
    {
      icon: '👥',
      title: 'समाज और संगठन',
      description:
        'वैश्य समाज, जिसमें कई उप-जातियाँ शामिल हैं, अपने सदस्यों को एकजुट करने के लिए विभिन्न राष्ट्रीय और अंतर्राष्ट्रीय संगठनों के माध्यम से सक्रिय है। "अंतर्राष्ट्रीय वैश्य फेडरेशन" और "अखिल भारतीय वैश्य महासभा" जैसे संगठन सामाजिक और राजनीतिक स्तर पर समुदाय को सशक्त बनाने और उनके हितों के लिए काम करते हैं। इन संगठनों का मुख्य उद्देश्य समाज के विभिन्न घटकों को एक मंच पर लाना, सामाजिक एकता को बढ़ावा देना और आपसी सहयोग स्थापित करना है।',
      color: 'pink',
    },
    {
      icon: '🌍',
      title: 'समाज का भौगोलिक विस्तार',
      description:
        'वैश्य समुदाय भारत के लगभग सभी राज्यों में फैला हुआ है और किसी एक भौगोलिक क्षेत्र तक सीमित नहीं है। विशेष रूप से, उत्तर प्रदेश, बिहार, मध्य प्रदेश, राजस्थान और गुजरात जैसे राज्यों में उनकी महत्वपूर्ण उपस्थिति है। आधुनिक समय में, यह समुदाय विश्व स्तर पर भी फैला है, और अंतर्राष्ट्रीय वैश्य फेडरेशन की शाखाएँ हांगकांग, दुबई, नेपाल, थाईलैंड और संयुक्त राज्य अमेरिका जैसे देशों में भी मौजूद हैं, जो उनके वैश्विक विस्तार को दर्शाती हैं।',
      color: 'cyan',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-2">
            हमारे <span className="text-blue-600">बारे में</span>
          </h2>
          <p className="text-gray-600">भारतीय वैश्य समाज नागपुर का परिचय</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card, index) => (
            <AboutCard
              key={index}
              icon={card.icon}
              title={card.title}
              description={card.description}
              color={card.color}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

