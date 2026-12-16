(function (root) {
  "use strict";

  var PACKS = {};

  function mini(hello, how, fine, thanks, mine, bye) {
    var list = [];
    if (hello) list.push(["greet", "Hello", hello, "A simple greeting."]);
    if (how) list.push(["ask", "How are you?", how, "A useful question when you meet someone."]);
    if (fine) list.push(["ask", "I am fine", fine, "A short answer."]);
    if (thanks) list.push(["daily", "Thank you", thanks, "Say this when someone helps you."]);
    if (mine) list.push(["intro", "My name is", mine, "Say your name after this."]);
    if (bye) list.push(["greet", "Goodbye", bye, "Use this when you leave."]);
    return list;
  }

  function add(id, name, voice, list) {
    PACKS[id] = {
      id: id,
      name: name,
      voice: voice,
      rows: list.map(function (item) {
        return { group: item[0], en: item[1], local: item[2], tip: item[3] };
      })
    };
  }

  add("en", "English", "en", [
    ["greet", "Hello", "Hello", "A friendly way to start."],
    ["greet", "Good morning", "Good morning", "Use it early in the day."],
    ["greet", "Good evening", "Good evening", "Use it later in the day."],
    ["ask", "How are you?", "How are you?", "People often answer: I am fine, thank you."],
    ["ask", "I am fine", "I am fine, thank you.", "A simple reply."],
    ["daily", "Please", "Please", "Put it with a request."],
    ["daily", "Thank you", "Thank you", "A basic polite phrase."],
    ["daily", "Excuse me", "Excuse me", "Use it to pass or to get attention."],
    ["intro", "My name is", "My name is…", "Then say your name."],
    ["ask", "What is your name?", "What is your name?", "Ask this after you greet someone."],
    ["ask", "Where are you from?", "Where are you from?", "A common chat question."],
    ["intro", "I am from", "I am from…", "Say your country after this."],
    ["greet", "Goodbye", "Goodbye", "A clear way to end."]
  ]);

  add("sw", "Swahili", "sw", [
    ["greet", "Hello", "Habari", "A friendly hello across East Africa."],
    ["greet", "Good morning", "Habari za asubuhi", "Use it in the morning."],
    ["greet", "Good afternoon", "Habari za mchana", "Use it in the afternoon."],
    ["greet", "Good evening", "Habari za jioni", "Use it in the evening."],
    ["ask", "How are you?", "Habari yako?", "A simple reply is Nzuri."],
    ["ask", "I am fine", "Nzuri", "Nzuri means fine or good."],
    ["daily", "Thank you", "Asante", "Asante sana means thank you very much."],
    ["daily", "Please", "Tafadhali", "Put it before a request."],
    ["daily", "Welcome", "Karibu", "Karibu also means you are welcome."],
    ["intro", "My name is", "Jina langu ni…", "Ask someone with Jina lako nani?"],
    ["ask", "What is your name?", "Jina lako nani?", "Listen for the person's name."],
    ["ask", "Where are you from?", "Unatoka wapi?", "That asks where someone is from."],
    ["daily", "Water", "Maji", "Maji is water."],
    ["daily", "Food", "Chakula", "Chakula is food."],
    ["greet", "Goodbye", "Kwaheri", "Tutaonana means see you later."]
  ]);

  add("fr", "French", "fr", [
    ["greet", "Hello", "Bonjour", "Use it in the daytime."],
    ["greet", "Good evening", "Bonsoir", "Use it in the evening."],
    ["ask", "How are you?", "Comment allez-vous ?", "A polite question."],
    ["ask", "I am fine", "Je vais bien", "A short answer."],
    ["daily", "Please", "S'il vous plaît", "Add it to a request."],
    ["daily", "Thank you", "Merci", "Merci beaucoup means thank you very much."],
    ["intro", "My name is", "Je m'appelle…", "Then say your name."],
    ["ask", "What is your name?", "Comment vous appelez-vous ?", "A polite way to ask."],
    ["ask", "Where are you from?", "D'où venez-vous ?", "A common first question."],
    ["greet", "Goodbye", "Au revoir", "Use it when you leave."]
  ]);

  add("pt", "Portuguese", "pt", [
    ["greet", "Hello", "Olá", "A simple hello."],
    ["greet", "Good morning", "Bom dia", "Use it in the morning."],
    ["ask", "How are you?", "Como está?", "A polite question."],
    ["ask", "I am fine", "Estou bem", "A short answer."],
    ["daily", "Thank you", "Obrigado", "Obrigada is used by many women speakers."],
    ["intro", "My name is", "Chamo-me…", "Then say your name."],
    ["ask", "Where are you from?", "De onde é?", "A useful chat question."],
    ["greet", "Goodbye", "Adeus", "Até logo means see you soon."]
  ]);

  add("ar", "Arabic", "ar", [
    ["greet", "Hello", "مرحبا (Marhaban)", "A wide-use hello."],
    ["greet", "Peace greeting", "السلام عليكم (As-salamu alaykum)", "A respectful greeting. The reply is Wa alaykum as-salam."],
    ["ask", "How are you?", "كيف حالك؟ (Kayfa haluk?)", "Haluki is often used when speaking to a woman."],
    ["ask", "I am fine", "أنا بخير (Ana bi-khayr)", "A short answer."],
    ["daily", "Thank you", "شكرا (Shukran)", "Shukran jazilan means thank you very much."],
    ["intro", "My name is", "اسمي… (Ismi…)", "Then say your name."],
    ["ask", "Where are you from?", "من أين أنت؟ (Min ayna anta?)", "Anti is often used when speaking to a woman."],
    ["greet", "Goodbye", "مع السلامة (Ma'a as-salama)", "A common goodbye."]
  ]);

  add("es", "Spanish", "es", mini("Hola", "¿Cómo estás?", "Estoy bien", "Gracias", "Me llamo…", "Adiós"));
  add("de", "German", "de", mini("Hallo", "Wie geht's?", "Mir geht's gut", "Danke", "Ich heiße…", "Tschüss"));
  add("it", "Italian", "it", mini("Ciao", "Come stai?", "Sto bene", "Grazie", "Mi chiamo…", "Arrivederci"));
  add("nl", "Dutch", "nl", mini("Hallo", "Hoe gaat het?", "Het gaat goed", "Dank je", "Ik heet…", "Tot ziens"));
  add("sv", "Swedish", "sv", mini("Hej", "Hur mår du?", "Jag mår bra", "Tack", "Jag heter…", "Hej då"));
  add("ru", "Russian", "ru", mini("Здравствуйте (Zdravstvuyte)", "Как дела? (Kak dela?)", "Хорошо (Khorosho)", "Спасибо (Spasibo)", "Меня зовут… (Menya zovut…)", "До свидания (Do svidaniya)"));
  add("tr", "Turkish", "tr", mini("Merhaba", "Nasılsınız?", "İyiyim", "Teşekkürler", "Adım…", "Hoşça kal"));
  add("zh", "Chinese", "zh-CN", mini("你好 (Nǐ hǎo)", "你好吗？ (Nǐ hǎo ma?)", "我很好 (Wǒ hěn hǎo)", "谢谢 (Xièxie)", "我叫… (Wǒ jiào…)", "再见 (Zàijiàn)"));
  add("hi", "Hindi", "hi", mini("नमस्ते (Namaste)", "आप कैसे हैं? (Aap kaise hain?)", "मैं ठीक हूँ (Main theek hoon)", "धन्यवाद (Dhanyavaad)", "मेरा नाम … है (Mera naam … hai)", "अलविदा (Alvida)"));
  add("ja", "Japanese", "ja", mini("こんにちは (Konnichiwa)", "お元気ですか (Ogenki desu ka)", "元気です (Genki desu)", "ありがとう (Arigatou)", "私の名前は… (Watashi no namae wa…)", "さようなら (Sayounara)"));
  add("ko", "Korean", "ko", mini("안녕하세요 (Annyeonghaseyo)", "어떻게 지내세요? (Eotteoke jinaeseyo?)", "잘 지내요 (Jal jinaeyo)", "감사합니다 (Gamsahamnida)", "제 이름은… (Je ireumeun…)", "안녕히 가세요 (Annyeonghi gaseyo)"));

  add("lg", "Luganda", "lg", [
    ["greet", "Hello", "Oli otya?", "It is both hello and how are you."],
    ["greet", "Good morning", "Wasuze otya?", "The usual morning greeting."],
    ["greet", "Good afternoon", "Osiibye otya?", "People use it later in the day."],
    ["ask", "I am fine", "Bulungi", "Bulungi means fine or well."],
    ["daily", "Thank you", "Webale", "Webale nnyo means thank you very much."],
    ["daily", "Please", "Mwattu", "Use it with a polite request."],
    ["intro", "My name is", "Erinnya lyange nze…", "Then say your name."],
    ["ask", "What is your name?", "Erinnya lyo ggwe ani?", "That asks for someone's name."],
    ["daily", "Water", "Amazzi", "Amazzi means water."],
    ["greet", "Goodbye", "Weraba", "Tunaalabagana means we shall see each other."]
  ]);

  add("ki", "Kikuyu", "ki", mini("Ũhoro", "Ũhoro waku?", "Nĩ wega", "Nĩ wega", "Njĩtagwo…", "Tigwo na wega"));
  add("luo", "Luo", "luo", mini("Misawa", "Misawa nade?", "Adhi maber", "Erokamano", "Nyinga en…", "Oriti"));
  add("kln", "Kalenjin", "kln", mini("Chamgei", "Chamgei ne bo?", "Chamgei mising", "Kongoi", "Kainet ne…", "Kainy").concat([
    ["daily", "Thank you very much", "Kongoi mising", "Mising strengthens the thanks."]
  ]));
  add("luy", "Luhya", "luy", [
    ["greet", "Hello", "Mulembe", "A widely used Luhya greeting. Dialects differ."],
    ["ask", "How are you?", "Mulembe muhando?", "Expect a short reply and a greeting back."],
    ["daily", "Thank you", "Orio muno", "Some Luhya dialects use a different word for thank you."],
    ["intro", "My name is", "Ise nze…", "Say your name, then ask them to repeat it."],
    ["greet", "Goodbye", "Mulembe", "People often close with the same greeting."]
  ]);
  add("kam", "Kamba", "kam", mini("Nata", "Nata?", "Nĩ mũseo", "Nesa", "Nĩtawa…", "Nĩtinda na wega"));
  add("guz", "Kisii", "guz", mini("Bwakire", "Naki ogendererete?", "Mbuya", "Nkuya", "Ndega…", "Tukooranane"));
  add("maa", "Maasai", "mas", mini("Sopa", "Sopa", "Sopa", "Ashe oleng", "Aji…", "Ola lang"));

  add("nyn", "Runyankole", "nyn", mini("Agandi", "Otaire ota?", "Nigye", "Webare", "Ninyeta…", "Oraare gyebale"));
  add("xog", "Lusoga", "xog", mini("Wasuze otya?", "Oli otya?", "Bulungi", "Webale", "Erinnya lyange…", "Weraba"));
  add("teo", "Ateso", "teo", mini("Yoga", "Ijai ijo ai?", "Ejok", "Ejok noi", "Ejai eong…", "Yoga noi"));
  add("myx", "Lugisu", "myx", [
    ["greet", "Hello", "Mulembe", "Also called Lumasaba. Mulembe is the usual greeting."],
    ["ask", "How are you?", "Wanyala?", "A short check-in."],
    ["daily", "Thank you", "Wanyala nabi", "Nabi strengthens it."],
    ["intro", "My name is", "Ise nze…", "Then say your name."],
    ["greet", "Goodbye", "Mulembe", "People often part with the same word."]
  ]);
  add("ach", "Acholi", "ach", mini("Itye nining?", "Itye nining?", "Atye maber", "Apwoyo", "Nyinga…", "Ibutu maber"));
  add("lgg", "Lugbara", "lgg", mini("Mi le rua", "Mi le rua?", "A'a ma", "Awa'difo", "Eri ma…", "Awa'difo"));

  add("rw", "Kinyarwanda", "rw", mini("Muraho", "Amakuru?", "Ni meza", "Murakoze", "Nitwa…", "Murabeho").concat([
    ["ask", "Where are you from?", "Uva he?", "A simple origin question."]
  ]));
  add("rn", "Kirundi", "rn", mini("Muraho", "Amakuru?", "Ni neza", "Urakoze", "Nitwa…", "N'agasaga").concat([
    ["greet", "Hi", "Bite", "A casual hello among friends."]
  ]));

  add("am", "Amharic", "am", mini("ሰላም (Selam)", "እንዴት ነህ? (Endet neh?)", "ደህና ነኝ (Dehna negn)", "አመሰግናለሁ (Ameseginalehu)", "ስሜ … ነው (Sime … new)", "ደህና ሁን (Dehna hun)"));
  add("om", "Oromo", "om", mini("Akkam", "Akkam", "Nagaa", "Galatoomi", "Maqaan koo…", "Nagaatti"));
  add("ti", "Tigrinya", "ti", mini("ሰላም (Selam)", "ከመይ ኣለኻ (Kemey aleka)", "ጽቡቕ ኣለኹ (Tsebuq aleku)", "የቐንየለይ (Yeqenyeley)", "ሽመይ … እዩ (Shimey … eyu)", "ሰላም (Selam)"));
  add("so", "Somali", "so", mini("Iska warran", "Iska warran", "Waan fiicanahay", "Mahadsanid", "Magacaygu waa…", "Nabad gelyo"));
  add("aa", "Afar", "aa", [
    ["greet", "Hello", "Nabad", "A peace greeting used in Afar."],
    ["daily", "Thank you", "Gadda ge", "Say it when someone helps you."],
    ["greet", "Goodbye", "Nabad", "People also part with the peace greeting."],
    ["intro", "My name is", "Anu inki migaq…", "Say your name slowly and invite a correction."]
  ]);

  add("tw", "Twi", "tw", [
    ["greet", "Good morning", "Maakye", "Use it in the morning."],
    ["greet", "Good afternoon", "Maaha", "Use it in the afternoon."],
    ["greet", "Good evening", "Maadwo", "Use it in the evening."],
    ["ask", "How are you?", "Ɛte sɛn?", "A reply can be Me ho yɛ."],
    ["ask", "I am fine", "Me ho yɛ", "It means I am well."],
    ["daily", "Thank you", "Medaase", "Medaase paa means thank you very much."],
    ["intro", "My name is", "Me din de…", "Then say your name."],
    ["greet", "Goodbye", "Yɛbɛhyia bio", "It means we will meet again."]
  ]);
  add("ee", "Ewe", "ee", mini("Ŋdi", "Efɔa?", "Mele ƒo nyuie", "Akpe", "Ŋkɔnye enye…", "Mia dogo"));
  add("gaa", "Ga", "gaa", mini("Ojekoo", "Te oye?", "Mii hewalɛ", "Oyiwala dɔŋŋ", "Atɛ̃ mi ji…", "Wɔ na ba"));
  add("dag", "Dagbani", "dag", mini("Dasiba", "A ni ba?", "Naa", "M paɣiya", "Yuli m boli…", "Ni kpe"));

  add("ig", "Igbo", "ig", mini("Ndewo", "Kedu?", "Ọ dị m mma", "Daalụ", "Aha m bụ…", "Ka ọ dị").concat([
    ["greet", "Good morning", "Ụtụtụ ọma", "Use it in the morning."]
  ]));
  add("yo", "Yoruba", "yo", [
    ["greet", "Good morning", "Ẹ káàrọ̀", "Use it in the morning."],
    ["greet", "Good afternoon", "Ẹ káàsán", "Use it in the afternoon."],
    ["greet", "Good evening", "Ẹ káalẹ́", "Use it in the evening."],
    ["ask", "How are you?", "Báwo ni?", "A reply can be Mo wà dáadáa."],
    ["ask", "I am fine", "Mo wà dáadáa", "It means I am well."],
    ["daily", "Thank you", "Ẹ ṣé", "Ẹ ṣé púpọ̀ means thank you very much."],
    ["intro", "My name is", "Orúkọ mi ni…", "Then say your name."],
    ["greet", "Goodbye", "Ó dàbọ̀", "A warm goodbye."]
  ]);
  add("ha", "Hausa", "ha", [
    ["greet", "Hello", "Sannu", "A everyday hello."],
    ["greet", "Good morning", "Ina kwana", "The reply is Lafiya lau."],
    ["ask", "How are you?", "Yaya kake?", "Yaya kike? is used when speaking to a woman."],
    ["ask", "I am fine", "Lafiya lau", "A very common reply."],
    ["daily", "Thank you", "Na gode", "Na gode sosai means thank you very much."],
    ["intro", "My name is", "Sunana…", "Then say your name."],
    ["greet", "Goodbye", "Sai an jima", "It means until later."]
  ]);
  add("pcm", "Nigerian Pidgin", "en", mini("How you dey?", "How you dey?", "I dey fine", "Thank you", "My name na…", "I dey go"));
  add("ff", "Fulfulde", "ff", mini("Jam na?", "Jam na?", "Jam tan", "A jaaraama", "Innde am…", "On jaraama"));
  add("ewo", "Ewondo", "ewo", [
    ["greet", "Hello", "Mbolo", "The usual Ewondo hello."],
    ["ask", "How are you?", "Mbolo o?", "People answer with a short greeting back."],
    ["daily", "Thank you", "Akiba", "Use it after help or a greeting."],
    ["intro", "My name is", "Ma dzo…", "Say your name and ask them to correct the tone."]
  ]);
  add("dua", "Duala", "dua", [
    ["greet", "Hello", "Mbolo", "A Duala hello."],
    ["ask", "How are you?", "Na nde we?", "Keep it slow. A speaker may offer the local form."],
    ["daily", "Thank you", "A bwele", "A polite thanks."],
    ["greet", "Goodbye", "Mbolo", "People often part the way they arrived."]
  ]);

  add("zu", "Zulu", "zu", mini("Sawubona", "Unjani?", "Ngiyaphila", "Ngiyabonga", "Igama lami ngu…", "Hamba kahle").concat([
    ["ask", "Where are you from?", "Uvelaphi?", "A common question."]
  ]));
  add("xh", "Xhosa", "xh", mini("Molo", "Unjani?", "Ndiphilile", "Enkosi", "Igama lam ngu…", "Hamba kakuhle"));
  add("af", "Afrikaans", "af", mini("Hallo", "Hoe gaan dit?", "Goed dankie", "Dankie", "My naam is…", "Totsiens").concat([
    ["greet", "Good morning", "Goeiemôre", "Use it in the morning."],
    ["ask", "Where are you from?", "Waarvandaan kom jy?", "A useful chat question."]
  ]));
  add("st", "Sesotho", "st", mini("Dumela", "U phela joang?", "Ke phela hantle", "Kea leboha", "Lebitso la ka ke…", "Sala hantle"));
  add("tn", "Setswana", "tn", mini("Dumela", "O tsogile jang?", "Ke tsogile sentle", "Ke a leboga", "Leina la me ke…", "Tsamaya sentle"));
  add("nso", "Sepedi", "nso", mini("Thobela", "O kae?", "Ke gona", "Ke a leboga", "Leina laka ke…", "Sepela gabotse"));
  add("ts", "Xitsonga", "ts", mini("Avuxeni", "Ku njhani?", "Ndzi kona", "Inkomu", "Vito ra mina i…", "Famba kahle"));
  add("ss", "siSwati", "ss", mini("Sawubona", "Unjani?", "Ngiyaphila", "Ngiyabonga", "Ligama lami ngu…", "Hamba kahle"));
  add("ve", "Tshivenda", "ve", mini("Ndaa", "Vho vuwa hani?", "Ndi hone", "Ndo livhuwa", "Dzina langa ndi…", "Kha vha sale zwavhudi"));
  add("nr", "isiNdebele", "nr", mini("Lotjhani", "Unjani?", "Ngiyaphila", "Ngiyathokoza", "Ibizo lami ngu…", "Hamba kuhle"));
  add("bem", "Bemba", "bem", mini("Mwashibukeni", "Muli shani?", "Bwino", "Natotela", "Ishina lyandi ni…", "Mwashibukeni"));
  add("ny", "Nyanja", "ny", mini("Moni", "Muli bwanji?", "Ndili bwino", "Zikomo", "Dzina langa ndine…", "Pitani bwino"));
  add("toi", "Tonga", "toi", mini("Mwabuka buti?", "Mwabuka buti?", "Kabotu", "Twalumba", "Izina lyangu ndime…", "Muchale kabotu"));
  add("loz", "Lozi", "loz", mini("Mu zule", "Mu zuhile?", "Lu zuhile hande", "Ni itumezi", "Libizo la ka ki…", "Mu siale hande"));
  add("sn", "Shona", "sn", mini("Mhoro", "Makadii?", "Ndiripo", "Tatenda", "Zita rangu ndi…", "Chisarai zvakanaka").concat([
    ["greet", "Good morning", "Mangwanani", "Use it in the morning."]
  ]));
  add("nd", "Ndebele", "nd", mini("Salibonani", "Linjani?", "Sikhona", "Siyabonga", "Ibizo lami ngu…", "Lisale kuhle"));
  add("kj", "Oshiwambo", "kj", mini("Wa uhala po", "Oto li nawa?", "Ongi li nawa", "Ondapandula", "Edhina lyandje o…", "Endelela po"));
  add("naq", "Khoekhoegowab", "naq", [
    ["greet", "Good day", "!Gâi tsēs", "The ! stands for a click. Listen to a speaker."],
    ["ask", "How are you?", "Matisa", "A short check-in."],
    ["daily", "Thank you", "Kai gangans", "A useful thanks."],
    ["intro", "My name is", "Ti /ons ge…", "Then say your name."],
    ["greet", "Goodbye", "!Gâise hâ", "Use the click at the start."]
  ]);
  add("wo", "Wolof", "wo", mini("Nanga def?", "Nanga def?", "Maa ngi fi rekk", "Jërejëf", "Maa ngi tudd…", "Ba beneen yoon"));
  add("mg", "Malagasy", "mg", mini("Manao ahoana", "Manao ahoana?", "Tsara fa misaotra", "Misaotra", "Ny anarako dia…", "Veloma"));
  add("ln", "Lingala", "ln", mini("Mbote", "Sango nini?", "Nazali malamu", "Matondi", "Kombo na ngai…", "Kende malamu"));
  add("bm", "Bambara", "bm", mini("I ni ce", "I ka kɛnɛ?", "N bɛ hɛrɛ", "I ni baraji", "N tɔgɔ ko…", "K'an bɛn"));
  add("din", "Dinka", "din", [
    ["ask", "How are you?", "Yi nina?", "A Dinka check-in."],
    ["daily", "Thank you", "Yin ca leec", "Say it when someone helps you."],
    ["greet", "Hello", "Yi nina", "The greeting itself asks how someone is."],
    ["intro", "My name is", "Rin ee…", "Say your name and invite a correction."]
  ]);
  add("arj", "Juba Arabic", "ar", mini("Inta keef", "Inta keef?", "Tamam", "Shukran", "Ismi…", "Maa salama"));

  function C(code, name, africa, languages, stripes) {
    return { code: code, name: name, africa: !!africa, languages: languages, stripes: stripes || null };
  }

  var countries = [
    C("DZ", "Algeria", 1, ["ar", "fr"], ["v", "#006233", "#ffffff"]),
    C("AO", "Angola", 1, ["pt"], ["h", "#cc0000", "#000000"]),
    C("BJ", "Benin", 1, ["fr"], ["v", "#008751", "#fcd116", "#e8112d"]),
    C("BW", "Botswana", 1, ["tn", "en"], null),
    C("BF", "Burkina Faso", 1, ["fr"], ["h", "#ef2b2d", "#009e49"]),
    C("BI", "Burundi", 1, ["rn", "fr", "en", "sw"], null),
    C("CV", "Cabo Verde", 1, ["pt"], ["h", "#003893", "#ffffff", "#cf2027"]),
    C("CM", "Cameroon", 1, ["fr", "en", "ff", "ewo", "dua"], null),
    C("CF", "Central African Republic", 1, ["fr", "sw"], ["v", "#003082", "#ffffff", "#289728", "#ffce00"]),
    C("TD", "Chad", 1, ["fr", "ar"], ["v", "#002664", "#fecb00", "#c60c30"]),
    C("KM", "Comoros", 1, ["ar", "fr"], ["h", "#ffc61e", "#ffffff", "#ce1126", "#3a75c4"]),
    C("CG", "Congo", 1, ["fr", "ln"], ["v", "#009543", "#fbde4a", "#dc241f"]),
    C("CD", "DR Congo", 1, ["fr", "ln", "sw"], null),
    C("CI", "Côte d'Ivoire", 1, ["fr"], ["v", "#ff8200", "#ffffff", "#009e60"]),
    C("DJ", "Djibouti", 1, ["fr", "ar", "so"], null),
    C("EG", "Egypt", 1, ["ar"], ["h", "#ce1126", "#ffffff", "#000000"]),
    C("GQ", "Equatorial Guinea", 1, ["es", "fr", "pt"], ["h", "#3e9a00", "#ffffff", "#e32118"]),
    C("ER", "Eritrea", 1, ["ti", "ar", "en"], null),
    C("SZ", "Eswatini", 1, ["en", "ss"], ["h", "#3e5eb9", "#ffd900", "#b10c0c"]),
    C("ET", "Ethiopia", 1, ["am", "om", "ti", "so", "aa", "en"], null),
    C("GA", "Gabon", 1, ["fr"], ["h", "#009e60", "#fcd116", "#3a75c4"]),
    C("GM", "Gambia", 1, ["en", "wo"], ["h", "#ce1126", "#ffffff", "#3a7728"]),
    C("GH", "Ghana", 1, ["tw", "ee", "gaa", "dag", "en"], null),
    C("GN", "Guinea", 1, ["fr"], ["v", "#ce1126", "#fcd116", "#009460"]),
    C("GW", "Guinea-Bissau", 1, ["pt"], ["h", "#fcd116", "#009e49"]),
    C("KE", "Kenya", 1, ["sw", "en", "ki", "luo", "kln", "luy", "kam", "guz", "maa"], null),
    C("LS", "Lesotho", 1, ["st", "en"], ["h", "#00209f", "#ffffff", "#009543"]),
    C("LR", "Liberia", 1, ["en"], ["h", "#bf0a30", "#ffffff", "#bf0a30"]),
    C("LY", "Libya", 1, ["ar"], ["h", "#e70013", "#000000", "#239e46"]),
    C("MG", "Madagascar", 1, ["mg", "fr"], ["h", "#ffffff", "#fc3d32"]),
    C("MW", "Malawi", 1, ["ny", "en"], ["h", "#000000", "#ce1126", "#339e35"]),
    C("ML", "Mali", 1, ["fr", "bm"], ["v", "#14b53a", "#fcd116", "#ce1126"]),
    C("MR", "Mauritania", 1, ["ar", "fr"], ["h", "#006233", "#ffc400"]),
    C("MU", "Mauritius", 1, ["en", "fr"], ["h", "#ea2839", "#1a206d", "#ffd500", "#00a551"]),
    C("MA", "Morocco", 1, ["ar", "fr"], ["h", "#c1272d"]),
    C("MZ", "Mozambique", 1, ["pt"], ["h", "#007168", "#fce100", "#000000", "#ffffff", "#d21034"]),
    C("NA", "Namibia", 1, ["kj", "naq", "af", "en"], ["h", "#003580", "#ffffff", "#d21034", "#009543"]),
    C("NE", "Niger", 1, ["fr", "ha"], ["h", "#e05206", "#ffffff", "#0db02b"]),
    C("NG", "Nigeria", 1, ["ig", "yo", "ha", "en", "pcm", "ff"], null),
    C("RW", "Rwanda", 1, ["rw", "en", "fr", "sw"], null),
    C("ST", "São Tomé and Príncipe", 1, ["pt"], ["h", "#12ad2b", "#ffce00", "#12ad2b"]),
    C("SN", "Senegal", 1, ["wo", "fr"], ["v", "#00853f", "#fdef42", "#e31b23"]),
    C("SC", "Seychelles", 1, ["en", "fr"], ["h", "#003f87", "#fcd856", "#d62828", "#ffffff", "#007a3d"]),
    C("SL", "Sierra Leone", 1, ["en"], ["h", "#1eb53a", "#ffffff", "#0072c6"]),
    C("SO", "Somalia", 1, ["so", "ar"], null),
    C("ZA", "South Africa", 1, ["zu", "xh", "af", "en", "st", "tn", "nso", "ts", "ss", "ve", "nr"], null),
    C("SS", "South Sudan", 1, ["en", "arj", "din"], null),
    C("SD", "Sudan", 1, ["ar", "en"], ["h", "#d21034", "#ffffff", "#000000", "#007229"]),
    C("TZ", "Tanzania", 1, ["sw", "en"], null),
    C("TG", "Togo", 1, ["fr", "ee"], ["h", "#006a4e", "#ffce00", "#d21034"]),
    C("TN", "Tunisia", 1, ["ar", "fr"], ["h", "#e70013"]),
    C("UG", "Uganda", 1, ["lg", "nyn", "xog", "teo", "myx", "ach", "luo", "lgg", "sw", "en"], null),
    C("ZM", "Zambia", 1, ["bem", "ny", "toi", "loz", "en"], null),
    C("ZW", "Zimbabwe", 1, ["sn", "nd", "en"], ["h", "#007a3d", "#ffd200", "#de2010", "#000000"]),

    C("AF", "Afghanistan", 0, ["en"], ["v", "#000000", "#d32011", "#007a36"]),
    C("AL", "Albania", 0, ["en"], ["h", "#e41e20"]),
    C("AD", "Andorra", 0, ["es", "fr"], ["v", "#10069f", "#fedf00", "#d50032"]),
    C("AG", "Antigua and Barbuda", 0, ["en"], ["h", "#ce1126", "#0072c6"]),
    C("AR", "Argentina", 0, ["es"], ["h", "#74acdf", "#ffffff", "#74acdf"]),
    C("AM", "Armenia", 0, ["ru"], ["h", "#d90012", "#0033a0", "#f2a800"]),
    C("AU", "Australia", 0, ["en"], null),
    C("AT", "Austria", 0, ["de"], ["h", "#ed2939", "#ffffff", "#ed2939"]),
    C("AZ", "Azerbaijan", 0, ["tr"], ["h", "#00b5e2", "#ef3340", "#509e2f"]),
    C("BS", "Bahamas", 0, ["en"], ["h", "#00778b", "#ffc72c", "#00778b"]),
    C("BH", "Bahrain", 0, ["ar"], ["h", "#ce1126", "#ffffff"]),
    C("BD", "Bangladesh", 0, ["en"], ["h", "#006a4e"]),
    C("BB", "Barbados", 0, ["en"], ["v", "#00267f", "#ffc726", "#00267f"]),
    C("BY", "Belarus", 0, ["ru"], ["h", "#c8313e", "#4aa657"]),
    C("BE", "Belgium", 0, ["fr", "nl", "de"], ["v", "#000000", "#fdda24", "#ef3340"]),
    C("BZ", "Belize", 0, ["en", "es"], ["h", "#003f87", "#d21034"]),
    C("BT", "Bhutan", 0, ["en"], ["h", "#ff4e12", "#ffdd00"]),
    C("BO", "Bolivia", 0, ["es"], ["h", "#d52b1e", "#f9e300", "#007934"]),
    C("BA", "Bosnia and Herzegovina", 0, ["en"], ["h", "#002395", "#fecb00"]),
    C("BR", "Brazil", 0, ["pt"], ["h", "#009c3b", "#ffdf00"]),
    C("BN", "Brunei", 0, ["en"], ["h", "#f7e017", "#ffffff", "#000000"]),
    C("BG", "Bulgaria", 0, ["ru"], ["h", "#ffffff", "#00966e", "#d62612"]),
    C("KH", "Cambodia", 0, ["en"], ["h", "#032ea1", "#e00025", "#032ea1"]),
    C("CA", "Canada", 0, ["en", "fr"], null),
    C("CL", "Chile", 0, ["es"], ["h", "#ffffff", "#d52b1e", "#0039a6"]),
    C("CN", "China", 0, ["zh", "en"], ["h", "#de2910"]),
    C("CO", "Colombia", 0, ["es"], ["h", "#fcd116", "#003893", "#ce1126"]),
    C("CR", "Costa Rica", 0, ["es"], ["h", "#002b7f", "#ffffff", "#ce1126"]),
    C("HR", "Croatia", 0, ["en"], ["h", "#ff0000", "#ffffff", "#171796"]),
    C("CU", "Cuba", 0, ["es"], ["h", "#002a8f", "#ffffff", "#cb1515"]),
    C("CY", "Cyprus", 0, ["en"], ["h", "#ffffff"]),
    C("CZ", "Czechia", 0, ["en"], ["h", "#ffffff", "#d7141a", "#11457e"]),
    C("DK", "Denmark", 0, ["en"], ["h", "#c60c30"]),
    C("DM", "Dominica", 0, ["en"], ["h", "#006b3f", "#fcd116", "#000000"]),
    C("DO", "Dominican Republic", 0, ["es"], ["h", "#002d62", "#ffffff", "#ce1126"]),
    C("EC", "Ecuador", 0, ["es"], ["h", "#ffd100", "#034ea2", "#ed1c24"]),
    C("SV", "El Salvador", 0, ["es"], ["h", "#0f47af", "#ffffff", "#0f47af"]),
    C("EE", "Estonia", 0, ["en"], ["h", "#0072ce", "#000000", "#ffffff"]),
    C("FJ", "Fiji", 0, ["en"], ["h", "#68bfe5"]),
    C("FI", "Finland", 0, ["sv", "en"], ["h", "#ffffff"]),
    C("FR", "France", 0, ["fr"], null),
    C("GE", "Georgia", 0, ["en"], ["h", "#ffffff", "#ff0000"]),
    C("DE", "Germany", 0, ["de", "en"], null),
    C("GR", "Greece", 0, ["en"], ["h", "#0d5eaf", "#ffffff"]),
    C("GD", "Grenada", 0, ["en"], ["h", "#ce1126", "#fcd116", "#007a5e"]),
    C("GT", "Guatemala", 0, ["es"], ["v", "#4997d0", "#ffffff", "#4997d0"]),
    C("GY", "Guyana", 0, ["en"], ["h", "#009e49", "#fcd116", "#ce1126"]),
    C("HT", "Haiti", 0, ["fr"], ["h", "#00209f", "#d21034"]),
    C("HN", "Honduras", 0, ["es"], ["h", "#0073cf", "#ffffff", "#0073cf"]),
    C("HU", "Hungary", 0, ["en"], ["h", "#ce2939", "#ffffff", "#477050"]),
    C("IS", "Iceland", 0, ["en"], ["h", "#02529c", "#ffffff", "#dc1e35"]),
    C("IN", "India", 0, ["hi", "en"], ["h", "#ff9933", "#ffffff", "#138808"]),
    C("ID", "Indonesia", 0, ["en"], ["h", "#ce1126", "#ffffff"]),
    C("IR", "Iran", 0, ["en"], ["h", "#239f40", "#ffffff", "#da0000"]),
    C("IQ", "Iraq", 0, ["ar"], ["h", "#ce1126", "#ffffff", "#000000"]),
    C("IE", "Ireland", 0, ["en"], ["v", "#169b62", "#ffffff", "#ff883e"]),
    C("IL", "Israel", 0, ["en"], ["h", "#ffffff", "#0038b8", "#ffffff"]),
    C("IT", "Italy", 0, ["it", "en"], null),
    C("JM", "Jamaica", 0, ["en"], ["h", "#009b3a", "#fed100", "#000000"]),
    C("JP", "Japan", 0, ["ja", "en"], ["h", "#ffffff"]),
    C("JO", "Jordan", 0, ["ar"], ["h", "#000000", "#ffffff", "#007a3d"]),
    C("KZ", "Kazakhstan", 0, ["ru"], ["h", "#00afca"]),
    C("KI", "Kiribati", 0, ["en"], ["h", "#ce1126", "#fcd116", "#0038a8"]),
    C("KW", "Kuwait", 0, ["ar"], ["h", "#007a3d", "#ffffff", "#ce1126"]),
    C("KG", "Kyrgyzstan", 0, ["ru"], ["h", "#e8112d"]),
    C("LA", "Laos", 0, ["en"], ["h", "#ce1126", "#002868", "#ce1126"]),
    C("LV", "Latvia", 0, ["en"], ["h", "#9e3039", "#ffffff", "#9e3039"]),
    C("LB", "Lebanon", 0, ["ar", "fr"], ["h", "#ed1c24", "#ffffff", "#ed1c24"]),
    C("MY", "Malaysia", 0, ["en"], ["h", "#cc0001", "#ffffff"]),
    C("MV", "Maldives", 0, ["en"], ["h", "#d21034", "#007e3a", "#d21034"]),
    C("MT", "Malta", 0, ["en"], ["v", "#ffffff", "#cf142b"]),
    C("MX", "Mexico", 0, ["es"], ["v", "#006847", "#ffffff", "#ce1126"]),
    C("MD", "Moldova", 0, ["ru"], ["v", "#003da5", "#ffd200", "#c8102e"]),
    C("MC", "Monaco", 0, ["fr"], ["h", "#ce1126", "#ffffff"]),
    C("MN", "Mongolia", 0, ["ru"], ["v", "#c4272f", "#015197", "#c4272f"]),
    C("ME", "Montenegro", 0, ["en"], ["h", "#c40308", "#d4af37"]),
    C("NP", "Nepal", 0, ["hi", "en"], ["h", "#dc143c", "#003893"]),
    C("NL", "Netherlands", 0, ["nl", "en"], null),
    C("NZ", "New Zealand", 0, ["en"], ["h", "#00247d"]),
    C("NI", "Nicaragua", 0, ["es"], ["h", "#0067c6", "#ffffff", "#0067c6"]),
    C("NO", "Norway", 0, ["en"], null),
    C("OM", "Oman", 0, ["ar"], ["h", "#db161b", "#ffffff", "#008000"]),
    C("PK", "Pakistan", 0, ["en"], ["v", "#ffffff", "#01411c"]),
    C("PA", "Panama", 0, ["es"], ["h", "#ffffff", "#005293", "#d21034"]),
    C("PG", "Papua New Guinea", 0, ["en"], ["h", "#ce1126", "#000000", "#fcd116"]),
    C("PY", "Paraguay", 0, ["es"], ["h", "#d52b1e", "#ffffff", "#0038a8"]),
    C("PE", "Peru", 0, ["es"], ["v", "#d91023", "#ffffff", "#d91023"]),
    C("PH", "Philippines", 0, ["en"], ["h", "#0038a8", "#ce1126"]),
    C("PL", "Poland", 0, ["en"], ["h", "#ffffff", "#dc143c"]),
    C("QA", "Qatar", 0, ["ar"], ["v", "#ffffff", "#8a1538"]),
    C("RO", "Romania", 0, ["en"], ["v", "#002b7f", "#fcd116", "#ce1126"]),
    C("RU", "Russia", 0, ["ru", "en"], ["h", "#ffffff", "#0039a6", "#d52b1e"]),
    C("SA", "Saudi Arabia", 0, ["ar"], ["h", "#006c35"]),
    C("RS", "Serbia", 0, ["en"], ["h", "#c6363c", "#0c4076", "#ffffff"]),
    C("SG", "Singapore", 0, ["en", "zh"], ["h", "#ef3340", "#ffffff"]),
    C("SK", "Slovakia", 0, ["en"], ["h", "#ffffff", "#0b4ea2", "#ee1c25"]),
    C("SI", "Slovenia", 0, ["en"], ["h", "#ffffff", "#003da5", "#ed1c24"]),
    C("SB", "Solomon Islands", 0, ["en"], ["h", "#0051ba", "#fcd116", "#215b33"]),
    C("ES", "Spain", 0, ["es"], ["h", "#aa151b", "#f1bf00", "#aa151b"]),
    C("LK", "Sri Lanka", 0, ["en"], ["h", "#ffbe29", "#8d153a", "#00534e"]),
    C("SR", "Suriname", 0, ["nl"], ["h", "#377e3f", "#ffffff", "#b40a2d"]),
    C("SE", "Sweden", 0, ["sv", "en"], null),
    C("CH", "Switzerland", 0, ["de", "fr", "it"], ["h", "#ff0000"]),
    C("SY", "Syria", 0, ["ar"], ["h", "#ce1126", "#ffffff", "#000000"]),
    C("TW", "Taiwan", 0, ["zh", "en"], ["h", "#fe0000", "#000095"]),
    C("TJ", "Tajikistan", 0, ["ru"], ["h", "#cc0000", "#ffffff", "#006600"]),
    C("TH", "Thailand", 0, ["en"], ["h", "#a51931", "#ffffff", "#2d2a4a"]),
    C("TL", "Timor-Leste", 0, ["pt"], ["h", "#dc241f", "#ffc726", "#000000"]),
    C("TO", "Tonga", 0, ["en"], ["h", "#c10000"]),
    C("TT", "Trinidad and Tobago", 0, ["en"], ["h", "#ce1126", "#ffffff", "#000000"]),
    C("TR", "Turkey", 0, ["tr", "en"], ["h", "#e30a17"]),
    C("TM", "Turkmenistan", 0, ["tr", "ru"], ["h", "#00843d", "#d22630"]),
    C("UA", "Ukraine", 0, ["ru", "en"], ["h", "#005bbb", "#ffd500"]),
    C("AE", "United Arab Emirates", 0, ["ar", "en"], ["h", "#00732f", "#ffffff", "#000000"]),
    C("GB", "United Kingdom", 0, ["en"], null),
    C("US", "United States", 0, ["en", "es"], null),
    C("UY", "Uruguay", 0, ["es"], ["h", "#ffffff", "#0038a8", "#ffffff"]),
    C("UZ", "Uzbekistan", 0, ["ru"], ["h", "#1eb53a", "#0099b5", "#ce1126"]),
    C("VU", "Vanuatu", 0, ["fr", "en"], ["h", "#d21034", "#000000", "#009543"]),
    C("VE", "Venezuela", 0, ["es"], ["h", "#ffcc00", "#00247d", "#cf142b"]),
    C("VN", "Vietnam", 0, ["en"], ["h", "#da251d"]),
    C("YE", "Yemen", 0, ["ar"], ["h", "#ce1126", "#ffffff", "#000000"]),
    C("PT", "Portugal", 0, ["pt"], ["v", "#006600", "#ff0000"]),
    C("KR", "South Korea", 0, ["ko", "en"], ["h", "#ffffff"]),
    C("KP", "North Korea", 0, ["ko"], ["h", "#024fa2", "#ffffff", "#ed1c27"]),
    C("LU", "Luxembourg", 0, ["fr", "de"], ["h", "#ed2939", "#ffffff", "#00a1de"]),
    C("LI", "Liechtenstein", 0, ["de"], ["h", "#002b7f", "#ce1126"]),
    C("SM", "San Marino", 0, ["it"], ["h", "#ffffff", "#5eb6e4"]),
    C("VA", "Vatican City", 0, ["it"], ["v", "#ffe000", "#ffffff"]),
    C("MH", "Marshall Islands", 0, ["en"], ["h", "#003893", "#ffffff", "#dd7e30"]),
    C("FM", "Micronesia", 0, ["en"], ["h", "#75b2dd"]),
    C("NR", "Nauru", 0, ["en"], ["h", "#002b7f", "#ffc61e"]),
    C("PW", "Palau", 0, ["en"], ["h", "#4aadd6", "#ffde00"]),
    C("TV", "Tuvalu", 0, ["en"], ["h", "#5b97d1"]),
    C("WS", "Samoa", 0, ["en"], ["h", "#ce1126", "#002b7f"]),
    C("KN", "St Kitts and Nevis", 0, ["en"], ["h", "#009739", "#000000", "#ce1126"]),
    C("LC", "St Lucia", 0, ["en"], ["h", "#66ccff"]),
    C("VC", "St Vincent and the Grenadines", 0, ["en"], ["v", "#0072c6", "#fcd116", "#007a33"]),
    C("MM", "Myanmar", 0, ["en"], ["h", "#fecb00", "#34b233", "#ea2839"])
  ];

  var byCode = {};
  countries.forEach(function (country) { byCode[country.code] = country; });

  var FILE_FLAGS = { ke: 1, ug: 1, tz: 1, rw: 1, bi: 1, ss: 1, so: 1, cd: 1, et: 1, er: 1, dj: 1, zm: 1, bw: 1, ng: 1, gh: 1, cm: 1, za: 1, it: 1, no: 1, se: 1, nl: 1, fr: 1, au: 1, gb: 1, de: 1, ca: 1, us: 1 };
  var flagCache = {};

  function bands(kind, colors) {
    var parts = [];
    var n = colors.length || 1;
    for (var i = 0; i < colors.length; i++) {
      if (kind === "v") {
        parts.push('<rect x="' + (30 * i / n) + '" y="0" width="' + (30 / n + 0.2) + '" height="20" fill="' + colors[i] + '"/>');
      } else {
        parts.push('<rect x="0" y="' + (20 * i / n) + '" width="30" height="' + (20 / n + 0.2) + '" fill="' + colors[i] + '"/>');
      }
    }
    return parts.join("");
  }

  function flagUrl(code) {
    var raw = String(code || "").toLowerCase();
    if (FILE_FLAGS[raw]) return "/assets/flags/" + raw + ".svg";
    var key = raw.toUpperCase();
    if (flagCache[key]) return flagCache[key];
    var country = byCode[key];
    var body = '<rect width="30" height="20" fill="#1c2433"/>';
    if (country && country.stripes && country.stripes.length > 1) {
      body = bands(country.stripes[0], country.stripes.slice(1));
    }
    if (key === "KR") {
      body = '<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="4.4" fill="#fff" stroke="#cd2e3a" stroke-width="2.2"/><path d="M11.2 8.2a4 4 0 0 0 0 3.6" fill="none" stroke="#0047a0" stroke-width="1.6"/>';
    }
    if (key === "JP" || key === "BD") {
      var fill = key === "JP" ? "#ffffff" : "#006a4e";
      var spot = key === "JP" ? "#bc002d" : "#f42a41";
      var cx = key === "JP" ? 15 : 12;
      body = '<rect width="30" height="20" fill="' + fill + '"/><circle cx="' + cx + '" cy="10" r="5.2" fill="' + spot + '"/>';
    }
    if (key === "CH") body = '<rect width="30" height="20" fill="#ff0000"/><rect x="12.2" y="4" width="5.6" height="12" fill="#fff"/><rect x="8" y="7.2" width="14" height="5.6" fill="#fff"/>';
    if (key === "ZW") {
      body = '<rect width="30" height="5" fill="#007a3d"/><rect y="5" width="30" height="5" fill="#ffd200"/><rect y="10" width="30" height="5" fill="#de2010"/><rect y="15" width="30" height="5" fill="#000"/><polygon points="0,0 13,10 0,20" fill="#fff"/><polygon points="0,2.2 9.2,10 0,17.8" fill="#de2010"/>';
    }
    if (key === "NA") {
      body = '<rect width="30" height="20" fill="#003580"/><polygon points="0,20 30,0 30,6 8,20" fill="#d21034"/><polygon points="0,14 22,0 30,0 0,20" fill="#009543"/><polygon points="0,16.5 26,0 30,0 0,20" fill="#fff"/><circle cx="6" cy="5" r="2.2" fill="#ffd100"/>';
    }
    var uri = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20">' + body + "</svg>");
    flagCache[key] = uri;
    return uri;
  }

  var ZONES = {
    "Africa/Abidjan": "CI", "Africa/Accra": "GH", "Africa/Addis_Ababa": "ET", "Africa/Algiers": "DZ",
    "Africa/Asmara": "ER", "Africa/Bamako": "ML", "Africa/Bangui": "CF", "Africa/Banjul": "GM",
    "Africa/Bissau": "GW", "Africa/Blantyre": "MW", "Africa/Brazzaville": "CG", "Africa/Bujumbura": "BI",
    "Africa/Cairo": "EG", "Africa/Casablanca": "MA", "Africa/Conakry": "GN", "Africa/Dakar": "SN",
    "Africa/Dar_es_Salaam": "TZ", "Africa/Djibouti": "DJ", "Africa/Douala": "CM", "Africa/Freetown": "SL",
    "Africa/Gaborone": "BW", "Africa/Harare": "ZW", "Africa/Johannesburg": "ZA", "Africa/Juba": "SS",
    "Africa/Kampala": "UG", "Africa/Khartoum": "SD", "Africa/Kigali": "RW", "Africa/Kinshasa": "CD",
    "Africa/Lagos": "NG", "Africa/Libreville": "GA", "Africa/Lome": "TG", "Africa/Luanda": "AO",
    "Africa/Lubumbashi": "CD", "Africa/Lusaka": "ZM", "Africa/Malabo": "GQ", "Africa/Maputo": "MZ",
    "Africa/Maseru": "LS", "Africa/Mbabane": "SZ", "Africa/Mogadishu": "SO", "Africa/Monrovia": "LR",
    "Africa/Nairobi": "KE", "Africa/Ndjamena": "TD", "Africa/Niamey": "NE", "Africa/Nouakchott": "MR",
    "Africa/Ouagadougou": "BF", "Africa/Porto-Novo": "BJ", "Africa/Sao_Tome": "ST", "Africa/Tripoli": "LY",
    "Africa/Tunis": "TN", "Africa/Windhoek": "NA", "Europe/London": "GB", "Europe/Paris": "FR",
    "Europe/Berlin": "DE", "Europe/Rome": "IT", "Europe/Madrid": "ES", "Europe/Amsterdam": "NL",
    "Europe/Stockholm": "SE", "Europe/Oslo": "NO", "America/New_York": "US", "America/Chicago": "US",
    "America/Denver": "US", "America/Los_Angeles": "US", "America/Toronto": "CA", "America/Vancouver": "CA",
    "America/Mexico_City": "MX", "America/Sao_Paulo": "BR", "America/Argentina/Buenos_Aires": "AR",
    "Asia/Kolkata": "IN", "Asia/Shanghai": "CN", "Asia/Tokyo": "JP", "Asia/Seoul": "KR",
    "Asia/Dubai": "AE", "Asia/Riyadh": "SA", "Australia/Sydney": "AU", "Pacific/Auckland": "NZ"
  };

  function suggestCode() {
    var locale = "";
    try { locale = navigator.language || navigator.userLanguage || ""; } catch (err) { locale = ""; }
    var match = String(locale).match(/[-_]([A-Za-z]{2})$/);
    if (match && byCode[match[1].toUpperCase()]) return match[1].toUpperCase();
    var zone = "";
    try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (err2) { zone = ""; }
    if (ZONES[zone] && byCode[ZONES[zone]]) return ZONES[zone];
    return "";
  }

  function languagesFor(code) {
    var country = byCode[String(code || "").toUpperCase()];
    if (!country) return [PACKS.en];
    var list = [];
    country.languages.forEach(function (id) {
      if (PACKS[id]) list.push(PACKS[id]);
    });
    return list.length ? list : [PACKS.en];
  }

  var previewPeople = [
    { name: "Amina", country: "KE", photo: "amina" },
    { name: "Neema", country: "TZ", photo: "neema", recent: true },
    { name: "Grace", country: "UG", photo: "grace" },
    { name: "Aline", country: "RW", photo: "aline", recent: true },
    { name: "Eric", country: "BI", photo: "eric" },
    { name: "Chipo", country: "ZM", photo: "chipo", recent: true },
    { name: "Tariro", country: "ZW", photo: "tariro" },
    { name: "Ama", country: "GH", photo: "ama", recent: true },
    { name: "Marie", country: "CM", photo: "marie" },
    { name: "Chioma", country: "NG", photo: "chioma", recent: true },
    { name: "Thabo", country: "ZA", photo: "thabo" },
    { name: "Nyandeng", country: "SS", photo: "nyandeng", recent: true },
    { name: "Kagiso", country: "BW", photo: "kagiso" },
    { name: "Selma", country: "NA", photo: "selma", recent: true },
    { name: "Hanna", country: "ET", photo: "hanna" },
    { name: "Asha", country: "SO", photo: "asha", recent: true },
    { name: "Fatou", country: "SN", photo: "fatou" },
    { name: "Lina", country: "MG", photo: "lina", recent: true },
    { name: "Paulo", country: "MZ", photo: "paulo" },
    { name: "Youssef", country: "MA", photo: "youssef", recent: true },
    { name: "Jelani", country: "CD", photo: "jelani" },
    { name: "Lucia", country: "AO", photo: "lucia", recent: true },
    { name: "Emily", country: "US", photo: "emily" },
    { name: "James", country: "GB", photo: "james", recent: true },
    { name: "Anna", country: "DE", photo: "anna" },
    { name: "Daniel", country: "CA", photo: "daniel", recent: true },
    { name: "David", country: "FR", photo: "david" }
  ];

  previewPeople.forEach(function (person) {
    var country = byCode[person.country];
    person.countryName = country ? country.name : person.country;
  });

  var previewLines = [
    { name: "Amina", country: "KE", text: "Habari from Kenya. Asante means thank you." },
    { name: "Neema", country: "TZ", text: "Karibu. I can share a Swahili greeting." },
    { name: "Grace", country: "UG", text: "Oli otya? That is hello in Luganda." },
    { name: "Aline", country: "RW", text: "Muraho from Rwanda. I speak Kinyarwanda." },
    { name: "Eric", country: "BI", text: "Bite! I can help with a Kirundi greeting." },
    { name: "Chipo", country: "ZM", text: "Muli bwanji? That is how are you in Nyanja." },
    { name: "Tariro", country: "ZW", text: "Mhoro from Zimbabwe. Makadii means how are you." },
    { name: "Ama", country: "GH", text: "Maakye from Ghana. Medaase means thank you in Twi." },
    { name: "Marie", country: "CM", text: "Bonjour from Cameroon. I also greet people with Mbolo." },
    { name: "Chioma", country: "NG", text: "Kedu? That is how are you in Igbo." },
    { name: "Thabo", country: "ZA", text: "Sawubona from South Africa." },
    { name: "Nyandeng", country: "SS", text: "Hello from South Sudan. Yi nina means how are you." },
    { name: "Kagiso", country: "BW", text: "Dumela from Botswana." },
    { name: "Selma", country: "NA", text: "Hallo from Namibia. Dankie means thank you." },
    { name: "Hanna", country: "ET", text: "Selam from Ethiopia. Ameseginalehu means thank you." },
    { name: "Asha", country: "SO", text: "Iska warran. That is how are you in Somali." },
    { name: "Fatou", country: "SN", text: "Nanga def? I can share a Wolof greeting." },
    { name: "Lina", country: "MG", text: "Manao ahoana from Madagascar." },
    { name: "Paulo", country: "MZ", text: "Olá from Mozambique. Obrigado means thank you." },
    { name: "Youssef", country: "MA", text: "Marhaban from Morocco." },
    { name: "Jelani", country: "CD", text: "Mbote from DR Congo. I can share a Lingala hello." },
    { name: "Lucia", country: "AO", text: "Olá from Angola. We can practise Portuguese." },
    { name: "Emily", country: "US", text: "Hi! Can someone teach me basic Swahili?" },
    { name: "James", country: "GB", text: "I am learning greetings. Anyone free to help?" },
    { name: "Anna", country: "DE", text: "Habari! Please teach me a simple greeting." },
    { name: "Daniel", country: "CA", text: "I would like to practise a language from East Africa." },
    { name: "David", country: "FR", text: "Bonjour! I want to learn how people say hello." }
  ];

  var ticker = [
    { country: "UG", kind: "join", text: "Grace from Uganda joins a language chat." },
    { country: "KE", kind: "register", text: "Amina from Kenya opens a Swahili lesson." },
    { country: "TZ", kind: "chat", text: "Neema from Tanzania shares a Swahili greeting." },
    { country: "RW", kind: "chat", text: "Aline from Rwanda says Muraho." },
    { country: "GH", kind: "activity", text: "Ama from Ghana practises a Twi greeting." },
    { country: "NG", kind: "chat", text: "Chioma from Nigeria shares an Igbo hello." },
    { country: "ZA", kind: "join", text: "Thabo from South Africa says Sawubona." },
    { country: "ET", kind: "activity", text: "Hanna from Ethiopia practises an Amharic greeting." },
    { country: "ZM", kind: "chat", text: "Chipo from Zambia asks Muli bwanji?" },
    { country: "ZW", kind: "join", text: "Tariro from Zimbabwe says Mhoro." },
    { country: "NA", kind: "chat", text: "Selma from Namibia says Hallo." },
    { country: "SN", kind: "activity", text: "Fatou from Senegal practises Wolof." },
    { country: "US", kind: "chat", text: "Emily from the USA asks for a Swahili lesson." },
    { country: "GB", kind: "join", text: "James from the UK joins ImoChat." },
    { country: "KE", kind: "bonus", text: "Kenya accounts may qualify for KSH 300." }
  ];

  root.ImoChatPlaces = {
    countries: countries,
    previewPeople: previewPeople,
    previewLines: previewLines,
    ticker: ticker,
    languagesFor: languagesFor,
    pack: function (id) { return PACKS[id] || null; },
    country: function (code) { return byCode[String(code || "").toUpperCase()] || null; },
    suggestCode: suggestCode,
    flagUrl: flagUrl
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
