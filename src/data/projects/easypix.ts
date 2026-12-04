/**
 * Project 01: the Easypix promotional film, plus my video blog about making it.
 * This file is only the content (words, video, photos, PDFs). The layout comes from
 * pages/ProjectDetail.tsx and components/project/VideoBlog.tsx.
 */
// importing a file with ?url at the end gives me back the link to that file
// (Vite copies the file into the finished site and handles the /portfolio-lea/ bit for me).
// all my images, videos and PDFs for this project live in src/assets/projects/easypix/
import banner from "../../assets/projects/easypix/banner.webp?url";
import screenplay from "../../assets/projects/easypix/screenplay.pdf?url";
import videoProductionReport from "../../assets/projects/easypix/video-production-report.pdf?url";
import easypixAd from "../../assets/projects/easypix/easypix-ad.mp4?url";
import btsTripod from "../../assets/projects/easypix/bts-tripod.jpg?url";
import btsBRoll from "../../assets/projects/easypix/bts-b-roll.jpg?url";
import btsTransition from "../../assets/projects/easypix/bts-transition.jpg?url";

// the Project template from types/project.ts. it makes sure I don't forget anything
import type { Project } from "../../types/project";

// "export" means other files can use this. it gets imported in data/projects/index.ts
export const easypix: Project = {
  // id = what goes in the URL, so this project lives at /projects/1
  id: "1",
  // the big number shown on the site
  number: "01",
  title: "Easypix: Click Into the Moment",
  // the wide picture used on the home page (Featured Work)
  banner,
  // the one liner on the Projects list
  shortDescription: "A story-led Easypix 35mm ad about friendship, nostalgia, and the moments worth keeping.",
  // the "About the project" paragraph on the project page
  description: "Click Into the Moment is a short promotional film for the Easypix 35mm camera. As Lea packs to leave Limerick, finding her camera brings back a final day exploring the city with friends, captured in 35mm photographs. Lens-zoom transitions move between the present and memory, while music, candid performances, and a stop-motion product reveal tell the story without dialogue. Rather than list camera features, the film frames photography as a way to hold onto the people and places that matter.",
  // the little tags for the skills and tools I used
  technologies: ["Promotional video", "Storytelling", "Cinematography", "Video editing"],
  // the PDF download buttons under the description
  documents: [
    { title: "Screenplay (PDF)", href: screenplay },
    { title: "Video production report (PDF)", href: videoProductionReport },
  ],
  // the ad itself, shown at the top of the project page
  video: easypixAd,
  // my video blog, copied word for word from VideoBlog-Moeller.docx.
  // *asterisks* around words make them italic (see utils/formatText.tsx).
  // \" inside the text is just how you write a normal " quote mark inside a text that's already in quotes
  videoBlog: {
    title: "Making *Click into the Moment*",
    author: "Lea Moeller",
    // each text in this list is one paragraph
    paragraphs: [
      "For our video project, we made a short advertisement for the Easypix 35mm film camera. The idea was that I played a student getting ready to leave Limerick after spending a year here, and while I was packing up my room, I found my camera. Finding it takes me back to my \"last day in Limerick,\" when we spent the day doing all of our favorite things around the city and taking pictures of everything. We wanted it to feel like when you find an old photo and suddenly remember a bunch of little things about that day that you hadn't thought about in a while. I could relate to the story because I've moved far away for school before, and I know how looking back at photos can bring those memories to life. It was easy for me to imagine looking back on a day out with my friends and realizing later how much I missed it.",
      "I acted as the main character, and I also filmed some of the footage from my own point of view. Since there was no dialogue, most of my acting was just doing normal things like packing my bag, finding the camera and taking pictures with my friends. I wanted it to look like I was actually getting ready to leave, because packing is such a normal thing to do and it would feel a bit weird if I made a huge deal out of every little thing I picked up. Not pictured was another large suitcase of mine in the background, which I thought might have added emphasis on the finality of my leaving, but picking up my last few items to finding the film camera was our main goal.",
      "One of the little things I thought about was what I was wearing in each scene. For the packing scenes, I wanted to wear darker colors because the mood was a bit more somber, and for the scenes around the city, I wanted to wear brighter colors because that was the part where we were all having fun. When I filmed from my point of view, I was thinking about what I would actually be looking at if I were living this. So sometimes you see me taking a photo, and then you get to see what I was looking at and the actual film photo that came out of it. I liked seeing those shots together because you can go from watching the moment happen to seeing exactly how it looked in the photo. A lot of the \"B roll\" wasn't intended to be added to the final video but we all agreed it aided in showing what was a more realistic day of friends casually having fun together.",
      "I also helped choose some of the shots we used, like the close-ups of the suitcase zipping shut. I remember suggesting that it should be filmed in different angles to almost look frantic. I think the final choppiness of it reflected how people move very fast doing everyday things, but when you take a moment to soak things in, life slows down and the world is clearer with music. I liked those shots because you see me packing for a bit, but the suitcase closing makes it feel like I'm actually done and about to go, making things more final. It's a small thing, but I think most people know the feeling of finally zipping up your bag before a trip, when everything starts to feel a little more real.",
      "I also helped choose the shot where I walk away from my friends near the end. I wanted it to be a wide shot of me walking and looking down at the camera, because you could see me getting farther away from the group while still holding the thing I'd been using to take pictures of them all day. For most of the flashback we're together, walking around and laughing, so seeing me walk away on my own gives you a second to sit with the fact that I'm leaving. I think that was important because the day itself was fun, and the sad part is realizing that it's over.",
      "I weighed in on the music choice too. We went with *The Trip* because it sounded upbeat enough to go with us walking around the city, but it still had that slightly nostalgic feeling we wanted. I think the music mattered more because nobody talks in the video, so it does a lot to make the day feel fun and give the ending a bit of emotion. There are also shutter clicks when the photos come up, which I liked because you hear the picture being taken and then you get to see how it turned out.",
      "One thing I might have changed was how we used the zoom shots to move between my room and the flashback. I filmed the last zoom from my own point of view and tried to match it as closely as I could, but it was hard to line up the two shots. Watching it back, I felt like that could take you out of the story a bit, right when you're supposed to be following her into a memory. If I could film it again, I'd start with the shot of me picking up the camera in the bedroom and cut halfway through that movement to me finishing it in the city. Then I'd keep lifting the camera and take a photo of my friends. I think the movement would make the cut feel more natural because your eye would already be following the camera as the room changes around it.",
      "One thing I took away from making this was how different it feels to be in a shot and then see it in the finished video. When we were filming, zipping the suitcase or walking away were such quick, simple things to do. Once I saw those shots with the music and the footage of us all together, I realized that the parts that felt the most ordinary while we were filming were some of the parts that made the goodbye feel real.",
    ],
    // the behind the scenes photos and the text that goes under them
    behindTheScenes: {
      photos: [
        {
          src: btsTripod,
          alt: "Close-up of hands adjusting a phone tripod mount on filming day",
          caption: "Eva doing some camera work",
        },
        {
          src: btsBRoll,
          alt: "Three friends walking away from the camera along a tree-lined path in Limerick",
          caption: "Some of the first B-roll from filming day",
        },
        {
          src: btsTransition,
          alt: "A hand holding the Easypix 35mm camera above cobblestones",
          caption: "The start of the final transition shot",
        },
      ],
      paragraphs: [
        "Here are some of the behind the scenes pictures I was able to take during filming. I wasn't able to take very many, as I was on camera for majority of the time but the ones I did take, I do think highlight some important moments. In the first photo you can see Eva doing some camera work. I thought this one was particularly funny because although the filming of our day in limerick went almost exactly according to plan (minus some minor weather concerns) we spent almost the entire day having our tripod attached to my phone backwards. Although this did not affect any of our shots, it did disrupt our ability to see what we were filing at certain points. When we discovered our error, it was a huge laugh, and we were grateful it didn't make much of a difference besides the ease of filming.",
        "In the second picture you can see some of the first \"B roll\" that was taken by me on filming day. After taking this (mostly for fun), we agreed that having extras like this might be useful in highlighting the excitement of our day. In the end I'd have to say it made the video more realistic all together.",
        "In the third photo you can see the beginning of the final transition shot. This was taken after that medium shot of me walking away from my friends. This was recorded after the packing day scene, so it was easy for me to film on my own, knowing that the camera lense had to come into frame a certain was in order to line up with the way Abby initially zoomed in our first day of filming. The biggest problem I ran into was the shakiness of my hands (which I underestimated), but I think I am proud of how it turned out and the way it matched the previously shot scene.",
      ],
    },
  },
};
