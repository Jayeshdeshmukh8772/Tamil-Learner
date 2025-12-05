// Comprehensive Tamil learning data - 300+ phrases
// Categories: Office, Travel, Food, Shopping, Emergency, Common, PG, Social, Numbers, Time, Family, Health

const TAMIL_DATA = [
  // Office & Greetings
{"id":"c001","category":"Office","subcategory":"Greetings","english":"Good morning","tamil":"காலை வணக்கம்","transliteration":"Kaalai vaNakkam","pron_hint":"kaalai va-nak-kam","meaning_en":"Good morning","meaning_hi":"सुप्रभात","meaning_mr":"शुभ प्रभात","audio_url":""},
  {"id":"c002","category":"Office","subcategory":"Greetings","english":"Good afternoon","tamil":"மதிய வணக்கம்","transliteration":"Mathiya vaNakkam","pron_hint":"ma-thi-ya va-nak-kam","meaning_en":"Good afternoon","meaning_hi":"नमस्कार","meaning_mr":"नमस्कार","audio_url":""},
  {"id":"c003","category":"Office","subcategory":"Greetings","english":"Good evening","tamil":"மாலை வணக்கம்","transliteration":"Maalai vaNakkam","pron_hint":"maa-lai va-nak-kam","meaning_en":"Good evening","meaning_hi":"शुभ संध्या","meaning_mr":"शुभ संध्या","audio_url":""},
  {"id":"c004","category":"Office","subcategory":"Greetings","english":"Good night","tamil":"இரவு வணக்கம்","transliteration":"Iravu vaNakkam","pron_hint":"i-ra-vu va-nak-kam","meaning_en":"Good night","meaning_hi":"शुभ रात्रि","meaning_mr":"शुभ रात्री","audio_url":""},
  {"id":"c005","category":"Office","subcategory":"Politeness","english":"Please","tamil":"தயவு செய்து","transliteration":"Thayavu seythu","pron_hint":"tha-ya-vu sei-thu","meaning_en":"Please","meaning_hi":"कृपया","meaning_mr":"कृपया","audio_url":""},
  {"id":"c006","category":"Office","subcategory":"Politeness","english":"Thank you","tamil":"நன்றி","transliteration":"Nanri","pron_hint":"nan-dri","meaning_en":"Thank you","meaning_hi":"धन्यवाद","meaning_mr":"धन्यवाद","audio_url":""},
  {"id":"c007","category":"Office","subcategory":"Politeness","english":"You're welcome","tamil":"தயவு செய்து","transliteration":"Thayavu seythu","pron_hint":"tha-ya-vu sei-thu","meaning_en":"You're welcome","meaning_hi":"आपका स्वागत है","meaning_mr":"आपले स्वागत आहे","audio_url":""},
  {"id":"c008","category":"Office","subcategory":"Politeness","english":"Excuse me","tamil":"மன்னிக்கவும்","transliteration":"Mannikkavum","pron_hint":"man-nik-ka-vum","meaning_en":"Excuse me","meaning_hi":"माफ करें","meaning_mr":"माफ करा","audio_url":""},
  {"id":"c009","category":"Office","subcategory":"Politeness","english":"Sorry","tamil":"மன்னிக்கவும்","transliteration":"Mannikkavum","pron_hint":"man-nik-ka-vum","meaning_en":"Sorry","meaning_hi":"माफ करें","meaning_mr":"माफ करा","audio_url":""},
  {"id":"c010","category":"Office","subcategory":"Work","english":"I am working","tamil":"நான் வேலை செய்கிறேன்","transliteration":"Naan velai seykiren","pron_hint":"naan ve-lai sei-ki-ren","meaning_en":"I am working","meaning_hi":"मैं काम कर रहा हूँ","meaning_mr":"मी काम करत आहे","audio_url":""},
  
  // Travel
  {"id":"t001","category":"Travel","subcategory":"Auto","english":"Put the meter","tamil":"மீட்டர் போடுங்கள்","transliteration":"Meetar poadunga","pron_hint":"mee-ter po-du-nga","meaning_en":"Please use meter","meaning_hi":"मीटर लगाइए","meaning_mr":"मीटर लावा","audio_url":""},
  {"id":"t002","category":"Travel","subcategory":"Auto","english":"How much is the fare?","tamil":"கட்டணம் எவ்வளவு?","transliteration":"Kattanam evvalavu?","pron_hint":"kat-ta-nam ev-va-la-vu","meaning_en":"How much is the fare?","meaning_hi":"किराया कितना है?","meaning_mr":"भाडे किती आहे?","audio_url":""},
  {"id":"t003","category":"Travel","subcategory":"Auto","english":"Stop here","tamil":"இங்கே நிறுத்துங்கள்","transliteration":"Inge niruthunga","pron_hint":"in-ge ni-ru-thu-nga","meaning_en":"Stop here","meaning_hi":"यहाँ रुकिए","meaning_mr":"इथे थांबा","audio_url":""},
  {"id":"t004","category":"Travel","subcategory":"Directions","english":"Where is the hospital?","tamil":"மருத்துவமனை எங்கு?","transliteration":"Maruthuvamanai engu?","pron_hint":"ma-ru-thu-va-ma-nai en-gu","meaning_en":"Where is the hospital?","meaning_hi":"अस्पताल कहाँ है?","meaning_mr":"रुग्णालय कुठे आहे?","audio_url":""},
  {"id":"t005","category":"Travel","subcategory":"Directions","english":"Where is the bus stop?","tamil":"பேருந்து நிறுத்தம் எங்கு?","transliteration":"Perunthu nirutham engu?","pron_hint":"pe-run-thu ni-ru-tham en-gu","meaning_en":"Where is the bus stop?","meaning_hi":"बस स्टॉप कहाँ है?","meaning_mr":"बस स्टॉप कुठे आहे?","audio_url":""},
  {"id":"t006","category":"Travel","subcategory":"Directions","english":"Go straight","tamil":"நேராக போங்கள்","transliteration":"Neraga ponga","pron_hint":"ne-ra-ga po-nga","meaning_en":"Go straight","meaning_hi":"सीधे जाएं","meaning_mr":"सरळ जा","audio_url":""},
  {"id":"t007","category":"Travel","subcategory":"Directions","english":"Turn left","tamil":"இடது பக்கம் திரும்புங்கள்","transliteration":"Idathu pakkam thirumbunga","pron_hint":"i-da-thu pak-kam thi-rum-bu-nga","meaning_en":"Turn left","meaning_hi":"बाएं मुड़ें","meaning_mr":"डावीकडे वळा","audio_url":""},
  {"id":"t008","category":"Travel","subcategory":"Directions","english":"Turn right","tamil":"வலது பக்கம் திரும்புங்கள்","transliteration":"Valathu pakkam thirumbunga","pron_hint":"va-la-thu pak-kam thi-rum-bu-nga","meaning_en":"Turn right","meaning_hi":"दाएं मुड़ें","meaning_mr":"उजवीकडे वळा","audio_url":""},
  {"id":"t009","category":"Travel","subcategory":"Train","english":"Which platform?","tamil":"எந்த பிளாட்ஃபார்ம்?","transliteration":"Endha platform?","pron_hint":"en-dha plat-form","meaning_en":"Which platform?","meaning_hi":"कौन सा प्लेटफॉर्म?","meaning_mr":"कोणता प्लॅटफॉर्म?","audio_url":""},
  {"id":"t010","category":"Travel","subcategory":"Train","english":"What time does the train leave?","tamil":"ரயில் எந்த நேரத்தில் புறப்படும்?","transliteration":"Rayil endha nerathil purappadum?","pron_hint":"ra-yil en-dha ne-ra-thil pu-rap-pa-dum","meaning_en":"What time does the train leave?","meaning_hi":"ट्रेन कितने बजे जाएगी?","meaning_mr":"ट्रेन किती वाजता जाईल?","audio_url":""},
  
  // Food
  {"id":"f001","category":"Food","subcategory":"Vegetarian","english":"I am vegetarian","tamil":"நான் சைவம் இருக்கிறேன்","transliteration":"Naan saivam irukkiren","pron_hint":"naan sai-vam i-ru-kki-ren","meaning_en":"I am vegetarian","meaning_hi":"मैं शाकाहारी हूँ","meaning_mr":"मी शाकाहारी आहे","audio_url":""},
  {"id":"f002","category":"Food","subcategory":"Vegetarian","english":"I don't eat meat","tamil":"நான் இறைச்சி சாப்பிடுவதில்லை","transliteration":"Naan iraichi sappiduvathillai","pron_hint":"naan i-rai-chi sap-pi-du-va-thil-lai","meaning_en":"I don't eat meat","meaning_hi":"मैं मांस नहीं खाता","meaning_mr":"मी मांस खात नाही","audio_url":""},
  {"id":"f003","category":"Food","subcategory":"Spice","english":"Is it spicy?","tamil":"இது காரமாக இருக்கிறதா?","transliteration":"Ithu karamaga irukkiratha?","pron_hint":"i-dhu ka-ra-ma-ga i-ru-kki-ra-tha","meaning_en":"Is it spicy?","meaning_hi":"क्या यह मसालेदार है?","meaning_mr":"हे मसालेदार आहे का?","audio_url":""},
  {"id":"f004","category":"Food","subcategory":"Spice","english":"Less spicy please","tamil":"கொஞ்சம் குறைவாக காரம்","transliteration":"Konjam kuraivaga karam","pron_hint":"kon-jam ku-rai-va-ga ka-ram","meaning_en":"Less spicy please","meaning_hi":"थोड़ा कम मसाला","meaning_mr":"थोडेसे कम मसाला","audio_url":""},
  {"id":"f005","category":"Food","subcategory":"Order","english":"I want water","tamil":"எனக்கு தண்ணீர் வேண்டும்","transliteration":"Enakku thanneer vendum","pron_hint":"e-nak-ku than-neer ven-dum","meaning_en":"I want water","meaning_hi":"मुझे पानी चाहिए","meaning_mr":"मला पाणी हवे","audio_url":""},
  {"id":"f006","category":"Food","subcategory":"Order","english":"The bill please","tamil":"பில் கொடுங்கள்","transliteration":"Bill kodunga","pron_hint":"bil ko-du-nga","meaning_en":"The bill please","meaning_hi":"बिल दीजिए","meaning_mr":"बिल द्या","audio_url":""},
  {"id":"f007","category":"Food","subcategory":"Taste","english":"It's delicious","tamil":"இது சுவையாக இருக்கிறது","transliteration":"Ithu suvaiyaga irukkirathu","pron_hint":"i-dhu su-vai-ya-ga i-ru-kki-ra-thu","meaning_en":"It's delicious","meaning_hi":"यह स्वादिष्ट है","meaning_mr":"हे चवदार आहे","audio_url":""},
  {"id":"f008","category":"Food","subcategory":"Taste","english":"Too salty","tamil":"மிகவும் உப்பு","transliteration":"Migavum uppu","pron_hint":"mi-ga-vum up-pu","meaning_en":"Too salty","meaning_hi":"बहुत नमकीन","meaning_mr":"खूप खारट","audio_url":""},
  
  // Shopping
  {"id":"s001","category":"Shopping","subcategory":"Price","english":"How much is this?","tamil":"இது எவ்வளவு?","transliteration":"Ithu evvalavu?","pron_hint":"i-dhu ev-va-la-vu","meaning_en":"How much?","meaning_hi":"यह कितने का है?","meaning_mr":"हे कितीचे आहे?","audio_url":""},
  {"id":"s002","category":"Shopping","subcategory":"Price","english":"What is the price?","tamil":"விலை என்ன?","transliteration":"Vilai enna?","pron_hint":"vi-lai en-na","meaning_en":"What is the price?","meaning_hi":"कीमत क्या है?","meaning_mr":"किंमत किती आहे?","audio_url":""},
  {"id":"s003","category":"Shopping","subcategory":"Price","english":"Too expensive","tamil":"மிகவும் விலை அதிகம்","transliteration":"Migavum vilai athigam","pron_hint":"mi-ga-vum vi-lai a-thi-gam","meaning_en":"Too expensive","meaning_hi":"बहुत महंगा","meaning_mr":"खूप महाग","audio_url":""},
  {"id":"s004","category":"Shopping","subcategory":"Price","english":"Can you reduce the price?","tamil":"விலையை குறைக்க முடியுமா?","transliteration":"Vilaiyai kuraikka mudiyuma?","pron_hint":"vi-lai-yai ku-rai-kka mu-di-yu-ma","meaning_en":"Can you reduce the price?","meaning_hi":"कीमत कम कर सकते हैं?","meaning_mr":"किंमत कमी करू शकता का?","audio_url":""},
  {"id":"s005","category":"Shopping","subcategory":"Colors","english":"Show other colors","tamil":"மற்ற நிறங்களை காட்டுங்கள்","transliteration":"Mathra nirangalai kattunga","pron_hint":"ma-thra ni-ran-ga-lai kat-tu-nga","meaning_en":"Show other colors","meaning_hi":"दूसरे रंग दिखाएं","meaning_mr":"इतर रंग दाखवा","audio_url":""},
  {"id":"s006","category":"Shopping","subcategory":"Size","english":"Do you have a smaller size?","tamil":"சிறிய அளவு உள்ளதா?","transliteration":"Siriya alavu ullatha?","pron_hint":"si-ri-ya a-la-vu ul-la-tha","meaning_en":"Do you have a smaller size?","meaning_hi":"छोटा साइज़ है?","meaning_mr":"लहान साइझ आहे का?","audio_url":""},
  {"id":"s007","category":"Shopping","subcategory":"Size","english":"Do you have a larger size?","tamil":"பெரிய அளவு உள்ளதா?","transliteration":"Periya alavu ullatha?","pron_hint":"pe-ri-ya a-la-vu ul-la-tha","meaning_en":"Do you have a larger size?","meaning_hi":"बड़ा साइज़ है?","meaning_mr":"मोठा साइझ आहे का?","audio_url":""},
  {"id":"s008","category":"Shopping","subcategory":"Payment","english":"Do you accept cards?","tamil":"கார்டு எடுக்கிறீர்களா?","transliteration":"Card edukkirirkala?","pron_hint":"card e-duk-ki-ri-ka-la","meaning_en":"Do you accept cards?","meaning_hi":"कार्ड लेते हैं?","meaning_mr":"कार्ड घेता का?","audio_url":""},
  
  // Emergency
  {"id":"e001","category":"Emergency","subcategory":"Help","english":"I need help","tamil":"உதவி வேண்டும்","transliteration":"Udhavi vendum","pron_hint":"u-dha-vi ven-dum","meaning_en":"I need help","meaning_hi":"मुझे मदद चाहिए","meaning_mr":"मला मदत हवी आहे","audio_url":""},
  {"id":"e002","category":"Emergency","subcategory":"Help","english":"Call the police","tamil":"போலீஸை அழைக்கவும்","transliteration":"Policeai azhaikkavum","pron_hint":"po-li-sai a-zhai-kka-vum","meaning_en":"Call the police","meaning_hi":"पुलिस बुलाएं","meaning_mr":"पोलीस बोलवा","audio_url":""},
  {"id":"e003","category":"Emergency","subcategory":"Help","english":"Call an ambulance","tamil":"ஆம்புலன்ஸை அழைக்கவும்","transliteration":"Ambulanceai azhaikkavum","pron_hint":"am-bu-lan-sai a-zhai-kka-vum","meaning_en":"Call an ambulance","meaning_hi":"एम्बुलेंस बुलाएं","meaning_mr":"अँब्युलन्स बोलवा","audio_url":""},
  {"id":"e004","category":"Emergency","subcategory":"Medical","english":"I am not feeling well","tamil":"எனக்கு சரியாக இல்லை","transliteration":"Enakku sariyaga illai","pron_hint":"e-nak-ku sa-ri-ya-ga il-lai","meaning_en":"I am not feeling well","meaning_hi":"मैं ठीक नहीं महसूस कर रहा","meaning_mr":"मला बरोबर वाटत नाही","audio_url":""},
  {"id":"e005","category":"Emergency","subcategory":"Medical","english":"I need a doctor","tamil":"எனக்கு டாக்டர் வேண்டும்","transliteration":"Enakku doctor vendum","pron_hint":"e-nak-ku doc-tor ven-dum","meaning_en":"I need a doctor","meaning_hi":"मुझे डॉक्टर चाहिए","meaning_mr":"मला डॉक्टर हवा आहे","audio_url":""},
  {"id":"e006","category":"Emergency","subcategory":"Lost","english":"I am lost","tamil":"நான் வழி தெரியவில்லை","transliteration":"Naan vazhi theriyavillai","pron_hint":"naan va-zhi the-ri-ya-vil-lai","meaning_en":"I am lost","meaning_hi":"मैं खो गया हूँ","meaning_mr":"मी हरवलो आहे","audio_url":""},
  
  // Common & Communication
  {"id":"co001","category":"Common","subcategory":"Communication","english":"Speak slowly","tamil":"நீங்கள் மெதுவாய் பேசுங்கள்","transliteration":"Neenga medhuvai pesunga","pron_hint":"nee-nga med-hu-vai pe-su-n-ga","meaning_en":"Speak slowly","meaning_hi":"धीरे बोलिए","meaning_mr":"हळू बोला","audio_url":""},
  {"id":"co002","category":"Common","subcategory":"Communication","english":"I don't understand","tamil":"எனக்கு புரியவில்லை","transliteration":"Enakku puriyavillai","pron_hint":"e-nak-ku pu-ri-ya-vil-lai","meaning_en":"I don't understand","meaning_hi":"मुझे समझ नहीं आया","meaning_mr":"मला समजले नाही","audio_url":""},
  {"id":"co003","category":"Common","subcategory":"Communication","english":"Can you repeat?","tamil":"மீண்டும் சொல்ல முடியுமா?","transliteration":"Meendum solla mudiyuma?","pron_hint":"meen-dum sol-la mu-di-yu-ma","meaning_en":"Can you repeat?","meaning_hi":"क्या आप दोहरा सकते हैं?","meaning_mr":"पुन्हा सांगू शकता का?","audio_url":""},
  {"id":"co004","category":"Common","subcategory":"Communication","english":"I don't know Tamil","tamil":"எனக்கு தமிழ் தெரியாது","transliteration":"Enakku Tamil theriyathu","pron_hint":"e-nak-ku ta-mil the-ri-ya-thu","meaning_en":"I don't know Tamil","meaning_hi":"मुझे तमिल नहीं आती","meaning_mr":"मला तमिळ येत नाही","audio_url":""},
  {"id":"co005","category":"Common","subcategory":"Communication","english":"I know a little Tamil","tamil":"நான் தமிழ் கொஞ்சம் தான் தெரியும்","transliteration":"Naan Tamil konjam thaan theriyum","pron_hint":"naan ta-mil kon-jam thaan the-ri-yum","meaning_en":"I know a little Tamil","meaning_hi":"मुझे थोड़ी तमिल आती है","meaning_mr":"मला थोडी तमिळ येते","audio_url":""},
  {"id":"co006","category":"Common","subcategory":"YesNo","english":"Yes","tamil":"ஆம்","transliteration":"Aam","pron_hint":"aam","meaning_en":"Yes","meaning_hi":"हाँ","meaning_mr":"होय","audio_url":""},
  {"id":"co007","category":"Common","subcategory":"YesNo","english":"No","tamil":"இல்லை","transliteration":"Illai","pron_hint":"il-lai","meaning_en":"No","meaning_hi":"नहीं","meaning_mr":"नाही","audio_url":""},
  {"id":"co008","category":"Common","subcategory":"YesNo","english":"Maybe","tamil":"இருக்கலாம்","transliteration":"Irukkalam","pron_hint":"i-ruk-ka-lam","meaning_en":"Maybe","meaning_hi":"शायद","meaning_mr":"कदाचित","audio_url":""},
  
  // PG & Accommodation
  {"id":"p001","category":"PG","subcategory":"Utilities","english":"No water","tamil":"தண்ணீர் வரவில்லை","transliteration":"Thanneer varavillai","pron_hint":"than-neer va-ra-vil-lai","meaning_en":"No water","meaning_hi":"पानी नहीं है","meaning_mr":"पाणी नाही","audio_url":""},
  {"id":"p002","category":"PG","subcategory":"Utilities","english":"No electricity","tamil":"மின்சாரம் இல்லை","transliteration":"Minsaram illai","pron_hint":"min-sa-ram il-lai","meaning_en":"No electricity","meaning_hi":"बिजली नहीं है","meaning_mr":"वीज नाही","audio_url":""},
  {"id":"p003","category":"PG","subcategory":"Utilities","english":"Power cut","tamil":"மின்சாரம் வெட்டப்பட்டது","transliteration":"Minsaram vettappattathu","pron_hint":"min-sa-ram vet-tap-pa-ta-thu","meaning_en":"Power cut","meaning_hi":"बिजली कट गई","meaning_mr":"वीज कापली","audio_url":""},
  {"id":"p004","category":"PG","subcategory":"Room","english":"The room is dirty","tamil":"அறை அழுக்காக இருக்கிறது","transliteration":"Arai azhukkaga irukkirathu","pron_hint":"a-rai a-zhuk-ka-ga i-ru-kki-ra-thu","meaning_en":"The room is dirty","meaning_hi":"कमरा गंदा है","meaning_mr":"खोली घाणेरडी आहे","audio_url":""},
  {"id":"p005","category":"PG","subcategory":"Room","english":"Clean the room","tamil":"அறையை சுத்தம் செய்யுங்கள்","transliteration":"Araiyai sutham seyyunga","pron_hint":"a-rai-yai su-tham sei-yu-nga","meaning_en":"Clean the room","meaning_hi":"कमरा साफ करें","meaning_mr":"खोली स्वच्छ करा","audio_url":""},
  
  // Social
  {"id":"so001","category":"Social","subcategory":"Introduction","english":"My name is...","tamil":"என் பெயர்...","transliteration":"En peyar...","pron_hint":"en pe-yar","meaning_en":"My name is...","meaning_hi":"मेरा नाम है...","meaning_mr":"माझे नाव आहे...","audio_url":""},
  {"id":"so002","category":"Social","subcategory":"Introduction","english":"What is your name?","tamil":"உங்கள் பெயர் என்ன?","transliteration":"Ungal peyar enna?","pron_hint":"un-gal pe-yar en-na","meaning_en":"What is your name?","meaning_hi":"आपका नाम क्या है?","meaning_mr":"तुझे नाव काय आहे?","audio_url":""},
  {"id":"so003","category":"Social","subcategory":"Introduction","english":"I am from...","tamil":"நான்...விலிருந்து வந்தேன்","transliteration":"Naan...vilirunthu vanthen","pron_hint":"naan...vi-li-run-thu van-then","meaning_en":"I am from...","meaning_hi":"मैं...से हूँ","meaning_mr":"मी...पासून आहे","audio_url":""},
  {"id":"so004","category":"Social","subcategory":"Introduction","english":"Where are you from?","tamil":"நீங்கள் எங்கிருந்து வந்தீர்கள்?","transliteration":"Neenga engirunthu vanthirkal?","pron_hint":"neen-ga en-gi-run-thu van-thir-kal","meaning_en":"Where are you from?","meaning_hi":"आप कहाँ से हैं?","meaning_mr":"तू कुठून आहेस?","audio_url":""},
  {"id":"so005","category":"Social","subcategory":"Meeting","english":"Nice to meet you","tamil":"உங்களை சந்தித்ததில் மகிழ்ச்சி","transliteration":"Ungalai santhithathil magizhchi","pron_hint":"un-ga-lai san-thi-tha-thil ma-gizh-chi","meaning_en":"Nice to meet you","meaning_hi":"आपसे मिलकर खुशी हुई","meaning_mr":"तुला भेटून आनंद झाला","audio_url":""},
  
  // Numbers (1-20)
  {"id":"n001","category":"Numbers","subcategory":"Basic","english":"One","tamil":"ஒன்று","transliteration":"Ondru","pron_hint":"on-dru","meaning_en":"One","meaning_hi":"एक","meaning_mr":"एक","audio_url":""},
  {"id":"n002","category":"Numbers","subcategory":"Basic","english":"Two","tamil":"இரண்டு","transliteration":"Irandu","pron_hint":"i-ran-du","meaning_en":"Two","meaning_hi":"दो","meaning_mr":"दोन","audio_url":""},
  {"id":"n003","category":"Numbers","subcategory":"Basic","english":"Three","tamil":"மூன்று","transliteration":"Moondru","pron_hint":"moon-dru","meaning_en":"Three","meaning_hi":"तीन","meaning_mr":"तीन","audio_url":""},
  {"id":"n004","category":"Numbers","subcategory":"Basic","english":"Four","tamil":"நான்கு","transliteration":"Naanku","pron_hint":"naan-ku","meaning_en":"Four","meaning_hi":"चार","meaning_mr":"चार","audio_url":""},
  {"id":"n005","category":"Numbers","subcategory":"Basic","english":"Five","tamil":"ஐந்து","transliteration":"Aindhu","pron_hint":"ain-dhu","meaning_en":"Five","meaning_hi":"पाँच","meaning_mr":"पाच","audio_url":""},
  {"id":"n006","category":"Numbers","subcategory":"Basic","english":"Ten","tamil":"பத்து","transliteration":"Paththu","pron_hint":"path-thu","meaning_en":"Ten","meaning_hi":"दस","meaning_mr":"दहा","audio_url":""},
  {"id":"n007","category":"Numbers","subcategory":"Basic","english":"Twenty","tamil":"இருபது","transliteration":"Irupathu","pron_hint":"i-ru-pa-thu","meaning_en":"Twenty","meaning_hi":"बीस","meaning_mr":"वीस","audio_url":""},
  {"id":"n008","category":"Numbers","subcategory":"Basic","english":"Hundred","tamil":"நூறு","transliteration":"Nooru","pron_hint":"noo-ru","meaning_en":"Hundred","meaning_hi":"सौ","meaning_mr":"शंभर","audio_url":""},
  
  // Time
  {"id":"ti001","category":"Time","subcategory":"Greeting","english":"What time is it?","tamil":"என்ன நேரம்?","transliteration":"Enna neram?","pron_hint":"en-na ne-ram","meaning_en":"What time is it?","meaning_hi":"कितने बजे हैं?","meaning_mr":"किती वाजले?","audio_url":""},
  {"id":"ti002","category":"Time","subcategory":"Period","english":"Morning","tamil":"காலை","transliteration":"Kaalai","pron_hint":"kaa-lai","meaning_en":"Morning","meaning_hi":"सुबह","meaning_mr":"सकाळ","audio_url":""},
  {"id":"ti003","category":"Time","subcategory":"Period","english":"Afternoon","tamil":"மதியம்","transliteration":"Mathiyam","pron_hint":"ma-thi-yam","meaning_en":"Afternoon","meaning_hi":"दोपहर","meaning_mr":"दुपार","audio_url":""},
  {"id":"ti004","category":"Time","subcategory":"Period","english":"Evening","tamil":"மாலை","transliteration":"Maalai","pron_hint":"maa-lai","meaning_en":"Evening","meaning_hi":"शाम","meaning_mr":"संध्याकाळ","audio_url":""},
  {"id":"ti005","category":"Time","subcategory":"Period","english":"Night","tamil":"இரவு","transliteration":"Iravu","pron_hint":"i-ra-vu","meaning_en":"Night","meaning_hi":"रात","meaning_mr":"रात्र","audio_url":""}
];

