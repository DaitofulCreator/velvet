// One card per line. Optional seconds follow |. After Dark lines begin with topic IDs and a colon.
// Use commas for multiple topic IDs. Unknown tags are excluded from play.
const topics = {
  secrets: "Bedroom confessions",
  dream: "Fantasies",
  role: "Role-play",
  touch: "Touch & massage",
  kiss: "Kissing",
  tease: "Teasing & anticipation",
  voice: "Intimate talk",
  lead: "Taking the lead"
};
const lines = block => block.trim().split("\n").map(s => s.trim()).filter(Boolean);
const decks = {
Sweet: {
Truth: lines(`
Which ordinary moment with me would you frame?
What did you tell yourself on the way to meet me?
Which of my habits has rubbed off on you?
What tiny thing made you feel loved this week?
Which song takes you straight back to us?
What would our perfect lazy Sunday look like?
When did you first feel you could be silly with me?
What should we celebrate more often?
Which childhood snack would you share with me?
What part of your day do you wish I could see?
What have I taught you without knowing it?
Which inside joke deserves a holiday?
How can I tell when you need quiet company?
What do you hope we still do at eighty?
What compliment from me stuck with you?
Which of our plans went wonderfully wrong?
What does home sound like to you?
Which little tradition should we start tonight?
What made you proud of yourself lately?
When did I surprise you by remembering something?
What would you put in our time capsule?
Which season feels most like us and why?
What kind of support helps before a tough day?
Which of my expressions can you picture right now?
What's something you want us to learn from scratch?
What did you love doing as a kid that we could try?
Which meal would you name after us?
What's your favourite memory of laughing together?
What would our dream kitchen always have in stock?
Which of my quirks would you secretly miss?
What made you feel brave recently?
What would you thank our past selves for?
What one-hour adventure should we plan?
Which part of our story would make a good comic?
What do you wish I asked you about more often?
How would you spend a rainy day with just ₹100?
When did you feel especially understood by me?
What's a promise you can make to yourself this month?
What would a postcard from our future say?
If tonight had a title, what would it be?
`),
Dare: lines(`
Invent a three-step handshake together.
Narrate our first meeting like a nature documentary.
Give me a compliment for every letter in my initials.
Mime a favourite shared memory for me to guess.
Hum the theme song of our imaginary sitcom.
Say something sweet in your fanciest royal voice.
Make up an award for me and give the presentation speech.
Draw our dream home in the air.
Do a seated dance using only your eyebrows.|10
Invent a dessert inspired by my personality.
Describe me using three colours and explain each.
Pitch our next stay-at-home date like a movie trailer.
Make up a tiny poem that rhymes with moon.
Act out your morning routine at triple speed.
Give a weather forecast for our weekend.
Choose a new name for our imaginary pet and call it over.
Make a heart with your hands and give it a heartbeat.
Speak like a robot learning about love.|15
List three things we make a good team at.
Tell our story in exactly six words.
Pretend to be a tour guide in this room.|20
Create a secret signal that means “snack break”.
Give me a pep talk for my next big day.
Sing a sentence about your favourite meal.
Make the face you think I make when I'm concentrating.
Invent a holiday just for us and explain its traditions.
Describe a perfect morning using only sounds.
Tell me one thing I did recently that mattered.
Sell me an imaginary blanket in a dramatic advert.|20
Make up a lullaby for a sleepy potato.
Do your best silent movie declaration of love.
Name five tiny joys before time runs out.|20
Choose a constellation for us and trace it in the air.
Imitate a kitten seeing rain for the first time.
Give us matching superhero names and powers.
Say “you're wonderful” with three different emotions.
Plan a two-course dinner using only one colour.
Tell a bedtime story in three sentences.
Play an invisible instrument while I guess what it is.|15
Finish “My favourite thing about us is…” twice.
`)
},
Flirty: {
Truth: lines(`
What did you notice about me in the first ten seconds?
When have you caught me trying to look cool?
What tiny gesture of mine makes you blush?
Which outfit of mine deserves a repeat appearance?
What was your first excuse to talk to me?
When did you suspect I liked you back?
How do you try to get my attention without words?
Which nickname makes you melt a little?
What's your idea of a perfect hello kiss?
Which date would you like to relive with a twist?
What does your face give away when you're flirting?
What's an oddly attractive skill I have?
What song would you ask me to slow dance to?
What's your favourite kind of goodbye hug?
Which playful challenge would you let me win?
What would you say if we were meeting for the first time tonight?
Which compliment would make it hard to keep a straight face?
What's the cheesiest line that might actually work on you?
When did you last get butterflies around me?
What do you think my flirting style is?
What do I do when I'm excited that you find cute?
What's a sweet text you secretly hope to wake up to?
Which would you pick, a long hug or three tiny kisses?
What's your favourite excuse to sit close?
What detail would you put in a love note to me?
How would you ask me out using only five words?
What was your most awkward attempt at flirting with me?
What makes a handhold feel special?
What's the best part of watching a film together?
What would you cook to impress me?
What makes you want to steal my hoodie?
Which of our conversations felt like a date?
What kind of eye contact makes you look away first?
What do I do that distracts you mid-sentence?
What would be our signature dance move?
What little surprise would turn an ordinary night into a date?
Which of my laughs is your favourite?
What do you find attractive about the way I think?
What movie genre would our first kiss belong in?
How would you flirt with me if you lost your voice?
`),
Dare: lines(`
Try your worst pickup line with absolute confidence.
Ask me out as if we're in a period drama.
Offer a cosy hug and let me choose how long.
Flirt using only your eyes.|10
Make up a nickname for me that sounds like a dessert.
Propose a date using exactly three questions.
Offer a kiss on the back of my hand.
Give my smile a spectacularly biased review.
Mime getting butterflies when I walk in.
Say my name like it's the last line of a romance film.
Invent a flirty slogan for our imaginary café.
Ask to hold hands and try a secret thumb handshake.
Turn a boring grocery list into a love poem.
Show me your best slow-motion wink.
Whisper a compliment about something I do well.
Offer a forehead kiss with a very formal invitation.
Pretend you're trying to impress me with terrible magic.
Give me three reasons to pick you for a second date.
Describe our chemistry like a science teacher.
Play a round of “who smiles first”.|15
Give an imaginary rose and explain its unusual colour.
Do a seated shoulder shimmy to win my attention.|10
Invent a flirty knock-knock joke.
Give me a compliment that starts with “It's unfair how…”
Offer a cheek kiss and ask which side.
Pretend to forget your pickup line halfway through.
Read an imaginary menu of three date ideas.
Make up a two-line chorus about my eyes.
Ask for a hug using only gestures, then wait for a clear yes.
Try to make me blush without mentioning looks.|20
Show how you'd greet me after a month apart, in mime.
Say “I like you” like you're revealing a state secret.
Describe the perfect kiss using only food metaphors.
Give a dramatic apology for being so charming.
Offer to sit shoulder to shoulder for a tiny duet.|15
Pitch a romantic sequel to our most recent date.
Demonstrate your best “come sit by me” look.
Make up a dance move named after me.
Challenge me to finish “You had me at…”
Send an air kiss in ridiculously slow motion.
`)
},
Spicy: {
Truth: lines(`
What turns a good kiss into one you think about all day?
What kind of lighting puts you in a romantic mood?
Which quiet gesture makes you feel desired?
What would you like me to ask before we get close?
What makes anticipation fun for you?
What kind of touch helps you relax after a long day?
Which part of a slow dance feels most intimate?
What's a turn-on that has nothing to do with looks?
What do you wish I knew about your pace?
How do you like to be invited into a kiss?
What romantic fantasy could we create with just music?
What makes you feel confident initiating affection?
What kind of teasing makes you laugh in a good way?
What is one boundary you want us to honour every time?
What's your favourite way to get cosy after a kiss?
Which scent puts you in the mood for closeness?
When do you feel most magnetic?
What's a romantic scene you've imagined for us?
Would you prefer a hand massage or a shoulder rub tonight?
What kind of compliment makes you feel truly wanted?
What's a good way to check in without breaking the mood?
Which moment between us had the most chemistry?
What do you love about the pause before a kiss?
What would make a quiet night feel luxurious?
What's a romantic cliché you'd secretly like to try?
What do you like hearing when we're close?
How do you show you're in the mood for a cuddle?
What makes a whisper more exciting than a text?
Which small detail makes you remember a kiss?
What would you put on a just-us playlist first?
How do you like affection to start on a sleepy morning?
What's a soft way to tell me you'd like more space?
What kind of kiss suits a rainy evening?
What gives you butterflies even when you expect it?
What's one thing you'd like to slow down and savour?
What would make you feel pampered tonight?
When is silence especially attractive?
What colour makes you feel irresistible?
What's a flirtatious promise you'd enjoy hearing?
What would your ideal last minute before sleep look like?
`),
Dare: lines(`
Offer a slow kiss and let me set the pace.
Ask to give my hands a gentle massage.|30
Describe a romantic evening in a low, unhurried voice.|20
Offer a soft kiss on my shoulder.
Hold my gaze and name one thing you find irresistible.
Ask to trace a tiny heart on my palm.
Whisper a date idea that starts at midnight.
Invite me to sway with you while seated.|30
Ask which kind of hug I want and offer it.
Tell me how you'd set the scene for our perfect kiss.
Offer a gentle shoulder massage and check the pressure.|30
Give me a slow smile before you say my name.|10
Ask to brush your fingertips along my forearm.|15
Describe my most attractive habit as a confession.
Offer a kiss on each cheek, with a pause between.
Ask to rest your forehead against mine.|15
Whisper three words that describe our chemistry.
Ask to hold my hand and give it one gentle squeeze.
Tell me one way I can make you feel desired.
Invite me to pick a slow dance song and hum the opening.
Offer a soft kiss on my wrist.
Describe a kiss as if it were a piece of music.
Ask to sit close and share a quiet moment.|20
Give a sultry reading of the phrase “breakfast is ready”.
Ask me where a gentle kiss would be welcome, then check again.
Tell me what you'd love to hear whispered tonight.
Offer a gentle fingertip massage, one finger at a time.|25
Say “may I kiss you?” in your most charming voice and wait.
Offer a cuddle with my choice of distance.|30
Name a boundary and make up a sweet way to check it.
Invite me to mirror your slow hand movements.|20
Describe the most tempting part of a night in with me.
Offer a lingering kiss on the cheek.
Ask to draw an invisible star on my shoulder.
Tell me the exact moment you wanted to kiss me on a date.
Offer to sit back to back and relax together.|30
Whisper a compliment, then repeat it with a grin.
Give me two gentle ways to be pampered and offer my pick.
Ask to cradle my hand between yours.|20
Finish “Tonight, I'd love it if we…” with a soft invitation.
`)
},
"After Dark": {
Truth: lines(`
secrets:What bedroom preference took you the longest to admit to yourself?
secrets:What's a little luxury you secretly crave in bed?
secrets:When have you felt most confident behind closed doors?
secrets:What's something you wish I understood about the way you unwind in bed?
dream:What would happen in the opening minute of your favourite private fantasy?
dream:If our bedroom could become any imaginary hideaway, what would it look like?
dream:What fantasy do you enjoy keeping purely imaginary?
dream,role:What fictional identities would you give us for a night?
role:Which sounds more tempting to play, mysterious rivals or long-lost lovers?
role:What would your alter ego wear for a date in our room?
role:What would be your opening line as a charming stranger?
touch:Where do you most enjoy a light touch when we're curled up together?
touch:What kind of caress gives you the nicest shivers?
touch:What pressure and rhythm make a massage feel sensual to you?
touch,secrets:What's a favourite kind of touch in bed you've never asked me for?
kiss:What kind of kiss would make you lose your train of thought?
kiss:Where would you love a trail of soft kisses to end?
kiss:What changes a kiss from sweet to electric for you?
tease:What kind of playful suspense makes you lean closer?
tease:How long is the perfect pause before a romantic surprise?
tease:What do you do on purpose because you know it distracts me?
voice:What would you love me to murmur when the lights go out?
voice:Which tone of my voice gets under your skin in the best way?
voice:What intimate compliment would you like to hear more often?
voice,secrets:What do you wish you were bolder about saying in bed?
lead:When would you like me to make the first move?
lead:What makes it easy to change your mind when I'm leading?
lead:What would your ideal night look like if you set the entire pace?
lead,dream:In a fantasy you direct, what's my first cue?
tease,kiss:What do you wish I'd do in the few seconds before our next kiss?
`),
Dare: lines(`
voice,secrets:Complete “Behind closed doors, I'm surprisingly…” with a bedroom confession.
secrets:Share one bedroom wish as a question I can answer later.
secrets:Tell me one private detail you remember about a night we stayed up late.
dream:Describe our dream getaway starting with the moment the bedroom door closes.
dream:Give a private fantasy a movie title and a one-sentence plot.
dream:Describe the lighting, music and mood of your boldest imaginary date.
role:Play a mysterious stranger trying to win a date with me in three lines.
role:Act out a dramatic reunion between two grown-up sweethearts.|25
role:Invent a secret identity and flirt with me in character.|20
role,voice:Whisper an invitation as a royal sending for a secret sweetheart.
touch:Offer a slow shoulder rub over clothing, checking in midway.|40
touch:Ask to trace a lazy spiral from my wrist toward my elbow.|20
touch:Offer a gentle upper-back massage over clothing at my chosen pace.|30
touch:Ask to glide your fingertips over my knuckles as slowly as you can.|15
kiss:Offer one unhurried kiss, then ask if I'd like another.
kiss:Ask to leave a little trail of kisses from my hand to my wrist.
kiss:Offer a soft kiss just below my ear, if that spot is welcome.
kiss,touch:Ask to cup my cheek gently while we share a slow kiss.
tease:Give me your most distracting look, then turn away with a smile.|10
tease:Try to make me blush with nothing but a raised eyebrow and a grin.|15
tease:Mime unwrapping a very intriguing imaginary gift in slow motion.|20
tease,kiss:Ask if I want a kiss, then offer a playful countdown if I say yes.
voice:Whisper a sentence that starts “When it's just us, I want…”
voice:Say my name three ways, sleepy, breathless and completely smitten.
voice:Speak softly about the one thing I do that makes you melt.|15
voice,secrets:Whisper a bedroom compliment you've been saving for the right moment.
lead:Direct a silent duet of glances, smiles and slow turns of the head.|20
lead:Choose the mood for our next minute and invite me to join you.
lead,touch:Ask to guide my hand to a spot on your arm you'd like gently stroked.
lead,role:Play a confident dance instructor and lead a seated, hands-free sway.|25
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
Our first date had chemistry. Unfortunately it was mostly inert gas.
I bought a ceiling fan. It just stands there shouting “Go ceiling!”
My budget and I are seeing other numbers.
I asked the librarian for a book on flirting. She said “Check me out.” I panicked.
What did the blanket say to the bed? I've got you covered.
I told my plants I'm an adult now. A moment of silence for the plants.
I studied all night for an open-book exam. Wrong book. Great novel.
You must be a keyboard. You're just my type, and I keep losing control.
My wallet is like an onion. Opening it makes me cry.
What do you call two birds in love? Tweethearts.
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
I told my suitcase we couldn't afford a holiday. Now I'm dealing with emotional baggage.
Are you Wi-Fi? I feel a connection, but the bedroom signal needs work.
I started a band called 999 Megabytes. We still haven't got a gig.
My cooking is so romantic, even the smoke alarm sings.
My professor said my essay was moving. Straight to the recycling bin.
I used to hate facial hair. Then it grew on me.
I have a thing for curtains. They really know how to set the mood and draw me in.
Adulting is getting excited about a sponge with a handle.
I told you I was good with my hands. Pass the jar. Actually, pass it back.
My love life is like a group project. I'm just glad you showed up.
I tried a joke about paper. It was tearable.
I asked my salary to stay the night. Rent picked it up early.
Why did the banana blush? It saw the salad dressing.
My date said “tell me something dirty”. So I explained the state of my keyboard.
I aced the exam on procrastination. Results coming eventually.
I only know 25 letters of the alphabet. I don't know why.
Our bed is a time machine. One cuddle and suddenly we're late.
I bought a vacuum last week. So far it's collecting dust.
I put “financially stable” on my vision board. The tape was repossessed.
You had me at “I cancelled our plans and made snacks”.
Why can't a nose be twelve inches long? Then it would be a foot.
I tried to be mysterious on our date. Forgot my own name.
I'm great at long division. We can split one dessert for hours.
My fridge light turns on just for me. Finally, someone who's excited to see me at midnight.
I told my alarm we should take a break. It said “see you in nine minutes”.
My maths exam asked me to find X. I'm in a healthy relationship, so I declined.
I like my romance like my tea. Hot, sweet and nowhere near my laptop.
I wanted to end with a joke about a kiss. I couldn't quite land it.
`);
