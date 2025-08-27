const videoInfo =[{
  image: "images/thumbnail-1.webp",
  channelImage: 'images/channel-1.jpeg',
  videoTime: '14:20' ,
  videoTitle: 'Talking Tech and AI with Google CEO Sundar Pichai!',
  videoAuthoe: 'Marques Brownlee',
  videoStats: '3.4M views &#183; 6 months ago'
},{
  image: "images/thumbnail-2.webp",
  channelImage: 'images/channel-2.jpeg',
  videoTime: '8:22' ,
  videoTitle: 'Try Not To Laugh Challenge #9',
  videoAuthoe: 'Markiplier',
  videoStats: '19M views &#183; 4 years ago'
},{
  image: "images/thumbnail-3.webp",
  channelImage: 'images/channel-3.jpeg',
  videoTime: '9:13' ,
  videoTitle: 'Crazy Tik Toks Taken Moments Before DISASTER',
  videoAuthoe: 'SSSniperWolf',
  videoStats: '12M views &#183; 1 year ago'
},{
  image: "images/thumbnail-4.webp",
  channelImage: 'images/channel-4.jpeg',
  videoTime: '22:09' ,
  videoTitle: 'The Simplest Math Problem No One Can Solve - Collatz Conjecture',
  videoAuthoe: 'Veritasium',
  videoStats: '18M views &#183; 4 months ago'
},{
  image: "images/thumbnail-5.webp",
  channelImage: 'images/channel-5.jpeg',
  videoTime: '11:17' ,
  videoTitle: "Kadane's Algorithm to Maximum Sum Subarray Problem",
  videoAuthoe: 'CS Dojo',
  videoStats: '519K views &#183; 5 years ago'
},{
  image: "images/thumbnail-6.webp",
  channelImage: 'images/channel-6.jpeg',
  videoTime: '19:59' ,
  videoTitle: 'Anything You Can Fit In The Circle I’ll Pay For',
  videoAuthoe: 'MrBeast',
  videoStats: '141M views &#183; 1 year ago'
},{
  image: "images/thumbnail-7.webp",
  channelImage: 'images/channel-7.jpeg',
  videoTime: '10:13' ,
  videoTitle: "Why Planes Don't Fly Over Tibet",
  videoAuthoe: 'Markiplier',
  videoStats: '6.6M views &#183; 1 year ago'
},{
  image: "images/thumbnail-8.webp",
  channelImage: 'images/channel-8.jpeg',
  videoTime: '7:12' ,
  videoTitle: "Inside The World's Biggest Passenger Plane",
  videoAuthoe: 'Tech Vision',
  videoStats: '3.7M views &#183; 10 months ago'
},{
  image: "images/thumbnail-9.webp",
  channelImage: 'images/channel-9.jpeg',
  videoTime: '13:17' ,
  videoTitle: 'The SECRET to Super Human STRENGTH',
  videoAuthoe: 'ThenX',
  videoStats: '20M views &#183; 3 year ago'
},{
  image: "images/thumbnail-10.webp",
  channelImage: 'images/channel-10.jpeg',
  videoTime: '7:53' ,
  videoTitle: "How The World's Largest Cruise Ship Makes 30,000 Meals Every Day",
  videoAuthoe: 'Business Insider',
  videoStats: '14M views &#183; 1 year ago'
},{
  image: "images/thumbnail-11.webp",
  channelImage: 'images/channel-11.jpeg',
  videoTime: '4:10' ,
  videoTitle: "Dubai's Crazy Underwater Train and Other Things #Only in Dubai",
  videoAuthoe: 'Destination Tips',
  videoStats: '3M views &#183; 1 year ago'
},{
  image: "images/thumbnail-12.webp",
  channelImage: 'images/channel-12.jpeg',
  videoTime: '4:51' ,
  videoTitle: 'What would happen if you didn’t drink water? - Mia Nacamulli',
  videoAuthoe: 'TED-Ed',
  videoStats: '12M views &#183; 5 years ago'
}];


let videosHTML = '';
videoInfo.forEach((video)=>{
 videosHTML += `
  <div class="video-preview">

  <div class="thumbnail-row">
    <img class="thumbnail" src="../${video.image}">
    <div class="video-time">${video.videoTime}</div>
  </div>

  <div class="video-info-grid">
    <div class="channel-picture">
      <img class="profile-picture" src="../${video.channelImage}">
    </div>

    <div class="video-info">
      <p class="video-title">
        ${video.videoTitle}
      </p>

      <p class="video-author">
        ${video.videoAuthoe};
      </p>

      <p class="video-stats">
        ${video.videoStats}
      </p>
    </div>
   
  </div>

</div>`
});

console.log(videosHTML);
document.querySelector('.video-grid')
 .innerHTML = videosHTML;

