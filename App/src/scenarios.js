const variations=`Check-in · Höflich bitten|May I see your passport, please?|Darf ich bitte Ihren Reisepass sehen?
Wechsle das Dokument.|Darf ich bitte Ihre Bordkarte sehen?|May I see your boarding pass, please?
Bitte um beide Dokumente.|Darf ich bitte Ihren Reisepass und Ihre Bordkarte sehen?|May I see your passport and boarding pass, please?
Sprich ein Paar an.|Darf ich bitte Ihre Reisepässe sehen?|May I see your passports, please?
Beginne mit „Could you“.|Könnten Sie mir bitte Ihren Reisepass zeigen?|Could you show me your passport, please?
Bitte ein zweites Mal.|Darf ich Ihren Reisepass bitte noch einmal sehen?|May I see your passport again, please?

Boarding · Zeit und Ort|Boarding starts at six.|Das Boarding beginnt um sechs.
Ändere die Uhrzeit.|Das Boarding beginnt um Viertel nach sechs.|Boarding starts at a quarter past six.
Nenne einen Zeitraum.|Das Boarding beginnt in zehn Minuten.|Boarding starts in ten minutes.
Ergänze das Gate.|Das Boarding beginnt um sechs an Gate B12.|Boarding starts at six at gate B twelve.
Stelle eine Frage.|Wann beginnt das Boarding?|When does boarding start?
Sprich über die Vergangenheit.|Das Boarding hat vor fünf Minuten begonnen.|Boarding started five minutes ago.

Umbuchung · Möglichkeiten|I can offer you a later flight.|Ich kann Ihnen einen späteren Flug anbieten.
Ändere die Zeit.|Ich kann Ihnen einen früheren Flug anbieten.|I can offer you an earlier flight.
Nenne eine Verbindung.|Ich kann Ihnen einen Flug über Wien anbieten.|I can offer you a flight via Vienna.
Verneine höflich.|Leider kann ich Ihnen keinen Direktflug anbieten.|I'm afraid I can't offer you a direct flight.
Frage nach einem Wunsch.|Möchten Sie einen späteren Flug?|Would you like a later flight?
Schlage morgen vor.|Wäre ein Flug morgen früh für Sie möglich?|Would a flight tomorrow morning work for you?

Gepäcksuche · Nachfragen|Could you describe your bag?|Könnten Sie Ihre Tasche beschreiben?
Wechsle den Gegenstand.|Könnten Sie Ihren Koffer beschreiben?|Could you describe your suitcase?
Frage nach der Farbe.|Welche Farbe hat Ihr Koffer?|What colour is your suitcase?
Frage nach einem Merkmal.|Hat er ein Namensschild?|Does it have a name tag?
Bitte um ein Bild.|Könnten Sie mir ein Foto zeigen?|Could you show me a photo?
Frage nach der Anzahl.|Wie viele Taschen fehlen?|How many bags are missing?

Kundenservice · Verständnis zeigen|I'm sorry about the delay.|Die Verspätung tut mir leid.
Ändere den Anlass.|Das Missverständnis tut mir leid.|I'm sorry about the misunderstanding.
Sprich die Wartezeit an.|Es tut mir leid, dass Sie so lange warten mussten.|I'm sorry you had to wait so long.
Zeige Verständnis.|Ich verstehe, wie Sie sich fühlen.|I understand how you feel.
Biete Hilfe an.|Lassen Sie mich das für Sie prüfen.|Let me check that for you.
Bedanke dich.|Vielen Dank für Ihre Geduld.|Thank you for your patience.

Lounge · Weg beschreiben|The buffet is on your left.|Das Buffet ist links von Ihnen.
Wechsle die Richtung.|Das Buffet ist rechts von Ihnen.|The buffet is on your right.
Nutze eine Ortsangabe.|Das Buffet ist neben der Bar.|The buffet is next to the bar.
Wechsle in den Plural.|Die Duschen sind links von Ihnen.|The showers are on your left.
Nenne das Gegenüber.|Der Ruhebereich ist gegenüber der Bar.|The quiet area is opposite the bar.
Biete Begleitung an.|Soll ich Ihnen den Weg zeigen?|Shall I show you the way?

Assistenz · Hilfe anbieten|Would you like some help?|Möchten Sie Hilfe?
Nenne eine konkrete Hilfe.|Möchten Sie einen Rollstuhl?|Would you like a wheelchair?
Ergänze das Gepäck.|Möchten Sie Hilfe mit Ihrem Gepäck?|Would you like some help with your bags?
Biete Begleitung an.|Soll ich Sie zum Gate begleiten?|Would you like me to walk with you to the gate?
Biete eine Pause an.|Möchten Sie sich kurz hinsetzen?|Would you like to sit down for a moment?
Frage offen.|Wie kann ich Ihnen am besten helfen?|How can I best help you?

Orientierung · Wege erklären|Take the lift to the second floor.|Nehmen Sie den Aufzug in den zweiten Stock.
Ändere die Etage.|Nehmen Sie den Aufzug ins Erdgeschoss.|Take the lift to the ground floor.
Wechsle das Verkehrsmittel.|Nehmen Sie die Rolltreppe in den zweiten Stock.|Take the escalator to the second floor.
Ergänze die Richtung.|Nehmen Sie den Aufzug und gehen Sie dann links.|Take the lift and then turn left.
Nenne das Ziel.|Folgen Sie den Schildern zum Bahnhof.|Follow the signs for the train station.
Schätze die Gehzeit.|Zu Fuß sind es etwa fünf Minuten.|It's about a five-minute walk.`.split('\n\n').map(s=>{let [h,...r]=s.split('\n');return [...h.split('|'),r.map(x=>x.split('|'))]})
const dialogues=`Check-in · Zusammen sitzen|Du checkst ein Paar für Rom ein. Zwei Plätze sind in Reihe zwölf frei.
Hello. We're flying to Rome.|Hallo. Wir fliegen nach Rom.|Good morning. May I see your passports, please?|Guten Morgen. Darf ich bitte Ihre Pässe sehen?
Here you are. Can we sit together?|Hier bitte. Können wir zusammensitzen?|Yes, I have two seats together in row twelve.|Ja, ich habe zwei Plätze nebeneinander in Reihe zwölf.
Great. Where do we put our bags?|Prima. Wohin mit unseren Koffern?|Please put them on the belt, one at a time.|Bitte stellen Sie sie einzeln aufs Band.
Do we need anything else?|Brauchen wir noch etwas?|Here are your boarding passes. Enjoy your flight!|Hier sind Ihre Bordkarten. Guten Flug!

Boarding · Falsches Gate|Der Flug nach Dublin geht jetzt von B14. Der Weg dauert fünf Minuten.
Is this the flight to Dublin?|Ist das der Flug nach Dublin?|The gate has changed. You need gate B fourteen.|Das Gate hat sich geändert. Sie müssen zu B14.
Oh no! Is it far?|Oh nein! Ist das weit?|It's about a five-minute walk.|Es sind etwa fünf Minuten zu Fuß.
Which way do I go?|In welche Richtung muss ich gehen?|Turn right and follow the signs for the B gates.|Gehen Sie rechts und folgen Sie den Schildern zu den B-Gates.
Sorry, did you say forty?|Entschuldigung, sagten Sie vierzig?|Fourteen. One four.|Vierzehn. Eins vier.

Umbuchung · Anschluss verpasst|Biete eine Verbindung über Wien mit Ankunft um 20 Uhr an.
I missed my flight to Prague. Can you help?|Ich habe meinen Flug nach Prag verpasst. Können Sie helfen?|Of course. May I have your booking reference?|Natürlich. Darf ich Ihre Buchungsnummer haben?
Here it is. I need to get there today.|Hier ist sie. Ich muss heute noch ankommen.|I can offer you a flight via Vienna.|Ich kann Ihnen einen Flug über Wien anbieten.
When would I arrive?|Wann würde ich ankommen?|You would arrive at eight this evening.|Sie würden heute Abend um acht ankommen.
That works for me.|Das passt für mich.|Shall I book that for you now?|Soll ich das jetzt für Sie buchen?

Gepäcksuche · Koffer fehlt|Nimm die Angaben zu einem fehlenden Koffer auf.
My suitcase didn't arrive.|Mein Koffer ist nicht angekommen.|I'm sorry to hear that. Which flight were you on?|Das tut mir leid. Mit welchem Flug kamen Sie?
I flew in from Paris this morning.|Ich bin heute Morgen aus Paris gekommen.|Could you describe your suitcase?|Könnten Sie Ihren Koffer beschreiben?
It's black with a green strap.|Er ist schwarz mit einem grünen Gurt.|Do you have your baggage receipt?|Haben Sie Ihren Gepäckbeleg?
Yes, here it is. What happens next?|Ja, hier ist er. Wie geht es weiter?|Let's fill in a report together.|Füllen wir gemeinsam eine Meldung aus.

Kundenservice · Lange Wartezeit|Ein aufgebrachter Gast wartet. In 15 Minuten gibt es neue Informationen.
I've been here for two hours!|Ich bin seit zwei Stunden hier!|I'm sorry you've had to wait so long.|Es tut mir leid, dass Sie so lange warten mussten.
Nobody tells us anything!|Niemand sagt uns etwas!|I understand. We're expecting an update in fifteen minutes.|Ich verstehe. In fünfzehn Minuten erwarten wir neue Informationen.
Does that mean we're leaving then?|Heißt das, wir fliegen dann ab?|I'm afraid I can't confirm the departure time yet.|Leider kann ich die Abflugzeit noch nicht bestätigen.
Where should I wait?|Wo soll ich warten?|Please stay near the gate so you can hear the announcement.|Bleiben Sie bitte in der Nähe des Gates, damit Sie die Durchsage hören.

Lounge · Arbeitsbereich|Ein Gast möchte arbeiten. Hinten gibt es freie Plätze mit Steckdosen.
Is there somewhere quiet to work?|Kann man irgendwo in Ruhe arbeiten?|Yes, there are desks at the back.|Ja, hinten gibt es Schreibtische.
Can I charge my laptop there?|Kann ich dort meinen Laptop laden?|There's a power socket at each desk.|An jedem Schreibtisch ist eine Steckdose.
And how do I get online?|Und wie komme ich ins Internet?|The network name is on this sign.|Der Netzwerkname steht auf diesem Schild.
Will you let me know when to board?|Sagen Sie mir, wann ich einsteigen muss?|Please check the departure screen near the exit.|Schauen Sie bitte auf die Abfluganzeige am Ausgang.

Assistenz · Weg zum Gate|Biete Hilfe an und kläre die Wünsche des Gastes.
I can't walk all the way to the gate.|Ich kann nicht den ganzen Weg zum Gate laufen.|Would you like me to arrange a wheelchair?|Soll ich einen Rollstuhl für Sie organisieren?
Yes, please. Can I sit down?|Ja, bitte. Kann ich mich setzen?|Of course. There's a seat right here.|Natürlich. Hier ist ein Platz.
Do you need my flight number?|Brauchen Sie meine Flugnummer?|May I see your boarding pass, please?|Darf ich bitte Ihre Bordkarte sehen?
Here it is. Should I wait here?|Hier ist sie. Soll ich hier warten?|Yes, please. I'll come back to you.|Ja, bitte. Ich komme zu Ihnen zurück.

Orientierung · Bahnhof|Der Bahnhof liegt eine Etage tiefer. Links am Aufzug ist ein Fahrkartenautomat.
How do I get to the station?|Wie komme ich zum Bahnhof?|Take the lift down one level.|Nehmen Sie den Aufzug eine Etage nach unten.
Can I buy a ticket here?|Kann ich hier eine Fahrkarte kaufen?|There's a ticket machine by the lift on the left.|Links am Aufzug steht ein Fahrkartenautomat.
Is it a long walk from there?|Ist es von dort ein weiter Weg?|No, it's only a short walk.|Nein, es ist nur ein kurzer Weg.
Could you show me on the map?|Könnten Sie es mir auf dem Plan zeigen?|Of course. We're here and the station is just below us.|Natürlich. Wir sind hier und der Bahnhof ist direkt unter uns.`.split('\n\n').map(s=>{let [h,...r]=s.split('\n');return [...h.split('|'),r.map(x=>x.split('|'))]})
