// One card per line. Optional seconds follow |. After Dark lines begin with topic IDs and a colon.
// Use commas for multiple topic IDs. Unknown tags are excluded from play.
const topics = {
  secrets: "Bedroom secrets",
  dream: "Fantasies",
  role: "Playing a role",
  touch: "Touch & massage",
  kiss: "Kissing",
  tease: "Teasing",
  voice: "Flirty talk",
  lead: "Who goes first"
};
const lines = block => block.trim().split("\n").map(s => s.trim()).filter(Boolean);
const decks = {
Sweet: {
Truth: lines(`
What's your best memory of us?
Were you nervous when we first met?
Which habit did you pick up from me?
What did I do this week that made you smile?
Which song reminds you of me?
How would you spend a day off with me?
When did you first feel safe with me?
What are you proud of us for?
What snack did you love as a kid?
What part of your day do you wish I could see?
What did you learn from me?
What's our funniest inside joke?
When you're sad, do you want advice or company?
What should we still do when we're old?
What's the nicest thing I've said to you?
Which of our plans went wrong but was still fun?
What do you miss most when we're apart?
What should we do together every Sunday?
What made you proud of yourself this week?
Which gift from me would you keep forever?
Rainy dates or sunny dates?
How can I help after a bad day?
Which face of mine makes you laugh?
What should we learn together?
What game would you teach me?
What did you love doing as a kid?
What's our favourite midnight snack?
When did we laugh the hardest together?
What food should we always have at home?
Which silly habit of mine do you like?
When did I make you feel brave?
What's the best choice we made together?
Where would you take me for an hour?
What's the funniest thing we've done together?
What should I ask you about more often?
What date could we plan for ₹100?
When did you feel like I really understood you?
What's one goal we could share this month?
Where should we go together next year?
What's been your favourite part of tonight?
`),
Dare: lines(`
Tell me what you first thought of me.
Copy my laugh.
Name three things you like about me.|15
Copy my face when I hear good news.
Hum a song we both know.
Make me laugh without talking.|15
Give me a funny nickname.
Pick one funny rule for our future home.
Make me laugh using only your eyebrows.|10
Guess my favourite sweet.
Make the face of my favourite emoji.
Plan our next date for under ₹200.
Say something sweet in a sleepy voice.
Copy me when I'm running late.
Show me my hungry face.
Name one weird thing we both do.
Tell me what you missed about me today.
Say “I love you” like a robot.
Name three things we do well together.|10
Tell me your favourite part of our first date.
Say my name five times without smiling.
Guess what I want to eat right now.
Copy the sound of my alarm.
Sing one line about my favourite food.
Copy me trying not to laugh.
Give our future pet a silly name.
Make the sound I make when I'm upset.
Tell me one thing I did that made your day.
Tell me your worst joke.
Sing my name like it's a love song.
Show me “I love you” without making a heart.
Name five things that make us both smile.|15
Tell me a joke only we understand.
Give me your best puppy eyes.|10
Pick a funny superpower for me.
Say “I missed you” in an angry voice.
Guess what I'd order for dinner.
Pick something fun for us to do this week.
Play an air guitar for me.|15
Tell me what you like most about us.
`)
},
Flirty: {
Truth: lines(`
What did you notice first about me?
When did I try too hard to look cool?
What do I do that makes you blush?
Which outfit should I wear again?
Why did you first talk to me?
When did you know I liked you too?
How do you get me to look at you?
What do you like me to call you?
How would you like me to kiss you when we meet?
Which date would you love to repeat?
How do you know when I'm flirting?
What do I do well that you find hot?
Which song would you slow dance to with me?
Have you ever come back for one more kiss?
Would you let me win just to see me smile?
If we met today, would you ask me out?
What could I say to make you blush right now?
Which cheesy line would work on you?
When did I last make your heart beat faster?
Am I shy or bold when I flirt?
What do I do when I'm happy that you find cute?
What text would you love to wake up to?
One long kiss or three quick ones?
Have you made an excuse just to see me?
What would you write in a love note to me?
Who's better at flirting, you or me?
When were you too shy to flirt with me?
When did you almost kiss me?
Have you ever watched me more than the movie?
What would you cook to impress me?
Which of my clothes would you steal?
Which chat of ours felt like a date?
Who looks away first when our eyes meet?
What do I do that makes you forget your words?
Which song makes you want to dance with me?
What surprise would make your night?
Which of my laughs do you like best?
What's the hottest thing I've said to you?
Who was more nervous before our first kiss?
How do you flirt without talking?
`),
Dare: lines(`
Use your cheesiest pickup line on me.
Ask me out like a Bollywood hero.
Make me blush in five words.
Flirt with just your eyes.|10
Give me a nickname just for us.
Ask me out without saying “date.”
Tell me what you were too shy to say when we met.
Tell me how my smile makes you feel.
Show me your face when I text you.
Say my name like you're about to kiss me.
Tell me when you last dressed up just for me.
Use my name in a flirty line.
Say “I miss you” without using the word “miss.”
Wink at me three times without smiling.
Whisper one cute thing you've never told me.
Ask me for a kiss like a shy movie hero.
Show me how you try to look cool around me.
Give me one reason to go on another date with you.
Tell me what made you start liking me.
See who smiles first.|15
Say the sweetest thing you can think of.
Show me your happy dance when I text back.|10
Tell me a flirty joke.
Tell me when I look too good to ignore.
Ask for a kiss with just a look. Wait for a yes.
Show me how you act when I catch you staring.
Say something flirty in a serious voice.
Pick a date for us that costs nothing.
Ask me out in a whisper.
Make me blush without talking about my looks.|20
Show me your best “I missed you” face.
Say “I like you” like it's a big secret.
Tell me what you remember about our first kiss.
Say sorry for being cute without smiling.
Tell me what you'd text me after a great date.
Pick one thing you'd change about our last date.
Flirt like we just met.|15
Show me a dance move you'd use to impress me.
Tell me when you knew you liked me.
Ask me out in your funniest voice.
`)
},
Spicy: {
Truth: lines(`
Which kiss of ours do you still think about?
Lights on, low or off?
What do I do that makes you feel special?
Do you want me to ask before every kiss?
Do you like a pause before a kiss?
What kind of touch helps you relax?
What do you like most about slow dancing?
What's one turn-on that isn't about looks?
When do you want me to slow down?
Do you like it when I whisper “Can I kiss you?”
Which song makes you want to kiss me?
Are you shy about making the first move?
What do you secretly like being teased about?
What's one thing you don't want to try?
What should I say after a really good kiss?
Which smell reminds you of me?
When do you feel the hottest?
What have you imagined us doing alone?
If we had five minutes alone, what would you do?
What words make you feel wanted?
Do you like it when I ask “Want another kiss?”
When could you not stop thinking about me?
What do you think about just before we kiss?
A night at home or a night in a hotel?
Would you kiss me in the rain?
What do you like hearing when we're close?
How do you show me you want a kiss?
What sounds better in a whisper than a text?
What made our best kiss so good?
What song would you play on a night alone?
Would you like a good morning kiss?
How do you tell me you need a break?
Do you like quick kisses or long ones?
What still makes you nervous in a good way?
Which part of a date do you wish lasted longer?
What would you like me to do for you tonight?
Quiet time or flirty talk?
What colour do you feel hottest in?
What should I wear on our next date?
What would you like to hear before sleep?
`),
Dare: lines(`
Ask me for a slow kiss.
Tell me your biggest turn-on.
Whisper what you want when the lights go out.
Ask me if I want one long kiss or two short ones.
Tell me why you want to kiss me.
Make me blush with one question.
Tell me what you'd love to do at midnight.
If we both say yes, slow dance without music.|30
Tell me when I last looked hot without trying.
Tell me a new way you'd like us to kiss.
Whisper what you thought when you saw me tonight.
Say my name in your hottest voice.
Ask me a flirty question you've been too shy to ask.
Tell me what I do that makes you lose focus.
Ask me where I'd like a kiss.
Tell me what you'd do if I said “Come closer.”
Whisper two things you find hot about me.
Ask for a kiss without saying “kiss.”
Tell me one thing you want me to do more often.
Pick a song you'd love to kiss me to.
Ask me out for a midnight date in a soft voice.
Tell me what you liked most about our last kiss.
Look me in the eyes and say what you want.
Make “I'm going to bed” sound flirty.
If we both say yes, kiss my neck softly.
Tell me what you'd love to hear me whisper.
Say the boldest text you almost sent me.
Ask for a goodnight kiss in a shy voice.
Ask me if I like teasing or kissing more.
Tell me one thing you don't want to do tonight.
Say the dare you hoped you'd get.
Tell me what would keep you up late with me.
Tell me why you almost kissed me last time.
Make me blush without saying a word.|15
Tell me what you love about the way I kiss.
Whisper what would make you forget the movie.
Tell me when it's hard to look away from me.
If we both want a kiss, wait three seconds first.
Tell me one thing you've done to turn me on.
Tell me what you'd love to try tonight.
`)
},
"After Dark": {
Truth: lines(`
secrets:What do you like most in bed?
secrets:What are you too shy to ask for in bed?
secrets:When do you feel sexiest with me?
secrets:What helps you relax in bed with me?
dream:What's one fantasy you have about us?
dream:Where do you picture us spending a night alone?
dream:What's fun to imagine but not to try?
dream,role:Would you like to pretend we just met?
role:Would you rather play my secret crush or my ex?
role:Who would you like me to pretend to be?
role:If we played strangers, who would flirt first?
touch:Where do you like a soft touch in bed?
touch:What kind of touch gives you goosebumps?
touch:Do you like a light or firm massage?
touch,secrets:Where do you wish I'd touch you more?
kiss:Where do you like being kissed most?
kiss:Do you like kissing in the dark?
kiss:Would you like a kiss just below your ear?
kiss:What makes a kiss feel hot?
tease:How do you like me to tease you?
tease:What do you like making me wait for?
tease:What do you do just to distract me?
voice:What should I whisper when the lights go out?
voice:When does my voice sound hottest?
voice:What should I say more when we're alone?
lead:Do you like it when I make the first move?
lead,tease:Who likes teasing more, you or me?
lead:What don't you want me to do tonight?
lead:Who picks what we do tonight, you or me?
lead,dream:In your fantasy, who makes the first move?
`),
Dare: lines(`
voice,secrets:Whisper one thing you're shy about asking for in bed.
secrets:Tell me something you've always wanted to try in bed.
secrets:Tell me a secret thought you had last night.
dream:Pick a place for a night alone with me.
dream:Tell me one fantasy about us you've never shared.
dream:Tell me which part of your fantasy you'd try tonight.
role:Ask me out like we just met.
role:Pretend I'm your crush and tell me how you feel.
role:Flirt with me like it's our first date.|20
role,voice:Pretend it's a secret date. Whisper why you came.
touch:If I say yes, give me a slow shoulder massage.|40
touch:Tell me where you want a soft touch right now.
touch:If we both say yes, give me a gentle back massage.|30
touch:Show me on your shoulder how you like to be touched.
kiss:Ask me if I want a slow kiss or a quick one.
kiss:If we both want a kiss, let me pick the speed.
kiss:Ask if I want a soft kiss below my ear.
kiss,touch:Ask if you can hold my face and kiss me slowly.
tease:Try to make me look away first without talking.|15
tease:Tell me how you try to make me blush.
tease:Tell me what you think I secretly like.
tease,kiss:If we both want a kiss, let me count down from five.
voice:Whisper what you want when it's just us.
voice:Say my name like you've missed me all night.
voice:Say what drives you crazy about me in a low voice.
voice,secrets:Whisper one thing you love about me in bed.
lead:Tell me one thing you want me to do first tonight.
lead:Ask me if I'd like to try your favourite dare.
lead,touch:Tell me where you'd like a massage to start.
lead,role:Be my dance teacher. Show me one flirty move.|20
`)
}
};
const jokes = lines(`
I asked for space. You moved over two inches.
Why did the phone blush? It saw my search history.
My bank asked if I wanted a loan. I said I wanted a gift.
I wore two watches. I still had no time.
My date was hot. The fan was broken.
I opened my maths book. Too many problems.
I asked for a sign. My phone said “Low battery.”
You stole my heart. Can I have my hoodie back?
My wallet is like an onion. I open it and cry.
I tried to wink. Now you think I have dust in my eye.
What did the blanket say? “I've got you covered.”
I bought a plant to learn how to care for things. RIP.
I studied all night. Wrong chapter.
Are you my charger? I need you by my bed.
My salary came in at ten. Rent took it at ten past.
Why did the banana blush? It saw the salad dressing.
My phone is on airplane mode. Why am I still here?
My date asked about my future. I said “Dessert?”
I have a joke about building a house. It's not done yet.
I cleaned my room and paid my bills. Then I woke up.
You said “Come over, I'm alone.” So I brought snacks.
The exam said “Give a reason.” I wrote “Just a feeling.”
We joined a gym together. We're working things out.
I got a book about glue. I can't put it down.
My big plan for today? Find the other sock.
I asked a calendar out. It had too many dates.
I checked my savings. Even the zero looked lonely.
I asked for something hot in bed. You brought soup.
Why did the dog sit in the shade? He didn’t want to be a hot dog.
Our date was so quiet I heard my stomach say hello.
I failed geography. No idea where I went wrong.
I told my pillow a secret. It slept on it.
I packed for a trip. My bank said “Unpack.”
Are you Wi-Fi? I feel something, but it's weak in here.
Why was six scared of seven? Seven ate nine.
I cooked a hot dinner. The smoke alarm loved it.
My teacher said my paper was special. I failed alone.
I used to hate my beard. Then it grew on me.
You said “Turn me on.” So I found the light switch.
Being an adult is getting excited about a new pan.
I said I'm good with my hands. Please open this jar.
We finish each other's… fries. Mostly mine.
I asked my crush for a date. She said “Today is Friday.”
My rent and I have a date every month. I always pay.
What did one wall say to the other? See you at the corner.
You said “Talk dirty.” I said “The dishes. The floor.”
I was going to stop being lazy. Maybe tomorrow.
I know 25 letters. I don't know Y.
One kiss before we leave? Great. Now we're late.
I bought a vacuum. It's just collecting dust.
I made a plan to get rich. Step one costs money.
You had me at “I ordered extra cheese.”
Why is the bed so good at secrets? It's under cover.
I tried to act cool on our date. I forgot my name.
I said we'd split dessert. I meant you get the plate.
My fridge lights up when it sees me. Take notes.
I asked my alarm for a break. It gave me nine minutes.
My exam said “Find X.” Sorry, I've moved on.
I like my tea like my dates. Hot and a little sweet.
Want a joke about a kiss? Short one or long one?
`);
