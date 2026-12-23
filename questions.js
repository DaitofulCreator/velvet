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
How can I tell when you need quiet company?
What do you hope we still do when we're old?
What nice thing did I say that you still remember?
Which plan went wrong but turned out to be fun?
What does home sound like to you?
Which little tradition should we start tonight?
What made you proud of yourself lately?
What should we save to look at in ten years?
Are we more like summer or winter? Why?
How can I help when you have a bad day?
Which face of mine can you copy best?
What new thing should we learn together?
What's something you want us to learn from scratch?
What did you love doing as a kid that we could try?
Which meal would you name after us?
What's your favourite memory of laughing together?
What would our dream kitchen always have in stock?
Which weird habit of mine would you miss?
What made you feel brave recently?
What would you thank our past selves for?
What one-hour adventure should we plan?
What funny thing about us belongs in a cartoon?
What do you wish I asked you about more often?
How would you spend a rainy day with just ₹100?
When did you feel especially understood by me?
What's a promise you can make to yourself this month?
What would you tell us today if you could see our future?
If tonight had a title, what would it be?
`),
Dare: lines(`
Tell me two true things and one lie about our first date. Let me guess the lie.
Tell the story of how we met like a cricket match.
Say three things you like about me. You can't use ‘cute’ or ‘nice’.|15
Act out a funny memory without talking. I'll guess what it is.
Make up a funny song about our last fight over food.
Try to make me laugh by speaking like a king.|15
Give me a funny award and explain why I won.
Describe our dream house. Add one silly rule for each room.
Make me laugh using only your eyebrows.|10
Invent a dessert inspired by my personality.
Pick three emojis that fit me. Act them out.
Make our next date sound like a scary movie.|20
Make up a tiny poem that rhymes with moon.
Act like me when I'm late and trying to get ready.
Give a weather report for my mood when I'm hungry.
Give our fake pet a name and act like it just ate my dinner.
Tell me a sweet story using the words ‘pizza’, ‘ghost’ and ‘us’.
Speak like a robot learning about love.|15
Tell me three things we'd be great at as a team.|10
Tell our story in exactly six words.
Show me around this room like it's a five-star hotel.|20
Make up a secret code for ‘save me the last bite’.
Give me a big speech to help me get out of bed on Monday.
Sing a sentence about your favourite meal.
Copy my face when I'm trying to hide a laugh.
Make up a holiday just for us. What silly rule do we follow?
Describe a perfect morning using only sounds.
Tell me one thing I did that made your day. Let me guess when.
Try to sell me a magic pillow that fixes bad moods.|20
Sing a sleepy song about a potato trying to find love.
Act out ‘I love you’ without talking or making a heart.
Name five things that make us both smile.|15
Make up a news story about us winning a lifetime supply of snacks.
Imitate a kitten seeing rain for the first time.
Give us superhero names and one useless power each.
Say ‘I missed you’ like you're angry, sleepy, then super happy.
Plan dinner using only foods that start with the same letter.
Tell a bedtime story in three sentences.
Play an air guitar solo like you're trying to win me back.|15
Finish “My favourite thing about us is…” twice.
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
Which date would you like to relive with a twist?
How can I tell when you're flirting?
What's an oddly attractive skill I have?
What song would you ask me to slow dance to?
What would make you turn back for one more kiss?
What game would you let me win just to see me smile?
What would you say if we were meeting for the first time tonight?
What could I say to make you blush right now?
What silly pickup line would actually work on you?
When did you last get butterflies around me?
What do you think my flirting style is?
What do I do when I'm excited that you find cute?
What's a sweet text you secretly hope to wake up to?
Would you pick one long kiss or three quick ones?
Have you ever made up a reason to spend more time with me?
What detail would you put in a love note to me?
How would you ask me out using only five words?
What was your most awkward attempt at flirting with me?
When did you almost kiss me but change your mind?
Have you ever missed part of a movie because you were looking at me?
What would you cook to impress me?
What makes you want to steal my hoodie?
Which of our conversations felt like a date?
What kind of eye contact makes you look away first?
What do I do that distracts you mid-sentence?
What song would make you pull me into a dance?
What little surprise would turn an ordinary night into a date?
Which of my laughs do you like best?
What have I said that made you think ‘wow, that's hot’?
Would our first kiss fit a comedy or a love story?
How would you flirt with me if you lost your voice?
`),
Dare: lines(`
Use your worst pickup line. Act like it works every time.
Ask me out like the hero of a Bollywood movie.
Try to make me blush in five words. No ‘love’ or ‘cute’.
Flirt using only your eyes.|10
Make up a nickname for me that sounds like a dessert.
Ask me out using three questions. I can only say yes or no.
Tell me what you thought when you first saw me. Now say what you wish you'd said.
Rate my smile like a food critic who just fell in love.
Act like I just walked in and you forgot how to flirt.
Say my name like it's the last line of a romance film.
Pretend you run a café. Flirt with me while taking my order.
Make up a pickup line using the first thing you see in this room.
Turn a boring grocery list into a love poem.
Try to wink at me three times without smiling.
Whisper something you like about me that you've never said before.
Ask for a kiss like you're asking for a pay raise. Wait for my answer.
Pretend you're trying to impress me with terrible magic.
Give me three reasons to go on a date with you. Make one a lie.
Explain why we're good together like it's a maths problem.
Play a round of “who smiles first”.|15
Make up a cheesy ad for a date with you.|20
Make up a dance to show how you feel when I text back.|10
Invent a flirty knock-knock joke.
Finish ‘It's unfair how good you look when…’
Tell me how you'd ask for a kiss without using the word ‘kiss’.
Pretend to forget your pickup line halfway through.
Give me a flirty line that sounds sweet at first but has a second meaning.
Give me three date ideas. One costs ₹0, one ₹100 and one ₹1 lakh.
Try to make me say ‘yes’ to a date using only song names.
Make me blush without talking about my looks.|20
Act out seeing me after a month apart. No words or touching.
Say ‘I like you’ like you're telling me a big secret.
Describe our first kiss using only words for food.
Say sorry for making me fall for you. Keep a straight face.
Take turns adding one word to make the world's worst pickup line.|20
Plan part two of our last date. Add a funny surprise.
Flirt with me like we just matched on a dating app. I'll reply out loud.
Make up a dance move named after me.
Challenge me to finish “You had me at…”
Ask me for a date in a fake voice. Stay in character until I answer.
`)
},
Spicy: {
Truth: lines(`
What turns a good kiss into one you think about all day?
What lights would you pick for a romantic night?
What do I do that makes you feel wanted?
What would you like me to ask before we get close?
What makes waiting for a kiss fun?
What kind of touch helps you relax after a long day?
What part of a slow dance makes your heart beat faster?
What's a turn-on that has nothing to do with looks?
When would you like me to slow down?
How do you like to be invited into a kiss?
What dream date could we try with just one song?
What helps you make the first move?
What kind of teasing makes you laugh in a good way?
What's one thing you always want me to ask about first?
What do you want me to say after a really good kiss?
Which scent puts you in the mood for closeness?
When do you feel the hottest?
What have you imagined us doing on a night alone?
If you could plan the first five minutes of tonight, what would happen?
What words make you feel wanted?
How should I ask if you're enjoying a kiss?
When was it hardest to stop thinking about me?
What goes through your mind right before we kiss?
What would make a night at home feel like a fancy hotel stay?
What cheesy movie moment would you love to try with me?
What do you like hearing when we're close?
How do you let me know you want me to kiss you?
What would sound better in a whisper than in a text?
What do you remember most about our best kiss?
What song would you play for a night alone with me?
What would make waking up next to me extra fun?
How would you tell me you need a break?
What kind of kiss suits a rainy evening?
What still gives you butterflies every time?
Which part of a date do you wish lasted longer?
What would you love me to do just for you tonight?
When is saying nothing hotter than talking?
What colour makes you feel the sexiest?
What would you love me to promise you for our next date?
What would your ideal last minute before sleep look like?
`),
Dare: lines(`
Ask for a slow kiss. If I say yes, let me set the pace.
Tell me two things that turn you on. Let me guess which one you noticed first.
Describe a perfect night with me. Start with ‘The door closes and…’|20
Give me two choices for a kiss. Ask if I want either one.
Look me in the eyes and tell me what makes you want to kiss me.
Try to make me blush using only questions.|20
Whisper a date idea that starts at midnight.
Make up a slow dance where every time we smile, we have to say something flirty.|30
Tell me the last time I looked hot without trying. Act out what I was doing.
Describe a kiss you'd like to try. Leave out one detail for me to guess.
Tell me how you would flirt if we had to keep our date a secret in a movie.|30
Say my name like you're trying to make me forget what I was saying.
Tell me one thing you've wanted to ask me on a date but felt too shy to say.
Finish ‘I can't focus when you…’ three different ways.
Ask if I want two kisses. If yes, let me pick where and when for each one.
Act like we're on a first date and you want a second one tonight.|20
Whisper three things about me you find hot. No repeats.
Make up a secret code for ‘I'd love a kiss’. Try it out and wait for my answer.
Tell me a small thing I do that makes you feel wanted. Now say how you'd ask for it.
Pick a song for our first slow dance. Change one line to make it about us.
Sell me on a midnight date in just ten words.
Describe our last kiss like a sports replay. Add slow motion.
Try to get me to say ‘wow’ with one flirty line.
Make ‘breakfast is ready’ sound as hot as you can.
Ask where I'd like a kiss. If we're both up for it, give me one there.
Tell me what you'd love to hear me whisper tonight.
Say one line you'd use to flirt with me today, then one you'd use at age 80.
Ask for a kiss in your sweetest voice, then your boldest. Let me pick either or neither.
Play ‘Would you rather?’ Give me two bold date ideas and tell me your pick too.
Name one thing you don't want tonight and one thing you might like.
Take turns saying ‘I dare you to…’ with silly, flirty endings. Just talk.|20
Tell me how you'd turn a boring evening into a date worth staying up for.
Tell me how you knew you wanted to kiss me. Give me three clues to guess the day.
Ask me to pick a word. Use it in a flirty line before time runs out.|15
Act out what you were thinking the last time we almost kissed.
Pretend we have one minute before a movie starts. Use one line to make me forget the movie.
Whisper something sweet, then change one word to make it bold.
Make up a rule for a kissing game. Ask me if I'd like to try it.
Give me two true stories and one lie about times you wanted to kiss me. Let me guess.
Finish ‘Tonight, I'd love it if we…’ and ask how I feel about it.
`)
},
"After Dark": {
Truth: lines(`
secrets:What took you a while to realise you like in bed?
secrets:What's one thing you'd love to try in bed but feel shy asking for?
secrets:When have you felt the sexiest with me?
secrets:What helps you feel relaxed when we're alone in bed?
dream:How does your favourite fantasy about us start?
dream:If our bedroom could turn into any place tonight, where would we be?
dream:What do you like to dream about but don't want to try?
dream,role:Who would we pretend to be in your favourite fantasy?
role:Would you rather play two people who love to argue or two exes who still like each other?
role:If you played a movie star on a secret date with me, what would you wear?
role:If we pretended we'd just met, how would you flirt with me?
touch:Where do you like a soft touch when we're in bed?
touch:What kind of touch gives you goosebumps?
touch:How do you like a massage to start?
touch,secrets:What's a favourite kind of touch in bed you've never asked me for?
kiss:What kind of kiss would make you forget what you were saying?
kiss:Which of our kisses would you want to try again in the dark?
kiss:Where would you want a line of soft kisses to end?
kiss:What makes a sweet kiss turn hot?
tease:How do you like me to tease you?
tease:What do you love making me wait for?
tease:What do you do on purpose just to make me lose focus?
voice:What do you want me to whisper when the lights go out?
voice:When does my voice sound the hottest to you?
voice:What do you wish I'd say more when we're alone?
lead:When would you like me to make the first move?
lead,tease:When you're in charge, how do you like to tease me?
lead:When I take the lead, how can I make it easy for you to say ‘stop’?
lead:What would we do first if you planned the whole night?
lead,dream:If you were in charge of a dream date, what would you ask me to do first?
`),
Dare: lines(`
voice,secrets:Finish ‘One thing I've been too shy to say in bed is…’
secrets:Tell me one thing you'd like to try in bed. Ask how I feel about it.
secrets:Tell me a secret thought you had the last time we stayed up late.
dream:Describe a dream night with me. Start when the bedroom door closes.
dream:Give your fantasy a movie name. Tell me the story in one line.
dream:Tell me where your boldest dream date starts and how it ends.
role:Pretend we just met. Try to get a date with me in three lines.
role:Pretend we're old flames meeting again after years. What do you say first?|25
role:Pick a fake name and a job. Flirt until I guess your job.|20
role,voice:Play a prince or princess. Whisper why you asked me to meet you at midnight.
touch:Offer a slow shoulder massage over my clothes. Ask if it feels good halfway through.|40
touch:Name two places you'd like a soft touch. Let me guess which one makes you blush.
touch:Offer a gentle back massage over my clothes. If I say yes, let me pick the speed.|30
touch:Tell me how you'd like a massage to start. Show me on your own shoulder.|15
kiss:Ask for one slow kiss. If I say yes, pause after it and ask if I'd like another.
kiss:Ask if I want a kiss that starts sweet and gets bolder. Let me set the pace.
kiss:Ask if I want a soft kiss just below my ear. Wait for a yes.
kiss,touch:Ask if you can hold my face gently and kiss me slowly.
tease:Try to make me look away first. You can wink but you can't laugh.|15
tease:Tell me one thing you know makes me blush. Try to top it in five words.
tease:Start a flirty sentence and leave out the last word. Give me three guesses.
tease,kiss:Ask if I want a kiss. If yes, let me pick a countdown or a surprise.
voice:Whisper a sentence that starts “When it's just us, I want…”
voice:Say my name like you're sleepy, then shy, then madly in love.
voice:Tell me in a low voice what I do that drives you crazy.|15
voice,secrets:Whisper something you love about me in bed but haven't said yet.
lead:Make up three rules for a dream date. Let me change one.
lead:Plan our next minute using three choices. Let me say yes or no to each one.
lead,touch:Talk me through your perfect massage. Tell me where to start and when to slow down.
lead,role:Play a dance teacher who's trying to flirt. Teach me two moves without getting shy.|25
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
