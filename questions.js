// One card per line. Optional seconds follow |. After Dark lines begin with topic IDs and a colon.
// Use commas for multiple topic IDs. Unknown tags are excluded from play.
const topics = {
  secrets: "Bedroom secrets",
  dream: "Fantasies",
  role: "Role-play",
  touch: "Touch & massage",
  kiss: "Kissing",
  tease: "Teasing",
  voice: "Flirty talk",
  lead: "Being in charge"
};
const lines = block => block.trim().split("\n").map(s => s.trim()).filter(Boolean);
const decks = {
Sweet: {
Truth: lines(`
What moment with me would you love to live again?
What did you tell yourself on the way to meet me?
What do you do now because I do it too?
What tiny thing made you feel loved this week?
Which song takes you straight back to us?
What would our perfect lazy Sunday look like?
When did you first feel you could be silly with me?
What little win should we celebrate?
Which childhood snack would you share with me?
What part of your day do you wish I could see?
What have I taught you without knowing it?
What's a joke only we understand?
When you're sad, do you want advice or just company?
What do you hope we still do when we're old?
What nice thing did I say that you still remember?
Which plan went wrong but turned out to be fun?
What do you miss most when we're apart?
Which little tradition should we start tonight?
What made you proud of yourself lately?
What should we save to look at in ten years?
Do you prefer rainy dates or sunny ones?
How can I help when you have a bad day?
Which face of mine can you copy best?
What new thing should we learn together?
What game would you love to teach me?
What did you love doing as a kid that we could try?
What's our go-to midnight snack?
What's your favourite memory of laughing together?
What would our dream kitchen always have in stock?
Which weird habit of mine would you miss?
What made you feel brave recently?
What's the best choice we made together?
Where would you take me for a one-hour date?
What's the funniest thing we've done together?
What do you wish I asked you about more often?
How would you spend a rainy day with just ₹100?
When did you feel like I really got you?
What's a promise you can make to yourself this month?
What do you want us to do together next year?
What's been your favourite part of tonight?
`),
Dare: lines(`
Tell me your first thought when you saw me.
Copy how I laugh when I can't stop.
Name three things you like about me.|15
Act out our funniest memory. I'll guess it.
Hum a song that reminds you of us.
Make me laugh without making a sound.|15
Give me a funny nickname based on my habits.
Pick one silly rule for our future home.
Make me laugh using only your eyebrows.|10
Guess my favourite dessert. I'll tell you if you're right.
Show me the emoji that looks most like me using your face.
Pick our next date. Keep it under ₹200.
Say something sweet in your sleepiest voice.
Copy how I act when I'm running late.
Show me my face when I'm hungry.
Tell me one weird thing we both do.
Say what you missed most about me today.
Say “I love you” in a robot voice.
Name three things we're good at together.|10
Tell me your favourite part of our first date.
Try saying my name five times without smiling.
Guess what snack I'm craving right now.
Wake me up like it's Monday and I'm late. I'll pretend to sleep.
Sing one sentence about my favourite food.
Copy my face when I'm trying to hide a laugh.
Pick a silly name for our future pet.
Make the sound I make when I'm annoyed.
Tell me one thing I did that made your day.
Try to make me laugh with your worst joke.
Sing my name like it's your favourite song.
Say “I love you” without words or a heart sign.
Name five things that make us both smile.|15
Tell me your favourite joke that only we get.
Do your best puppy eyes.|10
Give me a silly superpower that fits me.
Say “I missed you” like you're mad at me.
Guess what I'd order for dinner tonight.
Tell me one thing you'd love us to do this week.
Play air guitar to a song only you can hear.|15
Finish “My favourite thing about us is…”
`)
},
Flirty: {
Truth: lines(`
What did you notice about me in the first ten seconds?
When did you catch me trying too hard to look cool?
What do I do that makes you blush?
What do you want to see me wear again?
What was your first excuse to talk to me?
When did you suspect I liked you back?
How do you try to get my attention without words?
Which nickname makes you melt a little?
What's your idea of a perfect hello kiss?
Which date would you love to repeat?
How can I tell when you're flirting?
What am I good at that you find hot?
What song would you ask me to slow dance to?
What would make you turn back for one more kiss?
What game would you let me win just to see me smile?
Would you ask me out first if we met today?
What could I say to make you blush right now?
What silly pickup line would actually work on you?
When did you last get butterflies around me?
Am I shy or bold when I flirt?
What do I do when I'm excited that you find cute?
What's a sweet text you secretly hope to wake up to?
Would you pick one long kiss or three quick ones?
Have you ever made up a reason to spend more time with me?
What would you write in a tiny love note to me?
Who do you think is better at flirting?
When did you feel shy trying to flirt with me?
When did you almost kiss me but change your mind?
Have you ever watched me more than the movie?
What would you cook to impress me?
What makes you want to steal my hoodie?
Which of our conversations felt like a date?
What kind of eye contact makes you look away first?
What do I do that distracts you mid-sentence?
What song would make you pull me into a dance?
What little surprise would turn an ordinary night into a date?
Which of my laughs do you like best?
What have I said that made you think ‘wow, that's hot’?
Who was more nervous before our first kiss?
How do you flirt with me without talking?
`),
Dare: lines(`
Use your worst pickup line on me.
Ask me out like a Bollywood hero.
Try to make me blush in five words.
Flirt using only your eyes.|10
Give me a nickname you'd only use in private.
Ask me on a date without saying “date.”
Tell me what you were too shy to say when we first met.
Tell me what my smile does to you.
Show me your face when you see my name on your phone.
Say my name like you're about to kiss me.
Tell me when you last dressed up just for me.
Flirt with me using something you see in this room.
Say “I miss you” without using those words.
Wink at me three times without smiling.
Whisper something cute you've never told me.
Ask me for a kiss in the most polite way you can.
Show me how you try to look cool around me.
Give me one reason to go on another date with you.
Tell me what made you start liking me.
Let's see who smiles first.|15
Give me your cheesiest compliment.
Show me your happy dance when I text back.|10
Tell me a flirty joke.
Finish “It's unfair how good you look when…”
Ask me for a kiss without talking. Wait for a clear yes.
Show me how you act when I catch you staring.
Say something sweet with a cheeky double meaning.
Pick a date for us that costs nothing.
Use a song title to ask me out.
Make me blush without talking about my looks.|20
Show me your best “I missed you” face.
Say “I like you” like it's a big secret.
Tell me what you remember most about our first kiss.
Say sorry for being so cute. Keep a straight face.
Tell me what you'd text me after a perfect date.
Pick one thing you'd change about our last date.
Flirt like we just matched on a dating app.
Show me one dance move you'd use to impress me.
Finish “I knew I liked you when…”
Ask me out in your funniest voice.
`)
},
Spicy: {
Truth: lines(`
Which kiss of ours do you still think about?
Lights on, dim or off?
What do I do that makes you feel wanted?
What should I ask before I touch you?
Do you like it when I pause right before a kiss?
What kind of touch helps you relax after a long day?
What part of a slow dance makes your heart beat faster?
What's a turn-on that has nothing to do with looks?
When would you like me to slow down?
Do you like it when I ask for a kiss in a whisper?
Which song makes you want to kiss me?
Are you shy about making the first move?
What do I tease you about that you secretly like?
What's one thing you always want me to ask about first?
What do you want me to say after a really good kiss?
What smell reminds you of being close to me?
When do you feel the hottest?
What have you imagined us doing on a night alone?
If we had five minutes alone, what would you do first?
What words make you feel wanted?
Do you like it when I ask ‘Want another kiss?’
When was it hardest to stop thinking about me?
What goes through your mind right before we kiss?
Would you pick a quiet night in or a night at a hotel?
Would you kiss me in the rain?
What do you like hearing when we're close?
How do you let me know you want me to kiss you?
What would sound better in a whisper than in a text?
What do you remember most about our best kiss?
What song would you play for a night alone with me?
What would make waking up next to me extra fun?
What word should we use for a quick break?
Do you prefer a quick kiss or a long one?
What still gives you butterflies every time?
Which part of a date do you wish lasted longer?
What would you love me to do just for you tonight?
Do you like quiet moments or flirty talk more?
What colour makes you feel the sexiest?
What should I wear on our next date?
What's the last thing you'd want to hear before sleep?
`),
Dare: lines(`
Ask me for a slow kiss. Let me set the pace if I say yes.
Tell me your biggest turn-on without looking away.
Whisper what you want to do once the lights go out.
Ask me if I want one long kiss or two short ones.
Look me in the eyes and tell me why you want to kiss me.
Try to make me blush with just one question.
Tell me what you'd love to do with me at midnight.
Slow dance with me if we both want to. No music.|30
Tell me the last time I looked hot without trying.
Tell me one new way you'd like us to kiss.
Whisper a thought you had when you first saw me tonight.
Say my name in your hottest voice.
Ask me the flirty question you've been holding back.
Finish this out loud. “I can't focus when you…”
Ask if I want a kiss. If yes, let me pick the spot.
Tell me what you'd do if I said “I want you closer.”
Whisper two things about me you find hot.
Ask for a kiss without using the word “kiss.”
Tell me one thing you want me to do more often.
Pick a song you'd love to kiss me to.
Ask me out for a midnight date in your softest voice.
Tell me what you liked most about our last kiss.
Look me in the eyes and say what you want right now.
Make “I'm going to bed” sound flirty.
If we both say yes, give me a soft kiss on the neck.
Tell me what you'd love to hear me whisper tonight.
Tell me the boldest text you almost sent me.
Ask me for a goodnight kiss like you don't want to leave.
Ask me which I like more, teasing or kissing.
Tell me one thing that's off limits tonight.
Say the dare you secretly hoped you'd get.
Tell me what would make you stay up late with me.
Tell me when you first wanted to kiss me.
Make me blush without saying anything.|15
Tell me what stopped you the last time we almost kissed.
Whisper what would make you forget the movie was on.
Tell me one thing I do that makes you weak.
If we both want to kiss, pause for three seconds first.
Tell me one thing you've done just to turn me on.
Finish this out loud. “Tonight, I'd love it if we…”
`)
},
"After Dark": {
Truth: lines(`
secrets:What surprised you about what you like in bed?
secrets:What's one thing you'd love to try in bed but feel shy asking for?
secrets:When have you felt the sexiest with me?
secrets:What helps you feel relaxed when we're alone in bed?
dream:What's one fantasy about us you keep thinking about?
dream:In your dream date, are we at home or in a hotel?
dream:What would you rather keep as a fantasy?
dream,role:Have you ever wanted us to pretend we're strangers?
role:Would you rather play my secret crush or my ex?
role:Which role would you like me to try tonight?
role:If we played strangers, who would flirt first?
touch:Where do you like a soft touch when we're in bed?
touch:What kind of touch gives you goosebumps?
touch:Do you like a light or firm massage?
touch,secrets:Where do you wish I'd touch you more often?
kiss:Where do you like being kissed most?
kiss:Which of our kisses would you want to try again in the dark?
kiss:Would you like a kiss just below your ear?
kiss:What makes a sweet kiss turn hot?
tease:How do you like me to tease you?
tease:What do you love making me wait for?
tease:What do you do just to distract me?
voice:What do you want me to whisper when the lights go out?
voice:When does my voice sound the hottest to you?
voice:What do you wish I'd say more when we're alone?
lead:When would you like me to make the first move?
lead,tease:Do you like to tease me first or wait for me to start?
lead:If I make the first move, what should I avoid?
lead:Do you want to take charge tonight or should I?
lead,dream:In your favourite fantasy, who makes the first move?
`),
Dare: lines(`
voice,secrets:Whisper one thing you're shy about asking for in bed.
secrets:Tell me something you've always wanted to try in bed.
secrets:Tell me one secret thought you had last night.
dream:Tell me where you'd love to spend a night alone with me.
dream:Tell me one fantasy about us you've never shared.
dream:Tell me which part of your fantasy you'd try tonight.
role:Pretend we just met. Ask me out.
role:Pretend I'm your secret crush. Tell me how you feel.
role:Flirt with me like it's our first date.|20
role,voice:Pretend we're on a secret date. Whisper why you came.
touch:If I say yes, give me a slow shoulder massage.|40
touch:Tell me where you want a soft touch right now.
touch:If we both want to, give me a gentle back massage.|30
touch:Show me on your own shoulder how you like to be touched.
kiss:Ask for one slow kiss. If we kiss, ask if I'd like another.
kiss:If we both want to kiss, let me pick the speed.
kiss:Ask if I want a soft kiss below my ear. Wait for a yes.
kiss,touch:Ask if you can hold my face and kiss me slowly.
tease:Try to make me look away first. No talking.|15
tease:Tell me what you do on purpose to make me blush.
tease:Say “I know what you like” and let me guess what it is.
tease,kiss:If we both want a kiss, let me count down from five.
voice:Whisper what you want when it's just us.
voice:Say my name like you've missed me all night.
voice:Tell me in a low voice what I do that drives you crazy.
voice,secrets:Whisper one thing you love about me in bed.
lead:Tell me one thing you want me to do first tonight.
lead:Pick one bold dare for us. Ask if I'm up for it.
lead,touch:Tell me exactly where you'd like a massage to start.
lead,role:Pretend you're my dance teacher. Show me one flirty move.|20
`)
}
};
const jokes = lines(`
My date said we needed space. I cleared 12 GB.
I wore a belt made of watches. Complete waist of time.
I asked my bank for a little interest. It left me on read.
Are you a parking ticket? Because I can't afford another night like this.
I failed my exam on electricity. Shocking, given my potential.
I flirt in lowercase because I'm afraid of commitment to capital.
We had a spark on our first date. Then the charger broke.
I bought a ceiling fan. It just stands there shouting “Go ceiling!”
My budget and I are seeing other numbers.
I asked the librarian for a book on flirting. She said “Check me out.” I panicked.
What did the blanket say to the bed? I've got you covered.
I told my plants I'm an adult now. A moment of silence for the plants.
I studied all night for an open-book exam. Wrong book. Great novel.
You must be a keyboard. You're just my type, and I keep losing control.
My wallet is like an onion. Opening it makes me cry.
Why did the phone blush? It got a text saying ‘I'm into you’.
I put my phone on airplane mode. Still waiting for the legroom.
My date asked where I see myself in five years. Apparently “still paying for dinner” killed the mood.
I have a joke about construction. I'm still working on it.
I folded the laundry straight out of the dryer. Then I woke up.
Are you a fitted sheet? I can't figure you out, but I want you on my bed.
My exam paper said “justify your answer”. I wrote “it felt right”.
I joined a gym for couples. We're working things out.
I bought a book on anti-gravity. Can't put it down.
My five-year plan is to find the lid that fits this container.
I tried to flirt with a calendar. It already had dates.
My savings have entered witness protection. Even I can't find them.
I asked for something hot in bed. You brought soup. Honestly, excellent call.
What do you call fake spaghetti? An impasta.
Our date was so quiet the candle cleared its throat.
I got a zero in geography. Now I have no idea where I went wrong.
My pillow knows all my secrets. Luckily it's very down to earth.
I told my bag we can't afford a trip. Now we're both empty.
Are you Wi-Fi? I feel a connection, but the bedroom signal needs work.
I started a band called 999 Megabytes. We still haven't got a gig.
My cooking is so romantic, even the smoke alarm sings.
My professor said my essay was moving. Straight to the recycling bin.
I used to hate facial hair. Then it grew on me.
Are you a light switch? One touch and the whole mood changes.
Adulting is getting excited about a sponge with a handle.
I told you I was good with my hands. Pass the jar. Actually, pass it back.
My love life is like a group project. I'm just glad you showed up.
I tried a joke about paper. It was tearable.
I asked my salary to stay the night. Rent picked it up early.
Why did the banana blush? It saw the salad dressing.
My date said “tell me something dirty”. So I explained the state of my keyboard.
I was going to study how to stop being lazy. Maybe tomorrow.
I only know 25 letters of the alphabet. I don't know why.
Our bed is a time machine. One cuddle and suddenly we're late.
I bought a vacuum last week. So far it's collecting dust.
I put ‘get rich’ on my wall. Now I can't afford the rent.
You had me at “I cancelled our plans and made snacks”.
Why can't a nose be twelve inches long? Then it would be a foot.
I tried to be mysterious on our date. Forgot my own name.
I'm great at long division. We can split one dessert for hours.
My fridge light turns on just for me. Finally, someone who's excited to see me at midnight.
I told my alarm we should take a break. It said “see you in nine minutes”.
My maths exam asked me to find X. I'm in a healthy relationship, so I declined.
I like my romance like my tea. Hot, sweet and nowhere near my laptop.
I had a joke about a kiss. Want the short one or the long one?
`);
