const topics=['Check-in','Boarding','Umbuchung','Gepäcksuche','Kundenservice','Lounge','Assistenz','Orientierung','Zahlen & Namen','Alltag','Durchsagen']
const raw=`Where can I check in?|I can check you in here.|Ich kann Sie hier einchecken.
What do you need?|May I see your travel documents, please?|Darf ich bitte Ihre Reisedokumente sehen?
I've already checked in online.|Do you have any bags to check in?|Möchten Sie Gepäck aufgeben?
Where do I put this?|Please place your suitcase on the belt.|Stellen Sie Ihren Koffer bitte aufs Band.
Is my bag too heavy?|Let's check your baggage allowance.|Prüfen wir Ihre Freigepäckmenge.
Can I take this on board?|Could you put it in the bag sizer, please?|Könnten Sie es bitte in den Gepäckrahmen stellen?
Can I choose a seat?|Would you prefer a window or an aisle seat?|Möchten Sie lieber einen Fenster- oder Gangplatz?
We'd like to sit together.|I'll see if there are two seats together.|Ich schaue, ob zwei Plätze nebeneinander frei sind.
Where does my bag go?|Your bag is checked through to Rome.|Ihr Gepäck ist bis Rom durchgecheckt.
What is this sticker?|Please keep your baggage receipt.|Bewahren Sie bitte Ihren Gepäckbeleg auf.
My phone is dead.|I can print your boarding pass for you.|Ich kann Ihnen die Bordkarte ausdrucken.
Do I need to pay extra?|Let me check the fee for an extra bag.|Ich prüfe die Gebühr für ein zusätzliches Gepäckstück.
Can I check in my bike?|Please take it to the oversized baggage counter.|Bringen Sie es bitte zum Sperrgepäckschalter.
Which flight do you mean?|What is your final destination?|Was ist Ihr endgültiges Reiseziel?
Is that everything?|Here are your documents. Have a pleasant flight!|Hier sind Ihre Unterlagen. Guten Flug!

Can we get on now?|We'll start boarding in a few minutes.|Wir beginnen in ein paar Minuten mit dem Einsteigen.
When is my turn?|Which boarding group are you in?|In welcher Boardinggruppe sind Sie?
Where can I find my group?|It's printed on your boarding pass.|Sie steht auf Ihrer Bordkarte.
I'm in group five.|Please wait until we call your group.|Warten Sie bitte, bis wir Ihre Gruppe aufrufen.
Is this the queue for Dublin?|Yes, please join the queue on the left.|Ja, stellen Sie sich bitte links an.
What should I show you?|Please have your boarding pass ready.|Halten Sie bitte Ihre Bordkarte bereit.
The reader isn't working.|Could you turn the screen towards the scanner?|Könnten Sie den Bildschirm zum Scanner drehen?
It still doesn't work.|Let me scan it for you.|Ich scanne sie für Sie.
Are we walking to the plane?|A bus will take you to the aircraft.|Ein Bus bringt Sie zum Flugzeug.
Can I still board?|Let me check if the gate is still open.|Ich prüfe, ob das Gate noch geöffnet ist.
Why do you need my bag?|There is very little space left in the overhead bins.|In den Gepäckfächern ist nur noch wenig Platz.
Is this the gate for Paris?|That flight now leaves from gate B twelve.|Dieser Flug startet jetzt an Gate B zwölf.
I'm on the waiting list.|Please check the screen for your seat number.|Schauen Sie bitte auf der Anzeige nach Ihrer Sitznummer.
Can my children come with me?|Please stay together as a family.|Bleiben Sie bitte als Familie zusammen.
Which way now?|Please follow the signs to the aircraft.|Folgen Sie bitte den Schildern zum Flugzeug.

Why is everyone waiting?|I'm sorry, your flight has been cancelled.|Es tut mir leid, Ihr Flug wurde annulliert.
Can I fly later?|Let me check the next available flight.|Ich prüfe den nächsten verfügbaren Flug.
Is there a direct flight?|The next direct flight is tomorrow morning.|Der nächste Direktflug geht morgen früh.
I must get there today.|Would a flight via Vienna work for you?|Wäre ein Flug über Wien für Sie möglich?
What time would I arrive?|You would arrive at half past eight this evening.|Sie würden heute Abend um halb neun ankommen.
Will I make my connection?|How much time do you have between flights?|Wie viel Zeit haben Sie zum Umsteigen?
I missed my flight.|May I have your booking reference?|Darf ich Ihre Buchungsnummer haben?
Can you change my ticket?|I can offer you a seat on the evening flight.|Ich kann Ihnen einen Platz auf dem Abendflug anbieten.
Can we both go?|I'll check whether I can rebook you together.|Ich prüfe, ob ich Sie zusammen umbuchen kann.
Is my new flight confirmed?|Your new booking is confirmed.|Ihre neue Buchung ist bestätigt.
Where is my new ticket?|I've sent the details to your email address.|Ich habe die Angaben an Ihre E-Mail-Adresse geschickt.
Will my bags follow me?|I'll check where your bags are going.|Ich prüfe, wohin Ihr Gepäck geht.
Do I get a hotel?|Let me check what assistance is available.|Ich prüfe, welche Unterstützung verfügbar ist.
When will we know more?|We expect an update in twenty minutes.|Wir erwarten in zwanzig Minuten neue Informationen.
What about a refund?|I can show you how to request a refund.|Ich kann Ihnen zeigen, wie Sie eine Erstattung beantragen.

My suitcase hasn't arrived.|Which flight did you arrive on?|Mit welchem Flug sind Sie angekommen?
Is this the right belt?|Bags from Lisbon are on belt six.|Gepäck aus Lissabon kommt auf Band sechs an.
Everyone else has their bags.|Let's file a delayed baggage report.|Nehmen wir eine Gepäckverspätungsmeldung auf.
Do you need my ticket?|Do you have your baggage tag number?|Haben Sie Ihre Gepäckanhängernummer?
What information do you need?|Could you describe your suitcase?|Könnten Sie Ihren Koffer beschreiben?
It's a large suitcase.|Is it a hard or a soft case?|Ist es ein Hart- oder Weichschalenkoffer?
It's dark blue.|Does it have any special features?|Hat er besondere Merkmale?
It has a red ribbon.|Is there a name tag on the handle?|Ist ein Namensschild am Griff?
I'm staying in a hotel.|What is your local address?|Wie lautet Ihre Adresse vor Ort?
I'm leaving soon.|How long will you be staying there?|Wie lange bleiben Sie dort?
Can you call me?|What is the best number to reach you on?|Unter welcher Nummer erreichen wir Sie am besten?
How do I track my bag?|Use this reference number to check the status.|Prüfen Sie den Status mit dieser Vorgangsnummer.
When will it arrive?|I can't confirm a delivery time yet.|Ich kann noch keine Lieferzeit bestätigen.
My wheel is broken.|Could you show me the damage?|Könnten Sie mir den Schaden zeigen?
I've left a scarf on the plane.|I'll help you contact lost property.|Ich helfe Ihnen, das Fundbüro zu kontaktieren.

I've been waiting for hours!|I'm sorry you've had to wait so long.|Es tut mir leid, dass Sie so lange warten mussten.
This is really frustrating!|I understand how frustrating this is.|Ich verstehe, wie frustrierend das ist.
Nobody has helped me.|Let's go through your options together.|Gehen wir Ihre Möglichkeiten zusammen durch.
You've got the wrong booking.|Thank you for pointing that out.|Danke, dass Sie mich darauf hinweisen.
I already told you!|I'm sorry. Could you repeat the last part?|Entschuldigung. Könnten Sie den letzten Teil wiederholen?
Can you promise I'll get there?|I don't want to give you the wrong information.|Ich möchte Ihnen keine falsche Auskunft geben.
Can I speak to your manager?|I'll ask my supervisor to join us.|Ich bitte meine Führungskraft dazuzukommen.
Why is this taking so long?|I'm still waiting for a reply.|Ich warte noch auf eine Antwort.
What are you doing about it?|I'm checking this with our team now.|Ich kläre das gerade mit unserem Team.
That doesn't help me.|What would work best for you?|Was würde Ihnen am besten helfen?
I don't understand.|Let me explain that in a different way.|Ich erkläre das noch einmal anders.
Can you write it down?|Of course. Here are the details.|Natürlich. Hier sind die Angaben.
Where can I complain?|I can show you where to send your feedback.|Ich kann Ihnen zeigen, wohin Sie Ihre Rückmeldung schicken können.
Have you sorted it out?|Thank you for your patience. It's all sorted now.|Danke für Ihre Geduld. Jetzt ist alles geklärt.
Thank you for helping.|Is there anything else I can help you with?|Kann ich sonst noch etwas für Sie tun?

Can I use the lounge?|Let me check your lounge access.|Ich prüfe Ihre Zugangsberechtigung zur Lounge.
Do you need my card?|May I see your frequent flyer card?|Darf ich Ihre Vielfliegerkarte sehen?
Can I bring a friend?|I'll check the guest policy for you.|Ich prüfe die Gästeregelung für Sie.
Is there a quiet area?|The quiet area is at the back.|Der Ruhebereich ist hinten.
Where can I work?|There are desks by the windows.|An den Fenstern stehen Schreibtische.
How do I get online?|The network name is on this sign.|Der Netzwerkname steht auf diesem Schild.
Can I charge my phone?|There's a power socket next to your seat.|Neben Ihrem Sitz ist eine Steckdose.
Are there any showers?|I can add your name to the shower waiting list.|Ich kann Sie auf die Warteliste für eine Dusche setzen.
Where are the drinks?|Drinks are available at the far end of the buffet.|Getränke finden Sie am anderen Ende des Buffets.
Does this contain nuts?|I'll ask the catering team to check the ingredients.|Ich bitte das Catering-Team, die Zutaten zu prüfen.
Will you call my flight?|Please keep an eye on the departure screens.|Behalten Sie bitte die Abfluganzeigen im Blick.
How far is my gate?|It's about a ten-minute walk from here.|Von hier sind es etwa zehn Minuten zu Fuß.
Can I have a receipt?|Would you like a printed receipt?|Möchten Sie eine gedruckte Quittung?
Is there room for us?|Let me find a free table for you.|Ich suche einen freien Tisch für Sie.
I'm leaving now.|Enjoy the rest of your journey.|Eine schöne Weiterreise.

I need some help.|What kind of assistance would you like?|Welche Unterstützung wünschen Sie?
I can't walk very far.|Would you like me to arrange a wheelchair?|Soll ich einen Rollstuhl für Sie organisieren?
I've booked assistance.|Let me check your assistance request.|Ich prüfe Ihre Assistenzanfrage.
Where should I wait?|Please take a seat at the meeting point.|Nehmen Sie bitte am Treffpunkt Platz.
I can't use stairs.|I'll check the step-free route for you.|Ich prüfe den stufenlosen Weg für Sie.
I can't see the sign.|Would you like me to read it out to you?|Soll ich es Ihnen vorlesen?
I can't hear you very well.|Would it help if I wrote this down?|Würde es helfen, wenn ich das aufschreibe?
Please speak more slowly.|Of course. I'll explain one step at a time.|Natürlich. Ich erkläre es Schritt für Schritt.
I'm travelling alone.|Would you like someone to come with you?|Möchten Sie, dass Sie jemand begleitet?
My daughter is flying alone.|Who will meet her at the destination?|Wer holt sie am Zielort ab?
I'm travelling with a baby.|Do you need a moment to fold the pushchair?|Brauchen Sie kurz Zeit, um den Kinderwagen zusammenzuklappen?
Where can I change my baby?|There's a baby changing room near the lift.|In der Nähe des Aufzugs gibt es einen Wickelraum.
May I sit down?|Of course. I'll come over to you.|Natürlich. Ich komme zu Ihnen.
I'm feeling unwell.|Shall I call for medical assistance?|Soll ich medizinische Hilfe rufen?
I'm worried I'll get lost.|I'll show you the way to the meeting point.|Ich zeige Ihnen den Weg zum Treffpunkt.

Where are departures?|Take the lift up one level.|Fahren Sie mit dem Aufzug eine Etage höher.
How do I get to arrivals?|Go downstairs and turn right.|Gehen Sie nach unten und dann nach rechts.
Where is gate A four?|Go straight ahead past the shops.|Gehen Sie geradeaus an den Geschäften vorbei.
Is the station nearby?|Follow the signs for the train station.|Folgen Sie der Beschilderung zum Bahnhof.
Which terminal do I need?|Your flight leaves from Terminal Two.|Ihr Flug geht von Terminal zwei.
How do I get there?|The shuttle bus stops outside this building.|Der Shuttlebus hält vor diesem Gebäude.
Where are the toilets?|They're opposite the coffee shop.|Sie sind gegenüber dem Café.
Where can I get a taxi?|The taxi rank is just outside the exit.|Der Taxistand ist direkt vor dem Ausgang.
Where do I pick up my bags?|Follow the signs for baggage reclaim.|Folgen Sie den Schildern zur Gepäckausgabe.
Where can I find my flight?|Look for your flight number on the screen.|Suchen Sie Ihre Flugnummer auf der Anzeige.
I'm changing planes here.|Please follow the transfer signs.|Folgen Sie bitte den Transferschildern.
Is it on this floor?|It's on the same level as the food court.|Es ist auf derselben Ebene wie der Gastronomiebereich.
Where can I get cash?|There's a cash machine next to the pharmacy.|Neben der Apotheke gibt es einen Geldautomaten.
Have I gone too far?|Go back to the escalator and turn left.|Gehen Sie zurück zur Rolltreppe und dann links.
Is there a map?|Let me show you where we are on the map.|Ich zeige Ihnen auf dem Plan, wo wir sind.

Do you need my first name?|Could you spell your family name, please?|Buchstabieren Sie bitte Ihren Nachnamen.
Did you say B or D?|That's B as in Bravo.|B wie Bravo.
Is that a zero?|It's the letter O as in Oscar.|Es ist der Buchstabe O wie Oscar.
One five or five zero?|Fifteen. One five.|Fünfzehn. Eins fünf.
Is that gate thirteen?|It's gate thirty. Three zero.|Es ist Gate dreißig. Drei null.
What is the flight number?|It's flight G T two zero eight.|Es ist Flug GT 208.
When does boarding start?|At a quarter past six in the morning.|Um Viertel nach sechs morgens.
When does the gate close?|At a quarter to nine tonight.|Heute Abend um Viertel vor neun.
Which seat am I in?|You're in row twenty, seat C.|Sie sitzen in Reihe zwanzig auf Platz C.
How much is it?|It's forty euros and fifty cents.|Es sind 40 Euro und 50 Cent.
How heavy is it?|It weighs twenty-two and a half kilos.|Es wiegt zweiundzwanzigeinhalb Kilo.
Which date is that?|It's the third of May.|Es ist der dritte Mai.

How are you today?|I'm fine, thank you. How about you?|Mir geht es gut, danke. Und Ihnen?
Is this seat taken?|No, please go ahead.|Nein, bitte setzen Sie sich.
Have we met before?|I think we met last week.|Ich glaube, wir haben uns letzte Woche getroffen.
Do you work here every day?|My shifts change each week.|Meine Schichten ändern sich jede Woche.
Would you like some coffee?|Yes, please. That would be lovely.|Ja, bitte. Das wäre schön.
Can you help me for a minute?|Of course. What do you need?|Natürlich. Was brauchen Sie?
Are you free this afternoon?|I finish work at four.|Ich habe um vier Feierabend.
When can we meet?|How about tomorrow after work?|Wie wäre es morgen nach der Arbeit?
Have you been here before?|Yes, I've been here twice.|Ja, ich war schon zweimal hier.
What do you do in your free time?|I like going for walks.|Ich gehe gerne spazieren.
Do you know a good restaurant?|There's a nice place around the corner.|Um die Ecke gibt es ein schönes Restaurant.
See you tomorrow!|Take care and have a good evening!|Machen Sie es gut und haben Sie einen schönen Abend!`
const cards=raw.split('\n\n').flatMap((block,t)=>block.split('\n').map((line,i)=>{const [q,en,de]=line.split('|');return {q,en,de,t,id:t+'-'+i}}))
