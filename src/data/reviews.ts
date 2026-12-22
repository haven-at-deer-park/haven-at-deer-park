export type ReviewSuite = "Entire Place" | "7-Person Suite" | "12-Person Suite";

export interface AirbnbReview {
  id: number;
  name: string;
  location: string;
  date: string;
  rating: 5;
  suite: ReviewSuite;
  content: string;
  avatar?: string;
}

export const airbnbReviews: AirbnbReview[] = [
  // Entire Place (52 five-star reviews)
  {
    id: 1,
    name: "Carmen",
    location: "Calgary, Canada",
    date: "September 2026",
    rating: 5,
    suite: "Entire Place",
    content: "We had an amazing time at this Airbnb! The host, Lance, was very accommodating. We were there to celebrate our wedding with a large party and it was the perfect amount of space. Lots of things to do on site and really nice place! Plus, we saw so much deer around. Everything was really clean!"
  },
  {
    id: 2,
    name: "Brook",
    location: "Medicine Hat, Canada",
    date: "August 2026",
    rating: 5,
    suite: "Entire Place",
    content: "Even before we got there the hosts were so helpful! Responded almost instantly every time. The property and accommodation was better than we expected! The location was so beautiful and there was more than enough space for our big group. The accommodation had everything we needed and more! It was so fun and a great space for a big group. I'm already excited to book here again! Great hosts and great property."
  },
  {
    id: 3,
    name: "Ryan",
    location: "Whitehorse, Canada",
    date: "August 2026",
    rating: 5,
    suite: "Entire Place",
    content: "This was an ideal spot for our family reunion of 15 people. Every family got their own room and the large common areas (and two kitchens) meant that no one was underfoot. It's some distance from downtown Vernon and shops, but there was lots to do on the property. All in all, a great stay for a large group."
  },
  {
    id: 4,
    name: "Elio",
    location: "Vancouver, Canada",
    date: "September 2026",
    rating: 5,
    suite: "Entire Place",
    content: "Thank you for letting our group stay. This was a great place to fit us all. Hot tub and sauna are a fantastic touch."
  },
  {
    id: 5,
    name: "Scott",
    location: "Lethbridge, Canada",
    date: "August 2026",
    rating: 5,
    suite: "Entire Place",
    content: "Incredible place, clean, loads of amenities and nice and quiet. Hosts were quick to respond and very insightful."
  },
  {
    id: 6,
    name: "Rita",
    location: "Chilliwack, Canada",
    date: "July 2026",
    rating: 5,
    suite: "Entire Place",
    content: "It was a great place for our extended family of 10 adults and 9 kids aged 4 to 16. We enjoyed the activities on and in the property during mornings and evenings. Easy to launch the boat at Pioneer Park and enjoyed the beach in at Kin Park. All in all, a great experience for everyone in the family."
  },
  {
    id: 7,
    name: "Winnie",
    location: "Airbnb Guest",
    date: "July 2026",
    rating: 5,
    suite: "Entire Place",
    content: "Lots of space. A plus that each bedroom has a full bath. Very clean. Washroom and kitchen were well stocked. Nice outdoor space. We felt very comfortable having our kids play and grown ups to hang out. Very responsive host. Would definitely recommend!"
  },
  {
    id: 8,
    name: "Shane",
    location: "Burnaby, Canada",
    date: "August 2026",
    rating: 5,
    suite: "Entire Place",
    content: "Great place to stay when visiting Vernon for a golf trip. Lots of space and a fun media room. The black stone and hot tub were great. Highly recommend"
  },
  {
    id: 9,
    name: "Cody",
    location: "Port Coquitlam, Canada",
    date: "August 2026",
    rating: 5,
    suite: "Entire Place",
    content: "Lance's listing was as described. Remote enough that you feel like you can enjoy yourself without being disrespectful to others while only being a few minutes from the edge of town. Highly recommended for larger groups who need the space."
  },
  {
    id: 10,
    name: "Jason",
    location: "Vancouver, Canada",
    date: "July 2026",
    rating: 5,
    suite: "Entire Place",
    content: "Well-amenitied and unique space that is perfect for a large group. The media/living room has practically any media and entertainment system that you can imagine (from Sega Genesis to Nintendo Wii), and my friends and I thoroughly enjoyed the record collection as the soundtrack for our weekend. We also appreciated that each bedroom has a full bathroom and air conditioning, with a semi-private deck facing the expansive grounds. The pergola with its outdoor tables were the primary staging ground for all our meals, and we appreciated how the neighbours in the building gave us the privacy to enjoy the space with minimal intrusions, even though it faced their entryways too. We felt right at home here, and thoroughly appreciated that we were only 10 minutes from downtown Vernon with all the amenities, but far enough outside town to enjoy the quiet and peaceful surroundings."
  },
  {
    id: 11,
    name: "Matthew",
    location: "Kamloops, Canada",
    date: "June 2026",
    rating: 5,
    suite: "Entire Place",
    content: "Me and my team stayed here for a baseball tournament, and it was perfect. They had tons of activities to do during the day between games and enough beds to have the whole team! The place was spotless when we showed up on Friday. I would definitely recommend staying here if you can!"
  },
  {
    id: 12,
    name: "Jill",
    location: "Airbnb Guest",
    date: "June 2026",
    rating: 5,
    suite: "Entire Place",
    content: "If you're looking for a sign to book with Lance, this is it! The home is beautiful, the property is perfect for games and a large group. We had a fantastic time and can't thank Lance enough for letting us book!"
  },
  {
    id: 13,
    name: "Jesse",
    location: "Calgary, Canada",
    date: "June 2026",
    rating: 5,
    suite: "Entire Place",
    content: "Incredible place. Thanks for having us out and being so responsive. Beautiful location and would recommend it to anyone."
  },
  {
    id: 14,
    name: "Matthew",
    location: "Port Moody, Canada",
    date: "July 2026",
    rating: 5,
    suite: "Entire Place",
    content: "Needed a place to stay on a stag weekend that felt secluded and had plenty of space. Lance's place was perfect. We were more than satisfied with the space and available amenities."
  },
  {
    id: 15,
    name: "David",
    location: "Calgary, Canada",
    date: "May 2026",
    rating: 5,
    suite: "Entire Place",
    content: "Great place for our golf group of 16. Lots to do with retro arcade, hot tub, pickle ball. Would rent this place again in a heart beat. Lance was a great host."
  },
  {
    id: 16,
    name: "Ryan",
    location: "Prince George, Canada",
    date: "May 2026",
    rating: 5,
    suite: "Entire Place",
    content: "amazing property. the gist truly care about ensuring their guest gave a great time, there is so much to do at the property for all ages, truly amazing property"
  },
  {
    id: 17,
    name: "Kyle",
    location: "Abbotsford, Canada",
    date: "June 2026",
    rating: 5,
    suite: "Entire Place",
    content: "Better than the posting!"
  },
  {
    id: 18,
    name: "Malaka",
    location: "Surrey, Canada",
    date: "July 2024",
    rating: 5,
    suite: "Entire Place",
    content: "Fantastic Stay in Vernon! I had an amazing stay at Lance's place in Vernon! The location was perfect, offering stunning views. Lance was incredibly friendly and accommodating. The amenities were top-notch, and I especially appreciated the comfortable beds and well-equipped kitchen/BBQ. I would highly recommend this place to anyone visiting Vernon."
  },
  {
    id: 19,
    name: "Jennifer",
    location: "Calgary, Canada",
    date: "July 2025",
    rating: 5,
    suite: "Entire Place",
    avatar: "/images/jennifer-review.webp",
    content: "Lance's place was the perfect spot to host our families while attending a nearby family reunion. It had the right amount of space where we all had our own place to relax, but so many options/activities to keep our kids busy and entertained. They went above and beyond to make every room welcoming. We all had a wonderful time and would definitely stay again!"
  },
  {
    id: 20,
    name: "Mitch",
    location: "North Vancouver, Canada",
    date: "June 2025",
    rating: 5,
    suite: "Entire Place",
    content: "My group and I had an amazing trip at Lance's property. Spacious, great outdoor areas while being comfortable and clean. He is very responsive when asking questions! We will be staying there again in the future"
  },
  {
    id: 21,
    name: "Katherine",
    location: "Ottawa, Canada",
    date: "July 2025",
    rating: 5,
    suite: "Entire Place",
    avatar: "/images/katherine-review.webp",
    content: "We had a great stay. The place was as pictured, with enough room for our big group, especially thanks to additional, comfortable cots. It was also clean and quiet, both in terms of the serene setting and sound proofing within the house. The beds were very comfortable and there were tons of quality towels. The kitchen was well equipped and it was great to be able to do karaoke and arcade games as well as play pickle ball or corn hole or chill in the hot tub. The host was also very responsive. All around, just fantastic. We would recommend it for large groups."
  },
  {
    id: 22,
    name: "Nikko",
    location: "Airbnb Guest",
    date: "August 2025",
    rating: 5,
    suite: "Entire Place",
    content: "This was a perfect place for our family to get together and have time together. The outdoors were beautiful and lots of space to play games. Great outdoor setting for bbq and eating dinners together. We loved the peaceful setting."
  },
  {
    id: 23,
    name: "Connie",
    location: "Canada",
    date: "September 2024",
    rating: 5,
    suite: "Entire Place",
    content: "Lance is very helpful superb host. They responded super quick and helpful. When we want something refill, it happened right in front of our door. No complaints and we want to come back again."
  },
  {
    id: 24,
    name: "Derek",
    location: "Vancouver, Canada",
    date: "July 2025",
    rating: 5,
    suite: "Entire Place",
    content: "Beautiful place. Perfect for our family reunion. Thank you for hosting. Our family had a wonderful time!"
  },
  {
    id: 25,
    name: "Mj",
    location: "Surrey, Canada",
    date: "August 2024",
    rating: 5,
    suite: "Entire Place",
    content: "Very lovely place. Family friendly. Lots of deer around the property which is a big hit for the young ones and the young at hearts. Good for big groups. Time well spent with family and friends. Will definitely come back. Lance and Billie are very good hosts. Highly recommended."
  },
  {
    id: 26,
    name: "Brandon",
    location: "Kelowna, Canada",
    date: "August 2025",
    rating: 5,
    suite: "Entire Place",
    content: "Had a great stay, house was well equipped with everything we needed and more. Additional space and the pickleball courts were awesome. Would recommend to anyone with a larger group looking for a fun place to stay."
  },
  {
    id: 27,
    name: "Flattin",
    location: "Edmonton, Canada",
    date: "July 2023",
    rating: 5,
    suite: "Entire Place",
    content: "Located at beautiful place. Suitable for large families. Lots of things to do near by. We absolutely loved it. The host is very helpful and has quick response to all needs."
  },
  {
    id: 28,
    name: "Dean",
    location: "Airbnb Guest",
    date: "June 2023",
    rating: 5,
    suite: "Entire Place",
    content: "Lance was a great host quick to respond to our requests and very flexible when we needed to change our booking. We really enjoyed our stay. Thanks Lance."
  },
  {
    id: 29,
    name: "Alex",
    location: "Rossland, Canada",
    date: "April 2026",
    rating: 5,
    suite: "Entire Place",
    content: "Great stay for me and 12 friends. Lots of beds. Outdoor area was fantastic and we played lots of lawn games and pickleball. Great bbq set up as well. All in all a great spot for our group."
  },
  {
    id: 30,
    name: "Ryan",
    location: "Vancouver, Canada",
    date: "September 2025",
    rating: 5,
    suite: "Entire Place",
    content: "Lance was a great host, we had an excellent time and would book with him again in the future!"
  },
  {
    id: 31,
    name: "Ruby",
    location: "Renton, Washington",
    date: "July 2024",
    rating: 5,
    suite: "Entire Place",
    avatar: "/images/ruby-review.webp",
    content: "Lance was a very kind and responsive host. We were a group of four families from age 4 to age 76, and this place offered lots of flexibility for making everyone comfortable. Lots to do in the area: beach water slides, ranch, farm/petting zoo, beach, playgrounds, pickleball/tennis. On site BBQ and picnic are was great. Very dog friendly. AC in the rooms was nice."
  },
  {
    id: 32,
    name: "Handeep",
    location: "Airbnb Guest",
    date: "July 2025",
    rating: 5,
    suite: "Entire Place",
    content: "Had an amazing time. Lots of entertainment. Will definitely come back."
  },
  {
    id: 33,
    name: "Kevin",
    location: "Vancouver, Canada",
    date: "August 2025",
    rating: 5,
    suite: "Entire Place",
    content: "Wonderful place. Great games/amenities. Highly recommended. Great host. Highly recommended"
  },
  {
    id: 34,
    name: "Greg",
    location: "Victoria, Canada",
    date: "May 2026",
    rating: 5,
    suite: "Entire Place",
    content: "We had an awesome stay- highly recommend!"
  },
  {
    id: 35,
    name: "Sam",
    location: "Airbnb Guest",
    date: "June 2025",
    rating: 5,
    suite: "Entire Place",
    content: "Perfect place for a group to hang out and do activities! We really enjoyed our stay."
  },
  {
    id: 36,
    name: "Clayton",
    location: "Red Deer, Canada",
    date: "September 2025",
    rating: 5,
    suite: "Entire Place",
    content: "Great spot for a team retreat! Superb host. We'll be back hopefully"
  },
  {
    id: 37,
    name: "Raja",
    location: "Airbnb Guest",
    date: "July 2025",
    rating: 5,
    suite: "Entire Place",
    content: "Great hosts. Will definitely come back."
  },
  {
    id: 38,
    name: "Brittany",
    location: "Airbnb Guest",
    date: "August 2023",
    rating: 5,
    suite: "Entire Place",
    content: "Felt right at home, suited all our needs. Was a perfect getaway location for a family reunion."
  },
  {
    id: 39,
    name: "Adedayo",
    location: "Airdrie, Canada",
    date: "July 2023",
    rating: 5,
    suite: "Entire Place",
    content: "The environment is serene and beautiful. Perfect location for a group vacation. Great communication with host."
  },
  {
    id: 40,
    name: "Isaac",
    location: "Airbnb Guest",
    date: "June 2025",
    rating: 5,
    suite: "Entire Place",
    content: "Excellent stay really enjoyed the space."
  },
  {
    id: 41,
    name: "David",
    location: "Calgary, Canada",
    date: "May 2024",
    rating: 5,
    suite: "Entire Place",
    content: "This place is set up perfectly for a group. We were thirteen across three different families, split into four of the rooms along a corridor. At the end of the corridor is a small kitchen and communal area. A nice BBQ patio and lawn for games. Quiet, beautiful location with views of trees and cliffs."
  },
  {
    id: 42,
    name: "Paul",
    location: "Edmonton, Canada",
    date: "July 2024",
    rating: 5,
    suite: "Entire Place",
    content: "Thank you so much for letting us to stay there. Nice quiet clean place."
  },
  {
    id: 43,
    name: "Gavin",
    location: "Mexico City, Mexico",
    date: "August 2024",
    rating: 5,
    suite: "Entire Place",
    content: "Nice place, well located with fun amenities for the family (grill, tennis court) and super friendly host."
  },
  {
    id: 44,
    name: "Steven",
    location: "Calgary, Canada",
    date: "April 2026",
    rating: 5,
    suite: "Entire Place",
    content: "Our bike team came to Vernon for a 4 day training camp. Lance's place had plenty of space for all of us (19 total) and our bikes; we never felt like we were tripping over each other. The place was clean and ready for us to start riding the second we showed up."
  },
  {
    id: 45,
    name: "Shirley",
    location: "Airbnb Guest",
    date: "July 2024",
    rating: 5,
    suite: "Entire Place",
    content: "The place is very peaceful and relaxing. The host instructions are very clear."
  },
  {
    id: 46,
    name: "Ashwinder",
    location: "North Vancouver, Canada",
    date: "August 2025",
    rating: 5,
    suite: "Entire Place",
    avatar: "/images/ashwinder-review.webp",
    content: "The hosts were responsive and area around the Airbnb is beautiful. A rare listing on Airbnb that can comfortably accommodate large groups planning to visit Vernon and the surrounding areas."
  },
  {
    id: 47,
    name: "Mariah",
    location: "Vancouver, Canada",
    date: "June 2025",
    rating: 5,
    suite: "Entire Place",
    content: "Great place to stay. Lance was available when we had a couple requests and questions but out of sight for the rest of the weekend. Beautiful surroundings. Thank you!"
  },
  {
    id: 48,
    name: "Priya",
    location: "Canada",
    date: "September 2025",
    rating: 5,
    suite: "Entire Place",
    content: "we had a great stay. lots of space. indoor and outdoor."
  },
  {
    id: 49,
    name: "Leoz",
    location: "Victoria, Canada",
    date: "September 2023",
    rating: 5,
    suite: "Entire Place",
    content: "Great place to stay when you have a larger party."
  },
  {
    id: 50,
    name: "Anh",
    location: "Airbnb Guest",
    date: "July 2024",
    rating: 5,
    suite: "Entire Place",
    content: "We have good time at here. My group are 3 families and kids."
  },
  {
    id: 51,
    name: "Davinder",
    location: "Thompson, Canada",
    date: "August 2024",
    rating: 5,
    suite: "Entire Place",
    content: "Better than photos really recommend to stay there"
  },
  {
    id: 52,
    name: "Eric",
    location: "Chilliwack, Canada",
    date: "September 2025",
    rating: 5,
    suite: "Entire Place",
    content: "Thanks for putting up with us"
  },

  // 7-Person Suite (12 five-star reviews)
  {
    id: 53,
    name: "Eric",
    location: "Edmonton, Canada",
    date: "April 2026",
    rating: 5,
    suite: "7-Person Suite",
    content: "We had an amazing month-long stay here and couldn't be happier with the experience. The place was exactly as described, clean, comfortable, and well-maintained, with everything we needed for a long stay. It truly felt like a home away from home for my whole family. What stood out the most was the host's hospitality. They were incredibly accommodating, responsive, and thoughtful throughout our entire stay, always making sure we were comfortable and had everything we needed. Hosting a full family for an extended period isn't easy, but they handled it so smoothly. The location was also perfect, convenient, quiet, and close to everything we needed. Overall, this stay exceeded our expectations, and we're very grateful for such a positive experience. We would absolutely stay here again and highly recommend it to anyone, especially families looking for a longer, comfortable stay."
  },
  {
    id: 54,
    name: "Carrie",
    location: "Port Coquitlam, Canada",
    date: "August 2026",
    rating: 5,
    suite: "7-Person Suite",
    content: "Thanks, once again for our lovely stay. We enjoyed being away with our family and family pet. The space is great for all of us. Beautiful and peaceful property, lots of room for us to park. We enjoyed the outdoor patio for a bbq dinner."
  },
  {
    id: 55,
    name: "Terra",
    location: "Calgary, Canada",
    date: "August 2026",
    rating: 5,
    suite: "7-Person Suite",
    content: "I highly recommend the Haven at Deer Park for your relaxing needs. It has everything that you will need and want in a vacation. It's a wonderful spot for hosting larger groups and you also have the option to rent out smaller spaces. The hot tub is extremely clean and well looked after and you have deer joining you around dinner time every night. You're never left with nothing to do. I was very impressed that the cleanliness of this Airbnb. If you're looking for a wonderful place to spend time with family, I definitely recommend lance's place. I already can't wait to go back."
  },
  {
    id: 56,
    name: "Karlee",
    location: "Lac du Bonnet, Canada",
    date: "January 2026",
    rating: 5,
    suite: "7-Person Suite",
    content: "We enjoyed our stay! Plenty of space for sleeping and parking."
  },
  {
    id: 57,
    name: "Carrie",
    location: "Port Coquitlam, Canada",
    date: "August 2025",
    rating: 5,
    suite: "7-Person Suite",
    content: "We had a great stay at this Airbnb (Lances) The place was very clean. The beds were comfortable and the rooms were very spacious. The setting is lovely with lots of deer roaming around. We were happy to be able to bring our elderly dog there. There is no view of Okanagan Lake, however a view of the mountain edge. Lots of room to park out truck and boat. Thx!"
  },
  {
    id: 58,
    name: "Alexa",
    location: "Lynden, Washington",
    date: "September 2025",
    rating: 5,
    suite: "7-Person Suite",
    content: "Great space! Clean, newly updated, and really peaceful area outside of town."
  },
  {
    id: 59,
    name: "Laura",
    location: "Kelowna, Canada",
    date: "August 2025",
    rating: 5,
    suite: "7-Person Suite",
    content: "Beautiful spot about 20 minutes from Vernon core. Lance has yard games and rackets to enjoy the space fully. Thanks for the great stay!"
  },
  {
    id: 60,
    name: "Raman",
    location: "Calgary, Canada",
    date: "May 2025",
    rating: 5,
    suite: "7-Person Suite",
    content: "Place is beautiful!! Very well put together and the view is spectacular. Hosts are warm and welcoming. We had a short stay. Will definitely plan a longer stay next time."
  },
  {
    id: 61,
    name: "Andrew",
    location: "Airbnb Guest",
    date: "September 2026",
    rating: 5,
    suite: "7-Person Suite",
    content: "Great place !"
  },
  {
    id: 62,
    name: "Dan",
    location: "Chicago, Illinois",
    date: "January 2023",
    rating: 5,
    suite: "7-Person Suite",
    content: "Lance made the entire Airbnb process absolutely wonderful -from prompt communications to helpful local tips. ALL details were covered! The experience was so excellent I extended my stay! I will definitely book again when I return."
  },
  {
    id: 63,
    name: "Navdeep Singh",
    location: "Vancouver, Canada",
    date: "December 2025",
    rating: 5,
    suite: "7-Person Suite",
    content: "Excellent staying place"
  },
  {
    id: 64,
    name: "Vi",
    location: "Vancouver, Canada",
    date: "July 2025",
    rating: 5,
    suite: "7-Person Suite",
    content: "The place is very beautiful and nice."
  },

  // 12-Person Suite (13 five-star reviews)
  {
    id: 65,
    name: "Ernest",
    location: "Canada",
    date: "January 2026",
    rating: 5,
    suite: "12-Person Suite",
    content: "Was a perfect getaway for our family and friends, everything was great. We even seen a couple of deers come by to the property. Which was a plus"
  },
  {
    id: 66,
    name: "James",
    location: "Richmond, Canada",
    date: "February 2026",
    rating: 5,
    suite: "12-Person Suite",
    content: "My family lived our time at Lance's home. Lots to do with plenty of amenities. Would not hesitate staying again."
  },
  {
    id: 67,
    name: "Lucy",
    location: "Airbnb Guest",
    date: "April 2025",
    rating: 5,
    suite: "12-Person Suite",
    content: "Just had a family getaway to celebrate my husband's birthday, and everyone loved this space. The property is large, grassy, and beautiful; lots of space to play bocce and enjoy the hot tub. The arcade games are a nice touch to the rental and kept us thoroughly entertained. The kitchen area has lots of counter space, which was nice for laying out meals. There is an array of countertop appliances (toaster oven, microwave, toaster); however, there is no stove/oven, so remember to do meal prep to avoid any meal disappointments (we were fine as I knew this going in). As someone who cooks, I suggest that if you're coming to this rental, make sure you bring your own chopping knife & bread knife. The beds were all comfortable; the bedding was soft, rooms were dark with good blinds. Lance was easy to communicate with about anything we needed, and was quick to help. Would recommend this place and look forward to a future visit!"
  },
  {
    id: 68,
    name: "Denise",
    location: "Blind Bay, Canada",
    date: "March 2025",
    rating: 5,
    suite: "12-Person Suite",
    content: "Hey Lance. Thank you for making us feel welcome. We loved your place. Cool friendly vibe, fun layout. Hot tub with beautiful view was a bonus!"
  },
  {
    id: 69,
    name: "Ciara",
    location: "Wicklow, Ireland",
    date: "December 2025",
    rating: 5,
    suite: "12-Person Suite",
    content: "Modern living space full with all the amenities you would need (excepting oven). The game room was amazing great if you're with a big bunch of people. There's a beautiful hike just a kilometre down the road. The host were quick to respond to any questions and very helpful. 100% recommend"
  },
  {
    id: 70,
    name: "Peter",
    location: "Westlock, Canada",
    date: "January 2025",
    rating: 5,
    suite: "12-Person Suite",
    content: "Great place with great hosts. We had an excellent time and everything we needed was provided in record time. Thank you for providing a wonderful experience."
  },
  {
    id: 71,
    name: "Brock",
    location: "Langley, Canada",
    date: "December 2024",
    rating: 5,
    suite: "12-Person Suite",
    content: "Our stay here was absolutely fantastic! The place was spotless, cozy, and had everything we needed for a relaxing getaway. The highlight for us was definitely the amazing hot tub, it was clean, perfectly maintained, and the ideal way to unwind after a long day. The hosts went above and beyond to make sure our stay was perfect. Their thoughtful communication and attention to detail made us feel so welcomed and cared for. It's clear they truly care about their guests' experience. We can't recommend this place enough and would absolutely love to stay here again. Thank you for creating such a wonderful space for us to enjoy!"
  },
  {
    id: 72,
    name: "Stephen",
    location: "Airbnb Guest",
    date: "December 2024",
    rating: 5,
    suite: "12-Person Suite",
    content: "Billie and Lance were very wrlcoming and sttentive hosts responding to amybod our questions right away. Our family enjoyed 2 nights in the spacious and comfortable upper floor with the master/parent room and kids bunk room. The media room was a hoot and we actually all sang kareokee. A great bbq and hot tub. Just bring some dish ware or buy some disposable dishes if planning on bbqing. It was a lovely stay on a lovely country property."
  },
  {
    id: 73,
    name: "Hannah",
    location: "Vancouver, Canada",
    date: "January 2025",
    rating: 5,
    suite: "12-Person Suite",
    content: "Comfortable stay and very easy to communicate with the host!"
  },
  {
    id: 74,
    name: "Ben",
    location: "Kelowna, Canada",
    date: "July 2023",
    rating: 5,
    suite: "12-Person Suite",
    content: "Quiet, peaceful stay! Neat and tidy rooms! Great place to stay for peace and quiet. A bit of a drive but a lovely area!"
  },
  {
    id: 75,
    name: "Lisa",
    location: "Calgary, Canada",
    date: "October 2024",
    rating: 5,
    suite: "12-Person Suite",
    content: "Lance was a superb host! The place was very spacious and bright."
  },
  {
    id: 76,
    name: "Dan",
    location: "Chicago, Illinois",
    date: "January 2023",
    rating: 5,
    suite: "12-Person Suite",
    content: "Excellent host, wonderful views. Can't wait to come back!"
  },
  {
    id: 77,
    name: "Maureen",
    location: "Kaleden, Canada",
    date: "December 2022",
    rating: 5,
    suite: "12-Person Suite",
    content: "We had a couple of requests and Lance was immediately responsive, made us feel welcome."
  }
];