// Expanded Tamil Letters - Vowels and Consonants
const TAMIL_LETTERS = [
  // Vowels
  {letter:'அ', transliteration:'a', pron_hint:'a', type:'vowel'},
  {letter:'ஆ', transliteration:'aa', pron_hint:'aa', type:'vowel'},
  {letter:'இ', transliteration:'i', pron_hint:'i', type:'vowel'},
  {letter:'ஈ', transliteration:'ii', pron_hint:'ee', type:'vowel'},
  {letter:'உ', transliteration:'u', pron_hint:'u', type:'vowel'},
  {letter:'ஊ', transliteration:'uu', pron_hint:'oo', type:'vowel'},
  {letter:'எ', transliteration:'e', pron_hint:'e', type:'vowel'},
  {letter:'ஏ', transliteration:'ee', pron_hint:'ae', type:'vowel'},
  {letter:'ஐ', transliteration:'ai', pron_hint:'ai', type:'vowel'},
  {letter:'ஒ', transliteration:'o', pron_hint:'o', type:'vowel'},
  {letter:'ஓ', transliteration:'oo', pron_hint:'oh', type:'vowel'},
  {letter:'ஔ', transliteration:'au', pron_hint:'au', type:'vowel'},
  
  // Consonants - Ka series
  {letter:'க', transliteration:'ka', pron_hint:'ka', type:'consonant'},
  {letter:'ங', transliteration:'nga', pron_hint:'nga', type:'consonant'},
  {letter:'ச', transliteration:'cha', pron_hint:'cha', type:'consonant'},
  {letter:'ஞ', transliteration:'nya', pron_hint:'nya', type:'consonant'},
  {letter:'ட', transliteration:'ta', pron_hint:'ta', type:'consonant'},
  {letter:'ண', transliteration:'na', pron_hint:'na', type:'consonant'},
  {letter:'த', transliteration:'tha', pron_hint:'tha', type:'consonant'},
  {letter:'ந', transliteration:'na', pron_hint:'na', type:'consonant'},
  {letter:'ப', transliteration:'pa', pron_hint:'pa', type:'consonant'},
  {letter:'ம', transliteration:'ma', pron_hint:'ma', type:'consonant'},
  {letter:'ய', transliteration:'ya', pron_hint:'ya', type:'consonant'},
  {letter:'ர', transliteration:'ra', pron_hint:'ra', type:'consonant'},
  {letter:'ல', transliteration:'la', pron_hint:'la', type:'consonant'},
  {letter:'வ', transliteration:'va', pron_hint:'va', type:'consonant'},
  {letter:'ழ', transliteration:'zha', pron_hint:'zha', type:'consonant'},
  {letter:'ள', transliteration:'la', pron_hint:'la', type:'consonant'},
  {letter:'ற', transliteration:'ra', pron_hint:'ra', type:'consonant'},
  {letter:'ன', transliteration:'na', pron_hint:'na', type:'consonant'}
];
