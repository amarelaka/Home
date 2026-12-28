/* ============================================================
   Amar Elaka — ওয়েবসাইটের সম্পূর্ণ JavaScript
   (index.html থেকে আলাদা করা হয়েছে, কোনো ফিচার পরিবর্তন হয়নি)
   টাইপ module, কারণ এতে Firebase এর import স্টেটমেন্ট আছে
   ============================================================ */

/* ---------- জেলা → উপজেলা ড্রপডাউন সিস্টেম ---------- */
    /* ===================== জেলা → উপজেলা ড্রপডাউন সিস্টেম =====================
       বাংলাদেশের ৬৪ জেলা ও সংশ্লিষ্ট উপজেলা। ইউজার প্রথমে জেলা সিলেক্ট করবে,
       তারপর ঐ জেলার উপজেলা তালিকা থেকে উপজেলা সিলেক্ট করবে। কাস্টম লেখার সুযোগ নেই।
       আগের কোড যেন অপরিবর্তিত থাকে তাই একই id-র hidden input রাখা হয়েছে
       (.value পড়া/লেখা আগের মতোই কাজ করে)। */
        const BD_LOCATIONS = {
            'ঢাকা': ['ধামরাই','দোহার','কেরানীগঞ্জ','নবাবগঞ্জ','সাভার','ধানমন্ডি','গুলশান','বনানী','উত্তরা','মিরপুর','মোহাম্মদপুর','মতিঝিল','রমনা','তেজগাঁও','লালবাগ','কোতোয়ালী','সবুজবাগ','খিলগাঁও','যাত্রাবাড়ী','ডেমরা','বাড্ডা','রামপুরা','কাফরুল','পল্লবী','শাহবাগ','হাজারীবাগ','কামরাঙ্গীরচর','খিলক্ষেত','তুরাগ','ক্যান্টনমেন্ট'],
            'গাজীপুর': ['গাজীপুর সদর','কালিয়াকৈর','কালীগঞ্জ','কাপাসিয়া','শ্রীপুর','টঙ্গী'],
            'নারায়ণগঞ্জ': ['নারায়ণগঞ্জ সদর','আড়াইহাজার','বন্দর','রূপগঞ্জ','সোনারগাঁ','ফতুল্লা','সিদ্ধিরগঞ্জ'],
            'নরসিংদী': ['নরসিংদী সদর','বেলাবো','মনোহরদী','পলাশ','রায়পুরা','শিবপুর'],
            'মানিকগঞ্জ': ['মানিকগঞ্জ সদর','ঘিওর','দৌলতপুর','শিবালয়','সাটুরিয়া','সিঙ্গাইর','হরিরামপুর'],
            'মুন্সিগঞ্জ': ['মুন্সিগঞ্জ সদর','গজারিয়া','লৌহজং','শ্রীনগর','সিরাজদিখান','টঙ্গীবাড়ী'],
            'রাজবাড়ী': ['রাজবাড়ী সদর','গোয়ালন্দ','পাংশা','বালিয়াকান্দি','কালুখালী'],
            'ফরিদপুর': ['ফরিদপুর সদর','আলফাডাঙ্গা','বোয়ালমারী','সদরপুর','নগরকান্দা','ভাঙ্গা','চরভদ্রাসন','মধুখালী','সালথা'],
            'গোপালগঞ্জ': ['গোপালগঞ্জ সদর','কাশিয়ানী','কোটালীপাড়া','টুঙ্গিপাড়া','মুকসুদপুর'],
            'মাদারীপুর': ['মাদারীপুর সদর','কালকিনি','রাজৈর','শিবচর','ডাসার'],
            'শরীয়তপুর': ['শরীয়তপুর সদর','ডামুড্যা','নড়িয়া','ভেদরগঞ্জ','জাজিরা','গোসাইরহাট'],
            'কিশোরগঞ্জ': ['কিশোরগঞ্জ সদর','অষ্টগ্রাম','বাজিতপুর','ভৈরব','হোসেনপুর','ইটনা','করিমগঞ্জ','কটিয়াদি','কুলিয়ারচর','মিঠামইন','নিকলী','পাকুন্দিয়া','তাড়াইল'],
            'টাঙ্গাইল': ['টাঙ্গাইল সদর','বাসাইল','ভুঞাপুর','দেলদুয়ার','ঘাটাইল','গোপালপুর','কালিহাতী','মধুপুর','মির্জাপুর','নাগরপুর','সখীপুর','ধনবাড়ী'],

            'চট্টগ্রাম': ['আনোয়ারা','বাঁশখালী','বোয়ালখালী','চন্দনাইশ','ফটিকছড়ি','হাটহাজারী','লোহাগাড়া','মীরসরাই','পটিয়া','রাঙ্গুনিয়া','রাউজান','সন্দ্বীপ','সীতাকুণ্ড','সাতকানিয়া','কর্ণফুলী','কোতোয়ালী','পাহাড়তলী','পাঁচলাইশ','ডবলমুরিং','খুলশী','বন্দর','বাকলিয়া','চান্দগাঁও','হালিশহর','বায়েজিদ বোস্তামী','ইপিজেড'],
            'কুমিল্লা': ['কুমিল্লা আদর্শ সদর','কুমিল্লা সদর দক্ষিণ','বরুড়া','ব্রাহ্মণপাড়া','বুড়িচং','চান্দিনা','চৌদ্দগ্রাম','দাউদকান্দি','দেবিদ্বার','হোমনা','লাকসাম','লালমাই','মনোহরগঞ্জ','মেঘনা','মুরাদনগর','নাঙ্গলকোট','তিতাস'],
            'ফেনী': ['ফেনী সদর','ছাগলনাইয়া','দাগনভূঁইয়া','পরশুরাম','ফুলগাজী','সোনাগাজী'],
            'ব্রাহ্মণবাড়িয়া': ['ব্রাহ্মণবাড়িয়া সদর','আখাউড়া','আশুগঞ্জ','কসবা','বাঞ্ছারামপুর','বিজয়নগর','নবীনগর','নাসিরনগর','সরাইল','বাংলাবাজার'],
            'রাঙ্গামাটি': ['রাঙ্গামাটি সদর','বাঘাইছড়ি','বরকল','কাউখালী','বিলাইছড়ি','জুরাছড়ি','কাপ্তাই','লংগদু','নানিয়ারচর','রাজস্থলী'],
            'নোয়াখালী': ['নোয়াখালী সদর','বেগমগঞ্জ','চাটখিল','কোম্পানীগঞ্জ','হাতিয়া','কবিরহাট','সেনবাগ','সোনাইমুড়ী','সুবর্ণচর'],
            'চাঁদপুর': ['চাঁদপুর সদর','ফরিদগঞ্জ','হাইমচর','হাজীগঞ্জ','কচুয়া','মতলব উত্তর','মতলব দক্ষিণ','শাহরাস্তি'],
            'লক্ষ্মীপুর': ['লক্ষ্মীপুর সদর','কমলনগর','রায়পুর','রামগঞ্জ','রামগতি'],
            'কক্সবাজার': ['কক্সবাজার সদর','চকরিয়া','কুতুবদিয়া','উখিয়া','মহেশখালী','পেকুয়া','রামু','টেকনাফ','ঈদগাঁও'],
            'খাগড়াছড়ি': ['খাগড়াছড়ি সদর','দীঘিনালা','লক্ষ্মীছড়ি','মহালছড়ি','মানিকছড়ি','মাটিরাঙ্গা','পানছড়ি','রামগড়','গুইমারা'],
            'বান্দরবান': ['বান্দরবান সদর','আলীকদম','লামা','নাইক্ষ্যংছড়ি','রোয়াংছড়ি','রুমা','থানচি'],

            'রাজশাহী': ['বাগমারা','বাঘা','চারঘাট','দুর্গাপুর','গোদাগাড়ী','মোহনপুর','পবা','পুঠিয়া','তানোর','বোয়ালিয়া','মতিহার','রাজপাড়া','শাহ মখদুম'],
            'চাঁপাইনবাবগঞ্জ': ['চাঁপাইনবাবগঞ্জ সদর','ভোলাহাট','গোমস্তাপুর','নাচোল','নিয়ামতপুর','শিবগঞ্জ'],
            'নওগাঁ': ['নওগাঁ সদর','আত্রাই','বদলগাছী','ধামইরহাট','মহাদেবপুর','মান্দা','নিয়ামতপুর','পত্নীতলা','পোরশা','রাণীনগর','সাপাহার'],
            'নাটোর': ['নাটোর সদর','বড়াইগ্রাম','বাগাতিপাড়া','গুরুদাসপুর','লালপুর','সিংড়া','নলডাঙ্গা'],
            'পাবনা': ['পাবনা সদর','আটঘরিয়া','বেড়া','ভাঙ্গুড়া','চাটমোহর','ঈশ্বরদী','ফরিদপুর','সুজানগর','সাঁথিয়া'],
            'সিরাজগঞ্জ': ['সিরাজগঞ্জ সদর','বেলকুচি','চৌহালী','কামারখন্দ','কাজীপুর','রায়গঞ্জ','শাহজাদপুর','তাড়াশ','উল্লাপাড়া'],
            'বগুড়া': ['বগুড়া সদর','আদমদীঘি','ধুনট','দুপচাঁচিয়া','গাবতলী','কাহালু','নন্দীগ্রাম','শাজাহানপুর','সারিয়াকান্দি','শেরপুর','শিবগঞ্জ','সোনাতলা'],
            'জয়পুরহাট': ['জয়পুরহাট সদর','আক্কেলপুর','কালাই','ক্ষেতলাল','পাঁচবিবি'],

            'খুলনা': ['বটিয়াঘাটা','দাকোপ','ডুমুরিয়া','দিঘলিয়া','কয়রা','পাইকগাছা','ফুলতলা','রূপসা','তেরখাদা','খুলনা সদর','সোনাডাঙ্গা','খালিশপুর','দৌলতপুর','খান জাহান আলী','হরিণটানা'],
            'বাগেরহাট': ['বাগেরহাট সদর','চিতলমারী','ফকিরহাট','কচুয়া','মোল্লাহাট','মোংলা','মোড়েলগঞ্জ','রামপাল','শরণখোলা'],
            'সাতক্ষীরা': ['সাতক্ষীরা সদর','আশাশুনি','দেবহাটা','কলারোয়া','কালিগঞ্জ','শ্যামনগর','তালা'],
            'যশোর': ['যশোর সদর','অভয়নগর','বাঘারপাড়া','চৌগাছা','ঝিকরগাছা','কেশবপুর','মণিরামপুর','শার্শা'],
            'ঝিনাইদহ': ['ঝিনাইদহ সদর','কালীগঞ্জ','কোটচাঁদপুর','মহেশপুর','শৈলকুপা','হরিণাকুন্ডু'],
            'মাগুরা': ['মাগুরা সদর','মোহাম্মদপুর','শালিখা','শ্রীপুর'],
            'নড়াইল': ['নড়াইল সদর','কালিয়া','লোহাগড়া','নড়াগাতী'],
            'কুষ্টিয়া': ['কুষ্টিয়া সদর','ভেড়ামারা','দৌলতপুর','খোকসা','কুমারখালী','মিরপুর'],
            'চুয়াডাঙ্গা': ['চুয়াডাঙ্গা সদর','আলমডাঙ্গা','দামুড়হুদা','জীবননগর'],
            'মেহেরপুর': ['মেহেরপুর সদর','গাংনী','মুজিবনগর'],

            'বরিশাল': ['বরিশাল সদর','আগৈলঝাড়া','বাবুগঞ্জ','বাকেরগঞ্জ','বানারীপাড়া','গৌরনদী','হিজলা','মেহেন্দিগঞ্জ','মুলাদী','উজিরপুর'],
            'ভোলা': ['ভোলা সদর','বোরহানউদ্দিন','চরফ্যাশন','দৌলতখান','লালমোহন','মনপুরা','তজুমদ্দিন'],
            'পটুয়াখালী': ['পটুয়াখালী সদর','বাউফল','দশমিনা','দুমকি','গলাচিপা','কলাপাড়া','মির্জাগঞ্জ','রাঙ্গাবালী'],
            'পিরোজপুর': ['পিরোজপুর সদর','ভান্ডারিয়া','কাউখালী','মঠবাড়িয়া','নাজিরপুর','নেছারাবাদ','ইন্দুরকানী'],
            'ঝালকাঠি': ['ঝালকাঠি সদর','কাঠালিয়া','নলছিটি','রাজাপুর'],
            'বরগুনা': ['বরগুনা সদর','আমতলী','বামনা','বেতাগী','পাথরঘাটা','তালতলী'],

            'সিলেট': ['সিলেট সদর','বালাগঞ্জ','বিয়ানীবাজার','বিশ্বনাথ','কোম্পানীগঞ্জ','ফেঞ্চুগঞ্জ','গোলাপগঞ্জ','গোয়াইনঘাট','জৈন্তাপুর','কানাইঘাট','জকিগঞ্জ','দক্ষিণ সুরমা','ওসমানীনগর'],
            'মৌলভীবাজার': ['মৌলভীবাজার সদর','বড়লেখা','জুড়ী','কমলগঞ্জ','কুলাউড়া','রাজনগর','শ্রীমঙ্গল'],
            'হবিগঞ্জ': ['হবিগঞ্জ সদর','আজমিরীগঞ্জ','বাহুবল','বানিয়াচং','চুনারুঘাট','লাখাই','মাধবপুর','নবীগঞ্জ','শায়েস্তাগঞ্জ'],
            'সুনামগঞ্জ': ['সুনামগঞ্জ সদর','বিশ্বম্ভরপুর','ছাতক','দক্ষিণ সুনামগঞ্জ','দিরাই','ধর্মপাশা','দোয়ারাবাজার','জগন্নাথপুর','জামালগঞ্জ','শাল্লা','তাহিরপুর','মধ্যনগর'],

            'রংপুর': ['রংপুর সদর','বদরগঞ্জ','গঙ্গাচড়া','কাউনিয়া','মিঠাপুকুর','পীরগাছা','পীরগঞ্জ','তারাগঞ্জ'],
            'গাইবান্ধা': ['গাইবান্ধা সদর','ফুলছড়ি','গোবিন্দগঞ্জ','পলাশবাড়ী','সাদুল্লাপুর','সাঘাটা','সুন্দরগঞ্জ'],
            'কুড়িগ্রাম': ['কুড়িগ্রাম সদর','ভুরুঙ্গামারী','চিলমারী','ফুলবাড়ী','নাগেশ্বরী','রাজারহাট','রাজিবপুর','রৌমারী','উলিপুর'],
            'লালমনিরহাট': ['লালমনিরহাট সদর','আদিতমারী','হাতীবান্ধা','কালীগঞ্জ','পাটগ্রাম'],
            'নীলফামারী': ['নীলফামারী সদর','ডিমলা','ডোমার','জলঢাকা','কিশোরগঞ্জ','সৈয়দপুর'],
            'ঠাকুরগাঁও': ['ঠাকুরগাঁও সদর','বালিয়াডাঙ্গী','হরিপুর','পীরগঞ্জ','রাণীশংকৈল'],
            'পঞ্চগড়': ['পঞ্চগড় সদর','আটোয়ারী','বোদা','দেবীগঞ্জ','তেঁতুলিয়া'],
            'দিনাজপুর': ['দিনাজপুর সদর','বিরল','বীরগঞ্জ','বিরামপুর','বোচাগঞ্জ','চিরিরবন্দর','ফুলবাড়ী','ঘোড়াঘাট','হাকিমপুর','কাহারোল','খানসামা','নবাবগঞ্জ','পার্বতীপুর'],

            'ময়মনসিংহ': ['ময়মনসিংহ সদর','ভালুকা','ধোবাউড়া','ফুলবাড়িয়া','গফরগাঁও','গৌরীপুর','হালুয়াঘাট','ঈশ্বরগঞ্জ','মুক্তাগাছা','নান্দাইল','ফুলপুর','ত্রিশাল','তারাকান্দা'],
            'জামালপুর': ['জামালপুর সদর','বকশীগঞ্জ','দেওয়ানগঞ্জ','ইসলামপুর','মাদারগঞ্জ','মেলান্দহ','সরিষাবাড়ী'],
            'নেত্রকোণা': ['নেত্রকোণা সদর','আটপাড়া','বারহাট্টা','দুর্গাপুর','খালিয়াজুরী','কলমাকান্দা','কেন্দুয়া','মদন','মোহনগঞ্জ','পূর্বধলা'],
            'শেরপুর': ['শেরপুর সদর','ঝিনাইগাতী','নকলা','নালিতাবাড়ী','শ্রীবরদী']
        };
        // পুরনো ইউজারদের ইংরেজি/বিকল্প বানানে সংরক্ষিত জেলার নাম মেলানোর জন্য
        const BD_DISTRICT_ALIASES = {
            'dhaka':'ঢাকা','gazipur':'গাজীপুর','narayanganj':'নারায়ণগঞ্জ','narsingdi':'নরসিংদী','manikganj':'মানিকগঞ্জ','munshiganj':'মুন্সিগঞ্জ','rajbari':'রাজবাড়ী','faridpur':'ফরিদপুর','gopalganj':'গোপালগঞ্জ','madaripur':'মাদারীপুর','shariatpur':'শরীয়তপুর','kishoreganj':'কিশোরগঞ্জ','tangail':'টাঙ্গাইল',
            'chattogram':'চট্টগ্রাম','chittagong':'চট্টগ্রাম','cumilla':'কুমিল্লা','comilla':'কুমিল্লা','feni':'ফেনী','brahmanbaria':'ব্রাহ্মণবাড়িয়া','rangamati':'রাঙ্গামাটি','noakhali':'নোয়াখালী','chandpur':'চাঁদপুর','lakshmipur':'লক্ষ্মীপুর','laxmipur':'লক্ষ্মীপুর','coxsbazar':'কক্সবাজার','coxbazar':'কক্সবাজার','khagrachhari':'খাগড়াছড়ি','khagrachari':'খাগড়াছড়ি','bandarban':'বান্দরবান',
            'rajshahi':'রাজশাহী','chapainawabganj':'চাঁপাইনবাবগঞ্জ','naogaon':'নওগাঁ','natore':'নাটোর','pabna':'পাবনা','sirajganj':'সিরাজগঞ্জ','bogura':'বগুড়া','bogra':'বগুড়া','joypurhat':'জয়পুরহাট','jaipurhat':'জয়পুরহাট',
            'khulna':'খুলনা','bagerhat':'বাগেরহাট','satkhira':'সাতক্ষীরা','jashore':'যশোর','jessore':'যশোর','jhenaidah':'ঝিনাইদহ','magura':'মাগুরা','narail':'নড়াইল','kushtia':'কুষ্টিয়া','chuadanga':'চুয়াডাঙ্গা','meherpur':'মেহেরপুর',
            'barishal':'বরিশাল','barisal':'বরিশাল','bhola':'ভোলা','patuakhali':'পটুয়াখালী','pirojpur':'পিরোজপুর','jhalokathi':'ঝালকাঠি','jhalakathi':'ঝালকাঠি','barguna':'বরগুনা',
            'sylhet':'সিলেট','moulvibazar':'মৌলভীবাজার','maulvibazar':'মৌলভীবাজার','habiganj':'হবিগঞ্জ','sunamganj':'সুনামগঞ্জ',
            'rangpur':'রংপুর','gaibandha':'গাইবান্ধা','kurigram':'কুড়িগ্রাম','lalmonirhat':'লালমনিরহাট','nilphamari':'নীলফামারী','thakurgaon':'ঠাকুরগাঁও','panchagarh':'পঞ্চগড়','dinajpur':'দিনাজপুর',
            'mymensingh':'ময়মনসিংহ','jamalpur':'জামালপুর','netrokona':'নেত্রকোণা','netrakona':'নেত্রকোণা','sherpur':'শেরপুর'
        };

        (function () {
            const collator = new Intl.Collator('bn');
            const DISTRICTS = Object.keys(BD_LOCATIONS).sort(collator.compare);
            const bnDigits = '০১২৩৪৫৬৭৮৯';
            const toBn = (n) => String(n).replace(/\d/g, d => bnDigits[d]);
            const norm = (s) => String(s || '').trim().toLowerCase().replace(/[\s\-_.]+/g, '');
            const CHEV = '<svg class="loc-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
            const CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
            const SEARCH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>';
            const escHtml = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

            // পুরনো/অমিল জেলা নাম মেলানো
            function matchDistrict(raw) {
                let v = String(raw || '').trim();
                if (!v) return '';
                if (BD_LOCATIONS[v]) return v;
                const stripped = v.replace(/\s*(জেলা|district|zila|zilla)\s*$/i, '').trim();
                if (BD_LOCATIONS[stripped]) return stripped;
                const alias = BD_DISTRICT_ALIASES[norm(stripped)];
                if (alias) return alias;
                return '';
            }
            function matchUpazila(district, raw) {
                const list = BD_LOCATIONS[district];
                let v = String(raw || '').trim();
                if (!list || !v) return '';
                if (list.includes(v)) return v;
                const stripped = v.replace(/\s*উপজেলা\s*$/, '').trim();
                if (list.includes(stripped)) return stripped;
                if (list.includes(stripped + ' সদর')) return stripped + ' সদর';
                const hit = list.find(u => norm(u) === norm(stripped));
                return hit || '';
            }

            // ---------- ভাসমান ড্রপডাউন প্যানেল (একটিই, সব ফিল্ডে শেয়ার হয়) ----------
            let panel, searchEl, listEl, headEl, current = null, activeIdx = -1, shown = [];
            function ensurePanel() {
                if (panel) return;
                panel = document.createElement('div');
                panel.id = 'locDropdown';
                panel.setAttribute('role', 'listbox');
                panel.innerHTML = '<div class="loc-head"><span></span><span></span></div>' +
                    '<div class="loc-search-wrap">' + SEARCH + '<input type="text" class="loc-search" autocomplete="off" autocapitalize="off" spellcheck="false"></div>' +
                    '<div class="loc-list"></div>';
                document.body.appendChild(panel);
                headEl = panel.querySelector('.loc-head');
                searchEl = panel.querySelector('.loc-search');
                listEl = panel.querySelector('.loc-list');
                searchEl.addEventListener('input', renderList);
                searchEl.addEventListener('keydown', (e) => {
                    if (e.key === 'ArrowDown') { e.preventDefault(); moveActive(1); }
                    else if (e.key === 'ArrowUp') { e.preventDefault(); moveActive(-1); }
                    else if (e.key === 'Enter') { e.preventDefault(); if (shown[activeIdx] !== undefined) choose(shown[activeIdx]); }
                    else if (e.key === 'Escape') { e.preventDefault(); closePanel(true); }
                });
                listEl.addEventListener('click', (e) => {
                    const it = e.target.closest('.loc-item'); if (!it) return;
                    choose(it.dataset.val);
                });
                document.addEventListener('mousedown', (e) => {
                    if (!current) return;
                    if (panel.contains(e.target) || current.btn.contains(e.target)) return;
                    closePanel(false);
                }, true);
                document.addEventListener('touchstart', (e) => {
                    if (!current) return;
                    if (panel.contains(e.target) || current.btn.contains(e.target)) return;
                    closePanel(false);
                }, { passive: true, capture: true });
                // মোবাইলে সার্চ বক্সে ট্যাপ করলে কীবোর্ড ওঠে (resize/scroll হয়) — তখন প্যানেল বন্ধ না করে শুধু জায়গা ঠিক করা হয়
                window.addEventListener('resize', () => {
                    if (!current) return;
                    if (document.activeElement === searchEl) positionPanel(); else closePanel(false);
                });
                if (window.visualViewport) window.visualViewport.addEventListener('resize', () => { if (current) positionPanel(); });
                window.addEventListener('scroll', (e) => {
                    if (!current || panel.contains(e.target)) return;
                    if (document.activeElement === searchEl) { positionPanel(); return; }
                    closePanel(false);
                }, true);
            }

            function itemsFor(picker) {
                return picker.kind === 'district' ? DISTRICTS : (BD_LOCATIONS[picker.getDistrict()] || []).slice().sort(collator.compare);
            }
            function renderList() {
                if (!current) return;
                const all = itemsFor(current);
                const q = norm(searchEl.value);
                const items = q ? all.filter(x => norm(x).includes(q)) : all;
                shown = items.slice();
                let html = '';
                if (current.optional && current.value && !q) {
                    html += '<div class="loc-item loc-clear" data-val="">নির্বাচন মুছে ফেলুন</div>';
                }
                if (!items.length) html += '<div class="loc-empty">কিছু পাওয়া যায়নি</div>';
                items.forEach((it) => {
                    const sel = it === current.value;
                    html += '<div class="loc-item' + (sel ? ' selected' : '') + '" role="option" data-val="' + escHtml(it) + '">' +
                        '<span>' + escHtml(it) + '</span>' + (sel ? CHECK : '') + '</div>';
                });
                listEl.innerHTML = html;
                activeIdx = q && items.length ? 0 : -1;
                if (activeIdx === 0) listEl.querySelectorAll('.loc-item:not(.loc-clear)')[0]?.classList.add('active');
                const selEl = listEl.querySelector('.loc-item.selected');
                if (selEl && !q) listEl.scrollTop = Math.max(0, selEl.offsetTop - listEl.clientHeight / 2 + selEl.offsetHeight / 2);
                else listEl.scrollTop = 0;
                headEl.children[0].textContent = current.kind === 'district' ? 'জেলা নির্বাচন করুন' : (current.getDistrict() + ' জেলার উপজেলা');
                headEl.children[1].textContent = toBn(items.length) + 'টি';
            }
            function moveActive(d) {
                const els = listEl.querySelectorAll('.loc-item:not(.loc-clear)');
                if (!els.length) return;
                els.forEach(e => e.classList.remove('active'));
                activeIdx = (activeIdx + d + els.length) % els.length;
                const a = els[activeIdx];
                a.classList.add('active');
                if (a.offsetTop < listEl.scrollTop) listEl.scrollTop = a.offsetTop;
                else if (a.offsetTop + a.offsetHeight > listEl.scrollTop + listEl.clientHeight) listEl.scrollTop = a.offsetTop + a.offsetHeight - listEl.clientHeight;
            }
            function positionPanel() {
                const r = current.btn.getBoundingClientRect();
                const vw = window.innerWidth, vh = (window.visualViewport ? window.visualViewport.height : window.innerHeight);
                const width = Math.min(Math.max(r.width, 230), vw - 16);
                let left = Math.min(Math.max(8, r.left), vw - width - 8);
                const spaceBelow = vh - r.bottom - 10, spaceAbove = r.top - 10;
                const want = 330;
                const up = spaceBelow < 240 && spaceAbove > spaceBelow;
                const maxH = Math.max(180, Math.min(want, up ? spaceAbove : spaceBelow));
                panel.style.width = width + 'px';
                panel.style.left = left + 'px';
                panel.style.maxHeight = maxH + 'px';
                panel.classList.toggle('loc-up', up);
                if (up) { panel.style.top = 'auto'; panel.style.bottom = (window.innerHeight - r.top + 6) + 'px'; }
                else { panel.style.bottom = 'auto'; panel.style.top = (r.bottom + 6) + 'px'; }
            }
            function openPanel(picker) {
                ensurePanel();
                if (current && current !== picker) closePanel(false);
                current = picker;
                picker.btn.setAttribute('aria-expanded', 'true');
                searchEl.value = '';
                searchEl.placeholder = picker.kind === 'district' ? 'জেলা খুঁজুন...' : 'উপজেলা খুঁজুন...';
                panel.classList.add('open');
                renderList();
                positionPanel();
                // মোবাইলে অটো-ফোকাস করলে কীবোর্ড উঠে লিস্ট ঢেকে যায়, তাই শুধু ডেস্কটপে
                if (window.matchMedia && window.matchMedia('(pointer:fine)').matches) setTimeout(() => searchEl.focus({ preventScroll: true }), 30);
            }
            function closePanel(refocus) {
                if (!current) return;
                current.btn.setAttribute('aria-expanded', 'false');
                if (refocus) { try { current.btn.focus({ preventScroll: true }); } catch (e) {} }
                panel.classList.remove('open');
                current = null;
            }
            function choose(val) {
                const p = current; if (!p) return;
                closePanel(true);
                p.userSelect(val);
            }

            // ---------- picker তৈরি ----------
            function makePicker(inputId, kind, partner) {
                const orig = document.getElementById(inputId);
                if (!orig || orig.dataset.locMounted) return null;
                const placeholder = orig.getAttribute('placeholder') || (kind === 'district' ? 'জেলা' : 'উপজেলা');
                const optional = !orig.required;
                const cls = orig.className || '';

                const btn = document.createElement('button');
                btn.type = 'button';
                btn.id = inputId + 'Btn';
                btn.className = 'loc-btn ' + cls.replace(/placeholder:[^\s]+/g, '');
                if (orig.classList.contains('promo-input')) btn.classList.add('loc-promo');
                else if (/bg-\[#0b0714\]/.test(cls)) btn.classList.add('loc-boxed');
                btn.setAttribute('aria-haspopup', 'listbox');
                btn.setAttribute('aria-expanded', 'false');
                btn.innerHTML = '<span class="loc-label loc-placeholder"></span>' + CHEV;

                const hid = document.createElement('input');
                hid.type = 'hidden';
                hid.id = inputId;
                hid.dataset.locMounted = '1';
                if (orig.name) hid.name = orig.name;

                let value = '';
                const label = btn.querySelector('.loc-label');
                const picker = { kind, btn, optional, hid, partner: null,
                    get value() { return value; },
                    getDistrict() { return picker.kind === 'upazila' && picker.partner ? picker.partner.value : ''; }
                };

                function paint() {
                    const needsDistrict = kind === 'upazila' && !picker.getDistrict();
                    btn.classList.toggle('loc-disabled', needsDistrict);
                    label.classList.toggle('loc-placeholder', !value);
                    label.textContent = value || (needsDistrict ? 'আগে জেলা নির্বাচন করুন' : placeholder);
                }
                picker.paint = paint;
                function setValue(v, fire) {
                    let nv = '';
                    if (kind === 'district') nv = matchDistrict(v);
                    else nv = matchUpazila(picker.getDistrict(), v);
                    const changed = nv !== value;
                    value = nv;
                    paint();
                    if (kind === 'district' && picker.child && changed) picker.child.reset();
                    if (fire && changed) hid.dispatchEvent(new Event('input', { bubbles: true }));
                }
                picker.reset = () => { const had = !!value; value = ''; paint(); if (had) hid.dispatchEvent(new Event('input', { bubbles: true })); };
                picker.userSelect = (val) => {
                    setValue(val, true);
                    if (kind === 'district' && val && picker.child) setTimeout(() => openPanel(picker.child), 120);
                };
                Object.defineProperty(hid, 'value', {
                    configurable: true,
                    get() { return value; },
                    set(v) { setValue(v, false); }
                });

                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    if (kind === 'upazila' && !picker.getDistrict()) {
                        // জেলা নির্বাচন ছাড়া উপজেলা খোলা যাবে না — জেলার ড্রপডাউন খুলে দেওয়া হবে
                        btn.classList.remove('loc-shake'); void btn.offsetWidth; btn.classList.add('loc-shake');
                        if (picker.partner) openPanel(picker.partner);
                        return;
                    }
                    if (current === picker) closePanel(false); else openPanel(picker);
                });
                btn.addEventListener('keydown', (e) => {
                    if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); btn.click(); }
                });

                orig.replaceWith(hid);
                hid.insertAdjacentElement('beforebegin', btn);
                const form = hid.closest('form');
                if (form) form.addEventListener('reset', () => setTimeout(() => { value = ''; paint(); }, 0));
                paint();
                return picker;
            }

            function mountPair(districtId, upazilaId) {
                const d = makePicker(districtId, 'district');
                const u = makePicker(upazilaId, 'upazila');
                if (!d || !u) return;
                d.child = u; u.partner = d;
                u.paint();
            }

            function init() {
                mountPair('regDistrict', 'regUpazila');      // রেজিস্ট্রেশন
                mountPair('editDistrict', 'editUpazila');    // প্রোফাইল এডিট
                mountPair('provDistrict', 'provUpazila');    // সার্ভিস প্রোভাইডার ফর্ম
                mountPair('promoDistrict', 'promoUpazila');  // প্রমোশন/বিজ্ঞাপন ফর্ম
                mountPair('bldReqDistrict', 'bldReqUpazila'); // রক্তদাতা ফর্ম
            }
            if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
            else init();
        })();


/* ---------- মূল অ্যাপ লজিক (Firebase Auth, Firestore, UI) ---------- */
        import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
        import { getAuth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, GithubAuthProvider, GoogleAuthProvider, signInWithPopup, signInWithCredential, updatePassword, EmailAuthProvider, reauthenticateWithCredential, linkWithCredential, sendPasswordResetEmail, signInWithCustomToken } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
        import { getFirestore, collection, addDoc, doc, setDoc, getDoc, getDocFromServer, updateDoc, deleteDoc, onSnapshot, query, orderBy, serverTimestamp, writeBatch, where, getDocs, limit, startAfter, startAt, increment, initializeFirestore, persistentLocalCache, persistentMultipleTabManager } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";
        import { getMessaging, getToken, onMessage } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-messaging.js";

        // ========== ANTI-ZOOM ==========
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && (e.key === '+' || e.key === '-' || e.key === '=' || e.key === '0')) e.preventDefault();
        });
        document.addEventListener('wheel', (e) => { if (e.ctrlKey) e.preventDefault(); }, { passive: false });
        document.addEventListener('touchmove', (e) => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
        document.addEventListener('gesturestart', (e) => e.preventDefault());


        // ========== ANTI-COPY / SELECT PROTECTION (Update 1) ==========
        (function () {
            const isEditable = (el) => {
                if (!el || el.nodeType !== 1) return false;
                const tag = el.tagName;
                if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
                if (el.isContentEditable) return true;
                if (el.closest && el.closest('input, textarea, select, [contenteditable="true"]')) return true;
                return false;
            };
            document.addEventListener('contextmenu', (e) => {
                if (!isEditable(e.target)) e.preventDefault();
            }, true);
            document.addEventListener('copy', (e) => {
                if (!isEditable(e.target)) e.preventDefault();
            }, true);
            document.addEventListener('cut', (e) => {
                if (!isEditable(e.target)) e.preventDefault();
            }, true);
            document.addEventListener('selectstart', (e) => {
                if (!isEditable(e.target)) e.preventDefault();
            }, true);
            document.addEventListener('dragstart', (e) => {
                if (!isEditable(e.target)) e.preventDefault();
            }, true);
            // Block long-press callout on non-editable elements (extra safety)
            document.addEventListener('touchstart', (e) => {
                // do nothing here; CSS -webkit-touch-callout handles most cases
            }, { passive: true });
        })();


        const firebaseConfig = {
          apiKey: "AIzaSyCQUjnlabQIa7kAaNnDaYvjyAf9eY_yoRo",
          authDomain: "amaralakas.firebaseapp.com",
          projectId: "amaralakas",
          storageBucket: "amaralakas.firebasestorage.app",
          messagingSenderId: "84410073493",
          appId: "1:84410073493:web:cf26a68ff4073748fe369c",
          measurementId: "G-EHGHRXL28J"
        };
        let app, db, auth, firebaseReady = false;
        try {
            if (firebaseConfig.apiKey && firebaseConfig.apiKey !== 'YOUR_API_KEY') {
                app = initializeApp(firebaseConfig);
                try {
                    // Offline cache (replaces deprecated enableIndexedDbPersistence)
                    db = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }), experimentalAutoDetectLongPolling: true });
                } catch (cacheErr) {
                    console.warn('Offline setup:', cacheErr);
                    db = getFirestore(app);
                }
                auth = getAuth(app);
                window.aeFaceAuth = { idToken: () => auth.currentUser.getIdToken(), signIn: t => signInWithCustomToken(auth, t) };
                firebaseReady = true;
                console.log('Firebase connected');
            } else {
                console.warn('Firebase configuration missing or invalid API key');
            }
        } catch (e) {
            console.warn('Firebase init failed', e);
        }


        // ========== NO SPLASH: direct home / last page ==========
        // Logged-in users go straight to app; guests see home preview (3-min login gate unchanged).
        function hideSplash() {
            const s = document.getElementById('splashScreen');
            if (!s) return;
            s.style.display = 'none';
            s.classList.add('hidden');
            try { s.remove(); } catch (e) {}
        }
        function enterAppShell() {
            hideSplash();
            const authEl = document.getElementById('authSection');
            if (authEl) authEl.classList.add('hidden');
            const app = document.getElementById('appContent');
            if (app) {
                app.classList.remove('hidden');
                app.classList.add('flex');
            }
            document.body.classList.remove('overflow-hidden');
        }
        // First paint: never show logo splash — open app shell immediately
        try { enterAppShell(); } catch (e) {}
        if (firebaseReady && auth?.currentUser) {
            try { enterAppShell(); } catch (e) {}
        } else {
            // Guest preview until auth resolves (keeps 3-min auto login + click gate)
            try {
                if (typeof showGuestApp === 'function') showGuestApp();
                else enterAppShell();
            } catch (e) { enterAppShell(); }
        }

        // ========== HELPERS ==========
        function refreshIcons() {
            if (window.lucide) { try { window.lucide.createIcons(); } catch (e) {} }
        }
        function faToLucide(faIcon) {
            if (!faIcon) return 'circle';
            const key = String(faIcon).trim().toLowerCase();
            const faMap = {
                'fa-border-all':'layout-grid','fa-wrench':'wrench','fa-hospital':'hospital','fa-bolt':'zap','fa-tint':'droplet','fa-tools':'wrench','fa-car':'car','fa-home':'house','fa-house':'house','fa-utensils':'utensils','fa-laptop':'laptop','fa-graduation-cap':'graduation-cap','fa-heart-pulse':'heart-pulse','fa-stethoscope':'stethoscope','fa-shield-halved':'shield-check','fa-truck':'truck','fa-brush':'brush','fa-water':'droplets','fa-fire':'flame','fa-phone':'phone','fa-briefcase':'briefcase','fa-user':'user','fa-users':'users','fa-star':'star','fa-circle':'circle','fa-banknote':'banknote','fa-store':'store','fa-shopping-cart':'shopping-cart','fa-scissors':'scissors','fa-baby':'baby','fa-book':'book-open'
            };
            if (faMap[key]) return faMap[key];
            if (/^[a-z][a-z0-9-]*$/.test(key) && !key.startsWith('fa-')) return key;
            return 'circle';
        }
        function esc(v) {
            return String(v ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
        }
        function lsGet(key, fallback = null) { try { const raw = localStorage.getItem(key); return raw == null ? fallback : raw; } catch (e) { return fallback; } }
        function lsSet(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }
        function lsGetJSON(key, fallback) { try { const raw = localStorage.getItem(key); return raw == null ? fallback : JSON.parse(raw); } catch (e) { return fallback; } }
        function lsSetJSON(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }
        function currentUid() { return currentUser?.uid || 'guest'; }

        // ========== STATE ==========
        let currentUser = null;

        // ========== FLUTTER NATIVE FCM TOKEN BRIDGE ==========
        // ফ্লাটার অ্যাপ থেকে FCM টোকেন রিসিভ করার ফাংশন
        window.receiveNativeFcmToken = function(token) {
            console.log("Native FCM Token received from Flutter App:", token);
            if (!token) return;

            // টোকেনটি সেশনে সেভ করে রাখুন
            sessionStorage.setItem('pending_fcm_token', token);

            // ইউজার যদি ইতিমধ্যে লগইন থাকে, তবে সরাসরি ডেটাবেসে সেভ করুন
            if (currentUser && firebaseReady && db) {
                saveTokenToFirestore(token, currentUser.uid);
            }
        };

        // ফায়ারস্টোরে টোকেন সেভ করার হেল্পার ফাংশন
        function saveTokenToFirestore(token, uid) {
            if (!token || !uid || !firebaseReady || !db) return;
            setDoc(doc(db, 'users', uid), {
                fcmToken: token,
                notifPermission: 'granted',
                notifDevice: 'Android App',
                lastTokenUpdate: new Date()
            }, { merge: true }).then(() => {
                console.log("FCM Token successfully saved to Firestore!");
                sessionStorage.removeItem('pending_fcm_token');
            }).catch((e) => {
                console.error("Failed to save FCM token:", e);
            });
        }
        let userProfile = null;
        let guestRedirectTimer = null;
        let guestSessionStarted = false;
        const GUEST_PREVIEW_LIMIT_MS = 3 * 60 * 1000;
        function analyticsDateKey() { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); }
        async function writeSiteAnalyticsEvent(eventName, extra = {}) {
            if (!firebaseReady) return;
            try {
                let sessionId = sessionStorage.getItem('ae_analytics_session');
                if (!sessionId) { sessionId = (crypto?.randomUUID?.() || ('s-' + Date.now() + '-' + Math.random().toString(36).slice(2))); sessionStorage.setItem('ae_analytics_session', sessionId); }
                await addDoc(collection(db, 'siteAnalytics'), { event: eventName, dateKey: analyticsDateKey(), uid: currentUser?.uid || null, sessionId, createdAt: serverTimestamp(), page: location.pathname, ...extra });
            } catch (err) { console.warn('Site analytics event not saved. Check Firestore siteAnalytics create rules:', err?.code || err?.message); }
        }
        function startGuestPreviewTimer() {
            if (location.pathname.startsWith('/portfolio')) return;
            if (guestRedirectTimer) clearTimeout(guestRedirectTimer);
            let startedAt = Number(sessionStorage.getItem('ae_guest_started_at') || 0);
            if (!startedAt) { startedAt = Date.now(); sessionStorage.setItem('ae_guest_started_at', String(startedAt)); }
            const remainingMs = Math.max(0, GUEST_PREVIEW_LIMIT_MS - (Date.now() - startedAt));
            guestRedirectTimer = setTimeout(() => {
                // ডাউনলোড পেজ খোলা থাকলে লগইন স্ক্রিন আসবে না
                const dl = document.getElementById('downloadAppModal');
                if (dl && !dl.classList.contains('hidden')) return;
                if (!currentUser) {
                    sessionStorage.setItem('ae_guest_preview_expired', '1');
                    showAuthScreen(); switchAuthTab('login');
                    showToast('৩ মিনিটের অতিথি সময় শেষ। চালিয়ে যেতে লগইন করুন।', 'lock', 'text-amber-400');
                }
            }, remainingMs);
        }
        function stopGuestPreviewTimer() { if (guestRedirectTimer) { clearTimeout(guestRedirectTimer); guestRedirectTimer = null; } }
        function showGuestApp() {
            document.getElementById('authSection')?.classList.add('hidden');
            const appEl = document.getElementById('appContent');
            appEl?.classList.remove('hidden'); appEl?.classList.add('flex');
            document.body.classList.remove('overflow-hidden');
            refreshIcons();
            if (!guestSessionStarted) { guestSessionStarted = true; if (!sessionStorage.getItem('ae_guest_visit_logged')) { sessionStorage.setItem('ae_guest_visit_logged', '1'); writeSiteAnalyticsEvent('guest_visit'); } }
            startGuestPreviewTimer();
        }

        let isForcedProfileMode = false;
        let categories = [{ id: 'all', name: 'সকল সেবা', icon: 'fa-border-all' }];
        let emergencyList = [];
        let bloodDonors = [];
        let notices = [];
        let chatMessages = [];
        // Admin Support messages are kept separately from community DMs to prevent state mixing.
        let adminChatMessages = [];
        let activeCategory = 'all';
        const MY_UPAZILA_CAT = '__my_upazila__';
        let myUpazilaFilterOn = false; // লোকেশন ফিল্টার — ক্যাটাগরির সাথে আলাদাভাবে কাজ করে
        let currentTab = 'services';
        let currentTheme = 'light'; // Default: light (saved per account)
        let _scrollLockY = 0;
        let unsubscribeChat = null;
        let unsubscribeAdminStatus = null;
        let unsubCategories = null;
        let unsubEmergency = null;
        let unsubBlood = null;
        let unsubNotices = null;
        let unsubPromotions = null;
        let unsubCommunityNews = null;
        let unsubLaunchAdmin = null;
        let unsubTrainAdmin = null;
        let promotionsCache = [];

        let chatInitialLoadDone = false;
        let heartbeatInterval = null;
        let activityUpdateInterval = null;
        let lastActivityTimestamp = null;
        let messaging = null;
        const VAPID_PUBLIC_KEY = 'BOo1psv4kSDGAgxMpMgYOTZRx1rnx5uDhN329QMoz3LmlaZvHkQrlFNwS2A-MYD8TIX3x_JEKDyZSNEZ2HrHi1U'; // <-- Put your Firebase Web Push certificates (VAPID) Public Key here
        const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzMd88SpoSVXIMYVBkKf9NYbD1OYuE2i_h51cnbu_ekdiAoMyT5N3oXR0Gi10fENsPk/exec';
        const PUSH_SECRET = '_XZAtN4drI35Q1Rw2N_j-DG0XWuX0sRyAgVVHbrdbgY';
        let selectedProfilePicFile = null;
        const CLOUDINARY_CLOUD_NAME = "y2k19sbu";
        const CLOUDINARY_UPLOAD_PRESET = "amar_elaka_preset";
        let selectedPackage = { name: '1 Month', amount: 50, days: 30 };
        let selectedPaymentMethod = null;
        let isUserPremium = false;
        let premiumLaunchEnabled = true; // from appSettings/config — admin can hide entire premium system
        let unsubAppSettings = null;
        let isAdminOnline = false;

        const DEFAULT_PACKAGES = [
            { id: 'pkg_1m', name: '1 Month', price: 50, days: 30, active: true },
            { id: 'pkg_2m', name: '2 Months', price: 80, days: 60, active: true },
            { id: 'pkg_3m', name: '3 Months', price: 120, days: 90, active: true },
            { id: 'pkg_6m', name: '6 Months', price: 200, days: 180, active: true },
            { id: 'pkg_12m', name: '12 Months', price: 400, days: 365, active: true }
        ];
        const DEFAULT_PAYMENT_NUMBERS = { bkash: '01754285309', nagad: '01754285309', rocket: '01754285309' };
        let subscriptionPackages = DEFAULT_PACKAGES.map(p => ({ ...p }));
        let paymentNumbers = { ...DEFAULT_PAYMENT_NUMBERS };

        // Backward-compatible map built from live packages
        let PLAN_DAYS_MAP = { '1 Month':30,'2 Months':60,'3 Months':90,'6 Months':180,'12 Months':365 };
        function rebuildPlanDaysMap() {
            const map = {};
            (subscriptionPackages || []).forEach(p => {
                if (p && p.name) map[p.name] = Number(p.days) || 30;
            });
            PLAN_DAYS_MAP = Object.keys(map).length ? map : { '1 Month':30,'2 Months':60,'3 Months':90,'6 Months':180,'12 Months':365 };
        }

        // ========== PREMIUM LAUNCH (admin controlled) ==========
        function isPremiumSystemLive() {
            return premiumLaunchEnabled !== false;
        }
        function applyPremiumLaunchUI() {
            const live = isPremiumSystemLive();
            document.body.classList.toggle('premium-off', !live);
            // If currently on subscription/payment while system is off, leave those views
            if (!live && (currentTab === 'subscription' || currentTab === 'payment')) {
                try { switchTab('services'); } catch (e) {}
            }
            // Recompute premium UI (blue ticks etc.) from profile
            if (typeof updateProfileUI === 'function' && userProfile) {
                try { updateProfileUI(); } catch (e) {}
            } else if (!live) {
                // Force hide blue badges even without profile
                const bBadge = document.getElementById('profileBlueBadge');
                const sBadge = document.getElementById('sidebarBlueBadge');
                if (bBadge) bBadge.classList.add('hidden');
                if (sBadge) sBadge.classList.add('hidden');
                isUserPremium = false;
            }
            if (typeof updateCurrentPlanDisplay === 'function') {
                try { updateCurrentPlanDisplay(); } catch (e) {}
            }
            if (window.lucide) try { refreshIcons(); } catch (e) {}
        }
        function attachAppSettingsListener() {
            if (!firebaseReady || typeof onSnapshot !== 'function') return;
            if (unsubAppSettings) { try { unsubAppSettings(); } catch (e) {} unsubAppSettings = null; }
            unsubAppSettings = onSnapshot(doc(db, 'appSettings', 'config'), (snap) => {
                if (snap.exists()) {
                    const d = snap.data() || {};
                    // Missing field = treat as ON (backward compatible)
                    premiumLaunchEnabled = d.premiumEnabled !== false;
                    if (Array.isArray(d.packages) && d.packages.length) {
                        subscriptionPackages = d.packages.map(p => ({
                            id: p.id || ('pkg_' + Math.random().toString(36).slice(2, 8)),
                            name: p.name || 'Package',
                            price: Number(p.price) || 0,
                            days: Number(p.days) || 30,
                            active: p.active !== false
                        }));
                    } else {
                        subscriptionPackages = DEFAULT_PACKAGES.map(p => ({ ...p }));
                    }
                    if (d.paymentNumbers && typeof d.paymentNumbers === 'object') {
                        paymentNumbers = {
                            bkash: d.paymentNumbers.bkash || DEFAULT_PAYMENT_NUMBERS.bkash,
                            nagad: d.paymentNumbers.nagad || DEFAULT_PAYMENT_NUMBERS.nagad,
                            rocket: d.paymentNumbers.rocket || DEFAULT_PAYMENT_NUMBERS.rocket
                        };
                    } else {
                        paymentNumbers = { ...DEFAULT_PAYMENT_NUMBERS };
                    }
                } else {
                    premiumLaunchEnabled = true;
                    subscriptionPackages = DEFAULT_PACKAGES.map(p => ({ ...p }));
                    paymentNumbers = { ...DEFAULT_PAYMENT_NUMBERS };
                }
                rebuildPlanDaysMap();
                renderSubscriptionPackages();
                updatePaymentNumberDisplay();
                applyPremiumLaunchUI();
                try { applyDownloadConfigFromSettings(snap.exists() ? (snap.data() || {}) : {}); } catch (e) {}
            }, (err) => {
                console.warn('appSettings listener:', err?.code || err?.message);
                premiumLaunchEnabled = true;
                subscriptionPackages = DEFAULT_PACKAGES.map(p => ({ ...p }));
                paymentNumbers = { ...DEFAULT_PAYMENT_NUMBERS };
                rebuildPlanDaysMap();
                renderSubscriptionPackages();
                updatePaymentNumberDisplay();
                applyPremiumLaunchUI();
            });
        }

        function getUserCurrentPackageDays() {
            if (!isUserPremium || !userProfile) return 0;
            // Prefer explicit pending/current plan days
            const planName = userProfile.premiumPlan || userProfile.currentPlan || userProfile.pendingPremiumPlan || '';
            if (planName && PLAN_DAYS_MAP[planName]) return Number(PLAN_DAYS_MAP[planName]) || 0;
            // Fallback from premiumExpiry remaining roughly doesn't tell original package
            // Use stored days if available
            if (userProfile.premiumDays) return Number(userProfile.premiumDays) || 0;
            if (userProfile.pendingPremiumDays) return Number(userProfile.pendingPremiumDays) || 0;
            return 0;
        }

        function renderSubscriptionPackages() {
            const grid = document.getElementById('packagesGrid');
            if (!grid) return;
            const list = (subscriptionPackages || []).filter(p => p && p.active !== false && Number(p.price) > 0);
            // Cancel subscription button area
            let cancelHtml = '';
            if (isUserPremium) {
                cancelHtml = `<div class="col-span-full mt-4 pt-4 border-t border-violet-900/30 text-center">
                    <button type="button" onclick="requestSubscriptionCancel()" class="text-sm font-bold text-rose-400 hover:text-rose-300 underline underline-offset-2 transition">
                        আপনার সাবস্ক্রিপশন বাতিল করুন
                    </button>
                </div>`;
            }
            if (!list.length) {
                grid.innerHTML = '<p class="text-slate-500 text-sm col-span-full text-center py-6">এখন কোনো প্যাকেজ উপলব্ধ নেই।</p>' + cancelHtml;
                return;
            }
            const userDays = getUserCurrentPackageDays();
            const userPrice = isUserPremium ? (Number(userProfile?.premiumAmount || userProfile?.pendingPremiumAmount || 0)) : 0;
            // Sort by days ascending
            list.sort((a, b) => (Number(a.days) || 0) - (Number(b.days) || 0));

            // Keep selectedPackage in sync if still valid (prefer first available/unlocked)
            const still = list.find(p => p.name === selectedPackage?.name && Number(p.price) === Number(selectedPackage?.amount));
            if (!still) {
                const firstAvail = list.find(p => {
                    const d = Number(p.days) || 30;
                    if (!isUserPremium) return true;
                    if (userDays > 0 && d <= userDays) return false;
                    const curName = (userProfile?.premiumPlan || userProfile?.currentPlan || '').toLowerCase();
                    if (curName && String(p.name || '').toLowerCase() === curName) return false;
                    return true;
                }) || list[0];
                if (firstAvail) {
                    selectedPackage = { name: firstAvail.name, amount: Number(firstAvail.price), days: Number(firstAvail.days) || 30 };
                    const n = document.getElementById('paySelectedPackageName');
                    const a = document.getElementById('paySelectedPackageAmount');
                    if (n) n.textContent = selectedPackage.name;
                    if (a) a.textContent = '৳' + selectedPackage.amount;
                }
            }
            grid.innerHTML = list.map(p => {
                const name = String(p.name || 'Package');
                const price = Number(p.price) || 0;
                const days = Number(p.days) || 30;
                const safeName = name.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
                // Disable same or lower packages when user already has active subscription
                let disabled = false;
                if (isUserPremium) {
                    const curName = (userProfile?.premiumPlan || userProfile?.currentPlan || '').toLowerCase();
                    if (curName && name.toLowerCase() === curName) disabled = true;
                    else if (userDays > 0 && days <= userDays) disabled = true;
                    else if (userDays === 0 && userPrice > 0 && price <= userPrice) disabled = true;
                }
                if (disabled) {
                    return `<div class="package-card opacity-50 pointer-events-none cursor-not-allowed relative" data-pkg-id="${esc(p.id || '')}">
                        <div class="absolute top-2 right-2 text-[9px] font-bold bg-slate-700 text-slate-300 px-1.5 py-0.5 rounded">Locked</div>
                        <div class="package-duration">${esc(name)}</div>
                        <div class="package-price">৳${price}</div>
                        <p class="text-[10px] text-slate-400 mt-1">${days} দিন</p>
                        <button type="button" disabled class="mt-3 w-full bg-slate-800 text-slate-500 text-xs font-bold py-2 rounded-lg border border-slate-700 cursor-not-allowed">Unavailable</button>
                    </div>`;
                }
                return `<div class="package-card" data-pkg-id="${esc(p.id || '')}" onclick="selectPackage('${safeName}', ${price}, this, ${days})">
                    <div class="package-duration">${esc(name)}</div>
                    <div class="package-price">৳${price}</div>
                    <p class="text-[10px] text-slate-400 mt-1">${days} দিন</p>
                    <button type="button" class="mt-3 w-full bg-violet-900/50 text-violet-300 text-xs font-bold py-2 rounded-lg border border-violet-700/50">Get Subscription</button>
                </div>`;
            }).join('') + cancelHtml;
            if (window.lucide) try { refreshIcons(); } catch (e) {}
        }

        function getPaymentNumberForMethod(method) {
            const m = String(method || selectedPaymentMethod || '').toLowerCase();
            if (m === 'bkash') return paymentNumbers.bkash || DEFAULT_PAYMENT_NUMBERS.bkash;
            if (m === 'nagad') return paymentNumbers.nagad || DEFAULT_PAYMENT_NUMBERS.nagad;
            if (m === 'rocket') return paymentNumbers.rocket || DEFAULT_PAYMENT_NUMBERS.rocket;
            // fallback: first non-empty
            return paymentNumbers.bkash || paymentNumbers.nagad || paymentNumbers.rocket || DEFAULT_PAYMENT_NUMBERS.bkash;
        }

        function maskPaymentNumber(num) {
            const s = String(num || '').replace(/\s/g, '');
            if (s.length < 5) return s || '—';
            return s.slice(0, 2) + '*'.repeat(Math.max(0, s.length - 5)) + s.slice(-3);
        }
        function updatePaymentNumberDisplay() {
            const el = document.getElementById('paymentNumberDisplay');
            if (!el) return;
            const full = getPaymentNumberForMethod(selectedPaymentMethod);
            el.textContent = maskPaymentNumber(full);
            el.setAttribute('data-full-number', full);
        }


        const RATE_LIMITS = { chat: 1000, feedback: 60000, provider: 300000, subscription: 60000, promotion: 86400000 };
        const CHAT_READ_MAX = 500;

        // ===== Infinite Random Shuffle Loader =====
        const SERVICES_BATCH_SIZE = 12;
        let servicesCache = [];
        let servicesSeenIds = new Set();
        let servicesLoading = false;
        let servicesObserver = null;
        let servicesFirstLoadDone = false;

        let allServiceIds = [];
        let shuffledIds = [];
        let currentBatchIndex = 0;
        let servicesLoopCount = 0;
        let allServicesFullCache = null;

        // Independent, endlessly repeating randomized advertisement feed.
        // Ads are generated only as the service feed grows, so scrolling can
        // continue indefinitely without exhausting the available promotions.
        let adFeedCards = [];
        let adShufflePool = [];
        let adShuffleIndex = 0;
        let adLastShownId = null;
        let adPoolSignature = '';

        function resetAdFeedState() {
            adFeedCards = [];
            adShufflePool = [];
            adShuffleIndex = 0;
            adLastShownId = null;
            adPoolSignature = '';
        }

        let lastRenderedCount = 0;
        let lastAdCountAtRender = -1;
        let animationQueueCounter = 0;
        let wasInSearchMode = false;

        let noticeSliderInterval = null;
        let currentNoticeIndex = 0;
        let currentVisibleNotices = [];

        let userFavorites = new Set();
        const aeReact = { mine: new Map(), loaded: false, busy: false, strikeBusy: false, lastAt: 0, guard: null, guardLoaded: false, unsubGuard: null, banTimer: null, inertEls: [] };
        let favoritesCache = [];
        let favoritesLoaded = false;
        let activeServiceId = null;
        let selectedProviderImage = null;

        // HELPER FUNCTION
        function isProfileComplete(profile) {
            if (!profile) return false;
            const hasPhone = profile.phone && /^01[3-9]\d{8}$/.test(profile.phone);
            const hasDistrict = profile.district && profile.district.trim().length > 0;
            const hasUpazila = profile.upazila && profile.upazila.trim().length > 0;
            return hasPhone && hasDistrict && hasUpazila;
        }

        function checkRateLimit(action) {
            const cooldown = RATE_LIMITS[action];
            if (!cooldown) return { allowed: true, remaining: 0 };
            const key = `rate-${action}-${currentUid()}`;
            const lastTime = parseInt(lsGet(key, '0') || '0', 10);
            const elapsed = Date.now() - lastTime;
            if (elapsed < cooldown) return { allowed: false, remaining: Math.ceil((cooldown - elapsed) / 1000) };
            return { allowed: true, remaining: 0 };
        }
        function setRateLimit(action) { lsSet(`rate-${action}-${currentUid()}`, String(Date.now())); }

        // ========== SOUND EFFECTS (Web Audio – no external files) ==========
        let _aeAudioCtx = null;
        let _aeAudioUnlocked = false;
        function _aeGetCtx() {
            try {
                if (!_aeAudioCtx) {
                    const AC = window.AudioContext || window.webkitAudioContext;
                    if (!AC) return null;
                    _aeAudioCtx = new AC();
                }
                if (_aeAudioCtx.state === 'suspended') _aeAudioCtx.resume().catch(() => {});
                return _aeAudioCtx;
            } catch (e) { return null; }
        }
        function _aeTone(freq, duration, type, vol, when) {
            const ctx = _aeGetCtx();
            if (!ctx) return;
            const t0 = (when != null ? when : ctx.currentTime);
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = type || 'sine';
            osc.frequency.setValueAtTime(freq, t0);
            gain.gain.setValueAtTime(0.0001, t0);
            gain.gain.exponentialRampToValueAtTime(Math.max(0.0001, vol || 0.12), t0 + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(t0);
            osc.stop(t0 + duration + 0.02);
        }
        /** @param {'success'|'error'|'notify'|'message'|'send'|'ring'|'login'|'tap'} kind */
        window.playAppSound = (kind) => {
            try {
                const ctx = _aeGetCtx();
                if (!ctx) return;
                const t = ctx.currentTime;
                switch (kind) {
                    case 'success':
                        _aeTone(523.25, 0.12, 'sine', 0.11, t);
                        _aeTone(659.25, 0.14, 'sine', 0.10, t + 0.11);
                        _aeTone(783.99, 0.18, 'sine', 0.09, t + 0.22);
                        break;
                    case 'error':
                        _aeTone(220, 0.18, 'square', 0.07, t);
                        _aeTone(180, 0.22, 'square', 0.06, t + 0.14);
                        break;
                    case 'notify':
                        _aeTone(880, 0.10, 'sine', 0.10, t);
                        _aeTone(1174.66, 0.16, 'sine', 0.09, t + 0.12);
                        break;
                    case 'message':
                        _aeTone(698.46, 0.08, 'triangle', 0.09, t);
                        _aeTone(880, 0.12, 'triangle', 0.08, t + 0.09);
                        break;
                    case 'send':
                        _aeTone(640, 0.07, 'sine', 0.08, t);
                        _aeTone(960, 0.10, 'sine', 0.07, t + 0.06);
                        break;
                    case 'ring':
                        for (let i = 0; i < 3; i++) {
                            _aeTone(740, 0.12, 'sine', 0.10, t + i * 0.28);
                            _aeTone(980, 0.12, 'sine', 0.09, t + i * 0.28 + 0.12);
                        }
                        break;
                    case 'login':
                        _aeTone(392, 0.12, 'sine', 0.10, t);
                        _aeTone(523.25, 0.14, 'sine', 0.10, t + 0.12);
                        _aeTone(659.25, 0.18, 'sine', 0.09, t + 0.26);
                        break;
                    case 'tap':
                        _aeTone(600, 0.04, 'sine', 0.05, t);
                        break;
                    default:
                        _aeTone(600, 0.08, 'sine', 0.08, t);
                }
            } catch (e) {}
        };
        // Unlock audio on first user gesture (required by mobile browsers)
        function _aeUnlockAudio() {
            if (_aeAudioUnlocked) return;
            _aeAudioUnlocked = true;
            const ctx = _aeGetCtx();
            if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
            // silent tick to fully unlock
            try {
                const t = ctx.currentTime;
                const osc = ctx.createOscillator();
                const g = ctx.createGain();
                g.gain.value = 0.00001;
                osc.connect(g); g.connect(ctx.destination);
                osc.start(t); osc.stop(t + 0.01);
            } catch (e) {}
            document.removeEventListener('pointerdown', _aeUnlockAudio, true);
            document.removeEventListener('touchstart', _aeUnlockAudio, true);
            document.removeEventListener('keydown', _aeUnlockAudio, true);
        }
        document.addEventListener('pointerdown', _aeUnlockAudio, true);
        document.addEventListener('touchstart', _aeUnlockAudio, true);
        document.addEventListener('keydown', _aeUnlockAudio, true);

        let toastTimer = null;
        window.showToast = (msg, iconName = 'circle-check', colorClass = 'text-violet-400') => {
            const toast = document.getElementById('toast');
            if (!toast) return;
            if (toastTimer) clearTimeout(toastTimer);
            document.getElementById('toastMessage').textContent = (typeof translateUiMessage === 'function') ? translateUiMessage(msg) : msg;
            const wrap = document.getElementById('toastIconWrap');
            if (wrap) { wrap.innerHTML = `<i data-lucide="${esc(iconName)}" class="w-5 h-5 ${colorClass}"></i>`; refreshIcons(); }
            toast.classList.remove('translate-y-20', 'opacity-0');
            toast.classList.add('translate-y-0', 'opacity-100');
            toastTimer = setTimeout(() => {
                toast.classList.remove('translate-y-0', 'opacity-100');
                toast.classList.add('translate-y-20', 'opacity-0');
            }, 3200);
            // Sound from toast type
            try {
                const c = String(colorClass || '');
                const ic = String(iconName || '');
                if (c.includes('rose') || ic.includes('circle-x') || ic.includes('triangle-alert') || ic.includes('alert')) {
                    playAppSound('error');
                } else if (ic.includes('log-in') || ic.includes('user-plus') || ic.includes('sparkles')) {
                    playAppSound('login');
                } else if (ic.includes('bell') || ic.includes('megaphone')) {
                    playAppSound('notify');
                } else if (ic.includes('wifi-off') || ic.includes('clock')) {
                    playAppSound('tap');
                } else {
                    playAppSound('success');
                }
            } catch (e) {}
        };

        // ========== THEME SYSTEM (Light / Dark / System) ==========
        const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

        window.setTheme = (theme) => {
            currentTheme = theme;
            localStorage.setItem('amar-elaka-theme', theme);
            applyTheme();
            saveThemeToAccount(theme);
            showToast(theme === 'light' ? 'লাইট মোড চালু হয়েছে' : (theme === 'dark' ? 'ডার্ক মোড চালু হয়েছে' : 'সিস্টেম থিম চালু হয়েছে'), 'palette', 'text-violet-400');
        };

        function applyTheme() {
            let isDark = false;
            
            if (currentTheme === 'dark') {
                isDark = true;
            } else if (currentTheme === 'light') {
                isDark = false;
            } else {
                isDark = darkModeMediaQuery.matches;
            }

            if (isDark) {
                document.body.classList.remove('light-mode');
                document.documentElement.classList.add('dark');
            } else {
                document.body.classList.add('light-mode');
                document.documentElement.classList.remove('dark');
            }

            updateThemeButtonsUI();
        }

        darkModeMediaQuery.addEventListener('change', (e) => {
            if (currentTheme === 'system') {
                applyTheme();
            }
        });

        function updateThemeButtonsUI() {
            const btns = ['light', 'dark', 'system'];
            btns.forEach(t => {
                const btn = document.getElementById(`themeBtn-${t}`);
                if (btn) {
                    if (t === currentTheme) {
                        btn.className = 'theme-btn flex flex-col items-center justify-center gap-1 py-2 rounded-lg text-xs font-bold active';
                    } else {
                        btn.className = 'theme-btn flex flex-col items-center justify-center gap-1 py-2 rounded-lg text-xs font-bold text-slate-400 hover:text-white';
                    }
                }
            });
        }


        // ----- Theme saved per account (Firestore users/{uid}.theme); localStorage is only a fast cache -----
        let themeMigratedUid = null;
        async function saveThemeToAccount(theme) {
            try {
                if (!firebaseReady || !currentUser || !db) return;
                await setDoc(doc(db, 'users', currentUser.uid), { theme }, { merge: true });
            } catch (e) { console.warn('Theme save:', e.code || e.message); }
        }
        function syncThemeFromProfile(profile) {
            if (!profile || !currentUser) return;
            const valid = ['light', 'dark', 'system'];
            if (valid.includes(profile.theme)) {
                if (profile.theme !== currentTheme) {
                    currentTheme = profile.theme;
                    try { localStorage.setItem('amar-elaka-theme', currentTheme); } catch (e) {}
                    applyTheme();
                }
            } else if (themeMigratedUid !== currentUser.uid) {
                // Existing account with no saved theme yet: save the theme this browser is using
                themeMigratedUid = currentUser.uid;
                saveThemeToAccount(currentTheme);
            }
        }

        currentTheme = localStorage.getItem('amar-elaka-theme') || 'light';
        applyTheme();

        // ========== LANGUAGE SYSTEM (bn / en) ==========
        let currentLang = localStorage.getItem('amar-elaka-lang') || 'bn';
        const I18N = {
            bn: {
                'settings.theme': 'অ্যাপের থিম',
                'settings.themeDesc': 'আপনার পছন্দমতো থিম বেছে নিন',
                'settings.light': 'লাইট',
                'settings.dark': 'ডার্ক',
                'settings.system': 'সিস্টেম',
                'settings.language': 'ভাষা / Language',
                'settings.languageDesc': 'অ্যাপের ভাষা পরিবর্তন করুন',
                'settings.title': 'সেটিংস',
                'settings.subtitle': 'অ্যাপ কাস্টমাইজ করুন',
                'settings.website': 'আমাদের ওয়েবসাইট',
                'settings.downloadApp': 'অ্যাপ ডাউনলোড',
                'download.title': 'অ্যাপ ডাউনলোড',
                'download.subtitle': 'মূল অ্যাপ বা অন্যান্য সোর্স থেকে ডাউনলোড করুন',
                'download.mainBtn': 'ডাউনলোড অ্যাপ্লিকেশন',
                'download.mainDesc': 'মূল অফিসিয়াল লিংক',
                'download.otherBtn': 'অন্যান্য সোর্স থেকে ডাউনলোড',
                'download.otherDesc': 'বিকল্প ডাউনলোড লিংকসমূহ',
                'download.otherTitle': 'অন্যান্য সোর্স',
                'download.otherSubtitle': 'Admin নির্ধারিত ডাউনলোড সোর্স',
                'download.loading': 'লোড হচ্ছে...',
                'download.empty': 'কোনো ডাউনলোড সোর্স পাওয়া যায়নি',
                'download.tapToOpen': 'ট্যাপ করে ডাউনলোড করুন',
                'download.noMainLink': 'ডাউনলোড লিংক এখনো সেট করা হয়নি',
                'download.invalidLink': 'লিংক পাওয়া যায়নি',

                'nav.home': 'হোম',
                'nav.emergency': 'জরুরি',
                'nav.blood': 'রক্ত',
                'nav.profile': 'প্রোফাইল',
                'nav.support': 'Admin Support',
                'nav.favorites': 'পছন্দ',
                'nav.notif': 'নোটিফিকেশন',
                'nav.news': 'খবর', 'nav.launch': 'লঞ্চের সময়সূচী', 'nav.train': 'ট্রেনের সময়সূচী', 'nav.map': 'লাইভ ম্যাপ', 'news.bd': 'বাংলাদেশ', 'news.world': 'বিশ্ব',
                'news.empty': 'এখন কোনো খবর পাওয়া যায়নি', 'news.loading': 'খবর লোড হচ্ছে...',
                'news.error': 'খবর আনা যায়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন।', 'news.retry': 'আবার চেষ্টা করুন',
                'sidebar.settings': 'সেটিংস',
                'sidebar.about': 'আমাদের সম্বন্ধে',
                'sidebar.terms': 'শর্তাবলী ও নীতিমালা',
                'sidebar.share': 'অ্যাপটি শেয়ার করুন',
                'sidebar.rate': 'রেটিং দিন',
                'sidebar.logout': 'লগ আউট',
                'sidebar.favorites': 'আমার পছন্দ',
                'sidebar.feedback': 'মতামত দিন',
                'sidebar.contact': 'যোগাযোগ',
                'sidebar.premium': 'প্রিমিয়াম',
                'rating.title': 'আমাদের রেটিং দিন',
                'rating.subtitle': 'আপনার অভিজ্ঞতা অনুযায়ী রেটিং দিন',
                'rating.commentLabel': 'আপনার মতামত লিখুন (ঐচ্ছিক)',
                'rating.commentPlaceholder': 'আপনার অভিজ্ঞতা আমাদের জানান...',
                'rating.submit': 'রেটিং পাঠান',
                'rating.resubmit': 'পুনরায় রেটিং পাঠান',
                'rating.yourRating': 'আপনার দেওয়া রেটিং',
                'rating.submitted': 'জমা হয়েছে',
                'rating.edit': 'রেটিং এডিট করুন',
                'rating.loginRequired': 'রেটিং দিতে প্রথমে লগইন করুন',
                'rating.selectStar': 'কমপক্ষে ১টি স্টার দিন',
                'rating.thanks': 'ধন্যবাদ! আপনার রেটিং জমা হয়েছে',
                'rating.updated': 'রেটিং আপডেট হয়েছে',
                'toast.langBn': 'ভাষা: বাংলা',
                'toast.langEn': 'Language: English',
                'auth.login': 'লগইন',
                'auth.register': 'রেজিস্ট্রেশন',
                'auth.email': 'ইমেইল',
                'auth.password': 'পাসওয়ার্ড',
                'auth.fullName': 'পূর্ণ নাম',
                'auth.loginBtn': 'লগইন করুন',
                'auth.registerBtn': 'রেজিস্ট্রেশন করুন',
                'auth.or': 'অথবা',
                'auth.google': 'Google দিয়ে চালিয়ে যান',
                'auth.github': 'GitHub দিয়ে চালিয়ে যান',
                'auth.guest': 'অতিথি হিসেবে দেখুন',
                'auth.welcome': 'স্বাগতম',
                'auth.loginTitle': 'আবার স্বাগতম',
                'auth.registerTitle': 'নতুন অ্যাকাউন্ট',
                'common.call': 'কল করুন',
                'common.share': 'শেয়ার',
                'common.website': 'ওয়েবসাইট',
                'common.close': 'বন্ধ',
                'common.save': 'সংরক্ষণ',
                'common.cancel': 'বাতিল',
                'common.search': 'খুঁজুন...',
                'common.loading': 'লোড হচ্ছে...',
                'common.details': 'বিস্তারিত বর্ণনা',
                'prov.media': 'সেবার মিডিয়া (ঐচ্ছিক)',
                'prov.typeImage': 'ছবি',
                'prov.typeVideo': 'ভিডিও',
                'prov.videoLabel': 'ভিডিও লিংক *',
                'prov.videoPlaceholder': 'https://youtube.com/watch?v=... / https://example.com/video.mp4',
                'prov.videoHint': 'YouTube / Facebook / সরাসরি .mp4 লিংক। সরাসরি ভিডিও অবশ্যই 1920x1080 (HD) হতে হবে।',
                'prov.videoRequired': 'ভিডিও লিংক দিন',
                'prov.videoInvalid': 'ভিডিও লিংক সঠিক নয় (http/https দিয়ে শুরু করুন)',
                'prov.videoRes': 'অনুগ্রহ করে 1920x1080 (HD) রেজোলিউশনের ভিডিও ব্যবহার করুন।',
                'prov.videoMeta': 'ভিডিওটি লোড করা যায়নি। লিংকটি সরাসরি, পাবলিক ও https ভিডিও ফাইলের (যেমন .mp4) কিনা দেখুন।',
                'prov.videoChecking': 'ভিডিও যাচাই হচ্ছে...',
                'common.provider': 'সেবাদানকারী',
                'common.location': 'অবস্থান',
                'common.noData': 'কোনো তথ্য নেই',
                'common.offline': 'অফলাইন — সংরক্ষিত ডেটা দেখানো হচ্ছে',
                'promo.advertiser': 'বিজ্ঞাপনদাতা',
                'promo.details': 'বিস্তারিত বর্ণনা',
                'promo.sponsored': 'স্পন্সরড',
                'promo.ad': 'AD',
                'service.call': 'কল করুন',
                'service.website': 'ওয়েবসাইট',
                'service.share': 'সেবাটি শেয়ার করুন',
                'service.favorite': 'পছন্দ',
                'profile.edit': 'প্রোফাইল এডিট',
                'profile.phone': 'ফোন',
                'profile.email': 'ইমেইল',
                'profile.address': 'ঠিকানা',
                'profile.logout': 'লগ আউট',
                'emergency.title': 'জরুরি হেল্পলাইন',
                'blood.title': 'রক্তদাতা',
                'blood.search': 'রক্তের গ্রুপ / নাম / এলাকা',
                'chat.placeholder': 'মেসেজ লিখুন...',
                'chat.send': 'পাঠান',
                'chat.support': 'Admin Support',
                'notice.title': 'নোটিশ',
                'categories.title': 'সকল ক্যাটাগরি',
                'categories.subtitle': 'ক্যাটাগরি নির্বাচন করে সার্ভিস খুঁজুন',
                'premium.title': 'প্রিমিয়াম',
                'guest.preview': 'অতিথি প্রিভিউ',
                'logout.confirm': 'আপনি কি সত্যিই লগআউট করতে চান?',
                'logout.done': 'লগআউট হয়েছে',
                'logout.fail': 'লগআউট ব্যর্থ',
            },
            en: {
                'settings.theme': 'App Theme',
                'settings.themeDesc': 'Choose your preferred theme',
                'settings.light': 'Light',
                'settings.dark': 'Dark',
                'settings.system': 'System',
                'settings.language': 'Language',
                'settings.languageDesc': 'Change app language',
                'settings.title': 'Settings',
                'settings.subtitle': 'Customize the app',
                'settings.website': 'Visit our website',
                'settings.downloadApp': 'Download App',
                'download.title': 'Download App',
                'download.subtitle': 'Download from main or other sources',
                'download.mainBtn': 'Download App',
                'download.mainDesc': 'Official primary link',
                'download.otherBtn': 'Download from Other Sources',
                'download.otherDesc': 'Alternative download links',
                'download.otherTitle': 'Other Sources',
                'download.otherSubtitle': 'Admin configured download sources',
                'download.loading': 'Loading...',
                'download.empty': 'No download sources available',
                'download.tapToOpen': 'Tap to download',
                'download.noMainLink': 'Download link is not set yet',
                'download.invalidLink': 'Link not found',

                'nav.home': 'Home',
                'nav.emergency': 'Emergency',
                'nav.blood': 'Blood',
                'nav.profile': 'Profile',
                'nav.support': 'Admin Support',
                'nav.favorites': 'Favorites',
                'nav.notif': 'Notifications',
                'nav.news': 'News', 'nav.launch': 'Launch Schedule', 'nav.train': 'Train Schedule', 'nav.map': 'Live Map', 'news.bd': 'Bangladesh', 'news.world': 'World',
                'news.empty': 'No news available right now', 'news.loading': 'Loading news...',
                'news.error': 'Could not load news. Check your connection and try again.', 'news.retry': 'Try again',
                'sidebar.settings': 'Settings',
                'sidebar.about': 'About Us',
                'sidebar.terms': 'Terms & Policy',
                'sidebar.share': 'Share App',
                'sidebar.rate': 'Rate Us',
                'sidebar.logout': 'Log Out',
                'sidebar.favorites': 'My Favorites',
                'sidebar.feedback': 'Feedback',
                'sidebar.contact': 'Contact',
                'sidebar.premium': 'Premium',
                'rating.title': 'Rate Us',
                'rating.subtitle': 'Rate according to your experience',
                'rating.commentLabel': 'Write your feedback (optional)',
                'rating.commentPlaceholder': 'Tell us about your experience...',
                'rating.submit': 'Submit Rating',
                'rating.resubmit': 'Update Rating',
                'rating.yourRating': 'Your Rating',
                'rating.submitted': 'Submitted',
                'rating.edit': 'Edit Rating',
                'rating.loginRequired': 'Please login to rate',
                'rating.selectStar': 'Please select at least 1 star',
                'rating.thanks': 'Thank you! Your rating has been submitted',
                'rating.updated': 'Rating updated',
                'toast.langBn': 'ভাষা: বাংলা',
                'toast.langEn': 'Language: English',
                'auth.login': 'Login',
                'auth.register': 'Register',
                'auth.email': 'Email',
                'auth.password': 'Password',
                'auth.fullName': 'Full name',
                'auth.loginBtn': 'Log in',
                'auth.registerBtn': 'Create account',
                'auth.or': 'or',
                'auth.google': 'Continue with Google',
                'auth.github': 'Continue with GitHub',
                'auth.guest': 'Continue as guest',
                'auth.welcome': 'Welcome',
                'auth.loginTitle': 'Welcome back',
                'auth.registerTitle': 'Create account',
                'common.call': 'Call',
                'common.share': 'Share',
                'common.website': 'Website',
                'common.close': 'Close',
                'common.save': 'Save',
                'common.cancel': 'Cancel',
                'common.search': 'Search...',
                'common.loading': 'Loading...',
                'common.details': 'Details',
                'prov.media': 'Service media (optional)',
                'prov.typeImage': 'Image',
                'prov.typeVideo': 'Video',
                'prov.videoLabel': 'Video URL *',
                'prov.videoPlaceholder': 'https://youtube.com/watch?v=... / https://example.com/video.mp4',
                'prov.videoHint': 'YouTube / Facebook / direct .mp4 link. Direct videos must be exactly 1920x1080 (HD).',
                'prov.videoRequired': 'Please enter a video URL',
                'prov.videoInvalid': 'Invalid video link (must start with http:// or https://)',
                'prov.videoRes': 'Please use a 1920x1080 (HD) resolution video.',
                'prov.videoMeta': 'Could not load the video. Make sure the link is a direct, public, https video file (e.g. .mp4).',
                'prov.videoChecking': 'Checking video...',
                'common.provider': 'Provider',
                'common.location': 'Location',
                'common.noData': 'No data',
                'common.offline': 'Offline — showing saved data',
                'promo.advertiser': 'Advertiser',
                'promo.details': 'Details',
                'promo.sponsored': 'Sponsored',
                'promo.ad': 'AD',
                'service.call': 'Call',
                'service.website': 'Website',
                'service.share': 'Share service',
                'service.favorite': 'Favorite',
                'profile.edit': 'Edit profile',
                'profile.phone': 'Phone',
                'profile.email': 'Email',
                'profile.address': 'Address',
                'profile.logout': 'Log out',
                'emergency.title': 'Emergency helplines',
                'blood.title': 'Blood donors',
                'blood.search': 'Blood group / name / area',
                'chat.placeholder': 'Type a message...',
                'chat.send': 'Send',
                'chat.support': 'Admin Support',
                'notice.title': 'Notices',
                'categories.title': 'All categories',
                'categories.subtitle': 'Pick a category to find services',
                'premium.title': 'Premium',
                'guest.preview': 'Guest preview',
                'logout.confirm': 'Do you really want to log out?',
                'logout.done': 'Logged out',
                'logout.fail': 'Logout failed',
            }
        };
        function t(key) {
            return (I18N[currentLang] && I18N[currentLang][key]) || (I18N.bn[key]) || key;
        }
        function updateLangButtonsUI() {
            ['bn', 'en'].forEach(l => {
                const btn = document.getElementById('langBtn-' + l);
                if (!btn) return;
                if (l === currentLang) {
                    btn.className = 'lang-btn flex flex-col items-center justify-center gap-1 py-2.5 rounded-lg text-xs font-bold active';
                    btn.style.background = 'linear-gradient(135deg,#7c3aed,#8b5cf6)';
                    btn.style.color = '#fff';
                } else {
                    btn.className = 'lang-btn flex flex-col items-center justify-center gap-1 py-2.5 rounded-lg text-xs font-bold text-slate-400 hover:text-white';
                    btn.style.background = '';
                    btn.style.color = '';
                }
            });
        }
        // ========== COMPLETE STATIC UI TRANSLATION LAYER ==========
        // This dictionary is intentionally limited to website-owned interface text.
        // Firebase/user-submitted values (names, addresses, donor details, service
        // descriptions, notices, chat messages, etc.) are excluded below.
        const STATIC_UI_EN = {
            'আগামী ৩ দিন': 'Next 3 days', 'পরশু': 'Day after tomorrow',
            'Amar Elaka - সকল সেবা এখন হাতের মুঠোয়': 'Amar Elaka - All Services at Your Fingertips',
            'Amar Elaka': 'Amar Elaka',
            'ইউজার সেবা পোর্টাল': 'User Service Portal',
            'Amar Elaka - ইউজার সার্ভিস পোর্টাল': 'Amar Elaka - User Service Portal',
            'স্থানীয় পরিষেবা ও তথ্যের নির্ভরযোগ্য প্ল্যাটফর্ম': 'A trusted platform for local services and information',
            'Amar Elaka। সর্বস্বত্ব সংরক্ষিত।': 'Amar Elaka. All rights reserved.',
            'Amar Elaka — সর্বস্বত্ব সংরক্ষিত।': 'Amar Elaka — All rights reserved.',
            'লোড হচ্ছে...': 'Loading...', 'প্যাকেজ লোড হচ্ছে...': 'Loading packages...',
            'লগইন': 'Login', 'রেজিস্ট্রেশন': 'Register', 'স্বাগতম!': 'Welcome!',
            'আপনার অ্যাকাউন্টে প্রবেশ করুন': 'Sign in to your account', 'ইমেইল': 'Email',
            'ইমেইল *': 'Email *', 'পাসওয়ার্ড': 'Password', 'পাসওয়ার্ড *': 'Password *',
            'পূর্ণ নাম': 'Full name', 'পুরো নাম *': 'Full name *',
            'মোবাইল (১১ সংখ্যা) *': 'Mobile number (11 digits) *', 'জেলা *': 'District *',
            'উপজেলা *': 'Upazila *', 'কনফার্ম *': 'Confirm *',
            'প্রবেশ করুন': 'Sign in', 'লগইন করুন': 'Log in', 'রেজিস্ট্রেশন করুন': 'Create account',
            'নতুন অ্যাকাউন্ট': 'Create a new account', 'আজই যোগ দিন আমাদের সাথে': 'Join us today',
            'আমি': 'I have read, understood, and fully agree to the',
            'পড়েছি, বুঝেছি এবং এর সাথে সম্পূর্ণ সম্মত আছি।': 'and agree to the terms and policies.',
            'শর্তাবলী ও নীতিমালা': 'Terms & Policies', 'অথবা (OR)': 'OR', 'অথবা': 'OR',
            'Google দিয়ে চালিয়ে যান': 'Continue with Google', 'GitHub দিয়ে চালিয়ে যান': 'Continue with GitHub',
            'প্রবেশ করতে লগইন করা বাধ্যতামূলক': 'Login is required to access this feature',
            'আপনার তথ্য সম্পূর্ণ সুরক্ষিত ও এনক্রিপ্টেড': 'Your information is fully protected and encrypted',
            'অতিথি ব্যবহারকারী': 'Guest user', 'অতিথি হিসেবে দেখুন': 'Continue as guest',
            'আমার অ্যাকাউন্ট': 'My Account', 'সেবাসমূহ': 'Services', 'সকল সেবা সমূহ': 'All Services',
            'সকল সেবা': 'All Services', 'সেবা, হাসপাতাল বা টেকনিশিয়ান খুঁজুন...': 'Search services, hospitals, or technicians...',
            'জরুরী হেল্পলাইন': 'Emergency Helplines', 'জরুরি হেল্পলাইন': 'Emergency Helplines',
            'জরুরি বিভাগ শেয়ার করুন': 'Share Emergency Section', 'রক্তদাতা বিভাগ শেয়ার করুন': 'Share Blood Donor Section',
            'রক্তদাতা সন্ধান': 'Find Blood Donors', 'রক্তদাতা খুঁজুন': 'Find Blood Donors',
            'আপনার এলাকায় রক্তদাতাদের তালিকা': 'List of blood donors in your area',
            'সকল গ্রুপ': 'All Groups', 'সকল ক্যাটাগরি': 'All Categories',
            'ক্যাটাগরি নির্বাচন করে সার্ভিস খুঁজুন': 'Choose a category to find services',
            'ক্যাটাগরি খুঁজুন...': 'Search categories...', 'সেবা যোগ করা': 'Add a Service',
            'সেবা যোগ করুন': 'Add Service', 'সেবাদাতা আবেদন': 'Service Provider Application',
            'সেবা দাতা হিসেবে যোগদান': 'Join as a Service Provider', 'সেবাদাতা হিসেবে আবেদন করুন': 'Apply as a Service Provider',
            'সেবা দাতা হিসেবে যোগদান': 'Join as a Service Provider', 'সেবার ছবি (ঐচ্ছিক)': 'Service Image (Optional)',
            'সেবার নাম *': 'Service Name *', 'সেবাদাতার নাম *': 'Provider Name *',
            'যোগাযোগের নম্বর *': 'Contact Number *', 'সোশ্যাল / ওয়েবসাইট (ঐচ্ছিক)': 'Social / Website (Optional)',
            'বিস্তারিত বিবরণ *': 'Detailed Description *', 'বিস্তারিত বর্ণনা': 'Description',
            'বিস্তারিত বর্ণনা *': 'Detailed Description *', 'বিস্তারিত': 'Details',
            'পরবর্তী আবেদনের জন্য অপেক্ষা করুন...': 'Please wait before submitting another application...',
            'আবেদন জমা দিন': 'Submit Application', 'অ্যাডমিন অনুমোদনের পর হোমপেজে প্রকাশিত হবে': 'Will be published on the homepage after admin approval',
            'এডমিন পোস্ট': 'Admin Post', 'সেবাদানকারী': 'Service Provider', 'কল করুন': 'Call',
            'সেবা শেয়ার করুন': 'Share Service', 'সেবাটি শেয়ার করুন': 'Share this service',
            'স্পন্সরড': 'Sponsored', 'বিজ্ঞাপনদাতা': 'Advertiser', 'বিজ্ঞাপন': 'Advertisement',
            'বিজ্ঞাপন চালান': 'Promote Your Ad', 'আপনার পোস্ট প্রমোট করুন': 'Promote Your Post',
            'প্রমোশন পোস্ট': 'Promotional Post', 'বিজ্ঞাপন জমা দিন': 'Submit Advertisement',
            'ধাপ ১/৪ — প্রমোশনের ধরন': 'Step 1/4 — Promotion Type', 'আপনি কী প্রমোট করতে চান?': 'What would you like to promote?',
            'ছবি *': 'Image *', 'শিরোনাম * (৩-৮০ অক্ষর)': 'Title * (3–80 characters)',
            'সংক্ষিপ্ত বিবরণ * (৫-১৫০) — কার্ডে দেখাবে': 'Short Description * (5–150) — Shown on the card',
            'বিস্তারিত বর্ণনা * (১০-৬০০)': 'Detailed Description * (10–600)',
            'কার্ডে যা দেখাবে': 'Shown on the card', 'বিস্তারিত লিখুন': 'Enter details',
            'জেলা': 'District', 'উপজেলা': 'Upazila', 'কমপক্ষে ১টি বাটন বেছে নিন': 'Choose at least one button',
            'লাইভ প্রিভিউ': 'Live Preview', 'পিছনে': 'Back', 'পরের ধাপ': 'Next Step',
            'প্রিমিয়াম অ্যাকশন': 'Premium Actions', 'আপনার পছন্দমতো অপশন বেছে নিন': 'Choose your preferred option',
            'কেন আপনি বিজ্ঞাপন চালাবেন ?': 'Why should you promote an advertisement?',
            'বার্তা': 'Message', 'আপনার বার্তা লিখুন...': 'Write your message...',
            'অ্যাডমিন এখন অফলাইনে': 'Admin is currently offline',
            'অ্যাডমিন বর্তমানে অফলাইনে রয়েছেন। অ্যাডমিন অনলাইনে আসলে আপনি ভয়েস কল করতে পারবেন। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।': 'The admin is currently offline. You can make a voice call when the admin is online. Please try again later.',
            'ঠিক আছে': 'OK', 'কল প্রস্তুত করা হচ্ছে...': 'Preparing call...', 'বন্ধ করুন': 'Close',
            'মাইক্রোফোন বন্ধ বা চালু': 'Mute or unmute microphone', 'কল শেষ করুন': 'End Call',
            'নোটিফিকেশন': 'Notifications', 'সব পড়া হয়েছে': 'All caught up',
            'সব পড়া হিসেবে চিহ্নিত করুন': 'Mark all as read',
            'নতুন আপডেট স্বয়ংক্রিয়ভাবে এখানে দেখানো হবে': 'New updates will appear here automatically',
            'আমার': 'Amar', 'এলাকা': 'Elaka', 'নাগরিক সেবা': 'Citizen Services',
            'অ্যাডমিন চ্যাট': 'Admin Chat', 'অ্যাডমিন সাপোর্ট': 'Admin Support', 'অ্যাডমিন সাপোর্টের উত্তর': 'Admin Support Reply',
            'আরও (+)': 'More (+)', 'টি সেবা চলছে': 'services are active', 'লাইভ': 'Live',
            'আপনার সংরক্ষিত সকল সেবার তালিকা': 'List of all your saved services', 'অ্যাডমিন অনুরোধ': 'Admin Requests',
            'জরুরি': 'Emergency', 'হোম': 'Home', 'প্রোফাইল': 'Profile', 'পছন্দ': 'Favorites',
            'নারী ও শিশু নির্যাতন ঘটলে': 'For violence against women and children',
            'এখনই কল করুন': 'Call Now', 'পরিচয় গোপন': 'Confidential', '২৪ ঘণ্টা': '24 Hours',
            'হেল্পলাইন': 'Helpline', 'জরুরি মুহূর্তে যেকোনো সহায়তা পেতে নিচের হটলাইনে ক্লিক করে সরাসরি কল করুন।': 'For help in an emergency, tap one of the helplines below to call directly.',
            'সকল সেবা এখন হাতের মুঠোয়': 'All services at your fingertips', 'ফিচারসমূহ': 'Features',
            'সাধারণ': 'Basic', 'উন্নতমানের': 'Advanced', 'ফ্রি': 'Free', 'অ্যাড ব্লক': 'Ad Block',
            'প্রোফাইল ভেরিফাইড': 'Verified Profile', 'ব্লু ভেরিফাই ব্যাজ': 'Blue Verified Badge', 'আপগ্রেড নাও': 'Upgrade Now',
            'মোবাইল:': 'Mobile:', 'ইমেইল:': 'Email:', 'এলাকা:': 'Area:',
            'প্রোফাইল এডিট করুন': 'Edit Profile', 'প্রোফাইল এডিট': 'Edit Profile', 'প্রোফাইল সম্পূর্ণ করুন': 'Complete Profile',
            'লগআউট': 'Log Out', 'লগ আউট': 'Log Out', 'লগইন করুন': 'Log In',
            'স্ট্যাটাস:': 'Status:', 'স্ট্যাটাস': 'Status', 'যাচাইকৃত': 'Verified', 'যাচাই করুন': 'Verify Now',
            'স্ট্যাটাস:': 'Status:', 'পাসওয়ার্ড পরিবর্তন করুন': 'Change Password', 'পাসওয়ার্ড পরিবর্তন': 'Change Password',
            'নতুন পাসওয়ার্ড সেট করুন': 'Set a New Password', 'পুরনো পাসওয়ার্ড *': 'Current Password *',
            'নতুন পাসওয়ার্ড *': 'New Password *', 'কনফার্ম নতুন পাসওয়ার্ড *': 'Confirm New Password *',
            'সংরক্ষণ করুন': 'Save Changes', 'ছবি দিন': 'Add Photo', 'ছবি পরিবর্তন করতে ক্লিক করুন': 'Click to change photo',
            'ইমেইল পরিবর্তন করতে পারবেন না।': 'Email address cannot be changed.', 'সাপোর্টে যোগাযোগ করুন': 'Contact Support',
            'অপশন': 'Options', 'পিন': 'Pin', 'আনপিন': 'Unpin', 'পিন করা নম্বর': 'Pinned numbers', 'রিপোর্ট': 'Report', 'সমস্যা রিপোর্ট করুন': 'Report a Problem',
            'ওয়েবসাইট ফিডব্যাক': 'Website Feedback', 'মতামত ও পরামর্শ দিন': 'Send Feedback and Suggestions',
            'জরুরি তথ্য যোগ করুন': 'Add Emergency Information', 'অ্যাডমিন যাচাই করে হেল্পলাইনে যোগ করবেন': 'The admin will verify and add it to the helpline directory',
            'শিরোনাম *': 'Title *', 'জরুরি ফোন নাম্বার *': 'Emergency Phone Number *', 'ক্যাটাগরি *': 'Category *',
            'বিবরণ (ঐচ্ছিক)': 'Description (Optional)', 'আপনার মোবাইল নাম্বার *': 'Your Mobile Number *',
            'যাচাইয়ের প্রয়োজনে অ্যাডমিন আপনাকে কল করতে পারেন।': 'The admin may call you if verification is needed.',
            'রক্তদাতা হিসেবে যোগ দিন': 'Join as a Blood Donor', 'অ্যাডমিন যাচাই করে রক্তদাতা তালিকায় যোগ করবেন': 'The admin will verify and add you to the donor list',
            'আপনার তথ্য যাচাইয়ের পর অ্যাডমিন অনুমোদন করলে তালিকায় প্রকাশিত হবে।': 'Your information will appear in the list after admin verification and approval.',
            'নাম *': 'Name *', 'রক্তের গ্রুপ *': 'Blood Group *', '-- গ্রুপ নির্বাচন করুন --': '-- Select Blood Group --',
            'মোবাইল নাম্বার *': 'Mobile Number *', 'এলাকা (গ্রাম/বাজার/শহর) *': 'Area (Village/Market/City) *',
            'আপনার মতামত আমাদের কাছে গুরুত্বপূর্ণ': 'Your feedback matters to us', 'ধরন *': 'Type *',
            'অভিযোগ': 'Complaint', 'পরামর্শ': 'Suggestion', 'বিষয় *': 'Subject *', 'বিস্তারিত *': 'Details *',
            'পরবর্তী পাঠানোর জন্য অপেক্ষা করুন...': 'Please wait before sending another request...',
            'অ্যাপ কাস্টমাইজ করুন': 'Customize the App', 'অ্যাপের থিম': 'App Theme',
            'আপনার পছন্দমতো থিম বেছে নিন': 'Choose your preferred theme', 'লাইট': 'Light', 'ডার্ক': 'Dark', 'সিস্টেম': 'System',
            'ভাষা / Language': 'Language', 'অ্যাপের ভাষা পরিবর্তন করুন': 'Change the app language', 'বাংলা': 'Bengali',
            'আমাদের রেটিং দিন': 'Rate Us', 'আপনার অভিজ্ঞতা অনুযায়ী রেটিং দিন': 'Rate us based on your experience',
            'আপনার মতামত লিখুন (ঐচ্ছিক)': 'Write your feedback (Optional)', 'রেটিং পাঠান': 'Submit Rating',
            'আপনার দেওয়া রেটিং': 'Your Rating', 'জমা হয়েছে': 'Submitted', 'রেটিং এডিট করুন': 'Edit Rating',
            'রেটিং দিতে প্রথমে লগইন করুন': 'Please log in to submit a rating', 'কমপক্ষে ১টি স্টার দিন': 'Please select at least one star',
            'ধন্যবাদ! আপনার রেটিং জমা হয়েছে': 'Thank you! Your rating has been submitted', 'রেটিং আপডেট হয়েছে': 'Rating updated',
            'ভাষা: বাংলা': 'Language: Bengali', 'আমাদের সম্বন্ধে': 'About Us', 'আমাদের সম্পর্কে': 'About Us',
            'শর্তাবলী ও নীতিমালা': 'Terms & Policies', 'অ্যাপটি শেয়ার করুন': 'Share App', 'রেটিং দিন': 'Rate Us',
            'আমার পছন্দ': 'My Favorites', 'মতামত দিন': 'Feedback', 'যোগাযোগ': 'Contact', 'সেটিংস': 'Settings',
            'সেটিংস ও তথ্য': 'Settings & Information', 'সকল সেবা সমূহ': 'All Services', 'সহযোগিতা': 'Support',
            'সেবা দাতা হিসেবে যোগদান': 'Join as a Service Provider', 'আমাদের যাত্রা': 'Our Journey',
            'আমাদের লক্ষ্য': 'Our Mission', 'আমরা কী করতে চাই?': 'What Do We Want to Do?', 'আমাদের মূল দর্শন': 'Our Core Philosophy',
            'প্রযুক্তি ও AI সহযোগিতা': 'Technology and AI Assistance', 'আমাদের অঙ্গীকার': 'Our Commitment',
            '১. আমাদের সম্পর্কে': '1. About Us', '২. ব্যবহারের শর্তাবলী': '2. Terms of Use', '৩. গোপনীয়তা নীতিমালা': '3. Privacy Policy',
            '৪. রক্তদাতা নীতিমালা': '4. Blood Donor Policy', '৫. জরুরি সেবা নীতিমালা': '5. Emergency Service Policy',
            '৬. তথ্য ও সেবার নীতিমালা': '6. Information and Service Policy', '৭. পোস্ট ও প্রচার নীতিমালা': '7. Posting and Promotion Policy',
            '৮. আচরণবিধি (নিষিদ্ধ কাজসমূহ)': '8. Code of Conduct (Prohibited Activities)', '৯. অভিযোগ ও সহযোগিতা': '9. Complaints and Support',
            '১০. দায়বদ্ধতা ও সীমাবদ্ধতা': '10. Liability and Limitations', '১১. নীতিমালা পরিবর্তন': '11. Policy Changes', '১২. যোগাযোগ': '12. Contact',
            'যেকোনো প্রশ্ন, অভিযোগ, সহযোগিতা বা তথ্য সংশোধনের জন্য আমাদের সাথে যোগাযোগ করতে পারেন:': 'For questions, complaints, support, or information corrections, you can contact us:',
            'Amar Elaka ফেসবুক পেজ': 'Amar Elaka Facebook Page', 'আমি বুঝেছি ও সম্মত আছি': 'I Understand and Agree',
            'BTEB রেজাল্ট সার্চ': 'BTEB Result Search', 'রেজাল্ট পেজ লোড হচ্ছে...': 'Loading result page...', 'PDF ডাউনলোড': 'Download PDF',
            'যোগাযোগ করুন': 'Contact Us', 'যেকোনো প্রয়োজনে বা সাহায্যের জন্য আমাদের সাথে যোগাযোগ করুন:': 'Contact us for any assistance or help:',
            'ইমেইল করুন': 'Email Us', 'ফেসবুক পেজ': 'Facebook Page',
            'আপনার তথ্য আপডেট করুন': 'Update Your Information', 'পাসওয়ার্ড পরিবর্তন': 'Change Password', 'নতুন পাসওয়ার্ড সেট করুন': 'Set a New Password',
            'সমস্যা রিপোর্ট করুন': 'Report a Problem', 'ওয়েবসাইট ফিডব্যাক': 'Website Feedback', 'মতামত ও পরামর্শ দিন': 'Share Feedback and Suggestions',
            'সেবা যোগ করুন': 'Add a Service', 'সেবাদাতা হিসেবে আবেদন করুন': 'Apply as a Service Provider',
            'আপনার পোস্ট প্রমোট করুন': 'Promote Your Post', 'প্রমোশনের ধরন': 'Promotion Type', 'সাধারণ তথ্য': 'General Information',
            'অতিরিক্ত তথ্য': 'Additional Information', 'বাটন ও প্রিভিউ': 'Buttons and Preview',
            'এই ধরনের জন্য অতিরিক্ত তথ্য লাগবে না। পরের ধাপে যান।': 'No additional information is required for this type. Continue to the next step.',
            'প্রথমে প্রমোশনের ধরন বেছে নিন।': 'Choose a promotion type first.', 'বাটনের লেখা (যেমন: অফার দেখুন)': 'Button Label (e.g. View Offer)',
            'কাস্টম বাটনের লেখা দিন': 'Enter a custom button label', 'কাস্টম বাটনের সঠিক লিংক দিন (http/https)': 'Enter a valid custom button URL (http/https)',
            'শুধু JPG/PNG ছবি দিন': 'Only JPG/PNG images are allowed', 'ছবি সর্বোচ্চ ৩MB হতে পারবে': 'Image size must not exceed 3MB',
            'আপনার বিজ্ঞাপনের শিরোনাম': 'Your Ad Title', 'সংক্ষিপ্ত বিবরণ এখানে দেখাবে': 'The short description will appear here',
            'প্রমোশনের ধরন বেছে নিন': 'Choose a promotion type', 'ছবি আপলোড করুন': 'Upload an Image',
            'শিরোনাম ৩-৮০ অক্ষরের হতে হবে': 'Title must be 3–80 characters', 'সংক্ষিপ্ত বিবরণ ৫-১৫০ অক্ষরের হতে হবে': 'Short description must be 5–150 characters',
            'বিস্তারিত বর্ণনা ১০-৬০০ অক্ষরের হতে হবে': 'Detailed description must be 10–600 characters',
            'বিজ্ঞাপন চালাতে প্রিমিয়াম সাবস্ক্রিপশন কিনতে হবে': 'A premium subscription is required to run an advertisement',
            'প্রিমিয়াম সাবস্ক্রিপশন প্রয়োজন': 'Premium subscription required', '২৪ ঘণ্টায় ১টি বিজ্ঞাপন দেওয়া যায়': 'Only one advertisement can be submitted every 24 hours',
            'নোটিশের বিস্তারিত': 'Notice Details', 'আপনার অভিজ্ঞতা আমাদের জানান...': 'Tell us about your experience...',
            'নোটিশ': 'Notices', 'পাঠান': 'Send', 'মেসেজ লিখুন...': 'Type a message...', 'আপনার পুরো নাম': 'Your Full Name',
            'অভিজ্ঞতা, কাজের ধরন, সেবার সময়...': 'Experience, type of work, service hours...', 'ছবি আপলোড করতে ক্লিক করুন': 'Click to upload an image',
            'JPG/PNG, সর্বোচ্চ ৩MB': 'JPG/PNG, up to 3MB', 'পাসওয়ার্ড পরিবর্তন করুন': 'Change Password',
            'ছবি আপলোড করতে ক্লিক করুন': 'Click to upload an image', 'সেবা শেয়ার সফল হয়েছে': 'Service shared successfully',
            'শেয়ার সফল হয়েছে': 'Shared successfully', 'লিংক কপি হয়েছে, বন্ধুদের সাথে শেয়ার করুন!': 'Link copied. Share it with your friends!',
            'শেয়ার করা যায়নি, লিংকটি ম্যানুয়ালি কপি করুন।': 'Could not share. Please copy the link manually.',
            'শেয়ার লিংক কপি হয়েছে': 'Share link copied', 'লিংক কপি করা যায়নি। আবার চেষ্টা করুন।': 'Could not copy the link. Please try again.',
            'শেয়ার করতে প্রথমে লগইন বা রেজিস্ট্রেশন করুন': 'Please log in or register to share',
            'রক্তদাতা খুঁজতে Amar Elaka-এর রক্তদাতা বিভাগটি দেখুন।': 'Visit the Blood Donors section to find donors.',
            'জরুরি যোগাযোগের নম্বর ও সহায়তার জন্য Amar Elaka-এর জরুরি বিভাগটি দেখুন।': 'Visit the Emergency section for emergency contact numbers and assistance.',
            'Amar Elaka-এর সেবা': 'Amar Elaka Services', 'এইমাত্র': 'Just now', 'সব নোটিফিকেশন পড়া হিসেবে চিহ্নিত হয়েছে': 'All notifications marked as read',
            'সব নোটিফিকেশন আগেই পড়া হয়েছে': 'All notifications were already read', 'ব্যবহারকারী': 'User',
            'আপনার অ্যাকাউন্ট তৈরি হয়েছে। এখন সব সেবা ব্যবহার করতে পারবেন।': 'Your account has been created. You can now use all services.',
            'সফলভাবে লগইন করেছেন।': 'You have logged in successfully.', 'ইন্টারনেট ফিরেছে — sync হচ্ছে': 'Internet restored — syncing',
            'অফলাইন — ক্যাশ থেকে দেখছেন': 'Offline — showing cached data', 'অফলাইন মোড — সংযোগ ফিরলে সব আপডেট হবে': 'Offline mode — updates will sync when connection returns',
            'ছবির সাইজ ৫MB এর কম হতে হবে': 'Image size must be less than 5MB', 'ছবি আপলোড ব্যর্থ': 'Image upload failed',
            'প্রথমে লগইন করুন': 'Please log in first', 'কোনো একটিভ সাবস্ক্রিপশন নেই': 'No active subscription',
            'আপনি কি সাবস্ক্রিপশন বাতিলের অনুরোধ পাঠাতে চান?': 'Do you want to submit a subscription cancellation request?',
            'বাতিলের অনুরোধ পাঠানো হয়েছে। অ্যাডমিন অনুমোদনের অপেক্ষা করুন।': 'Cancellation request submitted. Waiting for admin approval.',
            'এই প্যাকেজ আপনার জন্য উপলব্ধ নয়': 'This package is not available to you', 'নাগরিক': 'Citizen',
            'Firebase কনফিগার হয়নি': 'Firebase is not configured', 'এই ইমেইলে অ্যাকাউন্ট নেই': 'No account exists with this email',
            'পাসওয়ার্ড ভুল': 'Incorrect password', 'ইমেইল সঠিক নয়': 'Invalid email address', 'ইমেইল বা পাসওয়ার্ড ভুল': 'Incorrect email or password',
            'অনেকবার চেষ্টা — কিছুক্ষণ পরে': 'Too many attempts — please try again later', 'গুগল লগইন সফল!': 'Google login successful!',
            'লগইন বাতিল': 'Login cancelled', 'পপআপ ব্লক! অনুমতি দিন।': 'Popup blocked! Please allow popups.',
            'এই ইমেইলে অন্য অ্যাকাউন্ট আছে!': 'Another account already exists with this email!', 'গুগল লগইন ব্যর্থ': 'Google login failed',
            'গিটহাব লগইন সফল!': 'GitHub login successful!', 'গিটহাব লগইন ব্যর্থ': 'GitHub login failed',
            'অনুগ্রহ করে শর্তাবলী ও নীতিমালা পড়ে সম্মতি দিন।': 'Please read and agree to the Terms & Policies.',
            'পাসওয়ার্ড মিলছে না': 'Passwords do not match', 'সঠিক মোবাইল নম্বর দিন': 'Enter a valid mobile number',
            'উপজেলা নির্বাচন করুন': 'Select an upazila', 'রেজিস্ট্রেশন সফল!': 'Registration successful!',
            'ইমেইল ইতিমধ্যে নিবন্ধিত': 'This email is already registered', 'পাসওয়ার্ড দুর্বল': 'Password is too weak',
            'অতিথি': 'Guest', 'হোমপেজে যেতে হলে আগে আপনার প্রোফাইল সম্পূর্ণ করুন!': 'Please complete your profile before going to the homepage!',
            'সঠিক নাম দিন': 'Enter a valid name', 'অভিনন্দন! আপনার প্রোফাইল সম্পূর্ণ হয়েছে।': 'Congratulations! Your profile is complete.',
            'মোবাইল, জেলা ও উপজেলা সঠিকভাবে পূরণ করুন!': 'Please enter a valid mobile number, district, and upazila!',
            'প্রোফাইল আপডেট হয়েছে!': 'Profile updated successfully!', 'অনুগ্রহ করে আগে প্রোফাইল সম্পূর্ণ করুন!': 'Please complete your profile first!',
            'সাধারণ': 'General', 'গুরুত্বপূর্ণ': 'Important', 'বিস্তারিত দেওয়া হয়নি।': 'No details provided.',
            'নোটিশটি আর সক্রিয় নেই': 'This notice is no longer active', 'ফেভারিট করতে আগে লগইন করুন': 'Please log in to add favorites',
            'ফেভারিট থেকে সরানো হয়েছে': 'Removed from favorites', 'ফেভারিটে যোগ হয়েছে': 'Added to favorites', 'আপডেট ব্যর্থ': 'Update failed',
            'দোকান': 'Shop', 'পণ্য': 'Product', 'গাড়ি': 'Vehicle', 'সার্ভিস': 'Service', 'অন্যান্য': 'Other',
            'চ্যানেল লিংক': 'Channel Link', 'সাবস্ক্রাইবার সংখ্যা': 'Subscriber Count', 'ক্যাটাগরি': 'Category', 'পেজ লিংক': 'Page Link',
            'ফলোয়ার সংখ্যা': 'Follower Count', 'প্রোফাইল লিংক': 'Profile Link', 'কনটেন্টের ধরন': 'Content Type',
            'চ্যানেল/গ্রুপ লিংক': 'Channel/Group Link', 'মেম্বার সংখ্যা': 'Member Count', 'দোকানের ঠিকানা': 'Shop Address',
            'খোলার সময়': 'Opening Hours', 'ব্যবসার ধরন': 'Business Type', 'মূল্য (৳)': 'Price (৳)', 'ডিসকাউন্ট': 'Discount',
            'পণ্যের ধরন': 'Product Type', 'মডেল': 'Model', 'সাল': 'Year', 'অবস্থা (নতুন/ব্যবহৃত)': 'Condition (New/Used)',
            'সার্ভিসের ধরন': 'Service Type', 'সার্ভিসের সময়': 'Service Hours', 'কল করুন': 'Call', 'ওয়েবসাইট': 'Website',
            'ওয়েবসাইটে যান': 'Visit Website', 'WhatsApp-এ মেসেজ': 'Message on WhatsApp', 'Facebook-এ যান': 'Visit Facebook',
            'YouTube-এ দেখুন': 'Watch on YouTube', 'TikTok-এ দেখুন': 'Watch on TikTok', 'Instagram-এ যান': 'Visit Instagram',
            'Telegram-এ যোগ দিন': 'Join on Telegram', 'কাস্টম বাটন': 'Custom Button', 'দেখুন': 'View',
            'প্রমোশনের ধরন': 'Promotion Type', 'সাধারণ তথ্য': 'General Information', 'অতিরিক্ত তথ্য': 'Additional Information',
            'বাটন ও প্রিভিউ': 'Buttons and Preview', 'নতুন ক্যাটাগরি যোগ হয়েছে': 'New category added', 'নতুন ক্যাটাগরি': 'New Category',
            'নতুন জরুরি নম্বর': 'New Emergency Number', 'নতুন নোটিশ প্রকাশিত': 'New Notice Published', 'নতুন ঘোষণা': 'New Announcement',
            'লগইন নেই': 'Not logged in', 'নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে': 'New password must be at least 6 characters',
            'নতুন পাসওয়ার্ড মিলছে না': 'New passwords do not match', 'পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে!': 'Password changed successfully!',
            'পাসওয়ার্ড পরিবর্তন ব্যর্থ': 'Password change failed', 'পুরনো পাসওয়ার্ড ভুল': 'Current password is incorrect',
            'অনেকবার চেষ্টা করেছেন, কিছুক্ষণ পর চেষ্টা করুন': 'Too many attempts. Please try again later.',
            'আবার লগইন করে চেষ্টা করুন': 'Log in again and try', 'শর্টকাট লগইনের জন্য অনুগ্রহ করে প্রোফাইল সম্পূর্ণ করুন!': 'Please complete your profile to use quick login!',
            'জরুরী': 'Emergency', 'রিফ্রেশ করা যায়নি — আবার চেষ্টা করুন': 'Could not refresh — please try again',
            'রিপোর্ট অপশন শীঘ্রই আসছে': 'Report option coming soon', 'নির্বাচন মুছে ফেলুন': 'Clear Selection',
            'কিছু পাওয়া যায়নি': 'No results found', 'জেলা নির্বাচন করুন': 'Select District', 'জেলার উপজেলা': 'District Upazilas',
            'জেলা খুঁজুন...': 'Search districts...', 'উপজেলা খুঁজুন...': 'Search upazilas...', 'আগে জেলা নির্বাচন করুন': 'Select a district first',
            'একাধিক tab — offline cache কাজ করবে না': 'Multiple tabs — offline cache will not work',
            'এই browser offline সাপোর্ট দেয় না': 'This browser does not support offline mode',
            '৩ মিনিটের অতিথি সময় শেষ। চালিয়ে যেতে লগইন করুন।': 'The 3-minute guest session has ended. Log in to continue.',
            'এখন কোনো প্যাকেজ উপলব্ধ নেই।': 'No packages are currently available.', 'লাইট মোড চালু হয়েছে': 'Light mode enabled',
            'ডার্ক মোড চালু হয়েছে': 'Dark mode enabled', 'সিস্টেম থিম চালু হয়েছে': 'System theme enabled',
            'রেটিং দিতে প্রথমে লগইন করুন': 'Please log in before rating', 'কমপক্ষে ১টি স্টার দিন': 'Please select at least one star',
            'ধন্যবাদ! আপনার রেটিং জমা হয়েছে': 'Thank you! Your rating has been submitted', 'রেটিং আপডেট হয়েছে': 'Rating updated',
            'আপনার আগের রেটিং:': 'Your previous rating:', 'শুধু ছবি ফাইল দিন': 'Please select an image file only',
            'ছবির সাইজ ৩MB এর কম হতে হবে': 'Image size must be less than 3MB', 'সেবার নাম কমপক্ষে ৩ অক্ষর': 'Service name must be at least 3 characters',
            'বিস্তারিত কমপক্ষে ১০ অক্ষর': 'Description must be at least 10 characters',
            'ওয়েবসাইট লিংক http/https দিয়ে শুরু করুন': 'Website URL must start with http/https',
            'Facebook লিংক http/https দিয়ে শুরু করুন': 'Facebook URL must start with http/https',
            'আপনার সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন': 'Enter a valid 11-digit mobile number',
            'সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন': 'Enter a valid 11-digit mobile number',
            'রক্তের গ্রুপ নির্বাচন করুন': 'Select a blood group', 'সঠিক এলাকা লিখুন': 'Enter a valid area',
            'অনুরোধ পাঠানো হয়েছে! অ্যাডমিন যাচাই করে যোগ করবেন।': 'Request submitted! The admin will verify and add it.',
            'অনুরোধ পাঠানো হয়েছে! অ্যাডমিন যাচাই করে রক্তদাতা তালিকায় যোগ করবেন।': 'Request submitted! The admin will verify and add you to the blood donor list.',
            'আপনি আজ ইতিমধ্যে ২টি অনুরোধ পাঠিয়েছেন। আগামীকাল আবার চেষ্টা করুন।': 'You have already submitted 2 requests today. Please try again tomorrow.',
            'অফলাইন — net এলে যাবে': 'Offline — will send when connected', 'পাঠানো হচ্ছে...': 'Sending...',
            'অ্যাডমিন': 'Admin', 'ইউজার': 'User', 'অফলাইন — net ফিরলে auto যাবে': 'Offline — will send automatically when online',
            'অ্যাডমিন অফলাইনে আছেন, শীঘ্রই উত্তর দেবেন।': 'The admin is offline and will reply soon.',
            'ভয়েস কল': 'Voice Call', 'অ্যাডমিন আপনার কলটি গ্রহণ করতে পারেননি। পরে আবার চেষ্টা করুন।': 'The admin could not answer your call. Please try again later.',
            'কলের সময় শেষ হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।': 'The call timed out. Please try again.',
            'কল সংযোগ করা যায়নি। নেটওয়ার্ক পরীক্ষা করে আবার চেষ্টা করুন।': 'Could not connect the call. Check your network and try again.',
            'কলটি শেষ হয়েছে।': 'The call has ended.', 'অ্যাডমিন কল গ্রহণ করেছেন। অডিও সংযোগ স্থাপন হচ্ছে...': 'The admin accepted the call. Connecting audio...',
            'কল সংযোগে সমস্যা হয়েছে।': 'There was a problem connecting the call.', 'কলের অবস্থা পাওয়া যাচ্ছে না।': 'Call status is unavailable.',
            'আপনার একটি কল ইতিমধ্যে চলছে': 'You already have an active call', 'ভয়েস কল করতে প্রথমে লগইন করুন': 'Please log in to make a voice call',
            'আগে আপনার প্রোফাইল সম্পূর্ণ করুন': 'Please complete your profile first', 'ইন্টারনেট সংযোগ নেই': 'No internet connection',
            'এই ব্রাউজারে WebRTC Audio সমর্থিত নয়': 'WebRTC audio is not supported in this browser',
            'যাচাই হচ্ছে': 'Verifying', 'মাইক্রোফোন ব্যবহারের অনুমতি নেওয়া হচ্ছে...': 'Requesting microphone permission...',
            'কথোপকথন চলছে': 'Call in progress', 'নেটওয়ার্ক সংযোগ বিচ্ছিন্ন হয়েছে।': 'Network connection lost.',
            'অ্যাডমিনের কাছে কল পাঠানো হয়েছে, উত্তর দেওয়ার অপেক্ষায় আছেন।': 'Call request sent to the admin. Waiting for an answer.',
            'মাইক্রোফোন ব্যবহারের অনুমতি পাওয়া যায়নি। Browser Settings থেকে অনুমতি দিন।': 'Microphone permission was denied. Allow it in your browser settings.',
            'কল করার অনুমতি নেই। Firebase Security Rules পরীক্ষা করুন।': 'Call permission denied. Check Firebase Security Rules.',
            'কল শুরু করা যায়নি। আবার চেষ্টা করুন।': 'Could not start the call. Please try again.', 'আপনি কলটি শেষ করেছেন।': 'You ended the call.',
            'অনলাইন': 'Online', 'এইমাত্র সক্রিয় ছিলেন': 'Active just now', 'অফলাইন': 'Offline',
            'আবেদন জমা হয়েছে! অ্যাডমিন অনুমোদনের অপেক্ষায়।': 'Application submitted! Waiting for admin approval.',
            'পাঠানো হয়েছে! ধন্যবাদ।': 'Sent! Thank you.', 'রেজাল্ট দেখার পর ব্রাউজার মেনু থেকে Print → Save as PDF চাপুন': 'After viewing the result, select Print → Save as PDF from your browser menu.',
            'কোনো ক্যাটাগরি নেই।': 'No categories available.', 'নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে': 'New password must be at least 6 characters long.',
            'অ্যাডমিন সাপোর্ট': 'Admin Support', 'প্রোফাইল লোড ব্যর্থ:': 'Profile loading failed:', 'জরুরী': 'Emergency',
            'একটি জনকল্যাণমূলক ডিজিটাল উদ্যোগ, যার মূল উদ্দেশ্য হলো প্রযুক্তির মাধ্যমে মানুষের কাছে প্রয়োজনীয় তথ্য, সেবা ও সহযোগিতা সহজলভ্য করে তোলা। আমরা বিশ্বাস করি, সঠিক সময়ে সঠিক তথ্য এবং মানুষের পারস্পরিক সহযোগিতা অনেকের জীবনে ইতিবাচক পরিবর্তন আনতে পারে।': 'A public-welfare digital initiative whose main purpose is to make essential information, services, and support more accessible through technology. We believe that timely information and mutual support can bring positive change to many lives.',
            'মানুষের জরুরি প্রয়োজনে রক্তদাতা খুঁজে পেতে ভোগান্তি এবং প্রয়োজনীয় তথ্য সহজে পাওয়ার সীমাবদ্ধতা থেকেই “Amar Elaka” গড়ে তোলার চিন্তা আসে। বিশেষ করে জরুরি মুহূর্তে রক্তের প্রয়োজন হলে মানুষকে বিভিন্ন জায়গায় যোগাযোগ করতে হয় এবং প্রয়োজনীয় তথ্য খুঁজতে সময় ব্যয় করতে হয়। এই বাস্তবতা থেকে অনুপ্রাণিত হয়ে এমন একটি প্ল্যাটফর্ম গড়ে তোলার উদ্যোগ নেওয়া হয়েছে, যেখানে মানুষের প্রয়োজনীয় তথ্য ও সেবা সহজে খুঁজে পাওয়ার সুযোগ থাকবে।': 'The idea for Amar Elaka grew from the difficulties people face when searching for blood donors during urgent situations and from the limited access to essential information. In emergencies, people often have to contact many places and spend valuable time finding the information they need. Inspired by this reality, we set out to build a platform where people can find useful information and services more easily.',
            'আমাদের লক্ষ্য হলো মানুষের দৈনন্দিন প্রয়োজন ও জরুরি পরিস্থিতিতে কাজে লাগে এমন তথ্য ও সেবা একটি সহজলভ্য ডিজিটাল প্ল্যাটফর্মে একত্রিত করা। রক্তদাতা খুঁজতে সহায়তা, জরুরি যোগাযোগ নম্বর, স্থানীয় সেবাদাতা এবং বিভিন্ন প্রয়োজনীয় সেবার তথ্য মানুষের কাছে পৌঁছে দেওয়ার মাধ্যমে আমরা পারস্পরিক সহযোগিতা ও জনকল্যাণে অবদান রাখতে চাই।': 'Our goal is to bring together information and services that help with everyday needs and emergencies in one accessible digital platform. By helping people find blood donors, emergency contact numbers, local service providers, and other essential services, we aim to encourage mutual support and contribute to public welfare.',
            '“Amar Elaka”-এর মাধ্যমে আমরা এমন একটি সহযোগিতামূলক পরিবেশ গড়ে তুলতে চাই, যেখানে মানুষ প্রয়োজনীয় তথ্য খুঁজে পেতে পারবেন, নিজেদের উপকারী তথ্য অন্যদের সঙ্গে ভাগ করে নিতে পারবেন এবং বিভিন্ন সেবার সঙ্গে সহজে পরিচিত হতে পারবেন। আমাদের পরিকল্পনার মধ্যে রয়েছে দৈনন্দিন যাতায়াতের প্রয়োজনীয় সেবা, যেমন সিএনজি, অটোরিকশা ও ব্যক্তিগত গাড়ির তথ্য যুক্ত করা, যাতে মানুষ সহজে প্রয়োজনীয় পরিবহন খুঁজে পান।': 'Through Amar Elaka, we want to build a collaborative environment where people can find essential information, share useful information with others, and discover different services easily. Our plans include adding everyday transport options such as CNGs, auto-rickshaws, and private cars so people can find suitable transportation more easily.',
            'আমরা মনে করি, সমাজের উন্নয়নে প্রত্যেক মানুষের ছোট ছোট উদ্যোগও গুরুত্বপূর্ণ ভূমিকা রাখতে পারে। মানুষের পাশে দাঁড়ানো, প্রয়োজনের সময় সহযোগিতার হাত বাড়িয়ে দেওয়া এবং প্রযুক্তিকে ইতিবাচক কাজে ব্যবহার করাই আমাদের চিন্তার মূল ভিত্তি। আমরা চাই, “Amar Elaka” মানুষের পারস্পরিক সহযোগিতা ও জনকল্যাণে একটি কার্যকর মাধ্যম হয়ে উঠুক।': 'We believe that small initiatives by individuals can play an important role in social progress. Supporting people, offering help when it is needed, and using technology for positive purposes are the foundations of our vision. We hope Amar Elaka will become a useful channel for mutual support and public welfare.',
            '“Amar Elaka” উদ্যোগের পরিকল্পনা, ধারণা সাজানো, লেখালেখি এবং ডিজিটাল উন্নয়নের বিভিন্ন কাজে': 'For planning the Amar Elaka initiative, organizing ideas, writing content, and various aspects of digital development, assistance is being taken from',
            '-এর সহযোগিতা নেওয়া হচ্ছে। কৃত্রিম বুদ্ধিমত্তাকে সহায়ক মাধ্যম হিসেবে ব্যবহার করে উদ্যোগটির পরিকল্পনা ও উন্নয়নের কাজকে আরও সহজ ও কার্যকর করার চেষ্টা করা হচ্ছে। আমরা বিশ্বাস করি, মানুষের চিন্তা, সৃজনশীলতা এবং আধুনিক প্রযুক্তির যথাযথ সমন্বয় সমাজের কল্যাণে ইতিবাচক ভূমিকা রাখতে পারে।': '. Artificial intelligence is being used as a supporting tool to make the planning and development of this initiative easier and more effective. We believe that combining human ideas, creativity, and modern technology can contribute positively to society.',
            'মানুষের প্রয়োজনকে গুরুত্ব দেওয়া, তথ্যের যথার্থতা ও গোপনীয়তার প্রতি যত্নশীল থাকা, অন্যের অধিকারকে সম্মান করা এবং প্রযুক্তিকে জনকল্যাণে কাজে লাগানোর প্রচেষ্টা অব্যাহত রাখাই “Amar Elaka”-এর অঙ্গীকার। এই পথচলায় মানুষের মতামত, সহযোগিতা এবং সম্মিলিত অংশগ্রহণ আমাদের জন্য অত্যন্ত গুরুত্বপূর্ণ।': 'Our commitment is to prioritize people’s needs, care about information accuracy and privacy, respect the rights of others, and continue using technology for public welfare. Feedback, support, and community participation are very important to us on this journey.',
            'একটি জনকল্যাণমূলক উদ্যোগ। আমাদের মূল লক্ষ্য মানুষের পাশে দাঁড়ানো, সমাজসেবায় অবদান রাখা এবং বিভিন্ন প্রয়োজনীয় সেবা মানুষের কাছে সহজে পৌঁছে দেওয়া। এই প্ল্যাটফর্মের প্রতিষ্ঠাতা': 'is a public-welfare initiative. Our main goal is to support people, contribute to social service, and make essential services easier to access. The founder of this platform is',
            ', চাঁদপুর টেকনিক্যাল স্কুল ও কলেজের একজন শিক্ষার্থী। একজন শিক্ষার্থী হয়েও মানুষের কল্যাণে প্রযুক্তিকে কাজে লাগিয়ে একটি উপকারী প্ল্যাটফর্ম গড়ে তোলার চেষ্টা করছেন তিনি। আমাদের অনুপ্রেরণা হলো বিপদের সময় মানুষের পাশে থাকা এবং রক্তদাতা খুঁজে পেতে সহায়তা করা।': ', a student of Chandpur Technical School and College. While still a student, he is working to use technology to build a helpful platform for people. Our inspiration is to support people in difficult times and help them find blood donors.',
            '"Amar Elaka" ওয়েবসাইটের মূল উদ্দেশ্য হলো স্থানীয় সেবা, জরুরি হেল্পলাইন এবং রক্তদাতাদের তথ্য একই প্ল্যাটফর্মে একত্রিত করা। এটি কোনো বাণিজ্যিক প্রতিষ্ঠান নয়, বরং একটি সমাজসেবামূলক উদ্যোগ। মানুষের সহযোগিতায় এই প্ল্যাটফর্মকে আরও উপকারী করে তোলার আমাদের অঙ্গীকার।': 'The main purpose of the Amar Elaka website is to bring local services, emergency helplines, and blood donor information together on one platform. It is not a commercial organization; it is a social-service initiative. We are committed to making this platform more useful with the support of the community.',
            'ব্যবহারকারীদের সঠিক ও সত্য তথ্য প্রদান করতে হবে। ওয়েবসাইটটি ব্যবহারের সময় অন্যদের প্রতি সম্মান বজায় রাখতে হবে। কোনো অশ্লীল, হিংসাত্মক বা বিভ্রান্তিকর তথ্য বা পোস্ট করা যাবে না। প্ল্যাটফর্মের ক্ষতিসাধন করে এমন কোনো কার্যকলাপ করা থেকে বিরত থাকতে হবে।': 'Users must provide accurate and truthful information and treat others respectfully while using the website. Obscene, violent, or misleading information and posts are not allowed. Users must not engage in activities that could harm the platform.',
            'আপনার ব্যক্তিগত তথ্য (নাম, ফোন নম্বর, প্রোফাইল) আমাদের কাছে অত্যন্ত সুরক্ষিত। আমরা আপনার তথ্য তৃতীয় কোনো পক্ষের কাছে বিক্রি বা বিপণন করি না। শুধুমাত্র সেবা প্রদানের স্বার্থে (যেমন: রক্তদাতা বা জরুরি সেবার সাথে সংযোগ করতে) প্রয়োজনীয় তথ্য ব্যবহার করা হয়।': 'Your personal information (name, phone number, and profile) is treated with care. We do not sell or market your information to third parties. Information is used only when necessary to provide services, such as connecting you with blood donors or emergency services.',
            'রক্তদাতাদের দেওয়া তথ্য শুধুমাত্র রক্তের প্রয়োজনে ব্যবহার করতে হবে। রক্তদাতার অনুমতি ছাড়া তার নম্বর কোনো প্রকার প্রচার বা অপব্যবহার করা সম্পূর্ণ নিষিদ্ধ। রক্তদাতাদেরও সঠিক ও সর্বশেষ তথ্য দেওয়ার জন্য অনুরোধ করা হচ্ছে।': 'Blood donor information must only be used for blood-related needs. Sharing or misusing a donor’s phone number without permission is strictly prohibited. Donors are also requested to provide accurate and up-to-date information.',
            'জরুরি হেল্পলাইনে দেওয়া নম্বরগুলো কেবলমাত্র সত্যিকারের জরুরি প্রয়োজনে ব্যবহার করতে হবে। কোনো প্রকার মিথ্যা কল বা হয়রানি করা আইনত দণ্ডনীয়। জরুরি পরিস্থিতিতে সরাসরি সংশ্লিষ্ট কর্তৃপক্ষের সাথে যোগাযোগ করাই সর্বোত্তম।': 'The numbers listed in the emergency helpline directory must only be used for genuine emergencies. False calls or harassment may be punishable by law. In an emergency, contacting the relevant authorities directly is recommended.',
            'ব্যবহারকারীদের দেওয়া তথ্যের যথার্থতা যাচাই করার সর্বোচ্চ চেষ্টা করা হয়। তবে ভুল তথ্য পাওয়া গেলে তা সংশোধনের জন্য অ্যাডমিনের সাথে যোগাযোগ করতে হবে। অনুমতি ছাড়া অন্য কোনো ব্যক্তি বা প্রতিষ্ঠানের তথ্য প্রকাশ করা যাবে না।': 'We make every effort to verify the accuracy of information submitted by users. If you find incorrect information, contact the admin to request a correction. Information about another person or organization must not be published without permission.',
            'সেবা, দোকান বা পণ্যের প্রচারের জন্য দেওয়া পোস্ট অবশ্যই সত্য এবং আইনসম্মত হতে হবে। কোনো প্রকার ভুয়া অফার বা প্রতারণামূলক বিজ্ঞাপন অনুমোদন করা হবে না। অ্যাডমিন যেকোনো পোস্ট যাচাইয়ের পর তা প্রকাশ বা বাতিল করার অধিকার রাখে।': 'Posts promoting services, shops, or products must be truthful and lawful. Fake offers and deceptive advertisements will not be approved. The admin reserves the right to review and publish or reject any post.',
            'প্ল্যাটফর্মে ভুয়া তথ্য দেওয়া, প্রতারণা করা, কাউকে হয়রানি করা, স্প্যাম করা এবং অন্যের ব্যক্তিগত তথ্য চুরি বা অপব্যবহার করা সম্পূর্ণ নিষিদ্ধ। এমন কাজ প্রমাণিত হলে অ্যাকাউন্টটি ব্লক করা হবে।': 'Providing false information, committing fraud, harassing others, spamming, or stealing or misusing someone else’s personal information is strictly prohibited. Accounts found engaging in such activities may be blocked.',
            "যদি আপনি কোনো ভুল তথ্য, অনুপযুক্ত পোস্ট বা গোপনীয়তা লঙ্ঘনের বিষয় লক্ষ্য করেন, তবে অনুগ্রহ করে আমাদের 'অভিযোগ ও পরামর্শ' সেকশনের মাধ্যমে জানান। আপনার একটি ছোট রিপোর্ট প্ল্যাটফর্মটিকে নিরাপদ রাখতে সাহায্য করবে।": "If you notice incorrect information, an inappropriate post, or a privacy violation, please report it through our 'Complaints and Suggestions' section. Your report can help keep the platform safe.",
            '"Amar Elaka" একটি তথ্য প্রদানকারী প্ল্যাটফর্ম। তৃতীয় পক্ষের (যেমন: ডাক্তার, টেকনিশিয়ান) দেওয়া সেবার মান বা ফলাফলের জন্য প্ল্যাটফর্ম সরাসরি দায়ী নয়। যেকোনো সেবা নেওয়ার আগে নিজ দায়িত্বে যাচাই করে নেওয়ার জন্য অনুরোধ করা হচ্ছে।': 'Amar Elaka is an information platform. The platform is not directly responsible for the quality or results of services provided by third parties, such as doctors or technicians. Users are advised to verify details independently before using any service.',
            'ভবিষ্যতে প্রয়োজন অনুযায়ী এই নীতিমালা সংশোধন বা পরিবর্তন করা হতে পারে। পরিবর্তনগুলো এই পেজেই আপডেট করা হবে। প্ল্যাটফর্মের নিয়মিত ব্যবহারের মানে হলো আপনি নতুন নীতিমালার সাথেও সম্মত আছেন।': 'These policies may be revised or changed as needed in the future. Any changes will be updated on this page. Continued use of the platform means that you agree to the updated policies.',
            'আমাদের ওয়েবসাইটে সেবাগুলো রেনডমলি ভাবে হোম পেজে দেখা যায়। এর মানে আপনি এই মাত্র যে সেবাটি দেখেছেন সেটা একটু পর আবার নাও দেখতে পারেন যদি না আপনি সংরক্ষণ করে রাখেন। বিজ্ঞাপনের সুবিধাটি হলো যত বেশি সম্ভব বিজ্ঞাপন করা পোস্টটি হোমপেজে দেখানো। আপনি প্রতিদিন একটি প্রমোশন পোস্ট করতে পারবেন যার মেয়াদ থাকবে ২৪ ঘন্টা অর্থাৎ একদিন। তাহলে আর দেরি কেন এখনই করুন আপনার প্রমোশন পোস্ট।': 'Services on our website are displayed randomly on the homepage, so a service you just viewed may not appear again unless you save it. Promotion helps your post appear on the homepage more frequently. You can submit one promotional post per day, and each promotion remains active for 24 hours. Create your promotion when you are ready.',
            'যেমন: মো: আরিফুল ইসলাম': 'e.g. Md. Ariful Islam', 'সেবা, হাসপাতাল বা টেকনিশিয়ান খুঁজুন...': 'Search services, hospitals, or technicians...',
            'ক্যাটাগরি খুঁজুন...': 'Search categories...', 'আপনার অভিযোগ বা পরামর্শ লিখুন...': 'Write your complaint or suggestion...',
            'আপনার অভিজ্ঞতা আমাদের জানান...': 'Tell us about your experience...', 'যেমন: পুলিশ হেল্পলাইন': 'e.g. Police Helpline',
            'যেমন: 999': 'e.g. 999', 'যেমন: হাসপাতাল, পুলিশ': 'e.g. Hospital, Police', 'অতিরিক্ত তথ্য...': 'Additional information...',
            'যেমন: শাহবাজপুর বাজার, চাঁদপুর': 'e.g. Shahbazpur Bazar, Chandpur', 'যেমন: রহমান টেলিকম — ঈদ অফার': 'e.g. Rahman Telecom — Eid Offer',
            'যেমন: ইলেকট্রিশিয়ান সার্ভিস': 'e.g. Electrician Service', 'আপনার পুরো নাম': 'Your full name',
            'আপনার বার্তা লিখুন...': 'Write your message...', 'উপজেলা': 'Upazila', 'জেলা': 'District',
            'জেলার উপজেলা': 'Upazilas in this district', 'নির্বাচন মুছে ফেলুন': 'Clear selection', 'কিছু পাওয়া যায়নি': 'No results found',
            'আপনি এখনো কোনো সেবা': 'You have not saved any services yet', 'এই বিজ্ঞাপনে কোনো অ্যাকশন বাটন নেই।': 'This advertisement has no action buttons.',
            'আপনার সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন': 'Enter your correct 11-digit mobile number',
            'আপনি কি সত্যিই লগআউট করতে চান?': 'Do you really want to log out?', 'লগআউট হয়েছে': 'Logged out', 'লগআউট ব্যর্থ': 'Logout failed',
            'আপনার আগের রেটিং:': 'Your previous rating:', 'পুনরায় রেটিং পাঠান': 'Resubmit Rating', 'রেটিং দিতে প্রথমে লগইন করুন': 'Please log in to rate',
            'এখন কোনো প্যাকেজ উপলব্ধ নেই।': 'No packages are currently available.', 'কোনো ক্যাটাগরি নেই।': 'No categories available.',
            'শুধু JPG/PNG ছবি দিন': 'Only JPG/PNG images are allowed', 'ছবি সর্বোচ্চ ৩MB হতে পারবে': 'Image must be 3MB or smaller',
            'আপনার একটি কল ইতিমধ্যে চলছে': 'You already have a call in progress', 'এই ব্রাউজারে WebRTC Audio সমর্থিত নয়': 'WebRTC audio is not supported in this browser',
            'কলের অবস্থা পাওয়া যাচ্ছে না।': 'Call status is unavailable.', 'কলটি শেষ হয়েছে।': 'The call has ended.',
            'অ্যাডমিনের কাছে কল পাঠানো হয়েছে, উত্তর দেওয়ার অপেক্ষায় আছেন।': 'Your call request has been sent to the admin. Waiting for a response.',
            'Firebase কনফিগারেশন নেই!': 'Firebase configuration is missing!', 'কোডের ভেতরে': 'inside the code',
            'এ আপনার Firebase প্রজেক্টের API key বসান।': 'add your Firebase project API key here.',
            'প্রিমিয়াম': 'Premium', 'রক্ত': 'Blood', 'আবহাওয়া': 'Weather', 'রেজাল্ট বের করুন': 'Check Results',
            'এডমিন চ্যাট': 'Admin Chat', 'অভিযোগ ও পরামর্শ': 'Complaints & Suggestions',
            'প্রতিষ্ঠাতা:Akror karmaker': 'Founder: Akror Karmaker', 'ইমেইল:': 'Email:', 'ফেসবুক:': 'Facebook:',
            'অনুরোধ পাঠান': 'Send Request', 'ছবি *': 'Image *', 'আপনার আগের রেটিং: 0/5': 'Your previous rating: 0/5',
            '“Amar Elaka”-এর মাধ্যমে আমরা এমন একটি সহযোগিতামূলক পরিবেশ গড়ে তুলতে চাই, যেখানে মানুষ প্রয়োজনীয় তথ্য খুঁজে পেতে পারবেন, নিজেদের উপকারী তথ্য অন্যদের সঙ্গে ভাগ করে নিতে পারবেন এবং বিভিন্ন সেবার সঙ্গে সহজে পরিচিত হতে পারবেন। আমাদের পরিকল্পনার মধ্যে রয়েছে রক্তদাতা খুঁজতে সহায়তা, জরুরি যোগাযোগের তথ্য, স্থানীয় সেবা ও সেবাদাতাদের পরিচিতি, বিভিন্ন প্রয়োজনীয় তথ্য এবং সামাজিক ও ব্যবসায়িক প্রচারের সুযোগ তৈরি করা। এসব সেবা মানুষের প্রকৃত চাহিদা, যথাযথ অনুমতি এবং বাস্তবসম্মত পরিকল্পনার ভিত্তিতে ধাপে ধাপে উন্নত করার প্রত্যাশা রয়েছে।': 'Through Amar Elaka, we want to create a collaborative environment where people can find essential information, share useful information with others, and discover different services. Our plans include helping people find blood donors, providing emergency contact information, introducing local services and providers, sharing other useful information, and creating opportunities for community and business promotion. We aim to improve these services gradually based on people’s real needs, proper permissions, and practical planning.',
            'আমরা মনে করি, সমাজের উন্নয়নে প্রত্যেক মানুষের ছোট ছোট উদ্যোগও গুরুত্বপূর্ণ ভূমিকা রাখতে পারে। মানুষের পাশে দাঁড়ানো, প্রয়োজনের সময় সহযোগিতার হাত বাড়িয়ে দেওয়া এবং প্রযুক্তিকে ইতিবাচক কাজে ব্যবহার করাই আমাদের চিন্তার মূল ভিত্তি। আমরা চাই, “Amar Elaka” শুধু তথ্য খোঁজার একটি মাধ্যম না হয়ে মানুষের পারস্পরিক সহযোগিতা ও জনকল্যাণের একটি কার্যকর প্ল্যাটফর্ম হিসেবে গড়ে উঠুক।': 'We believe that small initiatives by individuals can play an important role in social progress. Supporting people, offering help when needed, and using technology for positive purposes are the foundations of our vision. We want Amar Elaka to become more than an information-search tool: a practical platform for mutual support and public welfare.',
            '“Amar Elaka” উদ্যোগের পরিকল্পনা, ধারণা সাজানো, লেখালেখি এবং ডিজিটাল উন্নয়নের বিভিন্ন কাজে ': 'For planning the Amar Elaka initiative, organizing ideas, writing content, and various aspects of digital development, assistance is being provided by ',
            '-এর সহযোগিতা নেওয়া হচ্ছে। কৃত্রিম বুদ্ধিমত্তাকে সহায়ক মাধ্যম হিসেবে ব্যবহার করে উদ্যোগটির পরিকল্পনা ও উন্নয়নের কাজকে আরও সহজ ও কার্যকর করার চেষ্টা করা হচ্ছে। আমরা বিশ্বাস করি, মানুষের চিন্তা, সৃজনশীলতা এবং আধুনিক প্রযুক্তির যথাযথ সমন্বয় সমাজের কল্যাণে নতুন সম্ভাবনা তৈরি করতে পারে।': '. Artificial intelligence is being used as a supporting tool to make the planning and development of this initiative easier and more effective. We believe that combining human ideas, creativity, and modern technology can create new opportunities for the good of society.',
            'মানুষের প্রয়োজনকে গুরুত্ব দেওয়া, তথ্যের যথার্থতা ও গোপনীয়তার প্রতি যত্নশীল থাকা, অন্যের অধিকারকে সম্মান করা এবং প্রযুক্তিকে জনকল্যাণে কাজে লাগানোর প্রচেষ্টা অব্যাহত রাখাই “Amar Elaka”-এর অঙ্গীকার। এই পথচলায় মানুষের মতামত, সহযোগিতা এবং সম্মিলিত অংশগ্রহণ আমাদের এগিয়ে যাওয়ার অনুপ্রেরণা।': 'Our commitment is to prioritize people’s needs, protect information accuracy and privacy, respect the rights of others, and continue using technology for public welfare. Feedback, support, and community participation inspire us to keep moving forward.',
            "যদি আপনি কোনো ভুল তথ্য, অনুপযুক্ত পোস্ট বা গোপনীয়তা লঙ্ঘনের বিষয় লক্ষ্য করেন, তবে অনুগ্রহ করে আমাদের 'অভিযোগ ও পরামর্শ' সেকশনের মাধ্যমে জানান। আপনার একটি ছোট রিপোর্ট প্ল্যাটফর্মটিকে নিরাপদ রাখতে সাহায্য করবে।": "If you notice incorrect information, an inappropriate post, or a privacy violation, please let us know through our 'Complaints and Suggestions' section. Even a small report can help keep the platform safe.",
            'সেবাদাতা:': 'Provider:', 'কল': 'Call', 'এডমিন': 'Admin', 'কোনো সংরক্ষিত সেবা নেই': 'No saved services yet',
            'আপনি এখনো কোনো সেবা "আমার পছন্দ" তালিকায় যুক্ত করেননি। সেবার উপরে থাকা সেভ আইকনে ক্লিক করে সেভ করুন।': 'You have not added any services to My Favorites yet. Tap the save icon on a service card to save it.',
            'কোনো রক্তদাতা নিবন্ধিত নেই।': 'No blood donors are registered yet.', 'এখনো কোনো মেসেজ নেই।': 'There are no messages yet.',
            'কোনো নোটিফিকেশন নেই': 'No notifications', 'নতুন আপডেট বা ঘোষণা এলে এখানে দেখা যাবে।': 'New updates and announcements will appear here.',
            'সব পড়া হয়েছে': 'All caught up', 'সকল': 'All'
        };

        Object.assign(STATIC_UI_EN, {
            "ট্রেনের সময়সূচী জমা দিন": "Submit Train Schedule",
            "সঠিক সময়সূচীর তথ্য অ্যাডমিনকে পাঠান": "Send correct schedule info to the admin",
            "লঞ্চের সময়সূচী জমা দিন": "Submit Launch Schedule",
            "নতুন খবর পাঠান": "Send News",
            "আপনার এলাকার খবর অ্যাডমিনের কাছে পাঠান": "Send news from your area to the admin",
            "নোটিশ পাঠান": "Send Notice",
            "অ্যাডমিন যাচাই করে নোটিশ প্রকাশ করবেন": "The admin will verify and publish the notice",
            "ট্রেনের সময়সূচী সংক্রান্ত তথ্য দিন": "Provide Train Schedule Information",
            "লঞ্চের সময়সূচী সংক্রান্ত তথ্য দিন": "Provide Launch Schedule Information",
            "অ্যাডমিন যাচাই করে সময়সূচীতে যুক্ত/সংশোধন করবেন": "The admin will verify and add/correct the schedule",
            "আপনার এলাকার খবর পাঠান": "Send News From Your Area",
            "অ্যাডমিন যাচাই করে খবর প্রকাশ করবেন": "The admin will verify and publish the news",
            "আপনার তথ্য অ্যাডমিন যাচাই করার পর প্রকাশিত হবে।": "Your information will be published after admin verification.",
            "জমা দিন": "Submit",
            "ট্রেনের নাম *": "Train Name *",
            "ট্রেন নম্বর (ঐচ্ছিক)": "Train Number (Optional)",
            "ছাড়ার স্টেশন *": "Departure Station *",
            "ছাড়ার সময় *": "Departure Time *",
            "গন্তব্য স্টেশন *": "Destination Station *",
            "পৌঁছানোর সময় *": "Arrival Time *",
            "সাপ্তাহিক বন্ধের দিন": "Weekly Off Day",
            "নেই": "None",
            "রবিবার": "Sunday",
            "সোমবার": "Monday",
            "মঙ্গলবার": "Tuesday",
            "বুধবার": "Wednesday",
            "বৃহস্পতিবার": "Thursday",
            "শুক্রবার": "Friday",
            "শনিবার": "Saturday",
            "অতিরিক্ত তথ্য/মন্তব্য (ঐচ্ছিক)": "Additional Info / Comments (Optional)",
            "ছাড়ার ঘাট *": "Departure Ghat *",
            "গন্তব্য ঘাট *": "Destination Ghat *",
            "লঞ্চের নাম *": "Launch Name *",
            "লঞ্চ কর্তৃপক্ষের যোগাযোগ নম্বর (ঐচ্ছিক)": "Launch Authority Contact Number (Optional)",
            "অতিরিক্ত তথ্য (ঐচ্ছিক)": "Additional Info (Optional)",
            "খবরের শিরোনাম *": "News Headline *",
            "এলাকা/স্থান (ঐচ্ছিক)": "Area / Place (Optional)",
            "ছবি সংযুক্ত করুন (ঐচ্ছিক)": "Attach a Photo (Optional)",
            "ছবি বাছাই করতে ক্লিক করুন": "Click to choose a photo",
            "সর্বোচ্চ ৩MB": "Max 3MB",
            "নোটিশের শিরোনাম *": "Notice Title *",
            "যেমন: সুন্দরবন এক্সপ্রেস": "e.g. Sundarban Express",
            "যেমন: ৭২৫": "e.g. 725",
            "ছাড়ার স্টেশনের নাম": "Departure station name",
            "গন্তব্য স্টেশনের নাম": "Destination station name",
            "যেমন: সময় পরিবর্তন হয়েছে...": "e.g. The timing has changed...",
            "ছাড়ার ঘাটের নাম": "Departure ghat name",
            "গন্তব্য ঘাটের নাম": "Destination ghat name",
            "লঞ্চের নাম": "Launch name",
            "অতিরিক্ত তথ্য...": "Additional information...",
            "খবরের শিরোনাম লিখুন": "Write the news headline",
            "খবরের বিস্তারিত লিখুন...": "Write the full news...",
            "যেমন: শাহবাজপুর বাজার": "e.g. Shahbazpur Bazar",
            "নোটিশের শিরোনাম লিখুন": "Write the notice title",
            "নোটিশের বিস্তারিত লিখুন...": "Write the notice details...",
            "এলাকার খবর": "Local News",
            "সময়সূচীর তথ্য জমা হয়েছে! অ্যাডমিন যাচাই করে প্রকাশ করবেন।": "Schedule information submitted! The admin will verify and publish it.",
            "খবর জমা হয়েছে! অ্যাডমিন যাচাই করার পর প্রকাশিত হবে।": "News submitted! It will be published after admin verification.",
            "নোটিশ জমা হয়েছে! অ্যাডমিন যাচাই করার পর প্রকাশিত হবে।": "Notice submitted! It will be published after admin verification.",
            "আপনি আজ ইতিমধ্যে ২টি তথ্য জমা দিয়েছেন। আগামীকাল আবার চেষ্টা করুন।": "You have already submitted 2 items today. Please try again tomorrow.",
            "শুধু ছবি ফাইল দিন": "Please choose an image file only",
            "ছবির সাইজ ৩MB এর কম হতে হবে": "Image size must be under 3MB",
            "ছবি আপলোড ব্যর্থ হয়েছে, আবার চেষ্টা করুন": "Image upload failed, please try again",
            "আপনার সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন": "Enter your valid 11-digit mobile number",
            "পাঠানো হচ্ছে...": "Sending...",
            "যাচাই করা হচ্ছে...": "Verifying...",
            "ছবি আপলোড হচ্ছে...": "Uploading photo...",

            // Premium / free badges & labels
            "প্রিমিয়াম": "Premium",
            "ফ্রি": "Free",
            "আমি বুঝেছি ও সম্মত আছি": "I Understand and Agree",
            "বুঝেছি": "Got it",

            // Terms section 13 — Why Premium Subscription
            "১৩. কেন প্রিমিয়াম সাবস্ক্রিপশন আছে?": "13. Why Do We Have a Premium Subscription System?",
            "Amar Elaka একটি স্বাধীনভাবে তৈরি ও পরিচালিত প্ল্যাটফর্ম। এটি কোনো প্রতিষ্ঠান বা সংস্থার আর্থিক সহায়তা ছাড়াই একজন শিক্ষার্থীর নিজ উদ্যোগে গড়ে তোলা হয়েছে।": "Amar Elaka is an independently developed and managed platform, created through a student's own initiative without financial support from any institution or organization.",
            "প্ল্যাটফর্মটিকে সবার জন্য উন্মুক্ত রাখতে যথাসম্ভব ফ্রি ডোমেইন, হোস্টিং ও প্রযুক্তি সেবা ব্যবহার করা হয়। তবে ওয়েবসাইট চালু রাখতে Firebase ডাটাবেস স্টোরেজ, রিড/রাইট, ডাটা ট্রান্সফার, রক্ষণাবেক্ষণ ও অন্যান্য অপারেশনাল খরচ নিয়মিত লাগে।": "To keep the platform open for everyone, free domain, hosting, and technology services are used wherever possible. However, running the website involves ongoing costs such as Firebase database storage, reads and writes, data transfer, maintenance, and other operational expenses.",
            "এই খরচ মেটানো, ওয়েবসাইটের ধারাবাহিক রক্ষণাবেক্ষণ এবং ভবিষ্যতের উন্নয়ন ও নতুন ফিচার যোগ করার জন্য প্রিমিয়াম বিজ্ঞাপন/সাবস্ক্রিপশন সুবিধা চালু করা হয়েছে।": "The premium advertising/subscription feature has been introduced to help cover these costs, support continuous website maintenance, and fund future improvements and new features.",
            "সবার জন্য ভালো খবর:": "Good news for everyone:",
            "বিজ্ঞাপন প্রিমিয়াম ফিচার হলেও সাধারণ ব্যবহারকারীদের জন্য কোনো বাধ্যতামূলক প্রিমিয়াম সাবস্ক্রিপশন নেই। আপনি প্রিমিয়াম না কিনেই Amar Elaka-এর সব নিয়মিত সেবা সম্পূর্ণ বিনামূল্যে ব্যবহার করতে পারবেন।": "Although advertising is a Premium feature, there is no mandatory Premium Subscription for regular users. You can continue using all regular Amar Elaka services completely free without purchasing any Premium Subscription."
        });

        const uiOriginalTextNodes = new WeakMap();
        const uiOriginalAttributes = new WeakMap();
        const UI_DYNAMIC_CONTENT_SKIP = [
            '#profileNameText', '#profilePhone', '#profileEmail', '#profileLocation', '#profileFullAddress',
            '#sidebarUserName', '#sidebarUserEmail', '#svcModalTitle', '#svcModalProvider', '#svcModalLocation', '#svcModalDescription',
            '#promoModalTitle', '#promoModalAdvertiser', '#promoModalLocation', '#promoModalDescription', '#noticeModalTitle', '#noticeModalContent',
            '.chat-message-body', '.firebase-user-content', '.user-generated-content', '[data-user-content="true"]',
            '.donor-name', '.donor-location', '.service-title', '.service-description', '.service-provider', '.service-location',
            '.notice-title', '.notice-description', '.notice-body', '.dynamic-user-value'
        ].join(',');

        function isInsideDynamicUserContent(node) {
            const el = node && (node.nodeType === 1 ? node : node.parentElement);
            if (!el || !el.closest) return false;
            if (el.closest('[data-i18n]')) return true;
            return !!el.closest(UI_DYNAMIC_CONTENT_SKIP);
        }

        function translateStaticUiText(root = document) {
            if (!root || currentLang !== 'en') {
                if (root && currentLang === 'bn') restoreStaticUiText(root);
                return;
            }
            const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
                acceptNode(node) {
                    if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
                    if (isInsideDynamicUserContent(node)) return NodeFilter.FILTER_REJECT;
                    const parent = node.parentElement;
                    if (!parent || /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/i.test(parent.tagName)) return NodeFilter.FILTER_REJECT;
                    if (parent.isContentEditable) return NodeFilter.FILTER_REJECT;
                    return NodeFilter.FILTER_ACCEPT;
                }
            });
            const nodes = [];
            while (walker.nextNode()) nodes.push(walker.currentNode);
            nodes.forEach(node => {
                if (!uiOriginalTextNodes.has(node)) uiOriginalTextNodes.set(node, node.nodeValue);
                const original = uiOriginalTextNodes.get(node);
                const key = original.trim();
                const translated = STATIC_UI_EN[key];
                if (translated) {
                    const leading = original.match(/^\s*/)?.[0] || '';
                    const trailing = original.match(/\s*$/)?.[0] || '';
                    const nextValue = leading + translated + trailing;
                    if (node.nodeValue !== nextValue) node.nodeValue = nextValue;
                }
            });
            // Translate only fixed interface attributes; never rewrite user-entered values.
            root.querySelectorAll?.('input[placeholder],textarea[placeholder],button[title],[title],[aria-label]').forEach(el => {
                if (isInsideDynamicUserContent(el)) return;
                ['placeholder', 'title', 'aria-label'].forEach(attr => {
                    if (!el.hasAttribute(attr)) return;
                    let saved = uiOriginalAttributes.get(el);
                    if (!saved) { saved = {}; uiOriginalAttributes.set(el, saved); }
                    if (!(attr in saved)) saved[attr] = el.getAttribute(attr);
                    const original = saved[attr];
                    if (currentLang === 'en' && STATIC_UI_EN[original?.trim()]) el.setAttribute(attr, STATIC_UI_EN[original.trim()]);
                    else if (currentLang === 'bn' && el.getAttribute(attr) !== original) el.setAttribute(attr, original);
                });
            });
        }

        function restoreStaticUiText(root = document) {
            const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
            const nodes = [];
            while (walker.nextNode()) nodes.push(walker.currentNode);
            nodes.forEach(node => {
                if (uiOriginalTextNodes.has(node)) {
                    const original = uiOriginalTextNodes.get(node);
                    if (node.nodeValue !== original) node.nodeValue = original;
                }
            });
            root.querySelectorAll?.('[placeholder],[title],[aria-label]').forEach(el => {
                const saved = uiOriginalAttributes.get(el);
                if (saved) Object.entries(saved).forEach(([attr, value]) => el.setAttribute(attr, value));
            });
        }

        let uiTranslationObserver = null;
        function startUiTranslationObserver() {
            if (uiTranslationObserver || !document.body || !window.MutationObserver) return;
            uiTranslationObserver = new MutationObserver(records => {
                if (currentLang !== 'en') return;
                records.forEach(record => {
                    record.addedNodes?.forEach(node => {
                        if (node.nodeType === Node.ELEMENT_NODE) translateStaticUiText(node);
                        else if (node.nodeType === Node.TEXT_NODE && !isInsideDynamicUserContent(node)) {
                            const key = (node.nodeValue || '').trim();
                            if (STATIC_UI_EN[key]) {
                                if (!uiOriginalTextNodes.has(node)) uiOriginalTextNodes.set(node, node.nodeValue);
                                node.nodeValue = node.nodeValue.replace(key, STATIC_UI_EN[key]);
                            }
                        }
                    });
                });
            });
            uiTranslationObserver.observe(document.body, { childList: true, subtree: true });
        }

        function translateUiMessage(message) {
            if (currentLang !== 'en' || typeof message !== 'string') return message;
            const trimmed = message.trim();
            if (STATIC_UI_EN[trimmed]) return message.replace(trimmed, STATIC_UI_EN[trimmed]);
            return message;
        }

        // ========== BRAND NAME (never translated to "My Area") ==========
        const BRAND_NAME_BN = 'Amar Elaka';
        const BRAND_NAME_EN = 'Amar Elaka';
        const BRAND_TITLE_BN = 'Amar Elaka - সকল সেবা এখন হাতের মুঠোয়';
        const BRAND_TITLE_EN = 'Amar Elaka - All Services at Your Fingertips';
        function applyBrandName() {
            const en = currentLang === 'en';
            document.querySelectorAll('[data-brand="text"]').forEach(el => {
                const v = en ? BRAND_NAME_EN : BRAND_NAME_BN;
                if (el.textContent !== v) el.textContent = v;
            });
            document.querySelectorAll('[data-brand="split"]').forEach(el => {
                el.innerHTML = en
                    ? '<span class="brand-text-1">Amar</span><span class="brand-text-2"> Elaka</span>'
                    : '<span class="brand-text-1">Amar</span><span class="brand-text-2"> Elaka</span>';
            });
            const title = en ? BRAND_TITLE_EN : BRAND_TITLE_BN;
            document.title = title;
            ['meta[property="og:title"]', 'meta[property="twitter:title"]'].forEach(sel => {
                const m = document.querySelector(sel); if (m) m.setAttribute('content', title);
            });
        }

        function applyLanguage() {
            document.documentElement.lang = currentLang === 'en' ? 'en' : 'bn';
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (key && t(key)) el.textContent = t(key);
            });
            document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
                const key = el.getAttribute('data-i18n-placeholder');
                if (key && t(key)) el.setAttribute('placeholder', t(key));
            });
            // Bottom nav labels
            const navMap = {
                'bnav-services': 'nav.home',
                'bnav-emergency': 'nav.emergency',
                'bnav-blood': 'nav.blood',
                'bnav-profile': 'nav.profile',
                'bnav-news': 'nav.news'
            };
            Object.entries(navMap).forEach(([id, key]) => {
                const btn = document.getElementById(id);
                if (!btn) return;
                const span = btn.querySelector('span:last-child') || btn.querySelector('span');
                // structure varies; update text nodes carefully
                const labels = btn.querySelectorAll('span');
                labels.forEach(s => {
                    if (s.classList.contains('admin-fab-label')) return;
                    if (s.textContent && s.textContent.trim().length < 20) s.textContent = t(key);
                });
            });
            const fabLabel = document.querySelector('.admin-fab-label');
            if (fabLabel) fabLabel.textContent = t('nav.support');
            // Sidebar key items
            document.querySelectorAll('.sidebar-item span').forEach(span => {
                const txt = span.textContent.trim();
                const map = {
                    'সেটিংস': 'sidebar.settings', 'Settings': 'sidebar.settings',
                    'আমাদের সম্বন্ধে': 'sidebar.about', 'About Us': 'sidebar.about',
                    'শর্তাবলী ও নীতিমালা': 'sidebar.terms', 'Terms & Policy': 'sidebar.terms',
                    'অ্যাপটি শেয়ার করুন': 'sidebar.share', 'Share App': 'sidebar.share',
                    'রেটিং দিন': 'sidebar.rate', 'Rate Us': 'sidebar.rate',
                    'লগ আউট': 'sidebar.logout', 'Log Out': 'sidebar.logout',
                    'আমার পছন্দ': 'sidebar.favorites', 'My Favorites': 'sidebar.favorites',
                    'মতামত দিন': 'sidebar.feedback', 'Feedback': 'sidebar.feedback',
                    'যোগাযোগ': 'sidebar.contact', 'Contact': 'sidebar.contact',
                    'প্রিমিয়াম': 'sidebar.premium', 'Premium': 'sidebar.premium'
                };
                if (map[txt]) span.textContent = t(map[txt]);
            });
            // Title attributes
            document.querySelectorAll('[data-i18n-title]').forEach(el => {
                const key = el.getAttribute('data-i18n-title');
                if (key && t(key)) el.setAttribute('title', t(key));
            });
            // Common static labels that use known keys when data-i18n is present are already handled
            // Service modal fixed labels
            const svcProvLabel = document.querySelector('#serviceDetailModal .uppercase.tracking-wider.font-bold');
            if (svcProvLabel && (svcProvLabel.textContent.includes('সেবাদানকারী') || svcProvLabel.textContent.includes('Provider'))) {
                svcProvLabel.textContent = t('common.provider');
            }
            const svcDescH = document.querySelector('#serviceDetailModal h4');
            if (svcDescH && (svcDescH.textContent.includes('বিস্তারিত') || svcDescH.textContent.includes('Details'))) {
                svcDescH.textContent = t('common.details');
            }
            const callBtn = document.querySelector('#svcModalCall');
            if (callBtn) {
                const icon = callBtn.querySelector('i');
                callBtn.innerHTML = '';
                if (icon) callBtn.appendChild(icon);
                callBtn.appendChild(document.createTextNode(' ' + t('common.call')));
            }
            translateStaticUiText(document);
            startUiTranslationObserver();
            applyBrandName();
            updateLangButtonsUI();
            refreshIcons();
        }
        window.setLanguage = (lang) => {
            if (!['bn', 'en'].includes(lang)) return;
            currentLang = lang;
            try { localStorage.setItem('amar-elaka-lang', lang); } catch (e) {}
            applyLanguage();
            showToast(lang === 'bn' ? t('toast.langBn') : t('toast.langEn'), 'languages', 'text-violet-400');
        };
        // apply saved language early
        applyLanguage();

        // ========== RATING SYSTEM ==========
        let selectedRating = 0;
        let existingUserRating = null; // { stars, comment, updatedAt }
        let ratingEditMode = false;

        function paintStars(containerSelector, value, interactive) {
            const root = typeof containerSelector === 'string' ? document.querySelector(containerSelector) : containerSelector;
            if (!root) return;
            const stars = root.querySelectorAll('.rating-star, [data-star]');
            stars.forEach(btn => {
                const n = parseInt(btn.getAttribute('data-star'), 10);
                const filled = n <= value;
                btn.innerHTML = filled ? '<svg class="ic ic-fill" aria-hidden="true"><use href="#i-star"/></svg>' : '<svg class="ic" aria-hidden="true"><use href="#i-star"/></svg>';
                btn.classList.toggle('text-amber-400', filled);
                btn.classList.toggle('text-slate-500', !filled);
            });
        }

        function bindStarClicks() {
            document.querySelectorAll('#ratingStars .rating-star').forEach(btn => {
                btn.onclick = () => {
                    selectedRating = parseInt(btn.getAttribute('data-star'), 10);
                    paintStars('#ratingStars', selectedRating, true);
                };
            });
        }

        window.openRatingModal = async () => {
            if (isForcedProfileMode) return;
            if (!currentUser) return showToast(t('rating.loginRequired'), 'circle-x', 'text-rose-400');
            selectedRating = 0;
            ratingEditMode = false;
            document.getElementById('ratingComment').value = '';
            document.getElementById('ratingFormView').classList.remove('hidden');
            document.getElementById('ratingExistingView').classList.add('hidden');
            paintStars('#ratingStars', 0, true);
            bindStarClicks();
            // Load existing rating
            existingUserRating = null;
            if (firebaseReady) {
                try {
                    const snap = await getDoc(doc(db, 'appRatings', currentUser.uid));
                    if (snap.exists()) {
                        existingUserRating = snap.data();
                        showExistingRatingView();
                    }
                } catch (e) { console.warn('Load rating failed', e); }
            }
            const m = document.getElementById('ratingModal');
            m.classList.remove('hidden'); m.classList.add('flex');
            document.body.classList.add('overflow-hidden');
            const btn = document.getElementById('ratingSubmitBtn');
            if (btn) {
                btn.innerHTML = `<i data-lucide="send" class="w-4 h-4"></i><span>${existingUserRating ? t('rating.resubmit') : t('rating.submit')}</span>`;
            }
            refreshIcons();
        };

        function showExistingRatingView() {
            if (!existingUserRating) return;
            document.getElementById('ratingFormView').classList.add('hidden');
            document.getElementById('ratingExistingView').classList.remove('hidden');
            const stars = existingUserRating.stars || 0;
            const disp = document.getElementById('existingStarsDisplay');
            if (disp) {
                disp.innerHTML = [1,2,3,4,5].map(n =>
                    `<span class="text-2xl ${n <= stars ? 'text-amber-400' : 'text-slate-600'}">${n <= stars ? '<svg class="ic ic-fill" aria-hidden="true"><use href="#i-star"/></svg>' : '<svg class="ic" aria-hidden="true"><use href="#i-star"/></svg>'}</span>`
                ).join('');
            }
            const txt = document.getElementById('existingRatingText');
            if (txt) txt.textContent = (currentLang === 'en' ? 'Your previous rating: ' : 'আপনার আগের রেটিং: ') + stars + '/5';
            const box = document.getElementById('existingCommentBox');
            if (box) {
                if (existingUserRating.comment) {
                    box.textContent = existingUserRating.comment;
                    box.classList.remove('hidden');
                } else box.classList.add('hidden');
            }
        }

        window.enableRatingEdit = () => {
            ratingEditMode = true;
            selectedRating = existingUserRating?.stars || 0;
            document.getElementById('ratingExistingView').classList.add('hidden');
            document.getElementById('ratingFormView').classList.remove('hidden');
            document.getElementById('ratingComment').value = existingUserRating?.comment || '';
            paintStars('#ratingStars', selectedRating, true);
            bindStarClicks();
            const btn = document.getElementById('ratingSubmitBtn');
            if (btn) btn.innerHTML = `<i data-lucide="send" class="w-4 h-4"></i><span>${t('rating.resubmit')}</span>`;
            refreshIcons();
        };

        window.closeRatingModal = () => {
            const m = document.getElementById('ratingModal');
            if (m) { m.classList.add('hidden'); m.classList.remove('flex'); }
            document.body.classList.remove('overflow-hidden');
        };

        window.submitRating = async () => {
            if (!currentUser) return showToast(t('rating.loginRequired'), 'circle-x', 'text-rose-400');
            if (!selectedRating || selectedRating < 1) return showToast(t('rating.selectStar'), 'star', 'text-amber-400');
            if (!firebaseReady) return showToast('Firebase not ready', 'triangle-alert', 'text-rose-400');
            const comment = (document.getElementById('ratingComment')?.value || '').trim();
            const btn = document.getElementById('ratingSubmitBtn');
            if (btn) { btn.disabled = true; btn.innerHTML = '<i data-lucide="loader-circle" class="w-4 h-4 animate-spin"></i>'; refreshIcons(); }
            try {
                const isUpdate = !!existingUserRating;
                await setDoc(doc(db, 'appRatings', currentUser.uid), {
                    uid: currentUser.uid,
                    userName: userProfile?.fullName || currentUser.displayName || '',
                    userEmail: userProfile?.email || currentUser.email || '',
                    userPhone: userProfile?.phone || '',
                    stars: selectedRating,
                    comment: comment,
                    updatedAt: serverTimestamp(),
                    createdAt: existingUserRating?.createdAt || serverTimestamp()
                }, { merge: true });
                existingUserRating = { stars: selectedRating, comment, updatedAt: new Date() };
                showToast(isUpdate ? t('rating.updated') : t('rating.thanks'), 'star', 'text-amber-400');
                showExistingRatingView();
            } catch (err) {
                showToast((err.code || err.message || 'Failed'), 'circle-x', 'text-rose-400');
            } finally {
                if (btn) {
                    btn.disabled = false;
                    btn.innerHTML = `<i data-lucide="send" class="w-4 h-4"></i><span>${t('rating.resubmit')}</span>`;
                    refreshIcons();
                }
            }
        };

        // close rating modal on backdrop / escape list
        document.getElementById('ratingModal')?.addEventListener('click', (e) => {
            if (e.target.id === 'ratingModal') closeRatingModal();
        });

        // ========== BODY SCROLL LOCK (sidebar / drawers) ==========
        function lockBodyScroll() {
            _scrollLockY = window.pageYOffset || document.documentElement.scrollTop || 0;
            document.body.style.position = 'fixed';
            document.body.style.top = `-${_scrollLockY}px`;
            document.body.style.left = '0';
            document.body.style.right = '0';
            document.body.style.width = '100%';
            document.body.classList.add('overflow-hidden');
        }
        function unlockBodyScroll() {
            document.body.classList.remove('overflow-hidden');
            document.body.style.position = '';
            document.body.style.top = '';
            document.body.style.left = '';
            document.body.style.right = '';
            document.body.style.width = '';
            window.scrollTo(0, _scrollLockY || 0);
            _scrollLockY = 0;
        }

        // ========== SIDEBAR ==========
        window.openSidebar = () => {
            if (isForcedProfileMode) return;
            if (!currentUser) { showAuthScreen(); switchAuthTab('login'); return; }
            const b = document.getElementById('sidebarBackdrop');
            const d = document.getElementById('sidebarDrawer');
            b.classList.remove('hidden'); void b.offsetWidth;
            b.classList.remove('opacity-0'); b.classList.add('opacity-100');
            d.classList.remove('-translate-x-full'); d.classList.add('translate-x-0');
            lockBodyScroll();
        };
        window.closeSidebar = () => {
            const b = document.getElementById('sidebarBackdrop');
            const d = document.getElementById('sidebarDrawer');
            b.classList.remove('opacity-100'); b.classList.add('opacity-0');
            d.classList.remove('translate-x-0'); d.classList.add('-translate-x-full');
            unlockBodyScroll();
            setTimeout(() => { if (b.classList.contains('opacity-0')) b.classList.add('hidden'); }, 320);
        };
        window.sidebarNav = (action) => {
            if (!currentUser && !['news', 'launch', 'train'].includes(action)) { showAuthScreen(); switchAuthTab('login'); return; }
            closeSidebar();
            setTimeout(() => {
                if (action === 'subscription' && !isPremiumSystemLive()) {
                    showToast('প্রিমিয়াম সাবস্ক্রিপশন বর্তমানে উপলব্ধ নয়', 'crown', 'text-slate-400');
                    return;
                }
                if (action === 'provider') openProviderModal();
                else if (action === 'feedback') openFeedbackModal();
                else if (action === 'about') openAboutModal();
                else if (action === 'terms') openTermsModal();
                else if (action === 'settings') switchTab('settings');
                else if (action === 'contact') openContactModal();
                else if (action === 'chat') window.openAdminChatDirect();
                else if (action === 'result') openResultModal();
                else switchTab(action);
            }, 200);
        };
        window.sidebarLogout = () => { closeSidebar(); setTimeout(() => logoutUser(), 200); };
        document.getElementById('sidebarBackdrop')?.addEventListener('click', closeSidebar);

        // ========== SHARE / RATE ==========
        window.shareApp = () => window.aeShareApp();

        // ========== PROTECTED SECTION / SERVICE SHARING ==========
        async function copyShareUrl(url) {
            try {
                if (navigator.clipboard && window.isSecureContext) {
                    await navigator.clipboard.writeText(url);
                } else {
                    const field = document.createElement('textarea');
                    field.value = url; field.setAttribute('readonly', '');
                    field.style.position = 'fixed'; field.style.opacity = '0';
                    document.body.appendChild(field); field.select();
                    const ok = document.execCommand('copy'); field.remove();
                    if (!ok) throw new Error('Clipboard copy failed');
                }
                showToast('শেয়ার লিংক কপি হয়েছে', 'copy', 'text-violet-400');
                return true;
            } catch (err) {
                console.warn('Copy share URL failed:', err);
                showToast('লিংক কপি করা যায়নি। আবার চেষ্টা করুন।', 'alert-circle', 'text-rose-400');
                return false;
            }
        }

        window.shareProtectedSection = async (section) => {
            if (!['blood', 'emergency'].includes(section)) return;
            if (!currentUser) {
                showToast('শেয়ার করতে প্রথমে লগইন বা রেজিস্ট্রেশন করুন', 'lock', 'text-amber-400');
                showAuthScreen();
                return;
            }
            const url = new URL(window.location.href);
            url.pathname = '/' + section; url.search = ''; url.hash = '';
            const title = section === 'blood' ? 'Amar Elaka — রক্তদাতা সন্ধান' : 'Amar Elaka — জরুরি হেল্পলাইন';
            const text = section === 'blood'
                ? 'রক্তদাতা খুঁজতে Amar Elaka-এর রক্তদাতা বিভাগটি দেখুন।'
                : 'জরুরি যোগাযোগের নম্বর ও সহায়তার জন্য Amar Elaka-এর জরুরি বিভাগটি দেখুন।';
            if (navigator.share) {
                try {
                    await navigator.share({ title, text, url: url.toString() });
                    showToast('শেয়ার সফল হয়েছে', 'check-circle', 'text-violet-400');
                } catch (err) {
                    if (err?.name !== 'AbortError') await copyShareUrl(url.toString());
                }
            } else await copyShareUrl(url.toString());
        };

        window.shareService = async (serviceId) => {
            if (!currentUser) { showAuthScreen(); switchAuthTab('login'); return; }
            const url = new URL(window.location.href);
            url.searchParams.set('service', serviceId);
            const service = servicesCache.find(x => x.id === serviceId) || favoritesCache.find(x => x.id === serviceId) || (allServicesFullCache || []).find(x => x.id === serviceId);
            const title = service?.title || 'Amar Elaka-এর সেবা';
            const payload = { title, text: `${title} — Amar Elaka`, url: url.toString() };
            if (navigator.share) {
                try { await navigator.share(payload); showToast('সেবা শেয়ার সফল হয়েছে', 'check-circle', 'text-violet-400'); }
                catch (err) { if (err?.name !== 'AbortError') await copyShareUrl(url.toString()); }
            } else await copyShareUrl(url.toString());
        };

        window.shareCurrentService = () => {
            if (activeServiceId) shareService(activeServiceId);
        };

        // Shared section links open the requested public section on page load.
        function openSharedSectionFromHash() {
            const section = String(window.location.hash || '').replace('#', '') || location.pathname.slice(1);
            if (['blood', 'emergency'].includes(section)) switchTab(section);
        }
        window.addEventListener('hashchange', openSharedSectionFromHash);

        window.rateApp = () => {
            closeSidebar();
            openRatingModal();
        };

        // ========== SETTINGS & CONTACT ==========


        window.openContactModal = () => { if (isForcedProfileMode) return; document.getElementById('contactModal').classList.remove('hidden'); document.getElementById('contactModal').classList.add('flex'); document.body.classList.add('overflow-hidden'); refreshIcons(); };
        window.closeContactModal = () => { document.getElementById('contactModal').classList.add('hidden'); document.getElementById('contactModal').classList.remove('flex'); document.body.classList.remove('overflow-hidden'); };

        // ========== NOTIF = পূর্ণ পেজ (মোডাল/পপআপ নয়) ==========
        window.openNotifPanel = () => {
            if (isForcedProfileMode) return;
            if (!currentUser) { showAuthScreen(); switchAuthTab('login'); return; }
            // চ্যাট থ্রেডে থাকলে নোটিফ খুলবে না
            if (document.body.classList.contains('chat-thread')) return;
            const store = getNotifStore();
            let changed = false;
            store.forEach(n => { if (!n.read) { n.read = true; changed = true; } });
            if (changed) saveNotifStore(store);
            renderNotifications();
            updateNotifBadge();
            const b = document.getElementById('notifBackdrop');
            const p = document.getElementById('notifPanel');
            if (b) { b.classList.add('hidden'); b.classList.remove('opacity-100'); b.classList.add('opacity-0'); }
            if (p) {
                p.classList.remove('translate-x-full');
                p.classList.add('translate-x-0');
            }
            document.body.classList.add('notif-page-open');
            document.querySelectorAll('.bottom-nav-btn').forEach(el => el.classList.remove('active'));
            document.getElementById('bnav-notif')?.classList.add('active');
        };
        window.closeNotifPanel = () => {
            const b = document.getElementById('notifBackdrop');
            const p = document.getElementById('notifPanel');
            if (b) {
                b.classList.add('hidden');
                b.classList.remove('opacity-100');
                b.classList.add('opacity-0');
                b.style.bottom = '';
            }
            if (p) {
                p.classList.remove('translate-x-0');
                p.classList.add('translate-x-full');
            }
            document.body.classList.remove('notif-page-open');
            document.getElementById('bnav-notif')?.classList.remove('active');
            // আগের ট্যাব হাইলাইট ফিরিয়ে আনা
            try {
                const tab = currentTab || 'services';
                const bnav = document.getElementById('bnav-' + tab);
                if (bnav) bnav.classList.add('active');
            } catch (e) {}
        };
        window.deleteNotification = (id, ev) => {
            if (ev) { ev.preventDefault(); ev.stopPropagation(); }
            const list = getNotifStore().filter(n => n.id !== id);
            saveNotifStore(list);
            renderNotifications();
            updateNotifBadge();
            showToast('নোটিফিকেশন মুছে ফেলা হয়েছে', 'trash-2', 'text-rose-400');
        };
        window.toggleNotifMenu = (id, ev) => {
            if (ev) { ev.preventDefault(); ev.stopPropagation(); }
            document.querySelectorAll('.notif-menu-pop').forEach(el => {
                if (el.dataset.nid !== id) el.classList.add('hidden');
            });
            const pop = document.querySelector(`.notif-menu-pop[data-nid="${id}"]`);
            if (pop) pop.classList.toggle('hidden');
        };
        document.addEventListener('click', () => {
            document.querySelectorAll('.notif-menu-pop').forEach(el => el.classList.add('hidden'));
        });

        const NOTIF_STORE_PREFIX = 'amar-notif-store-';
        const NOTIF_MAX = 100;
        function getNotifStore() { 
            if (!currentUser) return [];
            return lsGetJSON(NOTIF_STORE_PREFIX + currentUid(), []); 
        }
        function saveNotifStore(list) { 
            if (!currentUser) return;
            lsSetJSON(NOTIF_STORE_PREFIX + currentUid(), list.slice(0, NOTIF_MAX)); 
        }
        function addNotification(notif) {
            if (!notif || !notif.id || !currentUser) return;
            let list = getNotifStore();
            if (list.find(n => n.id === notif.id)) return;
            // Chat notifications: keep only the latest one at the top (no spam)
            if ((notif.type || '') === 'chat' || (notif.clickAction || '') === 'chat') {
                // প্রতি চ্যাটের জন্য শুধু সর্বশেষ নোটিফিকেশন (অ্যাডমিন = 'chat', DM = 'chat:<uid>')
                const ca = notif.clickAction || 'chat';
                list = list.filter(n => (n.clickAction || '') !== ca);
            }
            list.unshift({
                id: notif.id,
                type: notif.type || 'info',
                title: notif.title || 'নোটিফিকেশন',
                body: notif.body || '',
                icon: notif.icon || 'bell',
                image: notif.image || '',
                clickAction: notif.clickAction || 'home',
                read: false,
                time: new Date().toISOString()
            });
            saveNotifStore(list);
            renderNotifications();
            updateNotifBadge();
            try {
                if (notif.type === 'chat') playAppSound('message');
                else if (notif.type === 'login') playAppSound('login');
                else playAppSound('notify');
            } catch (e) {}
        }

        function handleNotificationClick(id) {
            const list = getNotifStore();
            const item = list.find(n => n.id === id);
            if (item && !item.read) {
                item.read = true;
                saveNotifStore(list);
                renderNotifications();
                updateNotifBadge();
            }
            let action = (item && item.clickAction) || 'home';
            // নোটিশের নোটিফিকেশন (পুরোনোগুলোসহ): নির্দিষ্ট নোটিশের মডাল খুলবে
            if (item && item.type === 'notice' && String(item.id || '').startsWith('ntc-') && (action === 'home' || action === 'notice')) {
                action = 'notice:' + String(item.id).slice(4);
            }
            navigateFromNotification(action);
            closeNotifPanel();
        }
        window.handleNotificationClick = handleNotificationClick;

        // হোমপেজে গিয়ে নির্দিষ্ট নোটিশের মডাল খোলা (নোটিশ লোড না হওয়া পর্যন্ত অল্প অপেক্ষা করে)
        function openNoticeFromNotification(noticeId) {
            try { switchTab('services'); } catch (e) { console.warn(e); }
            let tries = 0;
            const tick = () => {
                const ready = notices.some(n => n.id === noticeId && isNoticeVisible(n));
                if (ready || tries >= 20) {
                    if (typeof window.openNoticeModal === 'function') window.openNoticeModal(noticeId);
                    return;
                }
                tries++;
                setTimeout(tick, 250);
            };
            setTimeout(tick, 150);
        }

        function navigateFromNotification(action) {
            if (typeof action === 'string' && action.startsWith('chat:')) { window.mesesuOpenFromPush(action.slice(5)); return; }
            if (typeof action === 'string' && action.startsWith('notice:')) { openNoticeFromNotification(action.slice(7)); return; }
            const map = {
                'subscription': 'subscription',
                'chat': 'chat',
                'home': 'services',
                'services': 'services',
                'notice': 'services',
                'profile': 'profile'
            };
            const tab = map[action] || 'services';
            try { switchTab(tab); } catch (e) { console.warn(e); }
        }
        function getUnreadNotifCount() { return getNotifStore().filter(n => !n.read).length; }
        function updateNotifBadge() {
            const badge = document.getElementById('notifBadge');
            if (!badge) return;
            const count = getUnreadNotifCount();
            if (count > 0) { badge.textContent = count > 9 ? '9+' : String(count); badge.classList.remove('hidden'); badge.classList.add('flex'); }
            else { badge.classList.add('hidden'); badge.classList.remove('flex'); }
        }
        function formatNotifTime(iso) {
            const t = new Date(iso).getTime();
            if (!Number.isFinite(t)) return '';
            const diff = Date.now() - t;
            const mins = Math.floor(diff / 60000);
            if (mins < 1) return 'এইমাত্র';
            if (mins < 60) return `${mins} মিনিট আগে`;
            const hrs = Math.floor(mins / 60);
            if (hrs < 24) return `${hrs} ঘণ্টা আগে`;
            const days = Math.floor(hrs / 24);
            if (days < 7) return `${days} দিন আগে`;
            return new Date(iso).toLocaleDateString('bn-BD');
        }
        function renderNotifications() {
            const list = document.getElementById('notifList');
            const summary = document.getElementById('notifSummary');
            if (!list) return;
            const items = getNotifStore();
            const unread = items.filter(n => !n.read).length;
            if (summary) summary.textContent = unread > 0 ? `${unread}টি নতুন` : 'সব পড়া হয়েছে';
            if (!items.length) {
                list.innerHTML = `<div class="flex flex-col items-center justify-center py-12 text-center px-4">
                    <div class="w-16 h-16 rounded-full bg-gradient-to-br from-violet-600/30 to-violet-600/20 border border-violet-500/40 flex items-center justify-center mb-3"><i data-lucide="bell-off" class="w-8 h-8 text-violet-400"></i></div>
                    <h4 class="text-sm font-bold text-slate-200 mb-1">কোনো নোটিফিকেশন নেই</h4>
                    <p class="text-xs text-slate-400 max-w-xs">নতুন আপডেট বা ঘোষণা এলে এখানে দেখা যাবে।</p>
                </div>`;
                refreshIcons(); return;
            }
            list.innerHTML = items.map(n => {
                const iconHtml = n.image
                    ? `<div class="notif-icon overflow-hidden p-0"><img src="${esc(n.image)}" class="w-full h-full object-cover rounded-xl" alt=""></div>`
                    : `<div class="notif-icon"><i data-lucide="${esc(n.icon || 'bell')}"></i></div>`;
                return `
                <div class="notif-item ${n.read ? 'read' : 'unread'} relative" onclick="handleNotificationClick('${esc(n.id)}')">
                    ${iconHtml}
                    <div class="min-w-0 flex-1">
                        <div class="flex items-start justify-between gap-2">
                            <h4 data-user-content="true" class="text-xs font-bold text-slate-100 leading-snug">${esc(n.title)}</h4>
                            ${!n.read ? '<span class="w-2 h-2 rounded-full bg-violet-500 shrink-0 mt-1.5"></span>' : ''}
                        </div>
                        ${n.body ? `<p data-user-content="true" class="mt-0.5 text-[11px] text-slate-400 leading-relaxed line-clamp-2">${esc(n.body)}</p>` : ''}
                        <span class="text-[10px] text-slate-500 mt-1 flex items-center gap-1"><i data-lucide="clock" class="w-2.5 h-2.5"></i>${esc(formatNotifTime(n.time))}</span>
                    </div>
                    <button type="button" class="notif-menu-btn" onclick="toggleNotifMenu('${esc(n.id)}', event)" aria-label="মেনু">
                        <i data-lucide="ellipsis-vertical" class="w-4 h-4"></i>
                    </button>
                    <div class="notif-menu-pop hidden" data-nid="${esc(n.id)}" onclick="event.stopPropagation()">
                        <button type="button" onclick="deleteNotification('${esc(n.id)}', event)">
                            <span class="inline-flex items-center gap-2"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i> ডিলিট</span>
                        </button>
                    </div>
                </div>`;
            }).join('');
            refreshIcons();
        }
        window.markNotificationRead = (id) => {
            const list = getNotifStore();
            const item = list.find(n => n.id === id);
            if (!item || item.read) return;
            item.read = true; saveNotifStore(list); renderNotifications(); updateNotifBadge();
        };
        window.markAllNotificationsRead = () => {
            const list = getNotifStore();
            let changed = false;
            list.forEach(n => { if (!n.read) { n.read = true; changed = true; } });
            if (changed) { saveNotifStore(list); renderNotifications(); updateNotifBadge(); showToast('সব নোটিফিকেশন পড়া হিসেবে চিহ্নিত হয়েছে', 'check-check', 'text-violet-400'); }
            else showToast('সব নোটিফিকেশন আগেই পড়া হয়েছে', 'info', 'text-violet-400');
        };
        function trackCollectionUpdates(collectionName, items, callback) {
            const key = `amar-track-${collectionName}-${currentUid()}`;
            const stored = lsGetJSON(key, null);
            const isFirst = !stored || !Array.isArray(stored);
            const seen = new Set(isFirst ? [] : stored);
            if (isFirst) items.forEach(it => seen.add(it.id));
            else items.forEach(it => { if (!seen.has(it.id)) { try { callback(it); } catch (e) {} seen.add(it.id); } });
            lsSetJSON(key, [...seen]);
        }
        function pushWelcomeNotification(kind) {
            if (!currentUser) return;
            const dateKey = new Date().toISOString().slice(0, 10);
            const id = `welcome-${currentUser.uid}-${dateKey}`;
            const name = userProfile?.fullName || currentUser.email || 'ব্যবহারকারী';
            const title = kind === 'register' ? `স্বাগতম, ${name}!` : `আবার স্বাগতম, ${name}!`;
            const body = kind === 'register' ? 'আপনার অ্যাকাউন্ট তৈরি হয়েছে। এখন সব সেবা ব্যবহার করতে পারবেন।' : 'সফলভাবে লগইন করেছেন।';
            addNotification({ id, type: 'login', title, body, icon: kind === 'register' ? 'sparkles' : 'log-in' });
        }
        function showAuthScreen() {
            document.getElementById('authSection').classList.remove('hidden');
            document.getElementById('appContent').classList.add('hidden');
            document.getElementById('appContent').classList.remove('flex');
            document.body.classList.add('overflow-hidden');
        }
        window.showAuthScreen = showAuthScreen;
        function hideAuthScreen() {
            document.getElementById('authSection').classList.add('hidden');
            document.getElementById('appContent').classList.remove('hidden');
            document.getElementById('appContent').classList.add('flex');
            document.body.classList.remove('overflow-hidden');
            refreshIcons();
            setTimeout(openSharedSectionFromHash, 150);
        }

        // ========== HEARTBEAT ==========
        async function logSessionEvent(uid, kind) {
            try {
                const d = new Date().toISOString().slice(0, 10);
                await setDoc(doc(db, 'users', uid, 'dailyActivity', d), { date: d, [kind === 'login' ? 'loginCount' : 'logoutCount']: increment(1), [kind === 'login' ? 'lastLoginAt' : 'lastLogoutAt']: serverTimestamp() }, { merge: true });
            } catch (e) {}
        }
        async function updateUserHeartbeat(isOnline) {
            if (!currentUser) return;
            try {
                const update = { isOnline, lastSeen: serverTimestamp() };
                if (!isOnline) update.lastLogout = serverTimestamp();
                await setDoc(doc(db, 'users', currentUser.uid), update, { merge: true });
            } catch (e) { console.warn('Heartbeat error', e); }
        }
        function startUserHeartbeat() {
            if (heartbeatInterval) clearInterval(heartbeatInterval);
            updateUserHeartbeat(true);
            heartbeatInterval = setInterval(() => { if (document.visibilityState === 'visible') updateUserHeartbeat(true); }, 300000);
        }
        function stopUserHeartbeat() { if (heartbeatInterval) { clearInterval(heartbeatInterval); heartbeatInterval = null; } updateUserHeartbeat(false); }

        // ========== ACTIVITY ==========
        function todayKey() { return new Date().toISOString().slice(0, 10); }
        async function flushActivityTime() {
            if (!currentUser || !firebaseReady || !lastActivityTimestamp) return;
            const elapsed = Math.floor((Date.now() - lastActivityTimestamp) / 1000);
            if (elapsed < 1) return;
            lastActivityTimestamp = Date.now();
            try {
                await setDoc(doc(db, 'users', currentUser.uid, 'dailyActivity', todayKey()), {
                    date: todayKey(), totalTimeSeconds: increment(elapsed), lastActiveAt: serverTimestamp()
                }, { merge: true });
            } catch (e) {}
        }
        function startActivityTracking() {
            if (!currentUser || !firebaseReady) return;
            lastActivityTimestamp = Date.now();
            if (activityUpdateInterval) clearInterval(activityUpdateInterval);
            activityUpdateInterval = setInterval(() => {
                if (document.visibilityState === 'visible' && currentUser) flushActivityTime();
            }, 60000);
        }
        function stopActivityTracking() {
            if (activityUpdateInterval) { clearInterval(activityUpdateInterval); activityUpdateInterval = null; }
            if (lastActivityTimestamp && currentUser && firebaseReady) flushActivityTime();
            lastActivityTimestamp = null;
        }
        async function flushPendingActivity() {
            if (!currentUser || !firebaseReady) return;
            const pendingKey = `pending-activity-${currentUid()}`;
            const pending = parseInt(lsGet(pendingKey, '0'), 10) || 0;
            if (pending < 1) return;
            try {
                await setDoc(doc(db, 'users', currentUser.uid, 'dailyActivity', todayKey()), {
                    date: todayKey(), totalTimeSeconds: increment(pending), lastActiveAt: serverTimestamp()
                }, { merge: true });
                lsSet(pendingKey, '0');
            } catch (e) {}
        }
        async function trackCallClick(serviceName, phoneNumber) {
            if (!currentUser || !firebaseReady) return;
            try {
                // ২৪ ঘণ্টায় ২০টার বেশি কল-ক্লিক করলে একাউন্ট সাময়িকভাবে রেস্ট্রিক্টেড হবে।
                // এটা তেল: (dial) লিংকের নিজস্ব কাজ বন্ধ করে না — শুধু লগিং+পরবর্তী
                // সব কাজ (ব্যান চালু হলে) আটকে দেয়।
                const pre = rgPrecheck('call');
                if (!pre.ok) {
                    if (pre.reason === 'limit') await rgTriggerBan(currentUser.uid, 'call');
                    return;
                }
                const today = todayKey();
                const callRef = doc(collection(db, 'callClicks'));
                const b = writeBatch(db);
                b.set(callRef, {
                    uid: currentUser.uid, userName: userProfile?.fullName || '', userPhone: userProfile?.phone || '',
                    userEmail: userProfile?.email || '', serviceName: serviceName || 'Call Now',
                    phoneNumber: String(phoneNumber || ''), date: today, timestamp: serverTimestamp()
                });
                rgApplyToBatch(b, currentUser.uid, 'call');
                await b.commit();
                await setDoc(doc(db, 'users', currentUser.uid, 'dailyActivity', today), {
                    date: today, callClicks: increment(1), lastActiveAt: serverTimestamp()
                }, { merge: true });
            } catch (e) {}
        }
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a[href^="tel:"]');
            if (link && currentUser) trackCallClick(link.dataset.serviceName || 'Call Now', link.getAttribute('href').replace('tel:', ''));
        });
        document.addEventListener('visibilitychange', () => {
            if (!currentUser) return;
            if (document.visibilityState === 'hidden') { stopActivityTracking(); updateUserHeartbeat(false); }
            else { updateUserHeartbeat(true); startActivityTracking(); }
        });
        window.addEventListener('beforeunload', () => {
            if (currentUser) {
                try { updateUserHeartbeat(false); } catch (e) {}
                if (lastActivityTimestamp) {
                    const elapsed = Math.floor((Date.now() - lastActivityTimestamp) / 1000);
                    if (elapsed > 0) {
                        const pk = `pending-activity-${currentUid()}`;
                        lsSet(pk, String((parseInt(lsGet(pk, '0'), 10) || 0) + elapsed));
                    }
                }
                try { endUserActivitySession(); } catch (e) {}
            }
        });

        // ========== USER ACTIVITY LOGS (user_activity_logs) ==========
        let aeActivitySessionDocId = null;
        let aeActivityLoginMs = null;
        let aeActivityEnding = false;

        async function startUserActivitySession() {
            if (!currentUser || !firebaseReady || !db) return;
            if (aeActivitySessionDocId) return; // one active session per page load
            try {
                const uid = currentUser.uid;
                const name = (userProfile && (userProfile.fullName || userProfile.name)) || currentUser.displayName || '';
                const email = (userProfile && userProfile.email) || currentUser.email || '';
                const phone = (userProfile && userProfile.phone) || '';
                const district = (userProfile && userProfile.district) || '';
                const upazila = (userProfile && userProfile.upazila) || '';
                const sessionId = (crypto?.randomUUID?.() || ('sess-' + Date.now() + '-' + Math.random().toString(36).slice(2, 10)));
                const loginTime = new Date();
                const dateKey = loginTime.toISOString().slice(0, 10);

                // Count how many times this user already logged in today
                let loginCountToday = 1;
                try {
                    const qToday = query(collection(db, 'user_activity_logs'), where('uid', '==', uid), where('dateKey', '==', dateKey));
                    const snapToday = await getDocs(qToday);
                    loginCountToday = snapToday.size + 1;
                } catch (e) {
                    // Fallback without composite index: fetch recent and filter client-side
                    try {
                        const qUid = query(collection(db, 'user_activity_logs'), where('uid', '==', uid), limit(50));
                        const snapUid = await getDocs(qUid);
                        const count = snapUid.docs.filter(d => (d.data().dateKey === dateKey)).length;
                        loginCountToday = count + 1;
                    } catch (e2) { loginCountToday = 1; }
                }

                const ref = await addDoc(collection(db, 'user_activity_logs'), {
                    uid,
                    name,
                    email,
                    phone,
                    district,
                    upazila,
                    sessionId,
                    dateKey,
                    loginTime,
                    loginCountToday,
                    logoutTime: null,
                    durationInMinutes: null,
                    createdAt: serverTimestamp()
                });
                aeActivitySessionDocId = ref.id;
                aeActivityLoginMs = loginTime.getTime();
                try {
                    sessionStorage.setItem('ae_activity_session_doc', ref.id);
                    sessionStorage.setItem('ae_activity_login_ms', String(aeActivityLoginMs));
                } catch (e) {}
            } catch (e) {
                console.warn('startUserActivitySession', e);
            }
        }

        async function endUserActivitySession() {
            if (aeActivityEnding) return;
            const docId = aeActivitySessionDocId || (function () {
                try { return sessionStorage.getItem('ae_activity_session_doc'); } catch (e) { return null; }
            })();
            if (!docId || !firebaseReady || !db) return;
            aeActivityEnding = true;
            try {
                const loginMs = aeActivityLoginMs || parseInt((function () {
                    try { return sessionStorage.getItem('ae_activity_login_ms') || '0'; } catch (e) { return '0'; }
                })(), 10) || Date.now();
                const logoutTime = new Date();
                const durationInMinutes = Math.max(0, Math.round((logoutTime.getTime() - loginMs) / 60000));
                await updateDoc(doc(db, 'user_activity_logs', docId), {
                    logoutTime,
                    durationInMinutes,
                    updatedAt: serverTimestamp()
                });
            } catch (e) {
                console.warn('endUserActivitySession', e);
            } finally {
                aeActivitySessionDocId = null;
                aeActivityLoginMs = null;
                try {
                    sessionStorage.removeItem('ae_activity_session_doc');
                    sessionStorage.removeItem('ae_activity_login_ms');
                } catch (e) {}
                aeActivityEnding = false;
            }
        }

        // Best-effort on mobile/back navigation
        window.addEventListener('pagehide', () => {
            try { endUserActivitySession(); } catch (e) {}
        });

        // ========== ONLINE / OFFLINE UI HANDLERS ==========
        function updateOnlineUI() {
            const banner = document.getElementById('offlineBanner');
            if (!banner) return;
            if (navigator.onLine) {
                banner.classList.add('hidden');
            } else {
                banner.classList.remove('hidden');
            }
        }
        window.addEventListener('online', () => {
            updateOnlineUI();
            showToast('ইন্টারনেট ফিরেছে — sync হচ্ছে', 'wifi', 'text-violet-400');
            setTimeout(() => {
                if (currentTab === 'chat') markMessagesAsRead();
                updateUnreadBadge();
            }, 1500);
        });
        window.addEventListener('offline', () => {
            updateOnlineUI();
            showToast('অফলাইন — ক্যাশ থেকে দেখছেন', 'wifi-off', 'text-amber-400');
        });

        // ========== PUSH ==========
        async function setupPushNotifications() {
            // Permission is NOT requested on page load / login.
            // User must click "Enable Notifications" (enablePushNotifications).
            // If permission was already granted earlier, we still register SW + refresh token.
            if (!currentUser || !firebaseReady) return;
            try {
                if (!('Notification' in window) || !('serviceWorker' in navigator)) return;
                const isFlutterApp = !!(window.flutterFcmBridgeReady || window.FlutterBridge);
                const permission = Notification.permission;
                if (!isFlutterApp) {
                    try {
                        await setDoc(doc(db, 'users', currentUser.uid), {
                            notifPermission: permission,
                            notifPermissionAt: serverTimestamp(),
                            notifDevice: (navigator.userAgent || '').slice(0, 120)
                        }, { merge: true });
                    } catch (e) {}
                }
                if (permission !== 'granted') {
                    try { updateNotifEnableUI(); } catch (e) {}
                    return;
                }
                messaging = getMessaging(app);
                if (!isFlutterApp) {
                    try {
                        const reg = await navigator.serviceWorker.register('/firebase-messaging-sw.js');
                        await navigator.serviceWorker.ready;
                        const token = await getToken(messaging, {
                            vapidKey: VAPID_PUBLIC_KEY,
                            serviceWorkerRegistration: reg
                        });
                        if (token) {
                            await setDoc(doc(db, 'users', currentUser.uid), { fcmToken: token }, { merge: true });
                        }
                    } catch (tokenErr) {
                        console.log('FCM token setup error:', tokenErr);
                    }
                }
                try {
                    onMessage(messaging, (payload) => {
                        const n = payload.notification || {};
                        const d = payload.data || {};
                        const title = n.title || d.title || 'Amar Elaka';
                        const body = n.body || d.body || '';
                        const clickAction = d.clickAction || d.click_action || 'home';
                        const image = n.image || d.image || '';
                        const id = `push-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
                        addNotification({
                            id,
                            type: String(clickAction).split(':')[0] === 'chat' ? 'chat' : (clickAction === 'subscription' ? 'subscription' : 'info'),
                            title,
                            body,
                            icon: String(clickAction).startsWith('chat:') ? 'message-circle' : (clickAction === 'chat' ? 'headset' : (clickAction === 'subscription' ? 'crown' : 'bell')),
                            image,
                            clickAction
                        });
                        showToast(`${title}: ${body}`, 'bell', 'text-violet-400');
                    });
                } catch (msgErr) {
                    console.log('onMessage setup:', msgErr);
                }
                try { updateNotifEnableUI(); } catch (e) {}
            } catch (e) {
                console.log('setupPushNotifications', e);
            }
        }

        /** User-initiated only: requests Notification permission, registers SW, gets FCM token, saves to users/{uid}.fcmToken */
        async function enablePushNotifications() {
            if (!currentUser || !firebaseReady) {
                try { showToast('নোটিফিকেশন চালু করতে লগইন করুন', 'circle-x', 'text-rose-400'); } catch (e) {}
                return;
            }
            try {
                if (!('Notification' in window)) {
                    try { showToast('এই ব্রাউজার নোটিফিকেশন সাপোর্ট করে না', 'circle-x', 'text-rose-400'); } catch (e) {}
                    return;
                }
                if (!('serviceWorker' in navigator)) {
                    try { showToast('সার্ভিস ওয়ার্কার সাপোর্ট নেই', 'circle-x', 'text-rose-400'); } catch (e) {}
                    return;
                }
                const permission = await Notification.requestPermission();
                const isFlutterApp = !!(window.flutterFcmBridgeReady || window.FlutterBridge);
                if (!isFlutterApp) {
                    try {
                        await setDoc(doc(db, 'users', currentUser.uid), {
                            notifPermission: permission,
                            notifPermissionAt: serverTimestamp(),
                            notifDevice: (navigator.userAgent || '').slice(0, 120)
                        }, { merge: true });
                    } catch (e) {}
                }
                if (permission !== 'granted') {
                    try { showToast('নোটিফিকেশন অনুমতি দেওয়া হয়নি', 'bell-off', 'text-amber-400'); } catch (e) {}
                    try { updateNotifEnableUI(); } catch (e) {}
                    return;
                }
                messaging = getMessaging(app);
                if (!isFlutterApp) {
                    const reg = await navigator.serviceWorker.register('/firebase-messaging-sw.js');
                    await navigator.serviceWorker.ready;
                    const token = await getToken(messaging, {
                        vapidKey: VAPID_PUBLIC_KEY,
                        serviceWorkerRegistration: reg
                    });
                    if (token) {
                        await setDoc(doc(db, 'users', currentUser.uid), { fcmToken: token }, { merge: true });
                        try { showToast('নোটিফিকেশন সফলভাবে চালু হয়েছে!', 'bell', 'text-violet-400'); } catch (e) {}
                    } else {
                        try { showToast('FCM টোকেন পাওয়া যায়নি', 'circle-x', 'text-amber-400'); } catch (e) {}
                    }
                } else {
                    try { showToast('নোটিফিকেশন অনুমতি দেওয়া হয়েছে', 'bell', 'text-violet-400'); } catch (e) {}
                }
                try {
                    onMessage(messaging, (payload) => {
                        const n = payload.notification || {};
                        const d = payload.data || {};
                        const title = n.title || d.title || 'Amar Elaka';
                        const body = n.body || d.body || '';
                        const clickAction = d.clickAction || d.click_action || 'home';
                        const image = n.image || d.image || '';
                        const id = `push-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
                        addNotification({
                            id,
                            type: String(clickAction).split(':')[0] === 'chat' ? 'chat' : (clickAction === 'subscription' ? 'subscription' : 'info'),
                            title,
                            body,
                            icon: String(clickAction).startsWith('chat:') ? 'message-circle' : (clickAction === 'chat' ? 'headset' : (clickAction === 'subscription' ? 'crown' : 'bell')),
                            image,
                            clickAction
                        });
                        showToast(`${title}: ${body}`, 'bell', 'text-violet-400');
                    });
                } catch (msgErr) {
                    console.log('onMessage setup:', msgErr);
                }
                try { updateNotifEnableUI(); } catch (e) {}
            } catch (e) {
                console.log('enablePushNotifications error:', e);
                try { showToast('নোটিফিকেশন সেটআপ ব্যর্থ হয়েছে', 'circle-x', 'text-rose-400'); } catch (err) {}
            }
        }
        window.enablePushNotifications = enablePushNotifications;

        function updateNotifEnableUI() {
            const btn = document.getElementById('enableNotifBtn');
            const status = document.getElementById('notifPermissionStatus');
            if (!btn && !status) return;
            const perm = (typeof Notification !== 'undefined' && Notification.permission) ? Notification.permission : 'default';
            if (status) {
                if (perm === 'granted') status.textContent = 'চালু';
                else if (perm === 'denied') status.textContent = 'ব্লক করা হয়েছে';
                else status.textContent = 'বন্ধ';
            }
            if (btn) {
                if (perm === 'granted') {
                    btn.disabled = true;
                    btn.classList.add('opacity-60', 'cursor-not-allowed');
                    const t = btn.querySelector('[data-enable-notif-label]');
                    if (t) t.textContent = 'নোটিফিকেশন চালু আছে';
                } else if (perm === 'denied') {
                    btn.disabled = true;
                    btn.classList.add('opacity-60', 'cursor-not-allowed');
                    const t = btn.querySelector('[data-enable-notif-label]');
                    if (t) t.textContent = 'ব্রাউজার সেটিংস থেকে অনুমতি দিন';
                } else {
                    btn.disabled = false;
                    btn.classList.remove('opacity-60', 'cursor-not-allowed');
                    const t = btn.querySelector('[data-enable-notif-label]');
                    if (t) t.textContent = 'নোটিফিকেশন চালু করুন';
                }
            }
        }
        window.updateNotifEnableUI = updateNotifEnableUI;

        // ========== CHAT AUTO CLEAR ==========
        async function clearOldChatMessages() {
            if (!currentUser || !firebaseReady || !navigator.onLine) return;
            try {
                const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
                const q = query(
                    collection(db, `chats/${currentUser.uid}/messages`),
                    where('deliveredAt', '<=', sevenDaysAgo)
                );
                const snap = await getDocs(q);
                if (snap.empty) return;
                const batch = writeBatch(db);
                snap.forEach(d => batch.delete(d.ref));
                await batch.commit();
            } catch (e) { console.warn('Chat cleanup:', e); }
        }
        function startChatAutoClear() { clearOldChatMessages(); setInterval(clearOldChatMessages, 600000); }

        // ========== IMAGE UPLOAD ==========
        window.previewProfilePic = (e) => {
            if (isForcedProfileMode) return;
            const file = e.target.files[0];
            if (!file) return;
            if (file.size > 5 * 1024 * 1024) return showToast('ছবির সাইজ ৫MB এর কম হতে হবে', 'circle-x', 'text-rose-400');
            selectedProfilePicFile = file;
            const r = new FileReader();
            r.onload = ev => {
                document.getElementById('editProfilePicPreview').src = ev.target.result;
                document.getElementById('editProfilePicPreview').classList.remove('hidden');
                document.getElementById('editProfilePicPlaceholder').classList.add('hidden');
            };
            r.readAsDataURL(file);
        };
        async function compressImage(file, maxWidth = 1200, quality = 0.82) {
            return new Promise((resolve, reject) => {
                const img = new Image();
                const reader = new FileReader();
                reader.onload = (e) => {
                    img.onload = () => {
                        const canvas = document.createElement('canvas');
                        let { width, height } = img;
                        if (width > maxWidth) { height = Math.round((height * maxWidth) / width); width = maxWidth; }
                        canvas.width = width; canvas.height = height;
                        const ctx = canvas.getContext('2d');
                        ctx.drawImage(img, 0, 0, width, height);
                        canvas.toBlob(blob => {
                            if (blob) resolve(new File([blob], file.name.replace(/\.\w+$/, '.jpg'), { type: 'image/jpeg' }));
                            else reject(new Error('Compress failed'));
                        }, 'image/jpeg', quality);
                    };
                    img.onerror = reject;
                    img.src = e.target.result;
                };
                reader.onerror = reject;
                reader.readAsDataURL(file);
            });
        }
        async function uploadToCloudinary(file) {
            let toUpload = file;
            try {
                if (file.size > 300 * 1024) toUpload = await compressImage(file);
            } catch (e) {}
            const fd = new FormData();
            fd.append('file', toUpload);
            fd.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
            const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`, { method: 'POST', body: fd });
            if (!res.ok) throw new Error('ছবি আপলোড ব্যর্থ');
            const data = await res.json();
            return data.secure_url;
        }


        // ===== Custom Subscription Cancel Confirmation (logout-style white popup; follows app language) =====
        window.aeConfirmSubCancel = () => new Promise((resolve) => {
            const ov = document.getElementById('subCancelConfirmOverlay');
            const yes = document.getElementById('subCancelConfirmYes');
            const no = document.getElementById('subCancelConfirmNo');
            if (!ov || !yes || !no) { resolve(confirm('আপনি কি সাবস্ক্রিপশন বাতিলের অনুরোধ পাঠাতে চান?')); return; }
            // ভাষা অনুযায়ী লেখা (শেষে অদৃশ্য \u200B: অ্যাপের অটো-অনুবাদ যেন দ্বিতীয়বার বদলে না দেয়)
            const enLang = (typeof currentLang !== 'undefined' && currentLang === 'en');
            const ttl = document.getElementById('subCancelConfirmTitle');
            if (ttl) ttl.textContent = (enLang ? 'Do you want to submit a subscription cancellation request?' : 'আপনি কি সাবস্ক্রিপশন বাতিলের অনুরোধ পাঠাতে চান?') + '\u200B';
            no.textContent = (enLang ? 'CANCEL' : 'বাতিল') + '\u200B';
            yes.textContent = (enLang ? 'YES, SEND' : 'হ্যাঁ, পাঠান') + '\u200B';
            let done = false;
            const finish = (val) => {
                if (done) return; done = true;
                yes.removeEventListener('click', onYes); no.removeEventListener('click', onNo);
                ov.removeEventListener('click', onOverlay); document.removeEventListener('keydown', onKey);
                ov.classList.remove('is-visible');
                ov.setAttribute('aria-hidden', 'true');
                setTimeout(() => { if (!ov.classList.contains('is-visible')) ov.classList.remove('is-open'); }, 180);
                resolve(val);
            };
            const onYes = () => finish(true);
            const onNo = () => finish(false);
            const onOverlay = (e) => { if (e.target === ov) finish(false); };
            const onKey = (e) => { if (e.key === 'Escape') finish(false); };
            yes.addEventListener('click', onYes); no.addEventListener('click', onNo);
            ov.addEventListener('click', onOverlay); document.addEventListener('keydown', onKey);
            ov.classList.add('is-open');
            ov.setAttribute('aria-hidden', 'false');
            requestAnimationFrame(() => ov.classList.add('is-visible'));
            try { no.focus(); } catch (e) {}
        });

        window.requestSubscriptionCancel = async () => {
            if (!currentUser || !firebaseReady) return showToast('প্রথমে লগইন করুন', 'circle-x', 'text-rose-400');
            if (!isUserPremium) return showToast('কোনো একটিভ সাবস্ক্রিপশন নেই', 'info', 'text-slate-400');
            if (!(await window.aeConfirmSubCancel())) return;
            try {
                await addDoc(collection(db, 'subscriptionCancelRequests'), {
                    userId: currentUser.uid,
                    userName: userProfile?.fullName || 'Unknown',
                    userPhone: userProfile?.phone || '',
                    userEmail: userProfile?.email || currentUser.email || '',
                    currentPlan: userProfile?.premiumPlan || userProfile?.currentPlan || 'Unknown',
                    premiumExpiry: userProfile?.premiumExpiry || null,
                    status: 'pending',
                    createdAt: serverTimestamp()
                });
                await setDoc(doc(db, 'users', currentUser.uid), {
                    cancelRequestStatus: 'pending',
                    cancelRequestedAt: serverTimestamp()
                }, { merge: true });
                if (userProfile) userProfile.cancelRequestStatus = 'pending';
                showToast('বাতিলের অনুরোধ পাঠানো হয়েছে। অ্যাডমিন অনুমোদনের অপেক্ষা করুন।', 'check-circle', 'text-violet-400');
            } catch (err) {
                console.error(err);
                showToast('অনুরোধ পাঠানো যায়নি: ' + (err.code || err.message), 'circle-x', 'text-rose-400');
            }
        };

        // ========== SUBSCRIPTION ==========
        window.selectPackage = (name, amount, el, days) => {
            if (!isPremiumSystemLive()) return showToast('প্রিমিয়াম সাবস্ক্রিপশন বর্তমানে উপলব্ধ নয়', 'crown', 'text-slate-400');
            if (isForcedProfileMode) return;
            const d = Number(days) || PLAN_DAYS_MAP[name] || 30;
            if (isUserPremium) {
                const userDays = getUserCurrentPackageDays();
                const curName = (userProfile?.premiumPlan || userProfile?.currentPlan || '').toLowerCase();
                if ((userDays > 0 && d <= userDays) || (curName && String(name).toLowerCase() === curName)) {
                    return showToast('এই প্যাকেজ আপনার জন্য উপলব্ধ নয়', 'lock', 'text-amber-400');
                }
            }
            selectedPackage = { name, amount: Number(amount), days: d };
            document.querySelectorAll('.package-card').forEach(c => c.classList.remove('selected'));
            if (el) el.classList.add('selected');
            document.getElementById('paySelectedPackageName').textContent = name;
            document.getElementById('paySelectedPackageAmount').textContent = `৳${amount}`;
            const banner = document.getElementById('payExistingPlanBanner');
            const bt = document.getElementById('payExistingPlanText');
            if (isUserPremium && userProfile?.premiumExpiry) {
                let et = typeof userProfile.premiumExpiry.toDate === 'function' ? userProfile.premiumExpiry.toDate().getTime() : new Date(userProfile.premiumExpiry).getTime();
                const dl = Math.ceil((et - Date.now()) / 86400000);
                if (dl > 0 && banner && bt) { banner.classList.remove('hidden'); bt.textContent = `You have ${dl} day${dl !== 1 ? 's' : ''} left. Buying will extend.`; }
            } else if (banner) banner.classList.add('hidden');
            setTimeout(() => switchTab('payment'), 150);
        };
        window.selectPaymentMethod = (m, el) => {
            if (isForcedProfileMode) return;
            selectedPaymentMethod = m;
            document.querySelectorAll('.pay-method-card').forEach(c => c.classList.remove('selected'));
            if (el) el.classList.add('selected');
            updatePaymentNumberDisplay();
        };
        window.copyPaymentNumber = () => {
            if (isForcedProfileMode) return;
            const num = getPaymentNumberForMethod(selectedPaymentMethod);
            navigator.clipboard.writeText(num).then(() => showToast('Number copied!', 'copy', 'text-violet-400')).catch(() => showToast('Copy failed', 'alert-circle', 'text-rose-400'));
        };
        window.submitSubscriptionRequest = async (e) => {
            e.preventDefault();
            if (!isPremiumSystemLive()) return showToast('প্রিমিয়াম সাবস্ক্রিপশন বর্তমানে উপলব্ধ নয়', 'crown', 'text-slate-400');
            if (isForcedProfileMode) return;
            if (!currentUser) return showToast('Please login first.', 'circle-x', 'text-rose-400');
            if (!selectedPaymentMethod) return showToast('Select payment method.', 'alert-circle', 'text-amber-400');
            const trxId = document.getElementById('subTrxId').value.trim();
            if (trxId.length < 5) return showToast('Invalid Transaction ID.', 'circle-x', 'text-rose-400');
            const rate = checkRateLimit('subscription');
            if (!rate.allowed) return showToast(`Wait ${rate.remaining}s`, 'clock', 'text-amber-400');
            const btn = document.getElementById('submitSubBtn');
            btn.disabled = true; btn.innerHTML = '<i data-lucide="loader-circle" class="w-4 h-4 animate-spin"></i> Sending...'; refreshIcons();
            try {
                await addDoc(collection(db, 'subscriptionRequests'), {
                    userId: currentUser.uid, userName: userProfile?.fullName || 'Unknown', userPhone: userProfile?.phone || '',
                    userEmail: userProfile?.email || '', packageName: selectedPackage.name,
                    packageDays: selectedPackage.days || PLAN_DAYS_MAP[selectedPackage.name] || 30, amount: selectedPackage.amount,
                    paymentMethod: selectedPaymentMethod, transactionId: trxId, status: 'pending', createdAt: serverTimestamp()
                });
                await setDoc(doc(db, 'users', currentUser.uid), {
                    subscriptionStatus: 'pending', pendingPremiumPlan: selectedPackage.name,
                    pendingPremiumAmount: selectedPackage.amount, pendingPremiumDays: selectedPackage.days || PLAN_DAYS_MAP[selectedPackage.name] || 30,
                    pendingRequestAt: serverTimestamp()
                }, { merge: true });
                userProfile.subscriptionStatus = 'pending';
                userProfile.pendingPremiumPlan = selectedPackage.name;
                updateCurrentPlanDisplay();
                setRateLimit('subscription');
                showToast('Request sent! Wait for admin approval.', 'check-circle', 'text-violet-400');
                switchTab('profile');
                document.getElementById('subTrxId').value = '';
            } catch (err) {
                showToast('Failed: ' + (err.code || err.message), 'circle-x', 'text-rose-400');
            } finally {
                btn.disabled = false; btn.innerHTML = '<i data-lucide="send" class="w-4 h-4"></i> Send Request'; refreshIcons();
            }
        };
        function updateCurrentPlanDisplay() {
            const nameEl = document.getElementById('currentPlanName');
            const subEl = document.getElementById('currentPlanSubtext');
            const badgeEl = document.getElementById('currentPlanBadge');
            const progressEl = document.getElementById('currentPlanProgress');
            const titleEl = document.getElementById('packagesSectionTitle');
            const profPlanName = document.getElementById('profilePlanName');
            const profPlanSub = document.getElementById('profilePlanSubtext');
            const profPlanAction = document.getElementById('profilePlanAction');
            let status = 'free', planName = 'Free', subtext = 'No active subscription';
            let badgeHTML = '<span class="px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700 text-slate-400 text-xs font-bold flex items-center gap-1"><i data-lucide="x-circle" class="w-3 h-3"></i> Free</span>';
            let progressHTML = '', profAction = 'Upgrade', profSub = 'No active subscription';
            if (userProfile) {
                const now = Date.now();
                let et = 0;
                if (userProfile.premiumExpiry) et = typeof userProfile.premiumExpiry.toDate === 'function' ? userProfile.premiumExpiry.toDate().getTime() : new Date(userProfile.premiumExpiry).getTime();
                const isActive = et > now;
                const isPending = !isActive && userProfile.subscriptionStatus === 'pending';
                if (isActive) {
                    status = 'active';
                    const dl = Math.ceil((et - now) / 86400000);
                    planName = userProfile.premiumPlan || 'Premium';
                    subtext = `Expires ${new Date(et).toLocaleDateString('en-GB')} — ${dl} day${dl !== 1 ? 's' : ''} left`;
                    badgeHTML = '<span class="px-3 py-1.5 rounded-full bg-violet-500/15 border border-violet-500/40 text-violet-300 text-xs font-bold flex items-center gap-1"><i data-lucide="check-circle-2" class="w-3 h-3"></i> Active</span>';
                    const td = userProfile.premiumTotalDays || PLAN_DAYS_MAP[planName] || 30;
                    const du = Math.max(0, td - dl);
                    const pct = Math.max(0, Math.min(100, (dl / td) * 100));
                    progressHTML = `<div class="flex items-center justify-between text-[10px] text-slate-400 mb-1"><span>Progress</span><span>${du}/${td} days used</span></div>
                        <div class="w-full bg-violet-950/80 rounded-full h-2 overflow-hidden border border-violet-900/60"><div class="h-full bg-gradient-to-r from-amber-400 via-orange-400 to-orange-500 transition-all" style="width:${pct}%"></div></div>
                        <p class="text-[10px] text-violet-300 mt-2 flex items-center gap-1"><i data-lucide="info" class="w-3 h-3"></i> Purchase any package below to extend.</p>`;
                    profAction = 'Extend'; profSub = `${dl} day${dl !== 1 ? 's' : ''} remaining`;
                } else if (isPending) {
                    status = 'pending';
                    planName = userProfile.pendingPremiumPlan || 'Pending';
                    subtext = 'Payment is being verified.';
                    badgeHTML = '<span class="px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center gap-1"><i data-lucide="clock" class="w-3 h-3"></i> Pending</span>';
                    progressHTML = '<p class="text-[10px] text-amber-300 flex items-center gap-1 mt-1"><i data-lucide="hourglass" class="w-3 h-3"></i> You will be notified once approved.</p>';
                    profAction = 'View'; profSub = 'Verification in progress';
                } else if (et > 0) {
                    subtext = `Previous plan expired ${new Date(et).toLocaleDateString('en-GB')}`;
                    profSub = 'Plan expired';
                }
            }
            if (nameEl) { nameEl.textContent = planName; nameEl.className = `text-xl sm:text-2xl font-extrabold mt-1 ${status === 'active' ? 'text-amber-400' : (status === 'pending' ? 'text-amber-400' : 'text-white')}`; }
            if (subEl) subEl.textContent = subtext;
            if (badgeEl) badgeEl.innerHTML = badgeHTML;
            if (progressEl) progressEl.innerHTML = progressHTML;
            if (titleEl) titleEl.textContent = status === 'active' ? 'Extend Your Plan' : (status === 'pending' ? 'Buy Another Plan' : 'Select a Package');
            if (profPlanName) profPlanName.textContent = planName;
            if (profPlanSub) profPlanSub.textContent = profSub;
            if (profPlanAction) profPlanAction.textContent = profAction;
            // সেটিংস পেজের "প্রিমিয়াম ম্যানেজ করুন" কার্ড — শুধুমাত্র একটিভ প্রিমিয়াম সাবস্ক্রিপশন থাকলেই দৃশ্যমান হবে
            const settingsPremiumCard = document.getElementById('settingsManagePremiumCard');
            const settingsPremiumSub = document.getElementById('settingsPremiumSubtext');
            if (settingsPremiumCard) settingsPremiumCard.classList.toggle('hidden', status !== 'active');
            if (settingsPremiumSub) settingsPremiumSub.textContent = `${planName} — ${profSub}`;
            refreshIcons();
            try { renderSubscriptionPackages(); } catch (e) {}
        }

        // ========== AUTH ==========
        async function checkAndCreateUser(user, defaultName = null, defaultPhone = null) {
            const ref = doc(db, 'users', user.uid);
            const snap = await getDoc(ref);
            if (!snap.exists()) {
                const profile = {
                    fullName: defaultName || user.displayName || 'নাগরিক', email: user.email || '', uid: user.uid,
                    photoURL: user.photoURL || '', phone: defaultPhone || user.phoneNumber || '', district: '', upazila: '',
                    isOnline: true, lastSeen: serverTimestamp(), lastLogin: serverTimestamp(), createdAt: serverTimestamp(),
                    subscriptionStatus: 'free'
                };
                await setDoc(ref, profile);
                userProfile = profile;
                try { sessionStorage.setItem('amar-welcome-pending', 'register'); } catch (e) {}
            } else {
                try { sessionStorage.setItem('amar-welcome-pending', 'login'); } catch (e) {}
            }
        }
        window.switchAuthTab = (tab) => {
            const lTab = document.getElementById('authTabLogin');
            const rTab = document.getElementById('authTabRegister');
            const lForm = document.getElementById('loginForm');
            const rForm = document.getElementById('registerForm');
            const isLogin = tab === 'login';
            lTab.classList.toggle('active', isLogin);
            rTab.classList.toggle('active', !isLogin);
            lForm.classList.toggle('hidden', !isLogin);
            rForm.classList.toggle('hidden', isLogin);
            const body = document.querySelector('.glass-card > .flex-1');
            if (body) body.scrollTop = 0;
            refreshIcons();
        };
        window.handleLoginSubmit = async (e) => {
            e.preventDefault();
            if (!firebaseReady) return showToast('Firebase কনফিগার হয়নি', 'triangle-alert', 'text-rose-400');
            const email = document.getElementById('loginIdentifier').value.trim();
            const pass = document.getElementById('loginPassword').value;
            const btn = document.getElementById('loginBtn');
            btn.disabled = true; btn.innerHTML = '<i data-lucide="loader-circle" class="w-4 h-4 animate-spin"></i> লগইন হচ্ছে...'; refreshIcons();
            try {
                await signInWithEmailAndPassword(auth, email, pass);
                try { sessionStorage.setItem('amar-welcome-pending', 'login'); } catch (e) {}
            } catch (err) {
                let m = err.message;
                if (err.code === 'auth/user-not-found') m = 'এই ইমেইলে অ্যাকাউন্ট নেই';
                else if (err.code === 'auth/wrong-password') m = 'পাসওয়ার্ড ভুল';
                else if (err.code === 'auth/invalid-email') m = 'ইমেইল সঠিক নয়';
                else if (err.code === 'auth/invalid-credential') m = 'ইমেইল বা পাসওয়ার্ড ভুল';
                else if (err.code === 'auth/too-many-requests') m = 'অনেকবার চেষ্টা — কিছুক্ষণ পরে';
                showToast(m, 'circle-x', 'text-rose-400');
                btn.disabled = false; btn.innerHTML = '<i data-lucide="log-in" class="w-4 h-4"></i> <span>প্রবেশ করুন</span>'; refreshIcons();
            }
        };
        window.handleForgotPassword = async () => {
            if (!firebaseReady) return showToast('Firebase কনফিগার হয়নি', 'triangle-alert', 'text-rose-400');
            const emailInput = document.getElementById('loginIdentifier');
            const email = (emailInput?.value || '').trim();
            if (!email) {
                emailInput?.focus();
                return showToast('আগে আপনার রেজিস্ট্রেশন করা ইমেইল লিখুন', 'mail', 'text-amber-400');
            }
            const btn = document.querySelector('button[onclick="handleForgotPassword()"]');
            if (btn) btn.disabled = true;
            try {
                await sendPasswordResetEmail(auth, email);
                showToast('যদি এই ইমেইলে পাসওয়ার্ড লগইন চালু থাকে, তাহলে পাসওয়ার্ড রিসেট লিংক পাঠানো হয়েছে। ইনবক্স ও স্প্যাম ফোল্ডার দেখুন।', 'mail-check', 'text-violet-400');
            } catch (err) {
                console.warn('Password reset request:', err?.code || err?.message);
                if (err.code === 'auth/invalid-email') showToast('সঠিক ইমেইল ঠিকানা লিখুন', 'circle-x', 'text-rose-400');
                else if (err.code === 'auth/too-many-requests') showToast('অনেকবার চেষ্টা হয়েছে। কিছুক্ষণ পরে আবার চেষ্টা করুন।', 'alert-circle', 'text-amber-400');
                else showToast('রিসেট লিংক পাঠানো যায়নি। ইমেইল ঠিকানা যাচাই করে আবার চেষ্টা করুন।', 'circle-x', 'text-rose-400');
            } finally { if (btn) btn.disabled = false; }
        };

        window.handleGoogleLogin = async () => {
            if (!firebaseReady) return showToast('Firebase কনফিগার হয়নি', 'triangle-alert', 'text-rose-400');
            const btns = document.querySelectorAll('[onclick="handleGoogleLogin()"]');
            // ===== Flutter অ্যাপের ভেতরে: নেটিভ গুগল অ্যাকাউন্ট পিকার (popup WebView-তে চলে না) =====
            if (window.FlutterBridge && window.__nativeBridgeV2) {
                try { sessionStorage.setItem('amar-welcome-pending', 'login'); } catch (e) {}
                btns.forEach(b => { b.disabled = true; });
                window.FlutterBridge.postMessage('google_sign_in');
                // নিরাপত্তা: ৯০ সেকেন্ডে সাড়া না এলে বাটন আবার চালু
                setTimeout(() => { btns.forEach(b => { b.disabled = false; }); }, 90000);
                return;
            }
            btns.forEach(b => { b.disabled = true; });
            try {
                try { sessionStorage.setItem('amar-welcome-pending', 'login'); } catch (e) {}
                const provider = new GoogleAuthProvider();
                provider.setCustomParameters({ prompt: 'select_account' });
                // Popup keeps the user on this site; do not switch to signInWithRedirect here.
                const result = await signInWithPopup(auth, provider);
                await checkAndCreateUser(result.user);
                showToast('গুগল লগইন সফল!', 'check-circle', 'text-violet-400');
            } catch (err) {
                if (err.code === 'auth/popup-closed-by-user') showToast('লগইন বাতিল', 'x-circle', 'text-amber-400');
                else if (err.code === 'auth/popup-blocked') showToast('পপআপ ব্লক! অনুমতি দিন।', 'alert-circle', 'text-rose-400');
                else if (err.code === 'auth/account-exists-with-different-credential') showToast('এই ইমেইলে অন্য অ্যাকাউন্ট আছে!', 'alert-circle', 'text-rose-400');
                else showToast('গুগল লগইন ব্যর্থ', 'x-circle', 'text-rose-400');
            } finally {
                btns.forEach(b => { b.disabled = false; });
            }
        };
        // Flutter থেকে গুগল ID টোকেন এলে Firebase-এ লগইন সম্পন্ন করা
        window.receiveNativeGoogleToken = async (idToken) => {
            const btns = document.querySelectorAll('[onclick="handleGoogleLogin()"]');
            try {
                const credential = GoogleAuthProvider.credential(idToken);
                const result = await signInWithCredential(auth, credential);
                await checkAndCreateUser(result.user);
                showToast('গুগল লগইন সফল!', 'check-circle', 'text-violet-400');
            } catch (err) {
                console.warn('Native Google login:', err?.code || err?.message);
                if (err.code === 'auth/account-exists-with-different-credential') showToast('এই ইমেইলে অন্য অ্যাকাউন্ট আছে!', 'alert-circle', 'text-rose-400');
                else showToast('গুগল লগইন ব্যর্থ', 'x-circle', 'text-rose-400');
            } finally {
                btns.forEach(b => { b.disabled = false; });
            }
        };
        window.receiveNativeGoogleError = (code) => {
            const btns = document.querySelectorAll('[onclick="handleGoogleLogin()"]');
            btns.forEach(b => { b.disabled = false; });
            if (code === 'canceled') showToast('লগইন বাতিল', 'x-circle', 'text-amber-400');
            else showToast('গুগল লগইন ব্যর্থ', 'x-circle', 'text-rose-400');
        };
        // অ্যাপের ভেতরে "আমাদের ওয়েবসাইট" চাপলে লিংক আলাদা ব্রাউজারে খুলবে
        document.addEventListener('click', (e) => {
            if (!window.FlutterBridge || !window.__nativeBridgeV2) return;
            const t = e.target;
            if (!t || !t.closest) return;
            const isWebsiteText = (el) => {
                const txt = (el.textContent || '').trim();
                return txt === 'আমাদের ওয়েবসাইট' || txt === 'Visit our website';
            };
            let hit = t.closest('[data-i18n="settings.website"]');
            if (!hit) {
                const holder = t.closest('a,button,[onclick]');
                if (holder && isWebsiteText(holder)) hit = holder;
            }
            if (!hit) return;
            const a = hit.closest('a[href]') || (hit.querySelector ? hit.querySelector('a[href]') : null);
            let url = 'https://www.amarelaka.shop';
            if (a) { try { url = new URL(a.getAttribute('href'), location.href).href; } catch (_) {} }
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
            window.FlutterBridge.postMessage('open_external:' + url);
        }, true);
        window.handleGithubLogin = async () => {
            if (!firebaseReady) return showToast('Firebase কনফিগার হয়নি', 'triangle-alert', 'text-rose-400');
            const btns = document.querySelectorAll('[onclick="handleGithubLogin()"]');
            btns.forEach(b => { b.disabled = true; });
            try {
                try { sessionStorage.setItem('amar-welcome-pending', 'login'); } catch (e) {}
                const provider = new GithubAuthProvider();
                const result = await signInWithPopup(auth, provider);
                await checkAndCreateUser(result.user);
                showToast('গিটহাব লগইন সফল!', 'check-circle', 'text-violet-400');
            } catch (err) {
                if (err.code === 'auth/popup-closed-by-user') showToast('লগইন বাতিল', 'x-circle', 'text-amber-400');
                else if (err.code === 'auth/popup-blocked') showToast('পপআপ ব্লক! অনুমতি দিন।', 'alert-circle', 'text-rose-400');
                else if (err.code === 'auth/account-exists-with-different-credential') showToast('এই ইমেইলে অন্য অ্যাকাউন্ট আছে!', 'alert-circle', 'text-rose-400');
                else showToast('গিটহাব লগইন ব্যর্থ', 'x-circle', 'text-rose-400');
            } finally {
                btns.forEach(b => { b.disabled = false; });
            }
        };
        window.handleRegisterSubmit = async (e) => {
            e.preventDefault();
            if (!firebaseReady) return showToast('Firebase কনফিগার হয়নি', 'triangle-alert', 'text-rose-400');
            const fullName = document.getElementById('regFullName').value.trim();
            const phone = document.getElementById('regPhone').value.trim();
            const district = document.getElementById('regDistrict').value.trim();
            const upazila = document.getElementById('regUpazila').value.trim();
            const email = document.getElementById('regEmail').value.trim();
            const pass = document.getElementById('regPassword').value;
            const confirm = document.getElementById('regConfirmPassword').value;
            
            const isTermsAgreed = document.getElementById('regTermsAgree').checked;
            if (!isTermsAgreed) return showToast('অনুগ্রহ করে শর্তাবলী ও নীতিমালা পড়ে সম্মতি দিন।', 'alert-circle', 'text-rose-400');
            
            if (pass !== confirm) return showToast('পাসওয়ার্ড মিলছে না', 'circle-x', 'text-rose-400');
            if (!/^01[3-9]\d{8}$/.test(phone)) return showToast('সঠিক মোবাইল নম্বর দিন', 'circle-x', 'text-rose-400');
            if (!district) return showToast('জেলা নির্বাচন করুন', 'circle-x', 'text-rose-400');
            if (!upazila) return showToast('উপজেলা নির্বাচন করুন', 'circle-x', 'text-rose-400');
            
            const btn = document.getElementById('registerBtn');
            btn.disabled = true; btn.innerHTML = '<i data-lucide="loader-circle" class="w-4 h-4 animate-spin"></i> রেজিস্ট্রেশন...'; refreshIcons();
            try {
                try { sessionStorage.setItem('amar-welcome-pending', 'register'); } catch (e) {}
                const cred = await createUserWithEmailAndPassword(auth, email, pass);
                const profile = {
                    fullName, phone, district, upazila, email, uid: cred.user.uid, profileEditedAt: serverTimestamp(),
                    isOnline: true, lastSeen: serverTimestamp(), lastLogin: serverTimestamp(),
                    createdAt: serverTimestamp(), subscriptionStatus: 'free'
                };
                await setDoc(doc(db, 'users', cred.user.uid), profile);
                userProfile = profile;
                updateProfileUI();
                document.getElementById('registerForm').reset();
                showToast('রেজিস্ট্রেশন সফল!', 'check-circle', 'text-violet-400');
            } catch (err) {
                let m = err.message;
                if (err.code === 'auth/email-already-in-use') m = 'ইমেইল ইতিমধ্যে নিবন্ধিত';
                else if (err.code === 'auth/weak-password') m = 'পাসওয়ার্ড দুর্বল';
                else if (err.code === 'auth/invalid-email') m = 'ইমেইল সঠিক নয়';
                showToast(m, 'circle-x', 'text-rose-400');
            } finally {
                btn.disabled = false; btn.innerHTML = '<i data-lucide="user-plus" class="w-4 h-4"></i> <span>রেজিস্ট্রেশন করুন</span>'; refreshIcons();
            }
        };
        // ===== Custom Logout Confirmation Modal =====
        window.closeLogoutConfirm = () => {
            const ov = document.getElementById('logoutConfirmOverlay');
            if (!ov || !ov.classList.contains('is-open')) return;
            ov.classList.remove('is-visible');
            ov.setAttribute('aria-hidden', 'true');
            setTimeout(() => { if (!ov.classList.contains('is-visible')) ov.classList.remove('is-open'); }, 180);
        };
        window.logoutUser = () => {
            const ov = document.getElementById('logoutConfirmOverlay');
            if (!ov) { window.performLogout(); return; }
            // ভাষা অনুযায়ী লেখা: বাংলায় বাংলা, ইংরেজিতে ইংরেজি
            const lgEn = (typeof currentLang !== 'undefined' && currentLang === 'en');
            const lgT = document.getElementById('logoutConfirmTitle');
            const lgC = document.getElementById('logoutConfirmCancel');
            const lgO = document.getElementById('logoutConfirmOk');
            if (lgT) lgT.textContent = (lgEn ? 'Log out of your account?' : 'আপনি কি আপনার অ্যাকাউন্ট থেকে লগ আউট করতে চান?') + '\u200B';
            if (lgC) lgC.textContent = (lgEn ? 'CANCEL' : 'বাতিল') + '\u200B';
            if (lgO) lgO.textContent = (lgEn ? 'LOG OUT' : 'লগ আউট') + '\u200B';
            ov.classList.add('is-open');
            ov.setAttribute('aria-hidden', 'false');
            requestAnimationFrame(() => ov.classList.add('is-visible'));
            try { document.getElementById('logoutConfirmCancel')?.focus(); } catch (e) {}
        };
        (() => {
            const ov = document.getElementById('logoutConfirmOverlay');
            if (!ov) return;
            document.getElementById('logoutConfirmCancel')?.addEventListener('click', () => window.closeLogoutConfirm());
            document.getElementById('logoutConfirmOk')?.addEventListener('click', () => { window.closeLogoutConfirm(); window.performLogout(); });
            ov.addEventListener('click', (e) => { if (e.target === ov) window.closeLogoutConfirm(); });
            document.addEventListener('keydown', (e) => { if (e.key === 'Escape') window.closeLogoutConfirm(); });
        })();
        window.performLogout = async () => {
            try {
                try { await endUserActivitySession(); } catch (e) {}
                stopUserHeartbeat(); stopActivityTracking();
                // UI first so user lands on login instantly
                try { closeSidebar?.(); } catch (e) {}
                try { closeServiceDetailModal?.(); } catch (e) {}
                try { closePromotionDetailModal?.(); } catch (e) {}
                isForcedProfileMode = false;
                document.body.classList.remove('force-profile-mode');
                currentUser = null;
                userProfile = null;
                // লগআউটের পর লগইন পেজ নয় — গেস্ট মোডে হোম পেজ, নতুন করে ৩ মিনিট
                try { sessionStorage.removeItem('ae_guest_started_at'); sessionStorage.removeItem('ae_guest_preview_expired'); } catch (e) {}
                try { stopGuestPreviewTimer(); } catch (e) {}
                ['contactModal','aboutModal','termsModal','feedbackModal','ratingModal','editProfileModal','changePasswordModal','premiumActionModal','aeCreateInfoModal','userEmergencyRequestModal','userBloodRequestModal','userTrainRequestModal','userLaunchRequestModal','userNewsRequestModal','userNoticeRequestModal','promotionFormModal','providerModal','chatInfoModal','noticeModal','categoryModal','downloadAppModal'].forEach(id => {
                    const fn = window['close' + id.charAt(0).toUpperCase() + id.slice(1)];
                    const el = document.getElementById(id);
                    if (el && !el.classList.contains('hidden') && typeof fn === 'function') { try { fn(); } catch (e) {} }
                });
                try { if (document.body.classList.contains('notif-page-open')) closeNotifPanel(); } catch (e) {}
                try { window.switchTab('services'); } catch (e) {}
                try { window.__aeNavReset && window.__aeNavReset(); } catch (e) {}
                showGuestApp();
                try { window.scrollTo(0, 0); } catch (e) {}
                const toastMsg = (typeof t === 'function' && currentLang === 'en') ? 'Logged out' : 'লগআউট হয়েছে';
                showToast(toastMsg, 'circle-check', 'text-violet-400');
                // Fire analytics + Firebase signOut in background (do not block UI)
                const uid = auth?.currentUser?.uid;
                if (uid) {
                    try { logSessionEvent(uid, 'logout'); } catch (e) {}
                    try { writeSiteAnalyticsEvent('logout'); } catch (e) {}
                }
                try { await signOut(auth); } catch (e) {}
            } catch (err) {
                showToast(currentLang === 'en' ? 'Logout failed' : 'লগআউট ব্যর্থ', 'circle-x', 'text-rose-400');
            }
        };

        // ========== PROFILE UI ==========
        function updateProfileUI() {
            try { updateHomeTemp(); } catch (e) {}
            const nameEl = document.getElementById('sidebarUserName');
            const emailEl = document.getElementById('sidebarUserEmail');
            if (!userProfile) {
                if (nameEl) nameEl.textContent = 'অতিথি';
                if (emailEl) emailEl.textContent = 'লগইন করুন';
                myUpazilaFilterOn = false;
                if (activeCategory === MY_UPAZILA_CAT) activeCategory = 'all';
                try { renderCategoryChips(); } catch (e) {}
                try { if (typeof updateBloodDistrictToggleUI === 'function') updateBloodDistrictToggleUI(); } catch (e) {}
                return;
            }
            try { renderCategoryChips(); } catch (e) {}
            const addr = [userProfile.upazila, userProfile.district].filter(Boolean).join(', ') || '—';
            document.getElementById('profileNameText').textContent = userProfile.fullName || 'নাগরিক';
            document.getElementById('profilePhone').textContent = userProfile.phone || '—';
            document.getElementById('profileEmail').textContent = userProfile.email || '—';
            document.getElementById('profileLocation').textContent = userProfile.email || currentUser?.email || '—';
            document.getElementById('profileFullAddress').textContent = addr;
            try { if (typeof updateBloodDistrictToggleUI === 'function') updateBloodDistrictToggleUI(); } catch (e) {}
            const imgEl = document.getElementById('profilePicImg');
            const iconEl = document.getElementById('profilePicIcon');
            const sImg = document.getElementById('sidebarProfilePic');
            const sIcon = document.getElementById('sidebarProfileIcon');
            const bnavImg = document.getElementById('bnavProfilePic');
            const bnavIcon = document.getElementById('bnavProfileIcon');

            if (userProfile.photoURL) {
                if (imgEl) { imgEl.src = userProfile.photoURL; imgEl.classList.remove('hidden'); }
                if (iconEl) iconEl.classList.add('hidden');
                if (sImg) { sImg.src = userProfile.photoURL; sImg.classList.remove('hidden'); }
                if (sIcon) sIcon.classList.add('hidden');
                if (bnavImg) { bnavImg.src = userProfile.photoURL; bnavImg.classList.remove('hidden'); }
                if (bnavIcon) bnavIcon.classList.add('hidden');
            } else {
                if (imgEl) imgEl.classList.add('hidden');
                if (iconEl) iconEl.classList.remove('hidden');
                if (sImg) sImg.classList.add('hidden');
                if (sIcon) sIcon.classList.remove('hidden');
                if (bnavImg) bnavImg.classList.add('hidden');
                if (bnavIcon) bnavIcon.classList.remove('hidden');
            }
            
            let et = 0;
            if (userProfile.premiumExpiry) et = typeof userProfile.premiumExpiry.toDate === 'function' ? userProfile.premiumExpiry.toDate().getTime() : new Date(userProfile.premiumExpiry).getTime();
            // When admin turns OFF premium launch, treat everyone as non-premium (no blue tick / plan UI)
            isUserPremium = isPremiumSystemLive() && et > Date.now();
            const statusEl = document.getElementById('profileVerifyStatus');
            const verifyBtn = document.getElementById('profileVerifyBtn');
            const bBadge = document.getElementById('profileBlueBadge');
            const sBadge = document.getElementById('sidebarBlueBadge');
            
            if (isUserPremium) {
                statusEl.innerHTML = '<i data-lucide="shield-check" class="w-3 h-3"></i> Verified';
                statusEl.className = 'text-xs font-bold text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/30 flex items-center gap-1';
                verifyBtn.classList.add('hidden');
                if (bBadge) bBadge.classList.remove('hidden');
                if (sBadge) sBadge.classList.remove('hidden');
            } else {
                statusEl.innerHTML = '<i data-lucide="x-circle" class="w-3 h-3"></i> Unverified';
                statusEl.className = 'text-xs font-bold text-slate-400 bg-slate-800/80 px-3 py-1 rounded-full border border-slate-700 flex items-center gap-1';
                verifyBtn.classList.remove('hidden');
                if (bBadge) bBadge.classList.add('hidden');
                if (sBadge) sBadge.classList.add('hidden');
            }
            if (nameEl) nameEl.textContent = userProfile.fullName || 'নাগরিক';
            if (emailEl) emailEl.textContent = userProfile.email || '—';
            updateCurrentPlanDisplay();
            refreshIcons();
        }
        // সরাসরি অ্যাডমিন সাপোর্ট চ্যাট খোলে (মেসেজ লিস্ট এড়িয়ে)
        window.openAdminChatDirect = () => {
            if (isForcedProfileMode) return;
            window.switchTab('chat');
            if (currentTab === 'chat' && typeof window.mesesuOpenAdmin === 'function') {
                window.mesesuOpenAdmin();
                setTimeout(() => focusChatInput(), 400);
            }
        };
        window.openSupportFromProfile = () => { if (isForcedProfileMode) return; closeEditProfileModal(); window.openAdminChatDirect(); };
        

        // ========== PROFILE EDIT LOCK (3 days, account based) ==========
        // Name, mobile, district and upazila are locked for 3 days after registration/profile completion
        // and after every edit of those fields. Profile picture is never locked.
        const PROFILE_LOCK_MS = 3 * 24 * 60 * 60 * 1000;
        let serverClockOffsetMs = 0;
        function serverNow() { return Date.now() + serverClockOffsetMs; }
        async function syncServerClock(uid) {
            // lastLogin was just written with serverTimestamp(); reading it back from the server gives the real server time
            const t0 = Date.now();
            const s = await getDocFromServer(doc(db, 'users', uid));
            const ll = s.exists() ? s.data().lastLogin : null;
            if (ll && typeof ll.toMillis === 'function') serverClockOffsetMs = ll.toMillis() - t0;
        }
        function getProfileLockInfo(profile) {
            const p = profile || userProfile;
            if (isForcedProfileMode || !p || !p.profileEditedAt) return { locked: false, remainingMs: 0 };
            const e = p.profileEditedAt;
            const ms = typeof e.toMillis === 'function' ? e.toMillis() : (e.seconds ? e.seconds * 1000 : null);
            if (ms == null) return { locked: false, remainingMs: 0 };
            const remaining = ms + PROFILE_LOCK_MS - serverNow();
            return { locked: remaining > 0, remainingMs: Math.max(0, remaining) };
        }
        function formatLockRemaining(ms) {
            const bn = (n) => Number(n).toLocaleString('bn-BD');
            const day = 24 * 60 * 60 * 1000, hour = 60 * 60 * 1000;
            const d = Math.floor(ms / day);
            const h = Math.ceil((ms % day) / hour);
            if (d > 0) return h > 0 && h < 24 ? `${bn(d)} দিন ${bn(h)} ঘণ্টা` : `${bn(d + (h >= 24 ? 1 : 0))} দিন`;
            return h > 0 ? `${bn(h)} ঘণ্টা` : 'কিছুক্ষণ';
        }
        function applyProfileLockUI() {
            const info = getProfileLockInfo();
            ['editFullName', 'editPhone', 'editDistrict', 'editUpazila'].forEach(id => {
                const el = document.getElementById(id);
                if (!el) return;
                el.disabled = info.locked;
                el.classList.toggle('opacity-60', info.locked);
                el.classList.toggle('cursor-not-allowed', info.locked);
            });
            const note = document.getElementById('editProfileLockNotice');
            if (note) {
                note.classList.toggle('hidden', !info.locked);
                const txt = document.getElementById('editProfileLockText');
                if (txt && info.locked) txt.textContent = `নাম, মোবাইল নম্বর, জেলা ও উপজেলা আর ${formatLockRemaining(info.remainingMs)} পর পরিবর্তন করতে পারবেন। প্রোফাইল ছবি যেকোনো সময় পরিবর্তন করা যাবে।`;
            }
            refreshIcons();
        }

        window.openEditProfileModal = (force = false) => {
            if (!userProfile) return showToast('প্রথমে লগইন করুন', 'circle-x', 'text-rose-400');
            
            isForcedProfileMode = force;
            
            document.getElementById('editFullName').value = userProfile.fullName || '';
            document.getElementById('editPhone').value = userProfile.phone || '';
            document.getElementById('editDistrict').value = userProfile.district || '';
            document.getElementById('editUpazila').value = userProfile.upazila || '';
            const passwordSetupSection = document.getElementById('googlePasswordSetupSection');
            const hasPasswordProvider = !!currentUser?.providerData?.some(p => p.providerId === 'password');
            const isGoogleAccount = !!currentUser?.providerData?.some(p => p.providerId === 'google.com');
            if (passwordSetupSection) passwordSetupSection.classList.toggle('hidden', !(isGoogleAccount && !hasPasswordProvider));
            const googlePass = document.getElementById('googleNewPassword');
            const googlePassConfirm = document.getElementById('googleConfirmPassword');
            if (googlePass) googlePass.value = '';
            if (googlePassConfirm) googlePassConfirm.value = '';
            const pv = document.getElementById('editProfilePicPreview');
            const ph = document.getElementById('editProfilePicPlaceholder');
            if (userProfile.photoURL) { pv.src = userProfile.photoURL; pv.classList.remove('hidden'); ph.classList.add('hidden'); }
            else { pv.src = ''; pv.classList.add('hidden'); ph.classList.remove('hidden'); }
            selectedProfilePicFile = null;
            document.getElementById('profilePicInput').value = '';
            applyProfileLockUI();
            
            const m = document.getElementById('editProfileModal');
            m.classList.remove('hidden'); m.classList.add('flex');
            document.body.classList.add('overflow-hidden');
            
            const closeBtn = m.querySelector('button[onclick="closeEditProfileModal()"]');
            const headerText = m.querySelector('.bg-gradient-to-r h3');
            
            if (isForcedProfileMode) {
                if (closeBtn) closeBtn.style.display = 'none';
                if (headerText) headerText.innerHTML = '<i data-lucide="shield-alert" class="w-4 h-4 text-amber-400"></i> প্রোফাইল সম্পূর্ণ করুন';
            } else {
                if (closeBtn) closeBtn.style.display = 'flex';
                if (headerText) headerText.innerHTML = '<i data-lucide="pencil" class="w-4 h-4"></i> প্রোফাইল এডিট';
            }
            
            refreshIcons();
        };
        
        window.closeEditProfileModal = () => {
            if (isForcedProfileMode) {
                showToast('হোমপেজে যেতে হলে আগে আপনার প্রোফাইল সম্পূর্ণ করুন!', 'lock', 'text-rose-400');
                return; 
            }
            const m = document.getElementById('editProfileModal');
            m.classList.add('hidden'); m.classList.remove('flex');
            document.body.classList.remove('overflow-hidden');
        };
        
        window.handleEditProfileSubmit = async (e) => {
            e.preventDefault();
            if (!currentUser) return showToast('প্রথমে লগইন করুন', 'circle-x', 'text-rose-400');
            if (!firebaseReady) return showToast('Firebase কনফিগার হয়নি', 'triangle-alert', 'text-rose-400');
            // Re-check the lock against the latest server copy (not only the local state)
            let lockInfo = getProfileLockInfo();
            try {
                const fresh = await getDocFromServer(doc(db, 'users', currentUser.uid));
                if (fresh.exists()) lockInfo = getProfileLockInfo(fresh.data());
            } catch (e) {}
            const locked = lockInfo.locked;
            const fullName = locked ? (userProfile.fullName || '') : document.getElementById('editFullName').value.trim();
            const phone = locked ? (userProfile.phone || '') : document.getElementById('editPhone').value.trim();
            const district = locked ? (userProfile.district || '') : document.getElementById('editDistrict').value.trim();
            const upazila = locked ? (userProfile.upazila || '') : document.getElementById('editUpazila').value.trim();
            if (locked) {
                if (!selectedProfilePicFile) return showToast(`নাম, মোবাইল ও ঠিকানা আর ${formatLockRemaining(lockInfo.remainingMs)} পর পরিবর্তন করতে পারবেন। ছবি বদলাতে চাইলে নতুন ছবি বাছুন।`, 'lock', 'text-amber-400');
            } else {
                if (fullName.length < 2) return showToast('সঠিক নাম দিন', 'circle-x', 'text-rose-400');
                if (!/^01[3-9]\d{8}$/.test(phone)) return showToast('সঠিক মোবাইল নম্বর দিন', 'circle-x', 'text-rose-400');
                if (!district) return showToast('জেলা নির্বাচন করুন', 'circle-x', 'text-rose-400');
                if (!upazila) return showToast('উপজেলা নির্বাচন করুন', 'circle-x', 'text-rose-400');
            }
            
            const btn = document.getElementById('editProfileSaveBtn');
            const passwordSetupSection = document.getElementById('googlePasswordSetupSection');
            const pendingGooglePassword = document.getElementById('googleNewPassword')?.value || '';
            const pendingGooglePasswordConfirm = document.getElementById('googleConfirmPassword')?.value || '';
            const shouldLinkGooglePassword = !!currentUser?.providerData?.some(p => p.providerId === 'google.com') &&
                !currentUser?.providerData?.some(p => p.providerId === 'password');
            if (shouldLinkGooglePassword && (pendingGooglePassword || pendingGooglePasswordConfirm)) {
                if (pendingGooglePassword.length < 6) return showToast('নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।', 'circle-x', 'text-rose-400');
                if (pendingGooglePassword !== pendingGooglePasswordConfirm) return showToast('নতুন পাসওয়ার্ড ও নিশ্চিতকরণ মিলছে না।', 'circle-x', 'text-rose-400');
            }
            btn.disabled = true; btn.innerHTML = '<i data-lucide="loader-circle" class="w-4 h-4 animate-spin"></i> সংরক্ষণ...'; refreshIcons();
            try {
                let photoURL = userProfile.photoURL || '';
                if (selectedProfilePicFile) {
                    btn.innerHTML = '<i data-lucide="loader-circle" class="w-4 h-4 animate-spin"></i> ছবি আপলোড...'; refreshIcons();
                    photoURL = await uploadToCloudinary(selectedProfilePicFile);
                }
                const detailsChanged = !locked && (fullName !== (userProfile.fullName || '') || phone !== (userProfile.phone || '') || district !== (userProfile.district || '') || upazila !== (userProfile.upazila || ''));
                const startLock = !locked && (isForcedProfileMode || detailsChanged);
                const payload = locked ? { photoURL } : { fullName, phone, district, upazila, photoURL };
                if (startLock) payload.profileEditedAt = serverTimestamp();
                await setDoc(doc(db, 'users', currentUser.uid), payload, { merge: true });

                // Google users may optionally link an email/password credential to this SAME Firebase account.
                const googlePassword = document.getElementById('googleNewPassword')?.value || '';
                const googlePasswordConfirm = document.getElementById('googleConfirmPassword')?.value || '';
                const needsPasswordLink = !!currentUser?.providerData?.some(p => p.providerId === 'google.com') &&
                    !currentUser?.providerData?.some(p => p.providerId === 'password');
                if (needsPasswordLink && (googlePassword || googlePasswordConfirm)) {
                    if (!currentUser.email) throw new Error('এই Google অ্যাকাউন্টে ব্যবহারযোগ্য ইমেইল পাওয়া যায়নি।');
                    const emailCredential = EmailAuthProvider.credential(currentUser.email, googlePassword);
                    await linkWithCredential(currentUser, emailCredential);
                    if (passwordSetupSection) passwordSetupSection.classList.add('hidden');
                    document.getElementById('googleNewPassword').value = '';
                    document.getElementById('googleConfirmPassword').value = '';
                    showToast('এই অ্যাকাউন্টে ইমেইল ও পাসওয়ার্ড লগইনও চালু হয়েছে।', 'check-circle', 'text-violet-400');
                }
                userProfile = { ...userProfile, ...payload };
                if (startLock) userProfile.profileEditedAt = { seconds: Math.floor(serverNow() / 1000) };
                updateProfileUI();
                applyProfileLockUI();
                
                if (isForcedProfileMode) {
                    if (isProfileComplete(userProfile)) {
                        isForcedProfileMode = false;
                        document.body.classList.remove('force-profile-mode');
                        
                        const m = document.getElementById('editProfileModal');
                        const closeBtn = m.querySelector('button[onclick="closeEditProfileModal()"]');
                        if (closeBtn) closeBtn.style.display = 'flex';
                        
                        closeEditProfileModal();
                        switchTab('services');
                        showToast('অভিনন্দন! আপনার প্রোফাইল সম্পূর্ণ হয়েছে।', 'sparkles', 'text-violet-400');
                    } else {
                        showToast('মোবাইল, জেলা ও উপজেলা সঠিকভাবে পূরণ করুন!', 'circle-x', 'text-rose-400');
                    }
                } else {
                    showToast(startLock ? 'প্রোফাইল আপডেট হয়েছে! পরবর্তী ৩ দিন নাম, মোবাইল ও ঠিকানা পরিবর্তন করা যাবে না।' : 'প্রোফাইল আপডেট হয়েছে!', 'circle-check', 'text-violet-400');
                    closeEditProfileModal();
                }
                
            } catch (err) {
                console.error('Profile save / Google password linking failed:', err);
                let message = err?.message || 'অজানা সমস্যা';
                if (err?.code === 'auth/email-already-in-use' || err?.code === 'auth/credential-already-in-use') {
                    message = 'এই ইমেইল দিয়ে আগে থেকেই অন্য একটি অ্যাকাউন্ট রয়েছে। সেই অ্যাকাউন্টে লগইন করে সাপোর্টের সাহায্য নিন।';
                } else if (err?.code === 'auth/weak-password') {
                    message = 'পাসওয়ার্ডটি আরও শক্তিশালী করুন (কমপক্ষে ৬ অক্ষর)।';
                }
                showToast('ব্যর্থ: ' + message, 'circle-x', 'text-rose-400');
            }
            finally { btn.disabled = false; btn.innerHTML = '<i data-lucide="save" class="w-4 h-4"></i> সংরক্ষণ করুন'; refreshIcons(); }
        };
        
        document.getElementById('editProfileModal')?.addEventListener('click', (e) => { if (e.target.id === 'editProfileModal') closeEditProfileModal(); });

        // ========== TAB SWITCH ==========
        window.switchTab = (tabName) => {
            if (isForcedProfileMode && tabName !== 'profile') {
                showToast('অনুগ্রহ করে আগে প্রোফাইল সম্পূর্ণ করুন!', 'shield-alert', 'text-rose-400');
                return;
            }
            // Premium system hidden by admin
            if (!isPremiumSystemLive() && (tabName === 'subscription' || tabName === 'payment')) {
                showToast('প্রিমিয়াম সাবস্ক্রিপশন বর্তমানে উপলব্ধ নয়', 'crown', 'text-slate-400');
                return;
            }
            if (!currentUser && !['portfolio', 'services', 'emergency', 'blood', 'news', 'launch', 'train'].includes(tabName)) {
                showAuthScreen(); switchAuthTab('login'); return;
            }
            currentTab = tabName;
            // জরুরি সেকশন ছেড়ে অন্য পেজে গেলে লাল কল বাটন আগের রঙে ফিরবে
            if (typeof aeEmgClearRed === 'function') { try { if (tabName !== 'emergency') aeEmgClearRed('emergency'); if (tabName !== 'blood') aeEmgClearRed('blood'); } catch (e) {} }
            if (tabName !== 'blood' && typeof aeBloodVideoReset === 'function') { try { aeBloodVideoReset(); } catch (e) {} }
            if (tabName !== 'map') { try { sessionStorage.setItem('amar-elaka-tab', tabName); } catch (e) {} }
            if (tabName !== 'chat' && typeof mesesuStopPeerWatchers === 'function') { try { mesesuStopPeerWatchers(); } catch (e) {} }
            // রক্তদাতা সেকশন ছেড়ে গেলে জেলা-ফিল্টার টগল অটো অফ
            if (tabName !== 'blood' && typeof resetBloodDistrictFilter === 'function') {
                resetBloodDistrictFilter();
            }
            if (tabName === 'chat') {
                document.body.classList.add('chat-active');
            } else {
                document.body.classList.remove('chat-active');
            }
            // যেকোনো ট্যাব সুইচে নোটিফ পেজ বন্ধ
            if (document.body.classList.contains('notif-page-open') && typeof closeNotifPanel === 'function') {
                try { closeNotifPanel(); } catch (e) {}
            }

            document.querySelectorAll('.tab-view').forEach(el => el.classList.add('hidden'));
            document.querySelectorAll('.tab-btn').forEach(el => { el.className = 'tab-btn px-4 py-2 rounded-xl text-xs font-medium text-slate-300 hover:bg-violet-950/60 transition flex items-center gap-2 border border-transparent'; });
            document.querySelectorAll('.bottom-nav-btn').forEach(el => el.classList.remove('active'));
            const view = document.getElementById(`view-${tabName}`);
            if (view) view.classList.remove('hidden');
            const tab = document.getElementById(`tab-${tabName}`);
            if (tab) tab.className = 'tab-btn px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 bg-gradient-to-r from-violet-600 to-violet-600 text-white shadow-lg shadow-violet-600/40';
            const bnav = document.getElementById(`bnav-${tabName}`);
            if (bnav) bnav.classList.add('active');
            // Header messenger/chat icon highlight
            const headerChat = document.getElementById('headerChatBtn');
            if (headerChat) headerChat.classList.toggle('header-chat-active', tabName === 'chat');
            const showSearch = ['services', 'emergency', 'blood', 'favorites'].includes(tabName);
            document.getElementById('searchContainerDesktop')?.classList.toggle('show', showSearch);
            document.getElementById('searchContainerMobile')?.classList.toggle('hidden', !showSearch);
            // তাপমাত্রা ব্যাজ শুধু হোমপেজে (services) দেখাবে
            const homeTempBadge = document.getElementById('homeTempBadge');
            if (homeTempBadge) {
                homeTempBadge.hidden = tabName !== 'services';
                if (tabName === 'services') { try { updateHomeTemp(); } catch (e) {} }
            }
            const isEmergencyTab = tabName === 'emergency';
            const isBloodTab = tabName === 'blood';
            ['shareEmergencyBtnDesktop','shareEmergencyBtnMobile'].forEach(id => document.getElementById(id)?.classList.toggle('hidden', !isEmergencyTab));
            ['shareBloodBtnDesktop','shareBloodBtnMobile'].forEach(id => document.getElementById(id)?.classList.toggle('hidden', !isBloodTab));

            const addBtnDesktop = document.getElementById('addEmergencyBtnDesktop');
            const addBtnMobile = document.getElementById('addEmergencyBtnMobile');
            if (tabName === 'emergency') {
                addBtnDesktop?.classList.remove('hidden');
                addBtnMobile?.classList.remove('hidden');
            } else {
                addBtnDesktop?.classList.add('hidden');
                addBtnMobile?.classList.add('hidden');
            }
            const addBloodBtnDesktop = document.getElementById('addBloodBtnDesktop');
            const addBloodBtnMobile = document.getElementById('addBloodBtnMobile');
            if (tabName === 'blood') {
                addBloodBtnDesktop?.classList.remove('hidden');
                addBloodBtnMobile?.classList.remove('hidden');
            } else {
                addBloodBtnDesktop?.classList.add('hidden');
                addBloodBtnMobile?.classList.add('hidden');
            }

            const si = document.getElementById('searchInput'); if (si) si.value = '';
            const sm = document.getElementById('searchInputMobile'); if (sm) sm.value = '';
            updateSearchPlaceholders(tabName);
            
            renderNotices();
            if (tabName === 'subscription' || tabName === 'payment' || tabName === 'settings') updateCurrentPlanDisplay();
            if (tabName === 'chat') {
                if (typeof mesesuShowInbox === 'function') mesesuShowInbox();
                updateUnreadBadge();
            } else updateUnreadBadge();
            
            if (tabName === 'favorites') {
                loadUserFavorites();
            }
            if (tabName === 'news' && typeof newsOnOpen === 'function') { try { newsOnOpen(); } catch (e) {} }
            if (tabName === 'launch' && typeof launchOnOpen === 'function') { try { launchOnOpen(); } catch (e) {} }
            if (tabName === 'train' && typeof trainOnOpen === 'function') { try { trainOnOpen(); } catch (e) {} }
            if (tabName === 'map' && typeof mapOnOpen === 'function') { try { mapOnOpen(); } catch (e) { console.warn('map open', e); } }
            if (tabName !== 'map' && typeof mapOnClose === 'function') { try { mapOnClose(); } catch (e) {} }
            if (tabName === 'weather') {
                try { weatherOnOpen(); } catch (e) { console.warn('weather open', e); }
            }

            const bottomNav = document.getElementById('bottomNav');
            if (bottomNav) {
                // চ্যাট ইনবক্সে নিচের নেভ দেখাবে; থ্রেডে লুকানো থাকবে
                if (tabName === 'chat' && document.body.classList.contains('chat-thread')) {
                    bottomNav.classList.add('nav-hidden');
                } else {
                    bottomNav.classList.remove('nav-hidden');
                }
            }
            if (tabName !== 'chat') {
                document.body.classList.remove('chat-thread', 'chat-kb-open');
                document.documentElement.style.setProperty('--kb-offset', '0px');
            }
            lastScrollTop = 0;

            refreshIcons();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        };

        // Section-aware search placeholder text
        function updateSearchPlaceholders(tabName) {
            const placeholders = {
                services: 'সেবা, হাসপাতাল বা টেকনিশিয়ান খুঁজুন...',
                favorites: 'সেবা, হাসপাতাল বা টেকনিশিয়ান খুঁজুন...',
                emergency: 'জরুরি সেবা খুঁজুন...',
                blood: 'রক্তদাতা খুঁজুন যেমন রহিম, ও পজেটিভ...'
            };
            const ph = placeholders[tabName] || placeholders.services;
            const si = document.getElementById('searchInput');
            const sm = document.getElementById('searchInputMobile');
            if (si) si.placeholder = ph;
            if (sm) sm.placeholder = ph;
        }
        function getSearchValue() {
            const si = document.getElementById('searchInput');
            const sm = document.getElementById('searchInputMobile');
            return String((si && si.value) || (sm && sm.value) || '').toLowerCase().trim();
        }
        let searchDebounceTimer = null;
        let searchFetchInFlight = null;
        window.handleSearch = (el) => {
            if (isForcedProfileMode) return;
            const val = el.value;
            const si = document.getElementById('searchInput'); if (si && si !== el) si.value = val;
            const sm = document.getElementById('searchInputMobile'); if (sm && sm !== el) sm.value = val;

            // Debounce to stop card shake from re-animating on every keystroke
            if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
            searchDebounceTimer = setTimeout(async () => {
                const search = String(val || '').trim().toLowerCase();
                if (currentTab === 'services') {
                    if (search) {
                        if (!allServicesFullCache) {
                            if (searchFetchInFlight) {
                                try { await searchFetchInFlight; } catch (e) {}
                            } else {
                                searchFetchInFlight = (async () => {
                                    const allIds = allServiceIds.length ? allServiceIds : await fetchAllServicesData();
                                    if (!allServiceIds.length) allServiceIds = allIds;
                                    allServicesFullCache = allIds.map(id => serviceDataCache.get(id)).filter(Boolean);
                                })();
                                try { await searchFetchInFlight; } finally { searchFetchInFlight = null; }
                            }
                        }
                        renderServices(true);
                    } else {
                        allServicesFullCache = null;
                        renderServices(true);
                    }
                } else if (currentTab === 'emergency') renderEmergency();
                else if (currentTab === 'blood') filterBloodDonors();
                else if (currentTab === 'favorites') renderFavorites();
            }, 220);
        };
        function serviceMatchesMyUpazila(s) {
            const upa = (userProfile && userProfile.upazila) ? String(userProfile.upazila).trim().toLowerCase() : '';
            if (!upa) return true;
            const u = String(s.upazila || '').trim().toLowerCase();
            const loc = String(s.location || '').trim().toLowerCase();
            const dist = String(s.district || '').trim().toLowerCase();
            return u === upa || u.includes(upa) || loc.includes(upa) || dist.includes(upa);
        }

        window.filterCategory = (catId) => {
            if (isForcedProfileMode) return;
            // উপজেলা চিপ = লোকেশন টগল (ক্যাটাগরি সিলেকশন অপরিবর্তিত থাকে)
            if (catId === MY_UPAZILA_CAT) {
                if (!currentUser) {
                    showAuthScreen(); switchAuthTab('login'); return;
                }
                const userUpazila = (userProfile && userProfile.upazila) ? String(userProfile.upazila).trim() : '';
                if (!userUpazila) {
                    showToast('প্রোফাইলে উপজেলা যোগ করুন', 'map-pin', 'text-amber-400');
                    return;
                }
                myUpazilaFilterOn = !myUpazilaFilterOn;
                renderCategoryChips();
                const si = document.getElementById('searchInput'); if (si) si.value = '';
                const sm = document.getElementById('searchInputMobile'); if (sm) sm.value = '';
                loadServiceBatch(true);
                return;
            }
            if (activeCategory === catId) return;
            activeCategory = catId;
            renderCategoryChips();
            const si = document.getElementById('searchInput'); if (si) si.value = '';
            const sm = document.getElementById('searchInputMobile'); if (sm) sm.value = '';
            loadServiceBatch(true);
        };
        function renderCategoryChips() {
            const container = document.getElementById('categoryChips');
            if (!container) return;
            const userUpazila = (currentUser && userProfile && userProfile.upazila) ? String(userProfile.upazila).trim() : '';
            if (!userUpazila) myUpazilaFilterOn = false;
            // Build chip list: সকল সেবা → [ব্যক্তিগত উপজেলা টগল] → other categories
            const chips = [];
            const allCat = categories.find(c => c.id === 'all') || { id: 'all', name: 'সকল সেবা', icon: 'fa-border-all' };
            chips.push(allCat);
            if (userUpazila) {
                chips.push({ id: MY_UPAZILA_CAT, name: userUpazila, icon: 'fa-map-marker-alt', isUpazila: true });
            }
            categories.filter(c => c.id !== 'all').slice(0, 7).forEach(c => chips.push(c));
            container.innerHTML = chips.map(cat => {
                const iconName = cat.isUpazila ? 'map-pin' : faToLucide(cat.icon);
                const isActive = cat.isUpazila ? myUpazilaFilterOn : (activeCategory === cat.id);
                const activeCls = cat.isUpazila
                    ? 'bg-gradient-to-r from-violet-600 to-violet-600 text-white border-violet-400 shadow-lg shadow-violet-600/40'
                    : 'bg-gradient-to-r from-violet-600 to-violet-600 text-white border-violet-500 shadow-lg shadow-violet-600/40';
                const idleCls = 'bg-[#181127] text-slate-300 border-violet-900/50 hover:border-violet-600/60';
                return `<button type="button" onclick="filterCategory('${esc(cat.id)}')" class="px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition border flex items-center gap-1 ${isActive ? activeCls : idleCls}" aria-pressed="${isActive ? 'true' : 'false'}">
                    <i data-lucide="${esc(iconName)}" class="w-3.5 h-3.5"></i><span>${esc(cat.name)}</span>
                </button>`;
            }).join('');
            refreshIcons();
        }

        // ========== NOTICES ==========
        function noticeDate(value) {
            if (!value) return null;
            if (typeof value.toDate === 'function') return value.toDate();
            if (value.seconds) return new Date(value.seconds * 1000);
            const d = new Date(value); return Number.isNaN(d.getTime()) ? null : d;
        }
        function isNoticeVisible(item, now = new Date()) {
            const active = item.isActive === true || item.active === true || item.status === 'published';
            if (!active) return false;
            const s = noticeDate(item.publishAt || item.startsAt || item.startAt);
            const e = noticeDate(item.expiresAt || item.endAt);
            if (s && s > now) return false;
            if (e && e <= now) return false;
            return true;
        }
        function noticePriority(item) {
            const raw = String(item.priority || item.importance || 'সাধারণ').toLowerCase();
            if (['urgent', 'জরুরি'].includes(raw)) return { label: 'জরুরি', style: 'bg-rose-500/15 text-rose-300 border-rose-500/40', icon: 'triangle-alert', card: 'border-rose-500/40' };
            if (['important', 'গুরুত্বপূর্ণ'].includes(raw)) return { label: 'গুরুত্বপূর্ণ', style: 'bg-amber-500/15 text-amber-300 border-amber-500/40', icon: 'circle-alert', card: 'border-amber-500/35' };
            return { label: 'সাধারণ', style: 'bg-violet-500/15 text-violet-300 border-violet-500/40', icon: 'megaphone', card: 'border-violet-500/30' };
        }
        function buildNoticeCardHTML(item) {
            const p = noticePriority(item);
            const title = esc(item.title || item.heading || 'নোটিশ');
            const body = esc(item.description || item.details || item.message || 'বিস্তারিত দেওয়া হয়নি।');
            const date = noticeDate(item.publishAt || item.startsAt || item.createdAt);
            const dl = date ? date.toLocaleString('bn-BD', { dateStyle: 'medium', timeStyle: 'short' }) : '';
            return `<article onclick="openNoticeModal('${esc(item.id)}')" class="notice-card rounded-xl border ${p.card} bg-gradient-to-br from-[#181127] to-[#0b0714] p-3 shadow-md shadow-black/20 cursor-pointer hover:border-violet-500 transition-colors w-full">
                <div class="flex items-center gap-3">
                    <span class="w-8 h-8 rounded-lg ${p.style} border flex items-center justify-center shrink-0"><i data-lucide="${p.icon}" class="w-3.5 h-3.5"></i></span>
                    <div class="min-w-0 flex-1">
                        <div class="flex items-center justify-between gap-2"><h3 data-user-content="true" class="text-sm font-bold text-white truncate leading-tight">${title}</h3><i data-lucide="chevron-right" class="w-4 h-4 text-slate-500 shrink-0"></i></div>
                        <p data-user-content="true" class="mt-0.5 text-[11px] text-slate-400 line-clamp-1">${body}</p>
                        <div class="flex items-center gap-2 mt-1">
                            <span class="text-[9px] px-1.5 py-0.5 rounded-md border ${p.style} font-bold">${p.label}</span>
                            ${dl ? `<span class="text-[9px] text-slate-500 flex items-center gap-1"><i data-lucide="clock" class="w-2.5 h-2.5"></i>${esc(dl)}</span>` : ''}
                        </div>
                    </div>
                </div>
            </article>`;
        }
        function updateActiveNoticeCard() {
            const list = document.getElementById('noticesList');
            if (!list || currentVisibleNotices.length === 0) return;
            if (currentNoticeIndex >= currentVisibleNotices.length) currentNoticeIndex = 0;
            const item = currentVisibleNotices[currentNoticeIndex];
            list.innerHTML = buildNoticeCardHTML(item);
            refreshIcons();
        }
        function setupNoticeAutoSlide() {
            if (noticeSliderInterval) clearInterval(noticeSliderInterval);
            if (currentVisibleNotices.length <= 1) return;
            const listEl = document.getElementById('noticesList');
            if (!listEl) return;
            let isHovered = false;
            listEl.onmouseenter = () => { isHovered = true; };
            listEl.onmouseleave = () => { isHovered = false; };
            listEl.ontouchstart = () => { isHovered = true; };
            listEl.ontouchend = () => { isHovered = false; };
            noticeSliderInterval = setInterval(() => {
                if (isHovered) return;
                listEl.style.opacity = '0';
                setTimeout(() => {
                    currentNoticeIndex = (currentNoticeIndex + 1) % currentVisibleNotices.length;
                    updateActiveNoticeCard();
                    listEl.style.opacity = '1';
                }, 500);
            }, 5000);
        }
        function renderNotices() {
            if (isForcedProfileMode) return;
            const section = document.getElementById('noticesSection');
            if (!section) return;
            if (currentTab !== 'services') { 
                section.classList.add('hidden'); 
                if (noticeSliderInterval) clearInterval(noticeSliderInterval);
                return; 
            }
            const now = new Date();
            currentVisibleNotices = notices.filter(n => isNoticeVisible(n, now)).sort((a, b) => {
                const score = v => ['urgent', 'জরুরি'].includes(String(v).toLowerCase()) ? 3 : (['important', 'গুরুত্বপূর্ণ'].includes(String(v).toLowerCase()) ? 2 : 1);
                return score(b.priority || b.importance) - score(a.priority || a.importance) ||
                    ((noticeDate(b.publishAt || b.startsAt)?.getTime() || 0) - (noticeDate(a.publishAt || a.startsAt)?.getTime() || 0));
            });
            if (!currentVisibleNotices.length) { 
                section.classList.add('hidden'); 
                document.getElementById('noticesList').innerHTML = ''; 
                if (noticeSliderInterval) clearInterval(noticeSliderInterval);
                return; 
            }
            section.classList.remove('hidden');
            if (currentNoticeIndex >= currentVisibleNotices.length) currentNoticeIndex = 0;
            updateActiveNoticeCard();
            setupNoticeAutoSlide();
        }
        window.openNoticeModal = (id) => {
            if (isForcedProfileMode) return;
            const item = notices.find(n => n.id === id && isNoticeVisible(n));
            if (!item) { showToast('নোটিশটি আর সক্রিয় নেই', 'info', 'text-amber-400'); renderNotices(); return; }
            const p = noticePriority(item);
            const content = document.getElementById('noticeModalContent');
            document.getElementById('noticeModalTitle').textContent = item.title || item.heading || 'নোটিশের বিস্তারিত';
            const date = noticeDate(item.publishAt || item.startsAt || item.createdAt);
            const expiry = noticeDate(item.expiresAt || item.endAt);
            const img = item.imageUrl || item.image || '';
            const safe = /^https:\/\//i.test(img) ? img : '';
            content.innerHTML = `
                <div class="mb-3"><span class="inline-flex text-[11px] px-3 py-1 rounded-full border ${p.style}">${p.label}</span></div>
                ${safe ? `<img src="${esc(safe)}" alt="নোটিশ" loading="lazy" class="w-full max-h-64 object-cover rounded-2xl mb-3 border border-violet-900/50">` : ''}
                <p class="whitespace-pre-wrap leading-relaxed text-slate-200 text-sm">${esc(item.description || item.details || item.message || 'বিস্তারিত দেওয়া হয়নি।')}</p>
                ${date ? `<p class="mt-3 text-[11px] text-slate-500 flex items-center gap-1"><i data-lucide="calendar" class="w-3 h-3"></i>প্রকাশ: ${esc(date.toLocaleString('bn-BD'))}</p>` : ''}
                ${expiry ? `<p class="mt-1 text-[11px] text-slate-500 flex items-center gap-1"><i data-lucide="clock" class="w-3 h-3"></i>মেয়াদ: ${esc(expiry.toLocaleString('bn-BD'))}</p>` : ''}`;
            const m = document.getElementById('noticeModal');
            m.classList.remove('hidden'); m.classList.add('flex');
            document.body.classList.add('overflow-hidden');
            refreshIcons();
        };
        window.closeNoticeModal = () => {
            const m = document.getElementById('noticeModal');
            m.classList.add('hidden'); m.classList.remove('flex');
            document.body.classList.remove('overflow-hidden');
        };
        document.getElementById('noticeModal')?.addEventListener('click', (e) => { if (e.target.id === 'noticeModal') closeNoticeModal(); });

        // ========== TERMS ACCORDION ==========
        window.toggleTermsAccordion = (id, btn) => {
            const content = document.getElementById(id);
            const icon = btn.querySelector('i[data-lucide="chevron-down"]');
            
            if (content.classList.contains('hidden')) {
                content.classList.remove('hidden');
                if(icon) icon.style.transform = 'rotate(180deg)';
                btn.classList.add('bg-violet-900/10');
            } else {
                content.classList.add('hidden');
                if(icon) icon.style.transform = 'rotate(0deg)';
                btn.classList.remove('bg-violet-900/10');
            }
        };

        // ========== SERVICES: FAVORITES ==========
        async function loadUserFavorites() {
            if (!currentUser || !firebaseReady) { 
                userFavorites = new Set(); 
                favoritesCache = [];
                favoritesLoaded = true; 
                renderFavorites();
                return; 
            }
            try {
                const favSnap = await getDocs(collection(db, 'users', currentUser.uid, 'favorites'));
                const favIds = favSnap.docs.map(d => d.id);
                userFavorites = new Set(favIds);
                let favServices = [];
                if (favIds.length > 0) {
                    for (let i = 0; i < favIds.length; i += 10) {
                        const chunk = favIds.slice(i, i + 10);
                        const q = query(collection(db, 'services'), where('__name__', 'in', chunk));
                        const snap = await getDocs(q);
                        snap.forEach(doc => { favServices.push({ id: doc.id, ...doc.data() }); });
                    }
                }
                favoritesCache = favServices; 
            } catch (e) { 
                console.warn('Load favorites failed', e); 
                userFavorites = new Set(); 
                favoritesCache = [];
            }
            favoritesLoaded = true;
            renderFavorites();
        }

        function renderFavorites() {
            if (isForcedProfileMode) return;
            const grid = document.getElementById('favoritesGrid');
            const countEl = document.getElementById('favCountText');
            if (!grid) return;
            if (!favoritesLoaded) {
                grid.innerHTML = `<div class="col-span-full text-center py-10"><i data-lucide="loader-circle" class="w-8 h-8 animate-spin mx-auto text-violet-500"></i></div>`;
                if (countEl) countEl.textContent = 'লোড হচ্ছে...';
                refreshIcons();
                return;
            }
            const search = getSearchValue();
            const filtered = favoritesCache.filter(s => {
                const matchSearch = !search ||
                    (s.title || '').toLowerCase().includes(search) ||
                    (s.description || '').toLowerCase().includes(search) ||
                    (s.district || '').toLowerCase().includes(search) ||
                    (s.upazila || '').toLowerCase().includes(search) ||
                    (s.location || '').toLowerCase().includes(search) ||
                    (s.providerName || '').toLowerCase().includes(search);
                return matchSearch;
            });
            if (countEl) countEl.textContent = `${filtered.length} টি সংরক্ষিত সেবা`;
            if (filtered.length === 0) {
                grid.innerHTML = `<div class="col-span-full text-center py-10 bg-[#181127] rounded-2xl border border-dashed border-rose-900/50 p-6 space-y-2">
                    <div class="w-16 h-16 bg-rose-950/60 text-rose-400 rounded-full flex items-center justify-center mx-auto border border-rose-800/60"><i data-lucide="bookmark-x" class="w-7 h-7"></i></div>
                    <h3 class="text-sm font-bold text-slate-200">কোনো সংরক্ষিত সেবা নেই</h3>
                    <p class="text-xs text-slate-400 max-w-sm mx-auto">আপনি এখনো কোনো সেবা "আমার পছন্দ" তালিকায় যুক্ত করেননি। সেবার উপরে থাকা সেভ আইকনে ক্লিক করে সেভ করুন।</p>
                </div>`;
                refreshIcons(); 
                return;
            }
            const html = filtered.map((card, idx) => {
                const delay = Math.min(idx * 65, 500);
                return `<div class="service-card-in" data-card-wrapper style="animation-delay:${delay}ms">${buildServiceCard(card)}</div>`;
            }).join('');
            grid.innerHTML = html;
            refreshIcons();
            try { aeObserveServiceCards(); } catch (e) {}
            try {
                if (typeof translateStaticUiText === 'function') translateStaticUiText(grid);
            } catch (e) {}
        }

        window.toggleFavorite = async (serviceId, btnEl) => {
            if (isForcedProfileMode) return;
            if (!currentUser) return showToast('ফেভারিট করতে আগে লগইন করুন', 'circle-x', 'text-rose-400');
            if (!firebaseReady) return showToast('Firebase কনফিগার হয়নি', 'triangle-alert', 'text-rose-400');
            const isFav = userFavorites.has(serviceId);
            if (btnEl) btnEl.disabled = true;
            try {
                if (isFav) {
                    await deleteDoc(doc(db, 'users', currentUser.uid, 'favorites', serviceId));
                    userFavorites.delete(serviceId);
                    favoritesCache = favoritesCache.filter(s => s.id !== serviceId);
                    showToast('ফেভারিট থেকে সরানো হয়েছে', 'bookmark-x', 'text-slate-400');
                } else {
                    await setDoc(doc(db, 'users', currentUser.uid, 'favorites', serviceId), { serviceId, addedAt: serverTimestamp() });
                    userFavorites.add(serviceId);
                    const srv = servicesCache.find(s => s.id === serviceId) || (allServicesFullCache || []).find(s => s.id === serviceId);
                    if (srv) favoritesCache.unshift(srv);
                    showToast('ফেভারিটে যোগ হয়েছে', 'bookmark-check', 'text-rose-400');
                }
                updateFavoriteUI(serviceId, !isFav);
                if (currentTab === 'favorites') renderFavorites();
            } catch (e) {
                showToast('আপডেট ব্যর্থ', 'circle-x', 'text-rose-400');
            } finally { if (btnEl) btnEl.disabled = false; }
        };
        function updateFavoriteUI(serviceId, isFav) {
            document.querySelectorAll(`[data-fav-id="${serviceId}"]`).forEach(btn => {
                const icon = btn.querySelector('svg');
                if (isFav) { btn.classList.add('is-favorite'); if (icon) { icon.classList.add('fill-rose-500', 'text-rose-500'); } }
                else { btn.classList.remove('is-favorite'); if (icon) icon.classList.remove('fill-rose-500', 'text-rose-500'); }
            });
        }
        window.handleModalFavClick = async (e) => {
            if (isForcedProfileMode) return;
            e.stopPropagation();
            const btn = e.currentTarget;
            const sid = btn.getAttribute('data-fav-id');
            if (!sid) return;
            await toggleFavorite(sid, btn);
        };

        window.openExternalUrl = (el) => {
            if (isForcedProfileMode) return;
            const url = el.getAttribute('data-url');
            if (/^https?:\/\//i.test(url)) {
                window.open(url, '_blank', 'noopener,noreferrer');
            }
        };

        // ========== SERVICE LOADER HELPERS ==========
        function shuffleArray(arr) {
            const a = [...arr];
            for (let i = a.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [a[i], a[j]] = [a[j], a[i]];
            }
            return a;
        }

        // ফায়ারস্টোর থেকে একবার আনা সার্ভিস ডেটা এখানে ক্যাশ হয়ে থাকে, যাতে
        // পরবর্তী ব্যাচ/সার্চের সময় একই ডকুমেন্ট আবার ডাউনলোড করতে না হয়।
        let serviceDataCache = new Map(); // id -> { id, ...data }

        // ক্যাটাগরি/উপজেলা ফিল্টারসহ services কুয়েরি তৈরি
        function buildServicesQuery(withLimit = null) {
            const baseCol = collection(db, 'services');
            const useCat = activeCategory && activeCategory !== 'all' && activeCategory !== MY_UPAZILA_CAT;
            if (withLimit && withLimit > 0) {
                return useCat
                    ? query(baseCol, where('category', '==', activeCategory), limit(withLimit))
                    : query(baseCol, limit(withLimit));
            }
            return useCat
                ? query(baseCol, where('category', '==', activeCategory))
                : baseCol;
        }
        function applyUpazilaClientFilter(docs) {
            if (!(myUpazilaFilterOn && currentUser && userProfile && userProfile.upazila)) return docs;
            const upaLower = String(userProfile.upazila).trim().toLowerCase();
            return docs.filter(d => {
                const data = d.data ? d.data() : d;
                const u = String(data.upazila || '').trim().toLowerCase();
                const loc = String(data.location || '').trim().toLowerCase();
                const dist = String(data.district || '').trim().toLowerCase();
                return u === upaLower || u.includes(upaLower) || loc.includes(upaLower) || dist.includes(upaLower);
            });
        }
        // পুরো কালেকশন (ব্যাকগ্রাউন্ড ক্যাশ / শাফলের জন্য)
        async function fetchAllServicesData() {
            if (!firebaseReady) return [];
            const cacheDocs = (docs) => docs.map(d => {
                const data = { id: d.id, ...d.data() };
                serviceDataCache.set(d.id, data);
                return d.id;
            });
            try {
                const snap = await getDocs(buildServicesQuery(null));
                const docs = applyUpazilaClientFilter(snap.docs);
                return cacheDocs(docs);
            } catch (e) {
                console.warn('fetchAllServicesData failed:', e);
                return [];
            }
        }
        // প্রথম পেইন্ট: শুধু সীমিত ব্যাচ — হোম দ্রুত দেখানোর জন্য
        async function fetchFirstServicesFast(batchSize) {
            if (!firebaseReady) return [];
            try {
                // উপজেলা ফিল্টার থাকলে client-side কাটতে একটু বেশি আনা
                const fetchLimit = (myUpazilaFilterOn && userProfile?.upazila)
                    ? Math.max(batchSize * 4, 48)
                    : batchSize;
                const snap = await getDocs(buildServicesQuery(fetchLimit));
                let docs = applyUpazilaClientFilter(snap.docs);
                docs = docs.slice(0, batchSize);
                return docs.map(d => {
                    const data = { id: d.id, ...d.data() };
                    serviceDataCache.set(d.id, data);
                    return data;
                });
            } catch (e) {
                console.warn('fetchFirstServicesFast failed:', e);
                return [];
            }
        }

        // ক্যাশে থাকা ডেটা থেকে সরাসরি রিটার্ন করে — Firestore-এ নতুন করে কল যায় শুধু
        // তখনই, যখন কোনো id ক্যাশে নেই (সাধারণত এটা হবে না, কারণ fetchAllServicesData
        // আগেই সবকিছু ক্যাশ করে রাখে)।
        async function fetchServicesByIds(ids) {
            if (!ids.length || !firebaseReady) return [];
            const missing = ids.filter(id => !serviceDataCache.has(id));
            if (missing.length) {
                const groups = [];
                for (let i = 0; i < missing.length; i += 10) groups.push(missing.slice(i, i + 10));
                try {
                    const results = await Promise.all(groups.map(g =>
                        getDocs(query(collection(db, 'services'), where('__name__', 'in', g)))
                    ));
                    results.forEach(snap => snap.docs.forEach(d => serviceDataCache.set(d.id, { id: d.id, ...d.data() })));
                } catch (e) {
                    console.warn('fetchServicesByIds failed:', e);
                }
            }
            return ids.map(id => serviceDataCache.get(id)).filter(Boolean);
        }

        function matchesServiceSearch(s, search) {
            const q = search.toLowerCase();
            return (s.title || '').toLowerCase().includes(q) ||
                (s.description || '').toLowerCase().includes(q) ||
                (s.district || '').toLowerCase().includes(q) ||
                (s.upazila || '').toLowerCase().includes(q) ||
                (s.location || '').toLowerCase().includes(q) ||
                (s.providerName || '').toLowerCase().includes(q);
        }

        function showServicesLoading(show) {
            const grid = document.getElementById('servicesGrid');
            if (!grid || !show) return;
            grid.innerHTML = Array.from({ length: 4 }).map(() => `<div class="svc-skeleton"></div>`).join('');
        }

        // ========== INFINITE SCROLL (MODE A) ==========
        function setupInfiniteScroll() {
            const sentinel = document.getElementById('servicesSentinel');
            if (!sentinel) return;
            if (servicesObserver) servicesObserver.disconnect();
            if (servicesCache.length === 0) {
                sentinel.classList.add('hidden');
                return;
            }
            sentinel.classList.remove('hidden');
            servicesObserver = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting && !servicesLoading) {
                    loadServiceBatch(false);
                }
            }, { rootMargin: '400px' });
            servicesObserver.observe(sentinel);
        }

        // ========== LOAD SERVICE BATCH (Mode A) ==========
        let servicesFullIndexReady = false;
        let servicesFullIndexLoading = false;

        async function loadServiceBatch(reset = false) {
            if (isForcedProfileMode) return;
            if (!firebaseReady || servicesLoading) return;
            servicesLoading = true;

            try {
                if (reset) {
                    servicesCache = [];
                    servicesSeenIds = new Set();
                    currentBatchIndex = 0;
                    servicesLoopCount = 0;
                    servicesFirstLoadDone = false;
                    servicesFullIndexReady = false;
                    allServicesFullCache = null;
                    allServiceIds = [];
                    shuffledIds = [];
                    const grid = document.getElementById('servicesGrid');
                    if (grid) grid.innerHTML = '';
                    lastRenderedCount = 0;
                    lastAdCountAtRender = -1;
                    animationQueueCounter = 0;
                    wasInSearchMode = false;
                    showServicesLoading(true);
                    serviceDataCache = new Map();
                    resetAdFeedState();

                    // ⓪ সাথে সাথে দেখানো — শেষবার সেভ করা ক্যাশ থেকে, লাইভ ডেটা আসার আগেই (ফাঁকা স্ক্রিন এড়াতে)
                    const aeCachedServices = lsGetJSON('ae-services-cache', []);
                    if (Array.isArray(aeCachedServices) && aeCachedServices.length) {
                        aeCachedServices.forEach(svc => {
                            if (svc && svc.id && !servicesSeenIds.has(svc.id)) {
                                servicesSeenIds.add(svc.id);
                                servicesCache.push(svc);
                            }
                        });
                        servicesFirstLoadDone = true;
                        renderServices();
                        showServicesLoading(false);
                    }

                    // ① দ্রুত প্রথম পেইন্ট — সীমিত ব্যাচ + ক্লায়েন্ট-সাইড র্যান্ডম অর্ডার (আসল, লাইভ ডেটা দিয়ে প্রতিস্থাপন)
                    servicesCache = [];
                    servicesSeenIds = new Set();
                    const firstBatch = shuffleArray(await fetchFirstServicesFast(SERVICES_BATCH_SIZE));
                    firstBatch.forEach(svc => {
                        if (!servicesSeenIds.has(svc.id)) {
                            servicesSeenIds.add(svc.id);
                            servicesCache.push(svc);
                        }
                    });
                    servicesFirstLoadDone = true;
                    renderServices();
                    showServicesLoading(false);
                    servicesLoading = false;
                    lsSetJSON('ae-services-cache', servicesCache); // 👈 নতুন: পরেরবার সাথে সাথে দেখানোর জন্য সেভ

                    const sharedServiceId = new URLSearchParams(window.location.search).get('service');
                    if (sharedServiceId && !window.__sharedServiceOpened) {
                        const sharedService = servicesCache.find(x => x.id === sharedServiceId)
                            || serviceDataCache.get(sharedServiceId);
                        if (sharedService) {
                            window.__sharedServiceOpened = true;
                            setTimeout(() => openServiceDetail(sharedServiceId), 250);
                        }
                    }

                    // ② ব্যাকগ্রাউন্ডে পুরো ইনডেক্স — শাফল + ইনফিনিট স্ক্রলের জন্য
                    if (!servicesFullIndexLoading) {
                        servicesFullIndexLoading = true;
                        fetchAllServicesData().then(ids => {
                            servicesFullIndexLoading = false;
                            allServiceIds = ids;
                            allServicesFullCache = allServiceIds.map(id => serviceDataCache.get(id)).filter(Boolean);
                            // ইতিমধ্যে দেখানো আইটেম বাদ দিয়ে বাকিগুলো শাফল
                            const remaining = allServiceIds.filter(id => !servicesSeenIds.has(id));
                            shuffledIds = shuffleArray(remaining);
                            currentBatchIndex = 0;
                            servicesFullIndexReady = true;
                            setupInfiniteScroll();
                            // শেয়ার্ড সার্ভিস পুরো ক্যাশে থাকলে ওপেন
                            if (sharedServiceId && !window.__sharedServiceOpened) {
                                const s = serviceDataCache.get(sharedServiceId);
                                if (s) {
                                    window.__sharedServiceOpened = true;
                                    setTimeout(() => openServiceDetail(sharedServiceId), 200);
                                }
                            }
                        }).catch(err => {
                            servicesFullIndexLoading = false;
                            console.warn('background services index failed:', err);
                            setupInfiniteScroll();
                        });
                    } else {
                        setupInfiniteScroll();
                    }
                    return;
                }

                // ইনফিনিট স্ক্রল — পুরো ইনডেক্স প্রস্তুত না হলে অপেক্ষা
                if (!servicesFullIndexReady || !shuffledIds.length) {
                    if (!servicesFullIndexLoading && allServiceIds.length === 0) {
                        servicesFullIndexLoading = true;
                        try {
                            allServiceIds = await fetchAllServicesData();
                            allServicesFullCache = allServiceIds.map(id => serviceDataCache.get(id)).filter(Boolean);
                            const remaining = allServiceIds.filter(id => !servicesSeenIds.has(id));
                            shuffledIds = shuffleArray(remaining);
                            currentBatchIndex = 0;
                            servicesFullIndexReady = true;
                        } catch (e) {
                            console.warn(e);
                        } finally {
                            servicesFullIndexLoading = false;
                        }
                    }
                    if (!shuffledIds.length) {
                        setupInfiniteScroll();
                        return;
                    }
                }

                const BATCH = SERVICES_BATCH_SIZE;
                let remaining = shuffledIds.length - currentBatchIndex;

                if (remaining <= 0) {
                    servicesLoopCount++;
                    servicesSeenIds = new Set();
                    shuffledIds = shuffleArray(allServiceIds);
                    currentBatchIndex = 0;
                    remaining = shuffledIds.length;
                }

                const take = Math.min(BATCH, remaining);
                const batchIds = shuffledIds.slice(currentBatchIndex, currentBatchIndex + take);
                currentBatchIndex += take;

                const newServices = await fetchServicesByIds(batchIds);
                newServices.forEach(svc => {
                    if (!servicesSeenIds.has(svc.id)) {
                        servicesSeenIds.add(svc.id);
                        servicesCache.push(svc);
                    }
                });

                servicesFirstLoadDone = true;
                renderServices();
                setupInfiniteScroll();
            } catch (e) {
                console.error('loadServiceBatch error:', e);
                if (!servicesFirstLoadDone) {
                    const grid = document.getElementById('servicesGrid');
                    if (grid) {
                        grid.innerHTML = `<div class="col-span-full text-center py-10 bg-[#181127] rounded-2xl border border-dashed border-rose-800/50 p-6">
                            <i data-lucide="wifi-off" class="w-10 h-10 text-rose-400 mx-auto mb-2"></i>
                            <p class="text-sm font-bold text-slate-200">সেবা লোড ব্যর্থ</p>
                            <p class="text-xs text-slate-400 mt-1">ইন্টারনেট বা Firestore rules চেক করুন।</p>
                        </div>`;
                        refreshIcons();
                    }
                }
            } finally {
                servicesLoading = false;
                showServicesLoading(false);
            }
        }

        window.restartServiceLoop = () => loadServiceBatch(true);

        // ========== PROMOTIONS / ADS ==========
        const PROMO_TYPES = {
            youtube:   { label: 'YouTube',   icon: 'circle-play',  color: '#ef4444' },
            facebook:  { label: 'Facebook',  icon: 'thumbs-up',    color: '#3b82f6' },
            tiktok:    { label: 'TikTok',    icon: 'music',        color: '#ec4899' },
            instagram: { label: 'Instagram', icon: 'camera',       color: '#d946ef' },
            telegram:  { label: 'Telegram',  icon: 'send',         color: '#0ea5e9' },
            shop:      { label: 'দোকান',     icon: 'store',        color: '#f97316' },
            product:   { label: 'পণ্য',      icon: 'shopping-bag', color: '#8b5cf6' },
            car:       { label: 'গাড়ি',     icon: 'car',          color: '#6366f1' },
            service:   { label: 'সার্ভিস',    icon: 'wrench',       color: '#8b5cf6' },
            other:     { label: 'অন্যান্য',   icon: 'sparkles',     color: '#94a3b8' }
        };
        const PROMO_EXTRA_FIELDS = {
            youtube:   [{ k: 'channelUrl', l: 'চ্যানেল লিংক', req: 1, url: 1 }, { k: 'subscriberCount', l: 'সাবস্ক্রাইবার সংখ্যা' }, { k: 'category', l: 'ক্যাটাগরি' }],
            facebook:  [{ k: 'pageUrl', l: 'পেজ লিংক', req: 1, url: 1 }, { k: 'followerCount', l: 'ফলোয়ার সংখ্যা' }, { k: 'category', l: 'ক্যাটাগরি' }],
            tiktok:    [{ k: 'profileUrl', l: 'প্রোফাইল লিংক', req: 1, url: 1 }, { k: 'followerCount', l: 'ফলোয়ার সংখ্যা' }, { k: 'contentType', l: 'কনটেন্টের ধরন' }],
            instagram: [{ k: 'profileUrl', l: 'প্রোফাইল লিংক', req: 1, url: 1 }, { k: 'followerCount', l: 'ফলোয়ার সংখ্যা' }, { k: 'category', l: 'ক্যাটাগরি' }],
            telegram:  [{ k: 'channelUrl', l: 'চ্যানেল/গ্রুপ লিংক', req: 1, url: 1 }, { k: 'memberCount', l: 'মেম্বার সংখ্যা' }, { k: 'category', l: 'ক্যাটাগরি' }],
            shop:      [{ k: 'shopAddress', l: 'দোকানের ঠিকানা', req: 1 }, { k: 'openingHours', l: 'খোলার সময়' }, { k: 'businessType', l: 'ব্যবসার ধরন' }],
            product:   [{ k: 'price', l: 'মূল্য (৳)', req: 1, num: 1 }, { k: 'discount', l: 'ডিসকাউন্ট' }, { k: 'productType', l: 'পণ্যের ধরন' }],
            car:       [{ k: 'model', l: 'মডেল', req: 1 }, { k: 'year', l: 'সাল' }, { k: 'price', l: 'মূল্য (৳)', req: 1, num: 1 }, { k: 'condition', l: 'অবস্থা (নতুন/ব্যবহৃত)' }],
            service:   [{ k: 'serviceType', l: 'সার্ভিসের ধরন', req: 1 }, { k: 'serviceTime', l: 'সার্ভিসের সময়' }],
            other:     []
        };
        const PROMO_CTA_OPTIONS = {
            call:      { label: 'কল করুন', ic: 'phone',  icon: 'phone',          kind: 'phone', ph: '01XXXXXXXXX', btn: 'কল করুন' },
            website:   { label: 'ওয়েবসাইট', ic: 'globe', icon: 'globe',          kind: 'url',   ph: 'https://...', btn: 'ওয়েবসাইটে যান' },
            whatsapp:  { label: 'WhatsApp', ic: 'message',  icon: 'message-circle', kind: 'phone', ph: '01XXXXXXXXX', btn: 'WhatsApp-এ মেসেজ' },
            facebook:  { label: 'Facebook', ic: 'thumbs-up',  icon: 'thumbs-up',      kind: 'url',   ph: 'https://facebook.com/...', btn: 'Facebook-এ যান' },
            youtube:   { label: 'YouTube', ic: 'play',   icon: 'circle-play',    kind: 'url',   ph: 'https://youtube.com/...', btn: 'YouTube-এ দেখুন' },
            tiktok:    { label: 'TikTok', ic: 'music',    icon: 'music',          kind: 'url',   ph: 'https://tiktok.com/...', btn: 'TikTok-এ দেখুন' },
            instagram: { label: 'Instagram', ic: 'camera', icon: 'camera',         kind: 'url',   ph: 'https://instagram.com/...', btn: 'Instagram-এ যান' },
            telegram:  { label: 'Telegram', ic: 'send',  icon: 'send',           kind: 'url',   ph: 'https://t.me/...', btn: 'Telegram-এ যোগ দিন' },
            custom:    { label: 'কাস্টম বাটন', ic: 'link', icon: 'link',         kind: 'custom', btn: 'দেখুন' }
        };
        const PROMO_STEP_LABELS = ['প্রমোশনের ধরন', 'সাধারণ তথ্য', 'অতিরিক্ত তথ্য', 'বাটন ও প্রিভিউ'];
        let promoStep = 1, promoType = null, promoImageFile = null, promoImageObjUrl = '', promoCtaChecked = new Set(), promoSubmitting = false;

        const isHttpUrl = (v) => /^https?:\/\/\S+$/i.test(String(v || '').trim());
        const isBdPhone = (v) => /^01[3-9]\d{8}$/.test(String(v || '').trim());

        function renderPromoTypeGrid() {
            if (isForcedProfileMode) return;
            const g = document.getElementById('promoTypeGrid'); if (!g) return;
            g.innerHTML = Object.entries(PROMO_TYPES).map(([k, t]) => `<button type="button" class="promo-type-btn ${promoType === k ? 'selected' : ''}" style="--pc:${t.color}" onclick="selectPromoType('${k}')"><span class="w-9 h-9 rounded-xl flex items-center justify-center text-white" style="background:${t.color}"><i data-lucide="${t.icon}" class="w-4 h-4"></i></span>${esc(t.label)}</button>`).join('');
            refreshIcons();
        }
        window.selectPromoType = (k) => {
            if (isForcedProfileMode) return;
            if (!PROMO_TYPES[k]) return;
            promoType = k; renderPromoTypeGrid(); renderPromoExtraFields();
        };
        function renderPromoExtraFields() {
            if (isForcedProfileMode) return;
            const box = document.getElementById('promoExtraFields'); if (!box) return;
            const fields = PROMO_EXTRA_FIELDS[promoType] || [];
            if (!promoType || fields.length === 0) { box.innerHTML = `<p class="text-xs text-slate-400 text-center py-6">${promoType ? 'এই ধরনের জন্য অতিরিক্ত তথ্য লাগবে না। পরের ধাপে যান।' : 'প্রথমে প্রমোশনের ধরন বেছে নিন।'}</p>`; return; }
            const prev = {}; fields.forEach(f => { const el = document.getElementById('pxf_' + f.k); if (el) prev[f.k] = el.value; });
            box.innerHTML = fields.map(f => `<div><label class="promo-label">${esc(f.l)}${f.req ? ' *' : ''}</label><input id="pxf_${f.k}" type="${f.num ? 'number' : (f.url ? 'url' : 'text')}" ${f.num ? 'min="0" inputmode="numeric"' : ''} class="promo-input" value="${esc(prev[f.k] || '')}" ${f.url ? 'placeholder="https://..."' : ''}></div>`).join('');
        }
        function collectPromoExtra() {
            const out = {}; (PROMO_EXTRA_FIELDS[promoType] || []).forEach(f => { out[f.k] = (document.getElementById('pxf_' + f.k)?.value || '').trim(); }); return out;
        }
        function renderPromoCtaList() {
            if (isForcedProfileMode) return;
            const box = document.getElementById('promoCtaList'); if (!box) return;
            box.innerHTML = Object.entries(PROMO_CTA_OPTIONS).map(([k, o]) => `<div class="rounded-xl border border-amber-900/40 bg-[#0b0714] p-2.5">
                <label class="flex items-center gap-2.5 cursor-pointer text-sm font-semibold text-slate-200"><input type="checkbox" class="accent-amber-500 w-4 h-4" id="pcta_chk_${k}" onchange="togglePromoCta('${k}', this.checked)"> ${o.ic ? '<svg class="ic" aria-hidden="true"><use href="#i-' + o.ic + '"/></svg> ' : ''}${o.label}</label>
                <div id="pcta_wrap_${k}" class="hidden mt-2 space-y-2">${o.kind === 'custom'
                    ? `<input id="pcta_custom_label" class="promo-input" maxlength="20" placeholder="বাটনের লেখা (যেমন: অফার দেখুন)"><input id="pcta_custom_url" class="promo-input" placeholder="https://...">`
                    : `<input id="pcta_val_${k}" class="promo-input" ${o.kind === 'phone' ? 'inputmode="tel"' : ''} placeholder="${esc(o.ph)}">`}</div></div>`).join('');
            box.querySelectorAll('input.promo-input').forEach(i => i.addEventListener('input', updatePromoPreview));
        }
        window.togglePromoCta = (k, on) => {
            if (isForcedProfileMode) return;
            if (on) promoCtaChecked.add(k); else promoCtaChecked.delete(k);
            document.getElementById('pcta_wrap_' + k)?.classList.toggle('hidden', !on);
            updatePromoPreview();
        };
        function collectPromoCtas(strict) {
            const cta = {};
            if (promoCtaChecked.size === 0) { if (strict) throw new Error('কমপক্ষে ১টি বাটন বেছে নিন'); return cta; }
            for (const k of promoCtaChecked) {
                const o = PROMO_CTA_OPTIONS[k];
                if (k === 'custom') {
                    const label = (document.getElementById('pcta_custom_label')?.value || '').trim();
                    const url = (document.getElementById('pcta_custom_url')?.value || '').trim();
                    if (strict) { if (label.length < 2) throw new Error('কাস্টম বাটনের লেখা দিন'); if (!isHttpUrl(url)) throw new Error('কাস্টম বাটনের সঠিক লিংক দিন (http/https)'); }
                    if (label && isHttpUrl(url)) cta.custom = { label, url };
                    continue;
                }
                const v = (document.getElementById('pcta_val_' + k)?.value || '').trim();
                if (strict) {
                    if (o.kind === 'phone' && !isBdPhone(v)) throw new Error(`${o.btn}: সঠিক মোবাইল নম্বর দিন`);
                    if (o.kind === 'url' && !isHttpUrl(v)) throw new Error(`${o.btn}: সঠিক লিংক দিন (http/https)`);
                }
                if (v) cta[k] = v;
            }
            return cta;
        }
        function clearPromoImage() {
            promoImageFile = null;
            if (promoImageObjUrl) { URL.revokeObjectURL(promoImageObjUrl); promoImageObjUrl = ''; }
            const inp = document.getElementById('promoImageInput'); if (inp) inp.value = '';
            const pv = document.getElementById('promoImagePreview'); if (pv) { pv.removeAttribute('src'); pv.classList.add('hidden'); }
            document.getElementById('promoImagePrompt')?.classList.remove('hidden');
            document.getElementById('promoImageZone')?.classList.remove('has-image');
        }
        window.setPromoMediaType = (type) => {
            type = type === 'video' ? 'video' : 'image';
            document.getElementById('promoMediaType').value = type;
            document.querySelectorAll('input[name="promoMediaTypeRadio"]').forEach(r => { r.checked = (r.value === type); });
            document.getElementById('promoImageZone').classList.toggle('hidden', type !== 'image');
            document.getElementById('promoVideoSection').classList.toggle('hidden', type !== 'video');
            if (type === 'image') { const u = document.getElementById('promoVideoUrl'); if (u) u.value = ''; }
            else clearPromoImage();
            if (promoStep === 4) updatePromoPreview();
        };
        window.onPromoVideoUrlInput = () => {
            if (document.getElementById('promoVideoUrl').value.trim()) clearPromoImage();
            if (promoStep === 4) updatePromoPreview();
        };
        window.previewPromoImage = (input) => {
            if (isForcedProfileMode) return;
            const f = input.files && input.files[0]; if (!f) return;
            if (!/^image\/(jpeg|png)$/i.test(f.type)) { input.value = ''; return showToast('শুধু JPG/PNG ছবি দিন', 'circle-x', 'text-rose-400'); }
            if (f.size > 3 * 1024 * 1024) { input.value = ''; return showToast('ছবি সর্বোচ্চ ৩MB হতে পারবে', 'circle-x', 'text-rose-400'); }
            promoImageFile = f;
            const vInp = document.getElementById('promoVideoUrl'); if (vInp) vInp.value = '';
            if (promoImageObjUrl) URL.revokeObjectURL(promoImageObjUrl);
            promoImageObjUrl = URL.createObjectURL(f);
            const img = document.getElementById('promoImagePreview'); img.src = promoImageObjUrl; img.classList.remove('hidden');
            document.getElementById('promoImagePrompt').classList.add('hidden');
            document.getElementById('promoImageZone').classList.add('has-image');
        };
        function draftPromotion() {
            return {
                type: promoType || 'other',
                title: document.getElementById('promoTitle')?.value.trim() || 'আপনার বিজ্ঞাপনের শিরোনাম',
                shortDescription: document.getElementById('promoShortDesc')?.value.trim() || 'সংক্ষিপ্ত বিবরণ এখানে দেখাবে',
                userName: userProfile?.fullName || 'বিজ্ঞাপনদাতা',
                district: document.getElementById('promoDistrict')?.value.trim() || '',
                upazila: document.getElementById('promoUpazila')?.value.trim() || '',
                image: promoImageObjUrl,
                videoUrl: (document.getElementById('promoMediaType')?.value === 'video') ? (document.getElementById('promoVideoUrl')?.value.trim() || '') : '',
                cta: collectPromoCtas(false)
            };
        }
        function updatePromoPreview() {
            if (isForcedProfileMode) return;
            const box = document.getElementById('promoPreviewBox'); if (!box) return;
            box.innerHTML = buildPromotionCard(draftPromotion(), true); refreshIcons();
        }

        function setPromoStep(n) {
            if (isForcedProfileMode) return;
            promoStep = n;
            for (let i = 1; i <= 4; i++) document.getElementById('promoStep' + i)?.classList.toggle('hidden', i !== n);
            document.getElementById('promoStepLabel').textContent = `ধাপ ${n}/৪ — ${PROMO_STEP_LABELS[n - 1]}`;
            document.querySelectorAll('#promoStepBar > div').forEach((d, i) => { d.classList.toggle('bg-amber-500', i < n); d.classList.toggle('bg-white/10', i >= n); });
            document.getElementById('promoBackBtn').classList.toggle('hidden', n === 1);
            document.getElementById('promoNextBtn').classList.toggle('hidden', n === 4);
            document.getElementById('promoSubmitBtn').classList.toggle('hidden', n !== 4);
            if (n === 3) renderPromoExtraFields();
            if (n === 4) updatePromoPreview();
            document.querySelector('#promotionFormModal .overflow-y-auto')?.scrollTo?.(0, 0);
            refreshIcons();
        }
        function validatePromoStep(n) {
            const bad = (m) => { showToast(m, 'circle-x', 'text-rose-400'); return false; };
            if (n === 1) return promoType ? true : bad('প্রমোশনের ধরন বেছে নিন');
            if (n === 2) {
                const t = document.getElementById('promoTitle').value.trim(), s = document.getElementById('promoShortDesc').value.trim(), d = document.getElementById('promoFullDesc').value.trim();
                if (document.getElementById('promoMediaType').value === 'video') {
                    const vu = document.getElementById('promoVideoUrl').value.trim();
                    if (!vu) return bad('ভিডিও লিংক দিন (অথবা ছবি বেছে নিন)');
                    if (!aeParseVideo(vu)) return bad('ভিডিও লিংক সঠিক নয় (http/https দিয়ে শুরু করুন)');
                } else if (!promoImageFile) return bad('ছবি আপলোড করুন');
                if (t.length < 3 || t.length > 80) return bad('শিরোনাম ৩-৮০ অক্ষরের হতে হবে');
                if (s.length < 5 || s.length > 150) return bad('সংক্ষিপ্ত বিবরণ ৫-১৫০ অক্ষরের হতে হবে');
                if (d.length < 10 || d.length > 600) return bad('বিস্তারিত বর্ণনা ১০-৬০০ অক্ষরের হতে হবে');
                return true;
            }
            if (n === 3) {
                const ex = collectPromoExtra();
                for (const f of (PROMO_EXTRA_FIELDS[promoType] || [])) {
                    const v = ex[f.k];
                    if (f.req && !v) return bad(`${f.l} দিন`);
                    if (f.url && v && !isHttpUrl(v)) return bad(`${f.l} সঠিক নয় (http/https দিয়ে শুরু করুন)`);
                    if (f.num && v && !(Number(v) >= 0)) return bad(`${f.l} সঠিক সংখ্যা দিন`);
                }
                return true;
            }
            return true;
        }
        window.promoNextStep = () => { if (isForcedProfileMode) return; if (validatePromoStep(promoStep)) setPromoStep(Math.min(4, promoStep + 1)); };
        window.promoPrevStep = () => { if (isForcedProfileMode) return; setPromoStep(Math.max(1, promoStep - 1)); };

        async function getPromoServerCooldownMs() {
            try {
                if (!firebaseReady || !currentUser) return 0;
                const snap = await getDocs(query(collection(db, 'promotions'), where('uid', '==', currentUser.uid)));
                let last = 0;
                snap.forEach(d => { const c = d.data().createdAt; const ms = c && typeof c.toDate === 'function' ? c.toDate().getTime() : 0; if (ms > last) last = ms; });
                return last ? Math.max(0, RATE_LIMITS.promotion - (Date.now() - last)) : 0;
            } catch (e) { return 0; }
        }
        function formatPromoWait(ms) { const h = Math.floor(ms / 3600000), m = Math.ceil((ms % 3600000) / 60000); return h > 0 ? `${h} ঘণ্টা ${m} মিনিট` : `${m} মিনিট`; }

        window.openPromotionFormModal = async () => {
            if (isForcedProfileMode) return;
            if (!currentUser || !userProfile) return showToast('প্রথমে লগইন করুন', 'circle-x', 'text-rose-400');
            const rate = checkRateLimit('promotion');
            if (!rate.allowed) return showToast(`২৪ ঘণ্টায় ১টি বিজ্ঞাপন দেওয়া যায়। ${formatPromoWait(rate.remaining * 1000)} পর আবার চেষ্টা করুন`, 'clock', 'text-amber-400');
            const wait = await getPromoServerCooldownMs();
            if (wait > 0) return showToast(`২৪ ঘণ্টায় ১টি বিজ্ঞাপন দেওয়া যায়। ${formatPromoWait(wait)} পর আবার চেষ্টা করুন`, 'clock', 'text-amber-400');
            promoType = null; promoImageFile = null; promoCtaChecked = new Set();
            if (promoImageObjUrl) { URL.revokeObjectURL(promoImageObjUrl); promoImageObjUrl = ''; }
            ['promoTitle', 'promoShortDesc', 'promoFullDesc'].forEach(id => { document.getElementById(id).value = ''; });
            document.getElementById('promoDistrict').value = userProfile.district || '';
            document.getElementById('promoUpazila').value = userProfile.upazila || '';
            document.getElementById('promoImagePreview').classList.add('hidden');
            document.getElementById('promoImagePrompt').classList.remove('hidden');
            document.getElementById('promoImageZone').classList.remove('has-image');
            document.getElementById('promoImageInput').value = '';
            { const vu = document.getElementById('promoVideoUrl'); if (vu) vu.value = ''; }
            setPromoMediaType('image');
            const sc = document.getElementById('promoShortDesc'), fc = document.getElementById('promoFullDesc');
            sc.oninput = () => { document.getElementById('promoShortCount').textContent = `${sc.value.length}/150`; };
            fc.oninput = () => { document.getElementById('promoFullCount').textContent = `${fc.value.length}/600`; };
            sc.oninput(); fc.oninput();
            ['promoTitle', 'promoShortDesc', 'promoDistrict', 'promoUpazila'].forEach(id => { document.getElementById(id).oninput = () => { if (promoStep === 4) updatePromoPreview(); }; });
            renderPromoTypeGrid(); renderPromoExtraFields(); renderPromoCtaList(); setPromoStep(1);
            document.getElementById('promotionFormModal').classList.remove('hidden');
            document.body.classList.add('overflow-hidden');
            refreshIcons();
        };
        window.closePromotionFormModal = () => {
            if (isForcedProfileMode) return;
            const m = document.getElementById('promotionFormModal'); if (!m || m.classList.contains('hidden')) return;
            m.classList.add('hidden'); document.body.classList.remove('overflow-hidden');
            if (promoImageObjUrl) { URL.revokeObjectURL(promoImageObjUrl); promoImageObjUrl = ''; }
        };
        window.handleRunAdClick = () => {
            if (isForcedProfileMode) return;
            closePremiumActionModal();
            if (!isPremiumSystemLive()) {
                showToast('প্রিমিয়াম সাবস্ক্রিপশন বর্তমানে উপলব্ধ নয়', 'crown', 'text-slate-400');
                return;
            }
            if (!isUserPremium) {
                showToast('বিজ্ঞাপন চালাতে প্রিমিয়াম সাবস্ক্রিপশন কিনতে হবে', 'crown', 'text-amber-400');
                setTimeout(() => switchTab('subscription'), 800);
                return;
            }
            openPromotionFormModal();
        };
        window.handlePromotionSubmit = async () => {
            if (isForcedProfileMode) return;
            if (promoSubmitting) return;
            if (!currentUser) return showToast('প্রথমে লগইন করুন', 'circle-x', 'text-rose-400');
            if (!firebaseReady) return showToast('Firebase কনফিগার হয়নি', 'triangle-alert', 'text-rose-400');
            if (!isPremiumSystemLive()) return showToast('প্রিমিয়াম সাবস্ক্রিপশন বর্তমানে উপলব্ধ নয়', 'crown', 'text-slate-400');
            if (!isUserPremium) return showToast('প্রিমিয়াম সাবস্ক্রিপশন প্রয়োজন', 'crown', 'text-amber-400');
            const rate = checkRateLimit('promotion');
            if (!rate.allowed) return showToast('২৪ ঘণ্টায় ১টি বিজ্ঞাপন দেওয়া যায়', 'clock', 'text-amber-400');
            for (let i = 1; i <= 3; i++) if (!validatePromoStep(i)) return setPromoStep(i);
            let cta; try { cta = collectPromoCtas(true); } catch (e) { return showToast(e.message, 'circle-x', 'text-rose-400'); }
            const btn = document.getElementById('promoSubmitBtn');
            promoSubmitting = true; btn.disabled = true; btn.classList.add('opacity-60');
            try {
                const promoMediaType = document.getElementById('promoMediaType').value === 'video' ? 'video' : 'image';
                let imageUrl = '', videoUrl = '';
                if (promoMediaType === 'video') {
                    videoUrl = document.getElementById('promoVideoUrl').value.trim();
                } else {
                    btn.innerHTML = '<i data-lucide="loader-circle" class="w-4 h-4 animate-spin"></i> ছবি আপলোড...'; refreshIcons();
                    imageUrl = await uploadToCloudinary(promoImageFile);
                }
                btn.innerHTML = '<i data-lucide="loader-circle" class="w-4 h-4 animate-spin"></i> পাঠানো হচ্ছে...'; refreshIcons();
                await addDoc(collection(db, 'promotions'), {
                    uid: currentUser.uid,
                    userName: userProfile?.fullName || '', userPhone: userProfile?.phone || '', userEmail: userProfile?.email || currentUser.email || '',
                    type: promoType,
                    title: document.getElementById('promoTitle').value.trim(),
                    shortDescription: document.getElementById('promoShortDesc').value.trim(),
                    fullDescription: document.getElementById('promoFullDesc').value.trim(),
                    mediaType: promoMediaType,
                    image: imageUrl,
                    videoUrl: videoUrl,
                    district: document.getElementById('promoDistrict').value.trim(),
                    upazila: document.getElementById('promoUpazila').value.trim(),
                    extraFields: collectPromoExtra(),
                    cta,
                    status: 'pending', createdAt: serverTimestamp(), reviewedAt: null, expiresAt: null, rejectionReason: null
                });
                setRateLimit('promotion');
                showToast('বিজ্ঞাপন জমা হয়েছে! অ্যাডমিন অনুমোদনের অপেক্ষায়।', 'circle-check', 'text-violet-400');
                closePromotionFormModal();
            } catch (err) {
                showToast('জমা ব্যর্থ: ' + (err.code || err.message), 'circle-x', 'text-rose-400');
            } finally {
                promoSubmitting = false; btn.disabled = false; btn.classList.remove('opacity-60');
                btn.innerHTML = '<i data-lucide="send" class="w-4 h-4"></i> বিজ্ঞাপন জমা দিন'; refreshIcons();
            }
        };

        function promoCtaHref(k, v) {
            if (k === 'call') return 'tel:' + String(v).replace(/[^0-9+]/g, '');
            if (k === 'whatsapp') { let d = String(v).replace(/[^0-9]/g, ''); if (d.startsWith('0')) d = '88' + d; return 'https://wa.me/' + d; }
            if (k === 'custom') return isHttpUrl(v.url) ? v.url : '';
            return isHttpUrl(v) ? v : '';
        }
        function getPromoPrimaryCTA(promo) {
            const cta = promo.cta || {};
            const has = (k) => k === 'custom' ? !!(cta.custom && cta.custom.label && promoCtaHref('custom', cta.custom)) : !!(cta[k] && promoCtaHref(k, cta[k]));
            const typeMatch = ['youtube', 'facebook', 'tiktok', 'instagram', 'telegram'].includes(promo.type) ? promo.type : null;
            const order = ['custom', typeMatch, 'call', 'website', 'whatsapp', 'facebook', 'youtube', 'tiktok', 'instagram', 'telegram'].filter(Boolean);
            const key = order.find(has);
            if (!key) return null;
            return { key, label: key === 'custom' ? cta.custom.label : PROMO_CTA_OPTIONS[key].btn, icon: PROMO_CTA_OPTIONS[key].icon, href: promoCtaHref(key, key === 'custom' ? cta.custom : cta[key]) };
        }
        // ========== VIDEO HELPERS + GLOBAL VIDEO MODAL ==========
        function aeParseVideo(url) {
            url = String(url || '').trim();
            if (!/^https?:\/\//i.test(url)) return null;
            const m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i);
            if (m) return { type: 'youtube', id: m[1], url };
            if (/(facebook\.com|fb\.watch|fb\.com)/i.test(url)) return { type: 'facebook', url };
            return { type: 'direct', url };
        }
        window.aeYtThumbFallback = (img, id) => {
            if (img.dataset.fb) return;
            img.dataset.fb = '1';
            img.src = 'https://img.youtube.com/vi/' + id + '/hqdefault.jpg';
        };
        // রক্তদাতা কার্ডের ভিডিও: প্লেয়ার আগে থেকে তৈরি থাকে, এক ক্লিকেই একই জায়গায় চালু হয় (YouTube অ্যাপে যায় না)
        let aeBloodYT = null, aeBloodYTReady = false, aeBloodYTLoading = false, aeBloodWantPlay = false, aeBloodFallbackT = null;
        function aeBloodDoPlay() {
            if (!aeBloodYT || !aeBloodYTReady) return;
            try { aeBloodYT.playVideo(); } catch (e) {}
            // ফোন ব্রাউজার শব্দসহ অটোপ্লে আটকালে মিউট করে চালু করা হবে (ইউজার প্লেয়ার থেকে আনমিউট করতে পারবে)
            clearTimeout(aeBloodFallbackT);
            aeBloodFallbackT = setTimeout(() => {
                try {
                    const st = aeBloodYT.getPlayerState();
                    if (st !== 1 && st !== 3 && aeBloodWantPlay) { aeBloodYT.mute(); aeBloodYT.playVideo(); }
                } catch (e) {}
            }, 1200);
        }
        window.aeBloodYTLoad = () => {
            if (aeBloodYT || aeBloodYTLoading) return;
            const box = document.getElementById('bloodVideoBox');
            if (!box) return;
            const id = (box.dataset.ytId || '').replace(/[^A-Za-z0-9_-]/g, '');
            if (!id) return;
            aeBloodYTLoading = true;
            const make = () => {
                try {
                    aeBloodYT = new YT.Player('bloodVideoPlayer', {
                        width: '100%', height: '100%', videoId: id,
                        playerVars: { playsinline: 1, rel: 0, modestbranding: 1 },
                        events: {
                            onReady: () => { aeBloodYTReady = true; if (aeBloodWantPlay) aeBloodDoPlay(); },
                            onStateChange: (ev) => { if (ev && ev.data === 1) clearTimeout(aeBloodFallbackT); }
                        }
                    });
                } catch (e) { aeBloodYTLoading = false; }
            };
            if (window.YT && window.YT.Player) { make(); return; }
            const prev = window.onYouTubeIframeAPIReady;
            window.onYouTubeIframeAPIReady = () => { if (typeof prev === 'function') { try { prev(); } catch (e) {} } make(); };
            if (!document.getElementById('aeYtApiScript')) {
                const sc = document.createElement('script');
                sc.id = 'aeYtApiScript';
                sc.src = 'https://www.youtube.com/iframe_api';
                sc.async = true;
                document.head.appendChild(sc);
            }
        };
        window.aeBloodVideoPlay = () => {
            const box = document.getElementById('bloodVideoBox');
            if (!box) return;
            aeBloodWantPlay = true;
            box.classList.add('is-playing');
            if (!aeBloodYT) aeBloodYTLoad();
            aeBloodDoPlay();
        };
        // অন্য ট্যাবে গেলে ভিডিও থামিয়ে আবার থাম্বনেইল দেখানো হয়
        window.aeBloodVideoReset = () => {
            const box = document.getElementById('bloodVideoBox');
            if (!box) return;
            aeBloodWantPlay = false;
            clearTimeout(aeBloodFallbackT);
            try { if (aeBloodYT && aeBloodYTReady) aeBloodYT.pauseVideo(); } catch (e) {}
            box.classList.remove('is-playing');
        };
        // রক্ত সেকশন দেখা গেলেই প্লেয়ার আগে থেকে তৈরি হয়, যাতে ক্লিকে সাথে সাথে চলে
        (function () {
            const box = document.getElementById('bloodVideoBox');
            if (!box) return;
            if ('IntersectionObserver' in window) {
                const io = new IntersectionObserver((en) => { if (en.some(x => x.isIntersecting)) { aeBloodYTLoad(); io.disconnect(); } }, { rootMargin: '200px' });
                io.observe(box);
            }
        })();
        // 16:9 thumbnail with a play overlay; click opens the global video modal
        function aeVideoThumbHTML(url, title, extra = '') {
            const v = aeParseVideo(url);
            if (!v) return '';
            let media;
            if (v.type === 'youtube') {
                media = `<img src="https://img.youtube.com/vi/${v.id}/maxresdefault.jpg" alt="${esc(title || '')}" loading="lazy" decoding="async" onerror="aeYtThumbFallback(this,'${v.id}')" onload="if(this.naturalWidth&&this.naturalWidth<=120)aeYtThumbFallback(this,'${v.id}')">`;
            } else if (v.type === 'direct') {
                media = `<video src="${esc(v.url)}#t=0.5" preload="metadata" muted playsinline></video>`;
            } else {
                media = `<div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1877F2]/40 to-slate-900"><svg class="w-12 h-12 fill-[#1877F2]" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></div>`;
            }
            return `<div class="ae-vthumb" data-video-url="${esc(v.url)}" role="button" tabindex="0" aria-label="Play video" onclick="event.stopPropagation(); openVideoModal(this.dataset.videoUrl)" onkeydown="if(event.key==='Enter'){event.stopPropagation();openVideoModal(this.dataset.videoUrl)}">${media}<div class="ae-vshade"></div><div class="ae-vplay"><span><svg viewBox="0 0 24 24" width="26" height="26" fill="#fff"><path d="M8 5v14l11-7z"/></svg></span></div>${extra}</div>`;
        }
        let aeVideoAddedOverflow = false;
        window.openVideoModal = (url) => {
            const v = aeParseVideo(url);
            if (!v) return;
            const modal = document.getElementById('aeVideoModal');
            const body = document.getElementById('aeVideoModalBody');
            if (!modal || !body) return;
            let html;
            if (v.type === 'youtube') {
                html = `<iframe src="https://www.youtube.com/embed/${v.id}?autoplay=1&rel=0&playsinline=1" title="Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
            } else if (v.type === 'facebook') {
                html = `<iframe src="https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(v.url)}&show_text=false&autoplay=true" title="Video" scrolling="no" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share; fullscreen" allowfullscreen></iframe>`;
            } else {
                html = `<video src="${esc(v.url)}" controls autoplay playsinline controlsList="nodownload"></video>`;
            }
            body.innerHTML = html;
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            if (!document.body.classList.contains('overflow-hidden')) { document.body.classList.add('overflow-hidden'); aeVideoAddedOverflow = true; }
        };
        window.closeAeVideoModal = () => {
            const modal = document.getElementById('aeVideoModal');
            const body = document.getElementById('aeVideoModalBody');
            if (body) body.innerHTML = ''; // stops playback
            if (modal) { modal.classList.add('hidden'); modal.classList.remove('flex'); }
            if (aeVideoAddedOverflow) { document.body.classList.remove('overflow-hidden'); aeVideoAddedOverflow = false; }
        };
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const m = document.getElementById('aeVideoModal');
                if (m && !m.classList.contains('hidden')) closeAeVideoModal();
            }
        });

        function buildPromotionCard(promo, preview = false) {
            const t = PROMO_TYPES[promo.type] || PROMO_TYPES.other;
            const loc = esc([promo.upazila, promo.district].filter(Boolean).join(', ') || '—');
            const img = /^(https?:|blob:)/i.test(promo.imageUrl || promo.image || '') ? (promo.imageUrl || promo.image) : '';
            const promoVideoUrl = String(promo.videoUrl || '').trim();
            const promoHasVideo = !!aeParseVideo(promoVideoUrl);
            const primary = getPromoPrimaryCTA(promo);
            const cta = promo.cta || {};
            const smallKeys = ['call', 'website', 'whatsapp', 'facebook', 'youtube', 'tiktok', 'instagram', 'telegram', 'custom'].filter(k => k !== (primary && primary.key) && (k === 'custom' ? (cta.custom && promoCtaHref('custom', cta.custom)) : (cta[k] && promoCtaHref(k, cta[k])))).slice(0, 3);
            const link = (href, cls, inner, title) => preview ? `<span class="${cls}" title="${esc(title || '')}">${inner}</span>` : `<a href="${esc(href)}" ${href.startsWith('tel:') ? '' : 'target="_blank" rel="noopener noreferrer"'} onclick="event.stopPropagation()" class="${cls}" title="${esc(title || '')}">${inner}</a>`;
            const smalls = smalls_(smallKeys);
            function smalls_(keys) { return keys.map(k => link(promoCtaHref(k, k === 'custom' ? cta.custom : cta[k]), 'promo-cta-small', `<i data-lucide="${PROMO_CTA_OPTIONS[k].icon}" class="w-4 h-4"></i>`, k === 'custom' ? cta.custom.label : PROMO_CTA_OPTIONS[k].btn)).join(''); }
            return `<div class="promotion-card cursor-pointer" data-promo-id="${esc(promo.id || '')}" onclick="openPromotionDetail('${esc(promo.id || '')}')">
                <div>
                    ${promoHasVideo ? aeVideoThumbHTML(promoVideoUrl, promo.title, '<span class="promo-ad-badge">AD</span><span class="promo-sponsored-badge"><svg class="ic ic-fill" aria-hidden="true"><use href="#i-star"/></svg> স্পন্সরড</span>') : `<div class="h-40 bg-[#0f0a03] overflow-hidden relative">
                        ${img ? `<img src="${esc(img)}" alt="${esc(promo.title || '')}" loading="lazy" decoding="async" class="w-full h-full object-cover">` : `<div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-900/40 to-orange-900/20"><i data-lucide="megaphone" class="w-10 h-10 text-amber-400/60"></i></div>`}
                        <div class="absolute inset-0 bg-gradient-to-t from-[#130d1f]/85 via-transparent to-transparent pointer-events-none"></div>
                        <span class="promo-ad-badge">AD</span>
                        <span class="promo-sponsored-badge"><svg class="ic ic-fill" aria-hidden="true"><use href="#i-star"/></svg> স্পন্সরড</span>
                    </div>`}
                    <div class="p-4">
                        <span class="promo-type-tag mb-1.5" style="background:${t.color}"><i data-lucide="${t.icon}" class="w-3 h-3"></i> ${esc(t.label)}</span>
                        <h4 class="font-bold text-slate-100 text-sm sm:text-base leading-snug mb-1.5">${esc(promo.title || '')}</h4>
                        <p class="text-[11px] text-amber-300 font-bold mb-1.5 flex items-center gap-1 truncate"><i data-lucide="megaphone" class="w-3 h-3 shrink-0"></i> বিজ্ঞাপনদাতা: ${esc(promo.userName || 'অজানা')}</p>
                        <p class="text-[11px] text-slate-400 mb-2 flex items-center gap-1 truncate"><i data-lucide="map-pin" class="w-3 h-3 text-rose-400 shrink-0"></i> ${loc}</p>
                        <p class="text-xs text-slate-300 line-clamp-2">${esc(promo.shortDescription || '')}</p>
                    </div>
                </div>
                <div class="p-3 pt-0 flex items-center gap-1.5">
                    ${smalls}
                    ${primary ? link(primary.href, 'promo-cta-main', `<i data-lucide="${primary.icon}" class="w-3.5 h-3.5 shrink-0"></i><span class="truncate">${esc(primary.label)}</span>`, primary.label) : ''}
                </div>
            </div>`;
        }
        function promoTimeMs(v) { return v && typeof v.toDate === 'function' ? v.toDate().getTime() : (v ? new Date(v).getTime() : 0); }
        function getActivePromotions() {
            const now = Date.now();
            return promotionsCache.filter(p => p.status === 'approved' && promoTimeMs(p.expiresAt) > now);
        }

        // Returns the next ad in a shuffled cycle. Each active ad is shown once
        // per cycle; when the pool ends, a fresh random order is generated.
        function getNextRandomPromotionCard(activeAds) {
            if (!activeAds.length) return null;

            const signature = activeAds.map(p => p.id).sort().join('|');
            if (signature !== adPoolSignature) {
                adFeedCards = [];
                adShufflePool = [];
                adShuffleIndex = 0;
                adLastShownId = null;
                adPoolSignature = signature;
            }

            if (adShuffleIndex >= adShufflePool.length) {
                adShufflePool = shuffleArray(activeAds);
                adShuffleIndex = 0;

                // Avoid an identical ad at the boundary between two cycles
                // whenever at least two different active ads are available.
                if (adShufflePool.length > 1 && adShufflePool[0].id === adLastShownId) {
                    const swapIndex = 1 + Math.floor(Math.random() * (adShufflePool.length - 1));
                    [adShufflePool[0], adShufflePool[swapIndex]] = [adShufflePool[swapIndex], adShufflePool[0]];
                }
            }

            const promotion = adShufflePool[adShuffleIndex++];
            adLastShownId = promotion.id;
            return buildPromotionCard(promotion);
        }

        function mixAdsWithServices(services, search) {
            const cards = services.map(buildServiceCard);
            // Search results intentionally remain service-only, as before.
            if (search) return cards;

            const activeAds = getActivePromotions();
            if (!activeAds.length) return cards;

            const out = [];
            let adIndex = 0;

            cards.forEach((serviceCard, index) => {
                out.push(serviceCard);

                // Exactly one advertisement after every three service cards.
                if ((index + 1) % 3 === 0) {
                    if (!adFeedCards[adIndex]) {
                        adFeedCards[adIndex] = getNextRandomPromotionCard(activeAds);
                    }
                    if (adFeedCards[adIndex]) out.push(adFeedCards[adIndex]);
                    adIndex++;
                }
            });

            return out;
        }
        let lastActivePromoCount = -1;
        setInterval(() => {
            if (!promotionsCache.length || isForcedProfileMode) return;
            const n = getActivePromotions().length;
            if (lastActivePromoCount !== -1 && n !== lastActivePromoCount && currentTab === 'services') renderServices(true);
            lastActivePromoCount = n;
        }, 60000);

        // ========== SERVICES: BUILD CARD ==========
        function buildServiceCard(item) {
            const id = esc(item.id);
            const title = esc(item.title || 'সেবা');
            const desc = esc(item.description || '');
            const location = esc([item.upazila, item.district].filter(Boolean).join(', ') || item.location || '—');
            const providerName = esc(item.providerName || item.applicantName || item.userName || 'অজানা');
            const phoneRaw = String(item.phone || '').replace(/[^0-9+]/g, '');
            const imageUrl = String(item.imageUrl || item.image || '').trim();
            const safeImage = /^https?:\/\//i.test(imageUrl) ? imageUrl : '';
            const svcVideoUrl = String(item.videoUrl || '').trim();
            const svcHasVideo = !!aeParseVideo(svcVideoUrl);
            const website = /^https?:\/\//i.test(item.website || '') ? item.website : '';
            const facebook = /^https?:\/\//i.test(item.facebook || '') ? item.facebook : '';
            const whatsapp = String(item.whatsapp || '').replace(/[^0-9]/g, '');
            const isAdminPost = item.isAdminPost === true || item.source === 'admin';
            const isFav = userFavorites.has(item.id);
            return `<div class="service-card" onclick="openServiceDetail('${id}')" data-service-id="${id}">
                <div>
                    ${svcHasVideo ? aeVideoThumbHTML(svcVideoUrl, item.title || '') : `<div class="h-40 bg-[#0b0714] overflow-hidden relative">
                        ${safeImage
                            ? `<img src="${esc(safeImage)}" alt="${title}" loading="lazy" decoding="async" class="w-full h-full object-cover">`
                            : `<div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-violet-900/50 to-violet-900/30"><i data-lucide="briefcase" class="w-10 h-10 text-violet-400/60"></i></div>`
                        }
                        <div class="absolute inset-0 bg-gradient-to-t from-[#181127]/85 via-transparent to-transparent pointer-events-none"></div>
                        <!-- Favorite action is intentionally kept only in the detail modal footer to avoid duplicate heart controls. -->
                    </div>`}
                    <div class="p-4">
                        <div class="flex items-center flex-wrap gap-2 mb-1.5">
                            <h4 data-user-content="true" class="font-bold text-slate-100 text-sm sm:text-base leading-snug flex-1 min-w-0">${title}</h4>
                            
                            ${isAdminPost ? `<span class="bg-violet-600/90 text-white px-2 py-0.5 rounded text-[9px] font-bold flex items-center gap-1 shadow-sm border border-violet-500/50 shrink-0">এডমিন <i data-lucide="shield-check" class="w-2.5 h-2.5 text-white"></i></span>` : ''}
                        </div>
                        <p class="text-[11px] text-violet-300 font-bold mb-1.5 flex items-center gap-1 truncate">
                            <i data-lucide="user" class="w-3 h-3 shrink-0"></i> সেবাদাতা: <span data-user-content="true">${providerName}</span>
                        </p>
                        <p class="text-[11px] text-slate-400 mb-2 flex items-center gap-1 truncate">
                            <i data-lucide="map-pin" class="w-3 h-3 text-rose-400 shrink-0"></i> <span data-user-content="true">${location}</span>
                        </p>
                        <p data-user-content="true" class="text-xs text-slate-300 line-clamp-2">${desc}</p>
                    </div>
                </div>
                <div class="p-3 pt-0 ae-card-actions">
                    ${aeReactionGroupHTML(item)}
                    ${website ? `<button type="button" data-url="${esc(website)}" onclick="event.stopPropagation(); openExternalUrl(this)" class="action-btn ae-mini-btn shrink-0 bg-violet-950/60 hover:bg-violet-900/60 border border-violet-500/40 text-violet-300 rounded-xl flex items-center justify-center" title="ওয়েবসাইট"><i data-lucide="globe" class="w-4 h-4"></i></button>` : ''}
                    ${whatsapp ? `<button type="button" data-url="https://wa.me/${whatsapp}" onclick="event.stopPropagation(); openExternalUrl(this)" class="action-btn ae-mini-btn shrink-0 bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 text-[#25D366] rounded-xl flex items-center justify-center" title="WhatsApp"><svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></button>` : ''}
                    ${facebook ? `<button type="button" data-url="${esc(facebook)}" onclick="event.stopPropagation(); openExternalUrl(this)" class="action-btn ae-mini-btn shrink-0 bg-[#1877F2]/10 hover:bg-[#1877F2]/20 border border-[#1877F2]/30 text-[#1877F2] rounded-xl flex items-center justify-center" title="Facebook"><svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></button>` : ''}
                    <a href="${currentUser ? `tel:${esc(phoneRaw)}` : '#guest-login'}" data-service-name="Service: ${title}" onclick="event.stopPropagation(); if (!currentUser) { showAuthScreen(); switchAuthTab('login'); return false; }" class="call-action ae-call-mini text-white text-xs font-bold rounded-xl flex items-center justify-center" aria-label="কল করুন" title="কল করুন">
                        <i data-lucide="phone" class="w-4 h-4"></i>
                    </a>
                </div>
            </div>`;
        }

        // ========== RENDER SERVICES ==========
        function renderServices(reset = false) {
            if (isForcedProfileMode) return;
            const grid = document.getElementById('servicesGrid');
            const count = document.getElementById('itemCountText');
            if (!grid) return;

            if (!servicesFirstLoadDone && servicesCache.length === 0) return;

            const search = getSearchValue();
            const source = search && allServicesFullCache ? allServicesFullCache : servicesCache;
            const filtered = search ? source.filter(s => matchesServiceSearch(s, search)) : source;

            if (count) {
                if (search) {
                    count.textContent = `${filtered.length} টি মিলেছে`;
                } else if (myUpazilaFilterOn) {
                    const upaName = (userProfile && userProfile.upazila) ? String(userProfile.upazila).trim() : 'আপনার এলাকা';
                    count.innerHTML = `<span class="text-violet-300 font-semibold">${filtered.length} টি সেবা · ${esc(upaName)}</span>`;
                } else {
                    count.innerHTML = `<span class="inline-flex items-center gap-1.5">
                        <span class="infinity-symbol">∞</span>
                        <span class="text-violet-300 font-semibold">টি সেবা চলছে</span>
                    </span>`;
                }
            }

            const isSearchMode = !!search;
            const searchModeChanged = isSearchMode !== wasInSearchMode;
            wasInSearchMode = isSearchMode;
            const currentAdCount = getActivePromotions().length;
            const adCountChanged = currentAdCount !== lastAdCountAtRender;

            // Empty state when upazila location filter is on and nothing matches
            if (!isSearchMode && myUpazilaFilterOn && servicesFirstLoadDone && filtered.length === 0) {
                const upaName = (userProfile && userProfile.upazila) ? String(userProfile.upazila).trim() : 'আপনার উপজেলা';
                grid.innerHTML = `<div class="col-span-full text-center py-10 bg-[#181127] rounded-2xl border border-dashed border-violet-900/50 p-6 space-y-2">
                    <div class="w-16 h-16 bg-violet-950/60 text-violet-400 rounded-full flex items-center justify-center mx-auto border border-violet-800/60"><i data-lucide="map-pin" class="w-7 h-7"></i></div>
                    <h3 class="text-sm font-bold text-slate-200">${esc(upaName)}-এ এই ক্যাটাগরিতে কোনো সেবা নেই</h3>
                    <p class="text-xs text-slate-400 max-w-sm mx-auto">লোকেশন ফিল্টার বন্ধ করুন অথবা অন্য ক্যাটাগরি বেছে নিন।</p>
                    <button type="button" onclick="filterCategory('${MY_UPAZILA_CAT}')" class="mt-2 px-4 py-2 rounded-full text-xs font-bold bg-violet-600 text-white">লোকেশন ফিল্টার বন্ধ করুন</button>
                </div>`;
                refreshIcons();
                return;
            }

            if (isSearchMode) {
                if (filtered.length === 0) {
                    grid.innerHTML = `<div class="col-span-full text-center py-10 bg-[#181127] rounded-2xl border border-dashed border-violet-900/50 p-6 space-y-2">
                        <div class="w-16 h-16 bg-violet-950/60 text-violet-400 rounded-full flex items-center justify-center mx-auto border border-violet-800/60"><i data-lucide="search-x" class="w-7 h-7"></i></div>
                        <h3 class="text-sm font-bold text-slate-200">কোনো সেবা মেলেনি</h3>
                        <p class="text-xs text-slate-400 max-w-sm mx-auto">অন্য শব্দ দিয়ে খুঁজুন বা সার্চ মুছে ফেলুন।</p>
                    </div>`;
                    refreshIcons();
                    return;
                }
                // No entrance animation during search — prevents shake on each keystroke
                const html = filtered.map((s) => {
                    return `<div data-card-wrapper style="height:100%">${buildServiceCard(s)}</div>`;
                }).join('');
                grid.innerHTML = html;
                refreshIcons();
                try { aeObserveServiceCards(); } catch (e) {}
                try {
                    if (typeof translateStaticUiText === 'function') translateStaticUiText(grid);
                } catch (e) {}
                return;
            }

            if (reset || adCountChanged || searchModeChanged) {
                grid.innerHTML = '';
                lastRenderedCount = 0;
                lastAdCountAtRender = currentAdCount;
                animationQueueCounter = 0;

                // A manual/realtime refresh or a changed active-ad count starts
                // a fresh ad shuffle cycle while preserving all service data.
                if (reset || adCountChanged) resetAdFeedState();
            }

            const allCards = mixAdsWithServices(filtered, search);
            const newCards = allCards.slice(lastRenderedCount);

            if (newCards.length > 0) {
                const html = newCards.map((cardHTML, idx) => {
                    const globalIdx = animationQueueCounter + idx;
                    const delay = Math.min(globalIdx * 65, 500);
                    const isAd = cardHTML.includes('promotion-card');
                    const wrapperClass = isAd ? 'promo-card-in' : 'service-card-in';
                    return `<div class="${wrapperClass}" data-card-wrapper style="animation-delay:${delay}ms">${cardHTML}</div>`;
                }).join('');

                grid.insertAdjacentHTML('beforeend', html);
                animationQueueCounter += newCards.length;
                lastRenderedCount = allCards.length;
            }

            refreshIcons();
            try { aeObserveServiceCards(); } catch (e) {}
            // Re-apply static UI language on newly rendered cards (e.g. Provider / Live labels)
            try {
                const grid = document.getElementById('servicesGrid');
                if (grid && typeof translateStaticUiText === 'function') translateStaticUiText(grid);
            } catch (e) {}
            // Clear transforms after entrance so later search/filter does not feel shaky
            setTimeout(() => {
                document.querySelectorAll('#servicesGrid [data-card-wrapper]').forEach(el => el.classList.add('anim-done'));
            }, 450);
        }

        // ========== SERVICE DETAIL MODAL ==========
        window.openServiceDetail = (serviceId) => {
            if (isForcedProfileMode) return;
            if (!currentUser) { showAuthScreen(); switchAuthTab('login'); return; }
            const service = servicesCache.find(s => s.id === serviceId)
                || favoritesCache.find(s => s.id === serviceId)
                || (allServicesFullCache || []).find(s => s.id === serviceId);
            if (!service) return;
            activeServiceId = serviceId;
            try { aeQueueView(serviceId, 1); } catch (e) {}
            const title = service.title || 'সেবা';
            const providerName = service.providerName || service.applicantName || service.userName || 'অজানা';
            const location = [service.upazila, service.district].filter(Boolean).join(', ') || service.location || '—';
            const phoneRaw = String(service.phone || '').replace(/[^0-9+]/g, '');
            const imageUrl = /^https?:\/\//i.test(service.image || '') ? service.image : '';
            const website = /^https?:\/\//i.test(service.website || '') ? service.website : '';
            const facebook = /^https?:\/\//i.test(service.facebook || '') ? service.facebook : '';
            const whatsapp = String(service.whatsapp || '').replace(/[^0-9]/g, '');
            const isAdminPost = service.isAdminPost === true || service.source === 'admin';
            const isFav = userFavorites.has(serviceId);

            document.getElementById('svcModalTitle').textContent = title;
            document.getElementById('svcModalProvider').textContent = providerName;
            document.getElementById('svcModalLocation').textContent = location;
            document.getElementById('svcModalDescription').textContent = service.description || 'বিস্তারিত দেওয়া হয়নি।';
            document.getElementById('svcModalAdminBadge').classList.toggle('hidden', !isAdminPost);
            const imgEl = document.getElementById('svcModalImage');
            const fb = document.getElementById('svcModalImageFallback');
            if (imageUrl) { imgEl.src = imageUrl; imgEl.classList.remove('hidden'); fb.classList.add('hidden'); fb.classList.remove('flex'); }
            else { imgEl.removeAttribute('src'); imgEl.classList.add('hidden'); fb.classList.remove('hidden'); fb.classList.add('flex'); }
            const svcVidBox = document.getElementById('svcModalVideo');
            if (svcVidBox) {
                const vHtml = aeVideoThumbHTML(service.videoUrl, title);
                svcVidBox.innerHTML = vHtml;
                svcVidBox.classList.toggle('hidden', !vHtml);
                if (vHtml) { imgEl.classList.add('hidden'); fb.classList.add('hidden'); fb.classList.remove('flex'); }
            }
            const setLink = (id, href, show) => {
                const el = document.getElementById(id); if (!el) return;
                if (show) { el.href = href; el.classList.remove('hidden'); el.classList.add('flex'); }
                else { el.classList.add('hidden'); el.classList.remove('flex'); }
            };
            setLink('svcModalWebsite', website, !!website);
            setLink('svcModalWhatsapp', whatsapp ? `https://wa.me/${whatsapp}` : '', !!whatsapp);
            setLink('svcModalFacebook', facebook, !!facebook);
            const callEl = document.getElementById('svcModalCall');
            callEl.href = `tel:${phoneRaw}`;
            callEl.dataset.serviceName = `Service: ${title}`;
            ['svcModalFavBottom'].forEach(fid => {
                const btn = document.getElementById(fid);
                if (!btn) return;
                btn.setAttribute('data-fav-id', serviceId);
                const icon = btn.querySelector('svg');
                if (isFav) { btn.classList.add('is-favorite'); if (icon) icon.classList.add('fill-rose-500', 'text-rose-500'); }
                else { btn.classList.remove('is-favorite'); if (icon) icon.classList.remove('fill-rose-500', 'text-rose-500'); }
            });
            const m = document.getElementById('serviceDetailModal');
            m.classList.remove('hidden'); m.classList.add('flex');
            document.body.classList.add('overflow-hidden');
            ['svcModalLike', 'svcModalUnlike'].forEach(bid => { const b = document.getElementById(bid); if (b) b.setAttribute('data-react-sid', serviceId); });
            aeRefreshReactionUI(serviceId);
            refreshIcons();
        };
        window.closeServiceDetailModal = () => {
            const m = document.getElementById('serviceDetailModal');
            m.classList.add('hidden'); m.classList.remove('flex');
            document.body.classList.remove('overflow-hidden');
            activeServiceId = null;
        };
        document.getElementById('serviceDetailModal')?.addEventListener('click', (e) => { if (e.target.id === 'serviceDetailModal') closeServiceDetailModal(); });

        // ========== SERVICE LIKE / UNLIKE (real enforcement is in firestore.rules) ==========
        // The browser only talks to Firebase; the one-vote rule, the 2-second gap, strike counting
        // and the 24h/48h ban are all checked by Firestore Security Rules.
        const AE_REACT_GAP_MS = 2000;
        const AE_THUMB_UP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/></svg>';
        const AE_THUMB_DOWN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 14V2"/><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"/></svg>';

        function aeT(bn, en) { return (typeof currentLang !== 'undefined' && currentLang === 'en') ? en : bn; }

        function aeFmtCount(n) {
            n = Math.max(0, Math.floor(Number(n) || 0));
            if (n < 1000) return String(n);
            if (n < 1000000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
            return (n / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
        }

        // ========== SERVICE VIEWS COUNTING SYSTEM ==========
        // Batched, repeatable views for guests + signed-in users.
        // ~50% card visibility or detail open counts. Max +20 per Firestore write.
        const AE_VIEW_EYE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
        const aeViewsPending = Object.create(null);
        const aeViewsVisible = new Set();
        let aeViewsFlushTimer = null;
        let aeViewsObserver = null;
        let aeViewsFlushing = false;

        function aeGetViewCount(id) {
            const o = aeServiceObjects(id)[0];
            return Math.max(0, Number(o && o.viewCount) || 0);
        }
        function aeSetViewCount(id, n) {
            n = Math.max(0, Math.floor(Number(n) || 0));
            aeServiceObjects(id).forEach(o => { o.viewCount = n; });
        }
        function aeViewsBadgeHTML(item) {
            const id = String(item.id);
            const n = aeGetViewCount(id);
            return `<span class="ae-views-badge" data-views-sid="${id}" title="${aeT('ভিউ', 'Views')}" aria-label="${aeT('ভিউ', 'Views')} ${aeFmtCount(n)}">${AE_VIEW_EYE}<span class="ae-views-count">${aeFmtCount(n)}</span></span>`;
        }
        function aeRefreshViewsUI(id) {
            const n = aeGetViewCount(id);
            document.querySelectorAll(`[data-views-sid="${id}"] .ae-views-count`).forEach(el => {
                el.textContent = aeFmtCount(n);
            });
        }
        function aeQueueView(serviceId, amount) {
            if (!serviceId || !firebaseReady) return;
            const id = String(serviceId);
            const a = Math.max(1, Math.floor(Number(amount) || 1));
            aeViewsPending[id] = (aeViewsPending[id] || 0) + a;
            aeSetViewCount(id, aeGetViewCount(id) + a);
            aeRefreshViewsUI(id);
            if (!aeViewsFlushTimer) {
                aeViewsFlushTimer = setTimeout(() => { aeViewsFlushTimer = null; aeFlushViews(); }, 2500);
            }
        }
        async function aeFlushViews() {
            if (aeViewsFlushing || !firebaseReady || typeof updateDoc !== 'function' || typeof increment !== 'function') return;
            const ids = Object.keys(aeViewsPending).filter(k => aeViewsPending[k] > 0);
            if (!ids.length) return;
            aeViewsFlushing = true;
            try {
                for (const id of ids) {
                    let left = aeViewsPending[id] || 0;
                    while (left > 0) {
                        const chunk = Math.min(20, left);
                        try {
                            await updateDoc(doc(db, 'services', id), { viewCount: increment(chunk) });
                            left -= chunk;
                            aeViewsPending[id] = left;
                            if (left <= 0) delete aeViewsPending[id];
                        } catch (err) {
                            console.warn('View flush failed for', id, err && err.code);
                            break;
                        }
                    }
                }
            } finally {
                aeViewsFlushing = false;
                const still = Object.keys(aeViewsPending).some(k => aeViewsPending[k] > 0);
                if (still && !aeViewsFlushTimer) {
                    aeViewsFlushTimer = setTimeout(() => { aeViewsFlushTimer = null; aeFlushViews(); }, 5000);
                }
            }
        }
        function aeObserveServiceCards() {
            if (typeof IntersectionObserver === 'undefined') return;
            if (!aeViewsObserver) {
                aeViewsObserver = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        const card = entry.target;
                        const id = card.getAttribute('data-service-id');
                        if (!id) return;
                        if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
                            if (aeViewsVisible.has(id)) return;
                            aeViewsVisible.add(id);
                            aeQueueView(id, 1);
                        } else {
                            aeViewsVisible.delete(id);
                        }
                    });
                }, { threshold: [0, 0.5, 1] });
            }
            document.querySelectorAll('.service-card[data-service-id]').forEach(card => {
                try { aeViewsObserver.observe(card); } catch (e) {}
            });
        }
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'hidden') aeFlushViews();
        });
        window.addEventListener('pagehide', () => { aeFlushViews(); });
        window.addEventListener('beforeunload', () => { aeFlushViews(); });

        function aeServiceObjects(id) {
            const out = [];
            const push = (o) => { if (o && !out.includes(o)) out.push(o); };
            push((servicesCache || []).find(s => s.id === id));
            push((favoritesCache || []).find(s => s.id === id));
            push((allServicesFullCache || []).find(s => s.id === id));
            try { if (serviceDataCache && serviceDataCache.get) push(serviceDataCache.get(id)); } catch (e) {}
            return out;
        }
        function aeGetCounts(id) {
            const o = aeServiceObjects(id)[0];
            return { l: Math.max(0, Number(o && o.likeCount) || 0), u: Math.max(0, Number(o && o.unlikeCount) || 0) };
        }
        function aeSetCounts(id, l, u) {
            aeServiceObjects(id).forEach(o => { o.likeCount = l; o.unlikeCount = u; });
        }

        function aeReactBtnHTML(id, type, large) {
            const isLike = type === 'like';
            const counts = aeGetCounts(id);
            const mine = aeReact.mine.get(id) || 'none';
            const active = mine === type;
            const label = isLike ? aeT('লাইক', 'Like') : aeT('আনলাইক', 'Unlike');
            const n = isLike ? counts.l : counts.u;
            return `<button type="button" class="ae-react-btn ae-react-${type}${large ? ' ae-react-lg' : ''}${active ? ' is-active' : ''}" data-react-sid="${id}" data-react-type="${type}" aria-pressed="${active ? 'true' : 'false'}" aria-label="${label}" title="${label}" onclick="event.stopPropagation(); reactToService('${id}','${type}')">${isLike ? AE_THUMB_UP : AE_THUMB_DOWN}<span class="ae-react-count">${aeFmtCount(n)}</span></button>`;
        }
        function aeReactionGroupHTML(item) {
            const id = String(item.id);
            return `<div class="ae-react-group">${aeReactBtnHTML(id, 'like', false)}${aeReactBtnHTML(id, 'unlike', false)}${aeViewsBadgeHTML(item)}</div>`;
        }

        function aeRefreshReactionUI(id) {
            const counts = aeGetCounts(id);
            const mine = aeReact.mine.get(id) || 'none';
            document.querySelectorAll('[data-react-sid]').forEach(btn => {
                if (btn.getAttribute('data-react-sid') !== id) return;
                const type = btn.getAttribute('data-react-type');
                const active = mine === type;
                btn.classList.toggle('is-active', active);
                btn.setAttribute('aria-pressed', active ? 'true' : 'false');
                const span = btn.querySelector('.ae-react-count');
                if (span) span.textContent = aeFmtCount(type === 'like' ? counts.l : counts.u);
            });
        }
        function aeRefreshAllReactionUI() {
            const ids = new Set();
            document.querySelectorAll('[data-react-sid]').forEach(b => { const s = b.getAttribute('data-react-sid'); if (s) ids.add(s); });
            ids.forEach(aeRefreshReactionUI);
        }

        async function aeLoadMyReactions() {
            if (!currentUser || !firebaseReady) return;
            try {
                const s = await getDoc(doc(db, 'serviceReactions', currentUser.uid));
                const m = new Map();
                if (s.exists()) {
                    const r = (s.data() || {}).reactions || {};
                    Object.keys(r).forEach(k => { if (r[k] === 'like' || r[k] === 'unlike') m.set(k, r[k]); });
                }
                aeReact.mine = m;
                aeReact.loaded = true;
                aeRefreshAllReactionUI();
            } catch (e) { console.warn('Load reactions failed', e); }
        }

        async function aeRefetchService(id) {
            try {
                const s = await getDoc(doc(db, 'services', id));
                if (s.exists()) { const d = s.data() || {}; aeSetCounts(id, Math.max(0, Number(d.likeCount) || 0), Math.max(0, Number(d.unlikeCount) || 0)); }
            } catch (e) {}
            aeRefreshReactionUI(id);
        }

        // ----- Ban notice (display only; the block itself is enforced by Firestore rules) -----
        // Two independent sources can trigger the same site-wide block:
        //  - reactionGuard: rapid like/unlike spam clicking
        //  - requestGuard: too many reports or call-dial clicks in 24h
        function aeBanInfo() {
            const sources = [
                { g: aeReact.guard, reason: 'reaction' },
                { g: (typeof reqGuard !== 'undefined' ? reqGuard.doc : null), reason: 'request' }
            ];
            for (const s of sources) {
                const g = s.g;
                if (!g) continue;
                const hours = Number(g.banHours) || 0;
                const started = g.banStartedAt && typeof g.banStartedAt.toMillis === 'function' ? g.banStartedAt.toMillis() : 0;
                if (hours <= 0 || !started) continue;
                const end = started + hours * 3600000;
                if (end <= Date.now()) continue;
                return { hours, end, reason: s.reason };
            }
            return null;
        }
        function aeBanTick() {
            const info = aeBanInfo();
            if (!info) { aeHideBanOverlay(); return; }
            let left = Math.max(0, Math.floor((info.end - Date.now()) / 1000));
            const h = String(Math.floor(left / 3600)).padStart(2, '0');
            const m = String(Math.floor((left % 3600) / 60)).padStart(2, '0');
            const s = String(left % 60).padStart(2, '0');
            const t = document.getElementById('aeBanTimer');
            if (t) t.textContent = `${h}:${m}:${s}`;
        }
        function aeShowBanOverlay(info) {
            const ov = document.getElementById('aeBanOverlay');
            if (!ov) return;
            const title = document.getElementById('aeBanTitle');
            const msg = document.getElementById('aeBanMsg');
            const note = document.getElementById('aeBanNote');
            if (title) title.textContent = aeT('আপনার অ্যাকাউন্ট সাময়িকভাবে বন্ধ', 'Your account is temporarily suspended');
            const reasonBn = info.reason === 'request'
                ? 'বারবার রিপোর্ট বা কল করার (স্প্যাম) কারণে'
                : 'বারবার দ্রুত লাইক/আনলাইক (স্প্যাম) করার কারণে';
            const reasonEn = info.reason === 'request'
                ? 'Because of repeated reports or call clicks (spam)'
                : 'Because of repeated rapid like/unlike clicks (spam)';
            if (msg) msg.textContent = aeT(`${reasonBn} ${info.hours} ঘণ্টার জন্য ওয়েবসাইটের সব কাজ বন্ধ রাখা হয়েছে।`, `${reasonEn}, all actions on the website are blocked for ${info.hours} hours.`);
            if (note) note.textContent = aeT('সময় শেষ হলে আবার স্বাভাবিকভাবে ব্যবহার করতে পারবেন।', 'You can use the website normally again when the timer ends.');
            if (!ov.classList.contains('is-open')) {
                ov.classList.add('is-open');
                document.body.classList.add('overflow-hidden');
                aeReact.inertEls = [];
                Array.from(document.body.children).forEach(el => {
                    if (el === ov || el.tagName === 'SCRIPT' || el.tagName === 'STYLE') return;
                    if (!el.inert) { el.inert = true; aeReact.inertEls.push(el); }
                });
                try { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); } catch (e) {}
            }
            if (!aeReact.banTimer) aeReact.banTimer = setInterval(aeBanTick, 1000);
            aeBanTick();
        }
        function aeHideBanOverlay() {
            const ov = document.getElementById('aeBanOverlay');
            if (aeReact.banTimer) { clearInterval(aeReact.banTimer); aeReact.banTimer = null; }
            if (!ov || !ov.classList.contains('is-open')) return;
            ov.classList.remove('is-open');
            (aeReact.inertEls || []).forEach(el => { try { el.inert = false; } catch (e) {} });
            aeReact.inertEls = [];
            if (!document.querySelector('.modal-open-lock')) document.body.classList.remove('overflow-hidden');
        }
        function aeCheckBan() {
            const info = aeBanInfo();
            if (info) aeShowBanOverlay(info); else aeHideBanOverlay();
        }

        function aeStopReactionSession() {
            if (aeReact.unsubGuard) { try { aeReact.unsubGuard(); } catch (e) {} aeReact.unsubGuard = null; }
            aeHideBanOverlay();
            aeReact.mine = new Map(); aeReact.loaded = false;
            aeReact.guard = null; aeReact.guardLoaded = false;
            aeReact.busy = false; aeReact.strikeBusy = false; aeReact.lastAt = 0;
            aeRefreshAllReactionUI();
        }
        function aeStartReactionSession(uid) {
            aeStopReactionSession();
            if (!uid || !firebaseReady) return;
            aeLoadMyReactions();
            try {
                aeReact.unsubGuard = onSnapshot(doc(db, 'reactionGuard', uid), (snap) => {
                    aeReact.guard = snap.exists() ? snap.data({ serverTimestamps: 'estimate' }) : null;
                    aeReact.guardLoaded = true;
                    aeCheckBan();
                }, (e) => { console.warn('Reaction guard listener', e); aeReact.guardLoaded = true; });
            } catch (e) { console.warn(e); }
        }

        // ========================================================================
        // REQUEST RATE-LIMIT GUARD (requestGuard/{uid}) — client side
        // Mirrors the Firestore rules in firestore.rules 1:1. Every limited
        // action writes its content doc + this counter in the SAME batch, so
        // the server can verify the two always move together. Going over the
        // limit on 'report' or 'call' does not retry the counter — it instead
        // writes only the ban fields (site-wide block, like reactionGuard).
        // ========================================================================
        const RG_LIMITS = {
            blood:     { max: 2,  cooldownMin: 30 },
            emergency: { max: 2,  cooldownMin: 30 },
            train:     { max: 1,  cooldownMin: 0  },
            launch:    { max: 1,  cooldownMin: 0  },
            news:      { max: 1,  cooldownMin: 0  },
            notice:    { max: 1,  cooldownMin: 0  },
            provider:  { max: 1,  cooldownMin: 0  },
            report:    { max: 8,  cooldownMin: 0, ban: true },
            call:      { max: 20, cooldownMin: 0, ban: true }
        };
        let reqGuard = { doc: null, loaded: false, unsub: null, banBusy: false };

        function rgDocRef(uid) { return doc(db, 'requestGuard', uid); }

        function startReqGuardSession(uid) {
            stopReqGuardSession();
            if (!uid || !firebaseReady) return;
            try {
                reqGuard.unsub = onSnapshot(rgDocRef(uid), (snap) => {
                    reqGuard.doc = snap.exists() ? snap.data({ serverTimestamps: 'estimate' }) : null;
                    reqGuard.loaded = true;
                    aeCheckBan();
                }, (e) => { console.warn('Request guard listener', e); reqGuard.loaded = true; });
            } catch (e) { console.warn(e); }
        }
        function stopReqGuardSession() {
            if (reqGuard.unsub) { try { reqGuard.unsub(); } catch (e) {} reqGuard.unsub = null; }
            reqGuard.doc = null; reqGuard.loaded = false; reqGuard.banBusy = false;
        }
        function rgEntryOf(key) {
            const g = reqGuard.doc || {};
            return g[key] || { count: 0, windowStart: null, lastAt: null };
        }
        function rgMsToMillis(ts) { return ts && typeof ts.toMillis === 'function' ? ts.toMillis() : 0; }
        // Reads the fresh in-window count for a key (0 + expired:true if the previous 24h window has passed).
        function rgWindowState(key) {
            const e = rgEntryOf(key);
            const ws = rgMsToMillis(e.windowStart);
            const expired = !ws || (Date.now() - ws > 24 * 3600000);
            return { count: expired ? 0 : (Number(e.count) || 0), expired, entry: e };
        }
        // Client-side pre-check so the UI can show a friendly message instead of
        // relying solely on the Firestore permission-denied error. The real
        // enforcement always happens in firestore.rules regardless of this check.
        function rgPrecheck(key) {
            const cfg = RG_LIMITS[key];
            if (!cfg) return { ok: true };
            if (aeBanInfo()) return { ok: false, reason: 'banned' };
            const { count, expired, entry } = rgWindowState(key);
            if (cfg.cooldownMin > 0 && !expired && entry.lastAt) {
                const waitMs = (rgMsToMillis(entry.lastAt) + cfg.cooldownMin * 60000) - Date.now();
                if (waitMs > 0) return { ok: false, reason: 'cooldown', waitMs };
            }
            if (count >= cfg.max) return { ok: false, reason: 'limit' };
            return { ok: true };
        }
        // Adds the requestGuard field-update for a normal, within-limit action to an existing batch.
        function rgApplyToBatch(batch, uid, key) {
            const { count, expired } = rgWindowState(key);
            const payload = {};
            if (expired) {
                payload[key] = { count: 1, windowStart: serverTimestamp(), lastAt: serverTimestamp() };
                batch.set(rgDocRef(uid), payload, { merge: true });
            } else {
                payload[`${key}.count`] = increment(1);
                payload[`${key}.lastAt`] = serverTimestamp();
                batch.set(rgDocRef(uid), payload, { merge: true });
            }
        }
        // Used only when the pre-check already shows the account at/over its
        // cap for 'report' or 'call': records the over-limit attempt as a
        // site-wide restriction instead of creating the content document.
        async function rgTriggerBan(uid, key) {
            if (reqGuard.banBusy) return;
            reqGuard.banBusy = true;
            try {
                const banBefore = Number((reqGuard.doc || {}).banCount) || 0;
                await setDoc(rgDocRef(uid), {
                    banStartedAt: serverTimestamp(),
                    banHours: banBefore >= 1 ? 48 : 24,
                    banCount: increment(1)
                }, { merge: true });
            } catch (e) {
                console.warn('Rate-limit ban not recorded', e && e.code);
            } finally {
                reqGuard.banBusy = false;
            }
        }
        // Call before attempting any guarded content creation. Returns true if
        // allowed to proceed (the caller must still include rgApplyToBatch in its
        // own batch). Returns false if blocked, after showing a friendly toast;
        // for 'report'/'call' keys, going over the limit also records the
        // site-wide restriction (the real enforcement is always in firestore.rules).
        const RG_GRACE_KEYS = ['blood', 'emergency', 'train', 'launch', 'news', 'notice', 'provider'];
        function accountGraceOk(minutes) {
            const ca = userProfile?.createdAt;
            const ms = ca && typeof ca.toMillis === 'function' ? ca.toMillis() : 0;
            if (!ms) return true;
            return (Date.now() - ms) > minutes * 60000;
        }
        async function rgGuardOrBlock(key) {
            if (RG_GRACE_KEYS.includes(key) && !accountGraceOk(10)) {
                showToast(aeT('নতুন অ্যাকাউন্টের ক্ষেত্রে রেজিস্ট্রেশনের ১০ মিনিট পর আবেদন করা যাবে।', 'New accounts can submit requests 10 minutes after registering.'), 'alert-circle', 'text-rose-400');
                return false;
            }
            const pre = rgPrecheck(key);
            if (pre.ok) return true;
            if (pre.reason === 'banned') {
                showToast(aeT('আপনার অ্যাকাউন্ট সাময়িকভাবে সীমাবদ্ধ', 'Your account is temporarily restricted'), 'circle-x', 'text-rose-400');
                aeCheckBan();
                return false;
            }
            if (RG_LIMITS[key] && RG_LIMITS[key].ban) {
                await rgTriggerBan(currentUser.uid, key);
            }
            showToast(rgLimitMessage(key, pre), 'alert-circle', 'text-rose-400');
            return false;
        }
        function rgLimitMessage(key, pre) {
            if (pre.reason === 'cooldown') {
                const mins = Math.ceil(pre.waitMs / 60000);
                return aeT(`একটু পরে আবার চেষ্টা করুন (প্রায় ${mins} মিনিট পর)।`, `Please try again in about ${mins} minute(s).`);
            }
            return aeT('আপনি আজ এই ধরনের সর্বোচ্চ সংখ্যক অনুরোধ জমা দিয়েছেন। আগামীকাল আবার চেষ্টা করুন।', 'You have reached today\'s limit for this. Please try again tomorrow.');
        }

        async function aeRecordSpamStrike() {
            if (aeReact.strikeBusy || !aeReact.guard || !currentUser) return;
            aeReact.strikeBusy = true;
            try {
                const g = aeReact.guard;
                const strikes = (Number(g.strikes) || 0) + 1;
                const banCount = Number(g.banCount) || 0;
                const data = strikes >= 3
                    ? { strikes: 0, banCount: banCount + 1, banStartedAt: serverTimestamp(), banHours: banCount >= 1 ? 48 : 24 }
                    : { strikes };
                await updateDoc(doc(db, 'reactionGuard', currentUser.uid), data);
                if (strikes < 3) {
                    showToast(aeT(`সতর্কতা ${strikes}/৩: খুব দ্রুত লাইক/আনলাইক করবেন না`, `Warning ${strikes}/3: please do not click like/unlike so fast`), 'triangle-alert', 'text-amber-400');
                }
            } catch (e) {
                console.warn('Spam strike not recorded', e && e.code);
            } finally {
                aeReact.strikeBusy = false;
            }
        }

        window.reactToService = async (serviceId, type) => {
            if (!currentUser) { showAuthScreen(); switchAuthTab('login'); return; }
            if (typeof isForcedProfileMode !== 'undefined' && isForcedProfileMode) return;
            if (!firebaseReady) return;
            if (type !== 'like' && type !== 'unlike') return;
            if (aeBanInfo()) { aeCheckBan(); return; }

            const now = Date.now();
            if (aeReact.lastAt && now - aeReact.lastAt < AE_REACT_GAP_MS) { aeRecordSpamStrike(); return; }
            if (aeReact.busy) { showToast(aeT('একটু অপেক্ষা করুন...', 'Please wait...'), 'clock', 'text-amber-400'); return; }

            const sid = String(serviceId);
            const uid = currentUser.uid;
            aeReact.busy = true;
            let ready = false;
            try {
                if (!aeReact.guardLoaded) {
                    try { const gs = await getDoc(doc(db, 'reactionGuard', uid)); aeReact.guard = gs.exists() ? gs.data() : null; aeReact.guardLoaded = true; } catch (e) {}
                }
                if (!aeReact.loaded) await aeLoadMyReactions();
                if (!aeReact.loaded) {
                    showToast(aeT('এখন সম্ভব হয়নি, আবার চেষ্টা করুন', 'Could not do that now, please try again'), 'circle-x', 'text-rose-400');
                } else if (aeBanInfo()) {
                    aeCheckBan();
                } else {
                    ready = true;
                }
            } catch (e) { console.warn(e); }
            if (!ready) { aeReact.busy = false; return; }

            aeReact.lastAt = Date.now();
            const prev = aeReact.mine.get(sid) || 'none';
            const next = prev === type ? 'none' : type;
            const before = aeGetCounts(sid);
            const dl = (next === 'like' ? 1 : 0) - (prev === 'like' ? 1 : 0);
            const du = (next === 'unlike' ? 1 : 0) - (prev === 'unlike' ? 1 : 0);

            // Instant feedback; reverted below if Firestore refuses.
            aeSetCounts(sid, Math.max(0, before.l + dl), Math.max(0, before.u + du));
            if (next === 'none') aeReact.mine.delete(sid); else aeReact.mine.set(sid, next);
            aeRefreshReactionUI(sid);

            try {
                const gref = doc(db, 'reactionGuard', uid);
                const batch = writeBatch(db);
                const svcUpdate = {};
                if (dl) svcUpdate.likeCount = increment(dl);
                if (du) svcUpdate.unlikeCount = increment(du);
                batch.set(doc(db, 'serviceReactions', uid), {
                    uid, reactions: { [sid]: next }, lastServiceId: sid, lastType: next, updatedAt: serverTimestamp()
                }, { merge: true });
                batch.update(doc(db, 'services', sid), svcUpdate);
                if (aeReact.guard) batch.update(gref, { lastActionAt: serverTimestamp() });
                else batch.set(gref, { uid, lastActionAt: serverTimestamp(), strikes: 0, banCount: 0, banStartedAt: null, banHours: 0 });
                await batch.commit();
            } catch (e) {
                console.warn('Reaction failed', e && e.code, e);
                aeReact.lastAt = 0;
                aeSetCounts(sid, before.l, before.u);
                if (prev === 'none') aeReact.mine.delete(sid); else aeReact.mine.set(sid, prev);
                aeRefreshReactionUI(sid);
                showToast(aeT('এখন সম্ভব হয়নি, একটু পরে আবার চেষ্টা করুন', 'Could not do that now, please try again shortly'), 'circle-x', 'text-rose-400');
                aeLoadMyReactions();
                aeRefetchService(sid);
            } finally {
                aeReact.busy = false;
            }
        };
        window.reactToCurrentService = (type) => { if (activeServiceId) window.reactToService(activeServiceId, type); };

        window.openPromotionDetail = (promoId) => {
            if (isForcedProfileMode) return;
            if (!currentUser) { showAuthScreen(); switchAuthTab('login'); return; }
            const promo = (promotionsCache || []).find(p => p.id === promoId)
                || (typeof getActivePromotions === 'function' ? getActivePromotions().find(p => p.id === promoId) : null);
            if (!promo) return;
            const tInfo = (typeof PROMO_TYPES !== 'undefined' && PROMO_TYPES[promo.type]) ? PROMO_TYPES[promo.type] : { label: promo.type || 'AD', icon: 'megaphone', color: '#94a3b8' };
            const loc = [promo.upazila, promo.district].filter(Boolean).join(', ') || promo.location || '—';
            const img = /^(https?:|blob:)/i.test(promo.image || '') ? promo.image : '';
            const desc = promo.shortDescription || promo.description || promo.details || (currentLang === 'en' ? 'No details provided.' : 'বিস্তারিত দেওয়া হয়নি।');
            document.getElementById('promoModalTitle').textContent = promo.title || (currentLang === 'en' ? 'Promotion' : 'বিজ্ঞাপন');
            document.getElementById('promoModalAdvertiser').textContent = promo.userName || (currentLang === 'en' ? 'Unknown' : 'অজানা');
            document.getElementById('promoModalLocation').textContent = loc;
            document.getElementById('promoModalDescription').textContent = desc;
            const typeTag = document.getElementById('promoModalTypeTag');
            if (typeTag) {
                typeTag.style.background = tInfo.color || '#94a3b8';
                typeTag.innerHTML = `<i data-lucide="${tInfo.icon || 'sparkles'}" class="w-3 h-3"></i> ${esc(tInfo.label || '')}`;
            }
            const imgEl = document.getElementById('promoModalImage');
            const fb = document.getElementById('promoModalImageFallback');
            if (img) { imgEl.src = img; imgEl.classList.remove('hidden'); fb.classList.add('hidden'); fb.classList.remove('flex'); }
            else { imgEl.removeAttribute('src'); imgEl.classList.add('hidden'); fb.classList.remove('hidden'); fb.classList.add('flex'); }
            const promoVidBox = document.getElementById('promoModalVideo');
            if (promoVidBox) {
                const pvHtml = aeVideoThumbHTML(promo.videoUrl, promo.title || '');
                promoVidBox.innerHTML = pvHtml;
                promoVidBox.classList.toggle('hidden', !pvHtml);
                if (pvHtml) { imgEl.classList.add('hidden'); fb.classList.add('hidden'); fb.classList.remove('flex'); }
            }

            // Extra type fields (read-only)
            const extraBox = document.getElementById('promoModalExtra');
            const extraDefs = (typeof PROMO_EXTRA_FIELDS !== 'undefined' && PROMO_EXTRA_FIELDS[promo.type]) ? PROMO_EXTRA_FIELDS[promo.type] : [];
            const extraData = promo.extra || promo;
            let extraHtml = '';
            extraDefs.forEach(f => {
                const val = extraData[f.k];
                if (val == null || String(val).trim() === '') return;
                extraHtml += `<div class="flex items-start gap-2 bg-[#0b0714] p-2.5 rounded-xl border border-amber-900/30 text-sm"><span class="text-[10px] font-bold text-amber-300/90 shrink-0 min-w-[7rem]">${esc(f.l)}</span><span class="text-slate-200 break-all">${esc(String(val))}</span></div>`;
            });
            if (extraHtml) { extraBox.innerHTML = extraHtml; extraBox.classList.remove('hidden'); }
            else { extraBox.innerHTML = ''; extraBox.classList.add('hidden'); }

            // CTAs only — same options as card (no share / no save)
            const actions = document.getElementById('promoModalActions');
            const cta = promo.cta || {};
            const primary = typeof getPromoPrimaryCTA === 'function' ? getPromoPrimaryCTA(promo) : null;
            const order = ['call', 'website', 'whatsapp', 'facebook', 'youtube', 'tiktok', 'instagram', 'telegram', 'custom'];
            const parts = [];
            order.forEach(k => {
                const has = k === 'custom' ? !!(cta.custom && cta.custom.label && promoCtaHref('custom', cta.custom)) : !!(cta[k] && promoCtaHref(k, cta[k]));
                if (!has) return;
                const href = promoCtaHref(k, k === 'custom' ? cta.custom : cta[k]);
                const label = k === 'custom' ? (cta.custom.label || 'Link') : (PROMO_CTA_OPTIONS[k]?.btn || k);
                const icon = PROMO_CTA_OPTIONS[k]?.icon || 'link';
                const isPrimary = primary && primary.key === k;
                if (isPrimary) {
                    parts.push(`<a href="${esc(href)}" ${href.startsWith('tel:') ? '' : 'target="_blank" rel="noopener noreferrer"'} class="promo-cta-main flex-1 min-w-[9rem] h-11 rounded-xl font-bold text-sm flex items-center justify-center gap-2"><i data-lucide="${icon}" class="w-4 h-4 shrink-0"></i><span class="truncate">${esc(label)}</span></a>`);
                } else {
                    parts.push(`<a href="${esc(href)}" ${href.startsWith('tel:') ? '' : 'target="_blank" rel="noopener noreferrer"'} class="promo-cta-small w-11 h-11 shrink-0 rounded-xl flex items-center justify-center" title="${esc(label)}"><i data-lucide="${icon}" class="w-4 h-4"></i></a>`);
                }
            });
            if (!parts.length) {
                parts.push(`<p class="text-xs text-slate-400 w-full text-center py-1">${currentLang === 'en' ? 'No action buttons for this ad.' : 'এই বিজ্ঞাপনে কোনো অ্যাকশন বাটন নেই।'}</p>`);
            }
            actions.innerHTML = parts.join('');
            const m = document.getElementById('promotionDetailModal');
            m.classList.remove('hidden'); m.classList.add('flex');
            document.body.classList.add('overflow-hidden');
            refreshIcons();
        };
        window.closePromotionDetailModal = () => {
            const m = document.getElementById('promotionDetailModal');
            if (!m) return;
            m.classList.add('hidden'); m.classList.remove('flex');
            document.body.classList.remove('overflow-hidden');
        };
        document.getElementById('promotionDetailModal')?.addEventListener('click', (e) => { if (e.target.id === 'promotionDetailModal') closePromotionDetailModal(); });



        // ========== EMERGENCY ==========
        // ---- Emergency pin (max 10, saved in this browser) + red call icon ----
        var AE_PIN_MAX = 10;
        var aeEmgRedUntil = {};
        function aePinKey() { return 'ae_pinned_emergency_' + (currentUser ? currentUser.uid : 'guest'); }
        function aeGetPinned() {
            try {
                const a = JSON.parse(localStorage.getItem(aePinKey()) || '[]');
                return Array.isArray(a) ? a.filter(x => typeof x === 'string') : [];
            } catch (e) { return []; }
        }
        function aeSetPinned(arr) {
            try { localStorage.setItem(aePinKey(), JSON.stringify(arr)); } catch (e) {}
        }
        window.aeTogglePin = function (btn) {
            const card = btn && btn.closest ? btn.closest('.ae-flip-card') : null;
            if (!card) return;
            if (!currentUser) {
                showToast('পিন করতে লগইন করুন', 'circle-x', 'text-rose-400');
                showAuthScreen(); switchAuthTab('login');
                return;
            }
            const id = card.getAttribute('data-id') || '';
            if (!id) return;
            let pins = aeGetPinned();
            // drop pins whose number was deleted (only when the list is loaded)
            if (emergencyList.length) pins = pins.filter(p => emergencyList.some(i => i.id === p));
            if (pins.includes(id)) {
                pins = pins.filter(p => p !== id);
                aeSetPinned(pins);
                showToast('আনপিন করা হয়েছে', 'pin-off', 'text-violet-400');
            } else {
                if (pins.length >= AE_PIN_MAX) {
                    showToast('সর্বোচ্চ ' + AE_PIN_MAX + 'টি নম্বর পিন করা যাবে', 'alert-circle', 'text-amber-400');
                    return;
                }
                pins.push(id);
                aeSetPinned(pins);
                showToast('পিন করা হয়েছে', 'pin', 'text-violet-400');
            }
            card.classList.remove('is-flipped');
            renderEmergency();
        };
        // Called numbers stay red until the page is closed/refreshed (kept in memory only).
        function aeEmgPaint(a, on) {
            a.classList.toggle('ae-call-red', on);
            if (on) {
                a.style.setProperty('background', '#e11d48', 'important');
                a.style.setProperty('border-color', 'rgba(254,205,211,0.7)', 'important');
                a.style.setProperty('box-shadow', '0 6px 18px rgba(225,29,72,0.45)', 'important');
            } else {
                ['background', 'border-color', 'box-shadow'].forEach(p => a.style.removeProperty(p));
            }
        }
        function aeEmgApplyRed() {
            document.querySelectorAll('a.ae-emg-call').forEach(a => {
                aeEmgPaint(a, !!aeEmgRedUntil[a.getAttribute('data-eid')]);
            });
        }
        window.aeEmgCallRed = function (a, ev) {
            // guest: ask to log in, do not call
            if (!currentUser) {
                if (ev && ev.preventDefault) ev.preventDefault();
                showAuthScreen(); switchAuthTab('login');
                return false;
            }
            const id = a && a.getAttribute ? a.getAttribute('data-eid') : '';
            if (id) {
                aeEmgRedUntil[id] = true;
                aeEmgApplyRed();
            }
            return true;
        };

        // kind: 'emergency' (keys without prefix) or 'blood' (keys start with "b:")
        function aeEmgClearRed(kind) {
            Object.keys(aeEmgRedUntil).forEach(k => {
                const isBlood = k.indexOf('b:') === 0;
                if (kind === 'blood' ? isBlood : !isBlood) delete aeEmgRedUntil[k];
            });
            aeEmgApplyRed();
        }
        // Safety net: whenever the emergency view gets hidden (any navigation path), reset red buttons.
        [['view-emergency', 'emergency'], ['view-blood', 'blood']].forEach(([viewId, kind]) => {
            const v = document.getElementById(viewId);
            if (!v || typeof MutationObserver === 'undefined') return;
            let wasHidden = v.classList.contains('hidden');
            new MutationObserver(() => {
                const h = v.classList.contains('hidden');
                if (h && !wasHidden) aeEmgClearRed(kind);
                wasHidden = h;
            }).observe(v, { attributes: true, attributeFilter: ['class'] });
        });

        function aeEmgCardHTML(item, pinned) {
            const c = /^bg-[a-z]+-\d{2,3}$/.test(String(item.color || '')) ? item.color : 'bg-rose-600';
            const numClean = String(item.number || '').replace(/[^0-9+]/g, '');
            const itemId = item.id || numClean || Math.random().toString(36).slice(2);
            const isRed = !!aeEmgRedUntil[itemId];
            const pinBadge = pinned ? `<i data-lucide="pin" class="w-3 h-3 text-amber-400 shrink-0"></i>` : '';
            const pinBtn = pinned
                ? `<button type="button" class="ae-pin-btn is-pinned" onclick="aeTogglePin(this)"><i data-lucide="pin-off" class="w-4 h-4"></i> আনপিন</button>`
                : `<button type="button" class="ae-pin-btn" onclick="aeTogglePin(this)"><i data-lucide="pin" class="w-4 h-4"></i> পিন</button>`;
            return `<div class="ae-flip-card" data-section="emergency" data-id="${esc(itemId)}" data-name="${esc(item.title || '')}" data-number="${esc(numClean)}">
                      <div class="ae-flip-inner">
                        <div class="ae-flip-front">
                          <div class="bg-[#181127] p-3.5 rounded-2xl border border-violet-900/40 emergency-card-hover hover:border-violet-600/50 flex items-center justify-between gap-2.5">
                            <div class="flex items-center gap-2.5 min-w-0">
                              <div class="w-11 h-11 ${c} text-white rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-black/30"><i data-lucide="siren" class="w-5 h-5"></i></div>
                              <div class="min-w-0">
                                <div class="flex items-center gap-1 min-w-0"><h4 class="font-bold text-slate-200 text-xs sm:text-sm truncate">${esc(item.title || '')}</h4>${pinBadge}</div>
                                <p class="text-[10px] text-slate-400 line-clamp-2">${esc(item.desc || '')}</p>
                              </div>
                            </div>
                            <a href="${currentUser ? `tel:${esc(numClean)}` : '#guest-login'}" data-eid="${esc(itemId)}" data-service-name="Emergency: ${esc(item.title || '')}" onclick="return aeEmgCallRed(this, event);" class="call-action ae-emg-call${isRed ? ' ae-call-red' : ''} w-11 h-11 bg-violet-600 hover:bg-violet-700 text-white rounded-full flex items-center justify-center shrink-0 border-2 border-violet-300/40 touch-target shadow-lg shadow-violet-600/30"><i data-lucide="phone" class="w-4 h-4"></i></a>
                          </div>
                        </div>
                        <div class="ae-flip-back ae-flip-back-two">
                          ${pinBtn}
                          <button type="button" class="ae-report-btn" onclick="aeSubmitReport(this)"><i data-lucide="flag" class="w-4 h-4"></i> রিপোর্ট</button>
                        </div>
                      </div>
                    </div>`;
        }

        function renderEmergency() {
            if (isForcedProfileMode) return;
            const list = document.getElementById('emergencyList');
            if (!list) return;
            const search = getSearchValue();
            const matches = (i) => (
                (i.title || '').toLowerCase().includes(search) ||
                (i.number || '').toLowerCase().includes(search) ||
                (i.desc || '').toLowerCase().includes(search) ||
                (i.category || '').toLowerCase().includes(search)
            );
            const filtered = search ? emergencyList.filter(matches) : emergencyList;

            // ----- Pinned numbers (shown under the "For help in an emergency" notice) -----
            const pinIds = aeGetPinned();
            const pinnedItems = pinIds.map(id => emergencyList.find(i => i.id === id)).filter(Boolean).slice(0, AE_PIN_MAX);
            const pinnedSet = new Set(pinnedItems.map(i => i.id));
            const pinnedShown = search ? pinnedItems.filter(matches) : pinnedItems;
            const pinWrap = document.getElementById('emergencyPinnedWrap');
            const pinList = document.getElementById('emergencyPinnedList');
            const pinCount = document.getElementById('emergencyPinnedCount');
            if (pinWrap && pinList) {
                if (pinnedShown.length) {
                    pinList.innerHTML = pinnedShown.map(i => aeEmgCardHTML(i, true)).join('');
                    if (pinCount) pinCount.textContent = '(' + pinnedItems.length + '/' + AE_PIN_MAX + ')';
                    pinWrap.classList.remove('hidden');
                } else {
                    pinList.innerHTML = '';
                    pinWrap.classList.add('hidden');
                }
            }

            if (filtered.length === 0) {
                list.innerHTML = `<div class="col-span-full text-center py-10 bg-[#181127] rounded-2xl border border-dashed border-violet-900/50 p-6 space-y-2">
                    <div class="w-16 h-16 bg-rose-950/60 text-rose-400 rounded-full flex items-center justify-center mx-auto border border-rose-800/60"><i data-lucide="phone-off" class="w-7 h-7"></i></div>
                    <h3 class="text-sm font-bold text-slate-200">কোনো হটলাইন নেই</h3>
                    <p class="text-xs text-slate-400">অ্যাডমিন নম্বর যোগ করলে এখানে দেখা যাবে।</p>
                </div>`;
                aeEmgApplyRed(); refreshIcons(); return;
            }
            const grouped = {};
            filtered.forEach(i => { const c = i.category || 'অন্যান্য'; if (!grouped[c]) grouped[c] = []; grouped[c].push(i); });
            let html = '', idx = 1;
            for (const [catName, items] of Object.entries(grouped)) {
                html += `<div class="col-span-full mt-2 first:mt-0">
                    <div class="flex items-center gap-2 mb-2 pb-2 border-b border-violet-900/40">
                        <span class="w-6 h-6 rounded-lg bg-violet-500/20 text-violet-300 font-bold text-xs flex items-center justify-center border border-violet-500/30">${idx++}</span>
                        <h3 class="font-bold text-slate-100 text-sm">${esc(catName)}</h3>
                        <span class="text-[10px] text-slate-500">(${items.length}টি)</span>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">`;
                items.forEach(item => { html += aeEmgCardHTML(item, pinnedSet.has(item.id)); });
                html += `</div></div>`;
            }
            list.innerHTML = html;
            aeEmgApplyRed();
            refreshIcons();
        }

        // ========== USER EMERGENCY REQUEST ==========
        window.openUserEmergencyRequestModal = () => {
            if (isForcedProfileMode) return;
            if (!currentUser) return showToast('প্রথমে লগইন করুন', 'circle-x', 'text-rose-400');
            document.getElementById('userEmergencyForm').reset();
            const m = document.getElementById('userEmergencyRequestModal');
            m.classList.remove('hidden'); m.classList.add('flex');
            document.body.classList.add('overflow-hidden');
            refreshIcons();
        };

        window.closeUserEmergencyRequestModal = () => {
            const m = document.getElementById('userEmergencyRequestModal');
            m.classList.add('hidden'); m.classList.remove('flex');
            document.body.classList.remove('overflow-hidden');
        };

        // ========== DUPLICATE NUMBER PREVENTION (per section: blood / emergency) ==========
        // Same number cannot be added twice inside the SAME section; the same number may exist in the other section.
        function normalizeNumber(raw) {
            let s = String(raw || '');
            const bnDigits = '০১২৩৪৫৬৭৮৯';
            s = s.replace(/[০-৯]/g, d => String(bnDigits.indexOf(d)));
            s = s.replace(/[^0-9]/g, '');
            if (/^8801\d{9}$/.test(s)) s = '0' + s.slice(3);
            else if (/^1[3-9]\d{8}$/.test(s)) s = '0' + s;
            return s;
        }
        function dupMessage(section) {
            return section === 'blood'
                ? 'এই নাম্বারটি আগে থেকেই রক্ত সেকশনে আছে। একই নাম্বার দ্বিতীয়বার যোগ করা যাবে না।'
                : 'এই নাম্বারটি আগে থেকেই জরুরি সেকশনে আছে। একই নাম্বার দ্বিতীয়বার যোগ করা যাবে না।';
        }
        async function checkDuplicateNumber(section, norm, ownSnap) {
            if (!norm) return false;
            const field = section === 'blood' ? 'phone' : 'number';
            const live = section === 'blood' ? bloodDonors : emergencyList;
            if (live.some(x => normalizeNumber(x[field]) === norm)) return true;
            if (ownSnap && ownSnap.docs.some(d => { const x = d.data(); return x.status !== 'rejected' && normalizeNumber(x[field]) === norm; })) return true;
            try {
                const k = await getDoc(doc(db, 'uniqueNumbers', `${section}_${norm}`));
                if (k.exists()) return true;
            } catch (e) { /* rules not configured yet: the checks above still apply */ }
            return false;
        }
        async function addRequestWithUniqueKey(section, collName, data, norm, guardKey) {
            if (guardKey) {
                const allowed = await rgGuardOrBlock(guardKey);
                if (!allowed) { const e = new Error('rate-limited'); e.code = 'rate-limited'; throw e; }
            }
            const keyRef = doc(db, 'uniqueNumbers', `${section}_${norm}`);
            const reqRef = doc(collection(db, collName));
            try {
                const b = writeBatch(db);
                b.set(reqRef, data);
                b.set(keyRef, { section, number: norm, requestId: reqRef.id, uid: currentUser.uid, createdAt: serverTimestamp() });
                if (guardKey) rgApplyToBatch(b, currentUser.uid, guardKey);
                await b.commit();
            } catch (err) {
                if (err && err.code === 'permission-denied') {
                    let exists = false;
                    try { exists = (await getDoc(keyRef)).exists(); } catch (e) {}
                    if (exists) { const e2 = new Error('duplicate-number'); e2.code = 'duplicate-number'; throw e2; }
                    throw err; // guard-linked rules now require the batch above; no unguarded fallback
                }
                throw err;
            }
        }

        window.handleUserEmergencySubmit = async (e) => {
            e.preventDefault();
            if (isForcedProfileMode) return;
            if (!currentUser) return showToast('প্রথমে লগইন করুন', 'circle-x', 'text-rose-400');
            if (!firebaseReady) return showToast('Firebase কনফিগার হয়নি', 'triangle-alert', 'text-rose-400');
            const title = document.getElementById('reqTitle').value.trim();
            const emergencyPhone = document.getElementById('reqEmergencyPhone').value.trim();
            const category = document.getElementById('reqCategory').value.trim();
            const description = document.getElementById('reqDescription').value.trim();
            const userPhone = String(userProfile?.phone || '').trim();
            if (!/^01[3-9]\d{8}$/.test(userPhone)) return showToast('আপনার প্রোফাইলে সঠিক মোবাইল নম্বর পাওয়া যায়নি। প্রোফাইলে নম্বর যোগ করুন।', 'circle-x', 'text-rose-400');
            const btn = document.getElementById('userEmergencySubmitBtn');
            btn.disabled = true; btn.innerHTML = '<i data-lucide="loader-circle" class="w-4 h-4 animate-spin"></i> যাচাই করা হচ্ছে...'; refreshIcons();
            try {
                const startOfDay = new Date();
                startOfDay.setHours(0, 0, 0, 0);
                const q = query(collection(db, 'emergencyRequests'), where('submitterUid', '==', currentUser.uid));
                const snap = await getDocs(q);
                const normNumber = normalizeNumber(emergencyPhone);
                if (await checkDuplicateNumber('emergency', normNumber, snap)) {
                    btn.disabled = false; btn.innerHTML = '<i data-lucide="send" class="w-4 h-4"></i> অনুরোধ পাঠান'; refreshIcons();
                    return showToast(dupMessage('emergency'), 'alert-circle', 'text-rose-400');
                }
                let todayCount = 0;
                snap.forEach(doc => {
                    const data = doc.data();
                    if (data.createdAt) {
                        const createdAtDate = data.createdAt.toDate ? data.createdAt.toDate() : new Date(data.createdAt.seconds * 1000);
                        if (createdAtDate >= startOfDay) todayCount++;
                    }
                });
                if (todayCount >= 2) {
                    btn.disabled = false; btn.innerHTML = '<i data-lucide="send" class="w-4 h-4"></i> অনুরোধ পাঠান'; refreshIcons();
                    return showToast('আপনি আজ ইতিমধ্যে ২টি অনুরোধ পাঠিয়েছেন। আগামীকাল আবার চেষ্টা করুন।', 'alert-circle', 'text-rose-400');
                }
                btn.innerHTML = '<i data-lucide="loader-circle" class="w-4 h-4 animate-spin"></i> পাঠানো হচ্ছে...'; refreshIcons();
                await addRequestWithUniqueKey('emergency', 'emergencyRequests', {
                    title, number: emergencyPhone, category, desc: description,
                    submitterPhone: userPhone, submitterName: userProfile?.fullName || '',
                    submitterUid: currentUser.uid, status: 'pending', createdAt: serverTimestamp()
                }, normNumber, 'emergency');
                showToast('অনুরোধ পাঠানো হয়েছে! অ্যাডমিন যাচাই করে যোগ করবেন।', 'check-circle', 'text-violet-400');
                closeUserEmergencyRequestModal();
            } catch (err) {
                if (err && err.code === 'rate-limited') { /* toast already shown by rgGuardOrBlock */ }
                else showToast(err && err.code === 'duplicate-number' ? dupMessage('emergency') : 'পাঠাতে ব্যর্থ: ' + (err.code || err.message), 'circle-x', 'text-rose-400');
            } finally {
                btn.disabled = false; btn.innerHTML = '<i data-lucide="send" class="w-4 h-4"></i> অনুরোধ পাঠান'; refreshIcons();
            }
        };

        // ========== USER BLOOD DONOR REQUEST ==========
        window.openUserBloodRequestModal = () => {
            if (isForcedProfileMode) return;
            if (!currentUser) return showToast('প্রথমে লগইন করুন', 'circle-x', 'text-rose-400');
            document.getElementById('userBloodForm').reset();
            if (userProfile && userProfile.fullName) {
                document.getElementById('bldReqName').value = userProfile.fullName;
            }
            if (userProfile && userProfile.phone) {
                document.getElementById('bldReqPhone').value = userProfile.phone;
            }
            // Prefill district/upazila from profile after loc pickers remount values
            setTimeout(() => {
                try {
                    if (userProfile?.district) {
                        const d = document.getElementById('bldReqDistrict');
                        if (d) d.value = userProfile.district;
                    }
                    if (userProfile?.upazila) {
                        const u = document.getElementById('bldReqUpazila');
                        if (u) u.value = userProfile.upazila;
                    }
                } catch (e) {}
            }, 30);
            const m = document.getElementById('userBloodRequestModal');
            m.classList.remove('hidden'); m.classList.add('flex');
            document.body.classList.add('overflow-hidden');
            refreshIcons();
        };

        window.closeUserBloodRequestModal = () => {
            const m = document.getElementById('userBloodRequestModal');
            m.classList.add('hidden'); m.classList.remove('flex');
            document.body.classList.remove('overflow-hidden');
        };

        window.handleUserBloodSubmit = async (e) => {
            e.preventDefault();
            if (isForcedProfileMode) return;
            if (!currentUser) return showToast('প্রথমে লগইন করুন', 'circle-x', 'text-rose-400');
            if (!firebaseReady) return showToast('Firebase কনফিগার হয়নি', 'triangle-alert', 'text-rose-400');
            const name = document.getElementById('bldReqName').value.trim();
            const group = document.getElementById('bldReqGroup').value;
            const phone = document.getElementById('bldReqPhone').value.trim();
            const district = (document.getElementById('bldReqDistrict')?.value || '').trim();
            const upazila = (document.getElementById('bldReqUpazila')?.value || '').trim();
            const address = (document.getElementById('bldReqAddress')?.value || '').trim();
            const location = [address, upazila, district].filter(Boolean).join(', ');
            if (name.length < 2) return showToast('সঠিক নাম দিন', 'circle-x', 'text-rose-400');
            if (!group) return showToast('রক্তের গ্রুপ নির্বাচন করুন', 'circle-x', 'text-rose-400');
            if (!/^01[3-9]\d{8}$/.test(phone)) return showToast('সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন', 'circle-x', 'text-rose-400');
            if (!district) return showToast('জেলা নির্বাচন করুন', 'circle-x', 'text-rose-400');
            if (!upazila) return showToast('উপজেলা নির্বাচন করুন', 'circle-x', 'text-rose-400');
            const btn = document.getElementById('userBloodSubmitBtn');
            btn.disabled = true; btn.innerHTML = '<i data-lucide="loader-circle" class="w-4 h-4 animate-spin"></i> যাচাই করা হচ্ছে...'; refreshIcons();
            try {
                const startOfDay = new Date();
                startOfDay.setHours(0, 0, 0, 0);
                const q = query(collection(db, 'bloodDonorRequests'), where('submitterUid', '==', currentUser.uid));
                const snap = await getDocs(q);
                const normNumber = normalizeNumber(phone);
                if (await checkDuplicateNumber('blood', normNumber, snap)) {
                    btn.disabled = false; btn.innerHTML = '<i data-lucide="send" class="w-4 h-4"></i> অনুরোধ পাঠান'; refreshIcons();
                    return showToast(dupMessage('blood'), 'alert-circle', 'text-rose-400');
                }
                let todayCount = 0;
                snap.forEach(doc => {
                    const data = doc.data();
                    if (data.createdAt) {
                        const createdAtDate = data.createdAt.toDate ? data.createdAt.toDate() : new Date(data.createdAt.seconds * 1000);
                        if (createdAtDate >= startOfDay) todayCount++;
                    }
                });
                if (todayCount >= 2) {
                    btn.disabled = false; btn.innerHTML = '<i data-lucide="send" class="w-4 h-4"></i> অনুরোধ পাঠান'; refreshIcons();
                    return showToast('আপনি আজ ইতিমধ্যে ২টি অনুরোধ পাঠিয়েছেন। আগামীকাল আবার চেষ্টা করুন।', 'alert-circle', 'text-rose-400');
                }
                btn.innerHTML = '<i data-lucide="loader-circle" class="w-4 h-4 animate-spin"></i> পাঠানো হচ্ছে...'; refreshIcons();
                await addRequestWithUniqueKey('blood', 'bloodDonorRequests', {
                    name, group, phone, location, district, upazila, address: address || '',
                    submitterUid: currentUser.uid, submitterName: userProfile?.fullName || '',
                    submitterPhone: userProfile?.phone || '', submitterEmail: userProfile?.email || '',
                    status: 'pending', createdAt: serverTimestamp()
                }, normNumber, 'blood');
                showToast('অনুরোধ পাঠানো হয়েছে! অ্যাডমিন যাচাই করে রক্তদাতা তালিকায় যোগ করবেন।', 'check-circle', 'text-violet-400');
                closeUserBloodRequestModal();
            } catch (err) {
                if (err && err.code === 'rate-limited') { /* toast already shown by rgGuardOrBlock */ }
                else showToast(err && err.code === 'duplicate-number' ? dupMessage('blood') : 'পাঠাতে ব্যর্থ: ' + (err.code || err.message), 'circle-x', 'text-rose-400');
            } finally {
                btn.disabled = false; btn.innerHTML = '<i data-lucide="send" class="w-4 h-4"></i> অনুরোধ পাঠান'; refreshIcons();
            }
        };

        // ========== কমিউনিটি সাবমিশন: ট্রেন / লঞ্চ / খবর / নোটিশ ==========
        // সবগুলোই ব্লাড/ইমার্জেন্সির মতো status:'pending' অবস্থায় Firestore-এ জমা হয়; অ্যাডমিন অনুমোদন না দেওয়া পর্যন্ত লাইভ হয় না।
        const COMMUNITY_FORMS = {
            train:  { modal: 'userTrainRequestModal',  form: 'userTrainForm',  btn: 'userTrainSubmitBtn',  coll: 'trainScheduleRequests' },
            launch: { modal: 'userLaunchRequestModal', form: 'userLaunchForm', btn: 'userLaunchSubmitBtn', coll: 'launchScheduleRequests' },
            news:   { modal: 'userNewsRequestModal',   form: 'userNewsForm',   btn: 'userNewsSubmitBtn',   coll: 'newsSubmissions' },
            notice: { modal: 'userNoticeRequestModal', form: 'userNoticeForm', btn: 'userNoticeSubmitBtn', coll: 'noticeRequests' }
        };
        const COMMUNITY_IMG_PREFIX = { news: 'nws', notice: 'ntc' };
        const communityImageFiles = { news: null, notice: null };
        const COMMUNITY_DAILY_LIMIT = 2;
        const COMMUNITY_SEND_LABEL = '<i data-lucide="send" class="w-4 h-4"></i> জমা দিন';

        function communityResetImage(kind) {
            const pre = COMMUNITY_IMG_PREFIX[kind];
            if (!pre) return;
            communityImageFiles[kind] = null;
            const input = document.getElementById(pre + 'ImgInput');
            const prev = document.getElementById(pre + 'ImgPreview');
            const prompt = document.getElementById(pre + 'ImgPrompt');
            const zone = document.getElementById(pre + 'ImgZone');
            if (input) input.value = '';
            if (prev) { prev.removeAttribute('src'); prev.classList.add('hidden'); }
            if (prompt) prompt.classList.remove('hidden');
            if (zone) zone.classList.remove('has-image');
        }

        window.previewCommunityImage = (e, kind) => {
            const pre = COMMUNITY_IMG_PREFIX[kind];
            const file = e.target.files && e.target.files[0];
            if (!pre || !file) return;
            if (!file.type.startsWith('image/')) { showToast('শুধু ছবি ফাইল দিন', 'circle-x', 'text-rose-400'); e.target.value = ''; return; }
            if (file.size > 3 * 1024 * 1024) { showToast('ছবির সাইজ ৩MB এর কম হতে হবে', 'circle-x', 'text-rose-400'); e.target.value = ''; return; }
            communityImageFiles[kind] = file;
            const reader = new FileReader();
            reader.onload = ev => {
                const prev = document.getElementById(pre + 'ImgPreview');
                const prompt = document.getElementById(pre + 'ImgPrompt');
                const zone = document.getElementById(pre + 'ImgZone');
                if (prev) { prev.src = ev.target.result; prev.classList.remove('hidden'); }
                if (prompt) prompt.classList.add('hidden');
                if (zone) zone.classList.add('has-image');
            };
            reader.readAsDataURL(file);
        };

        window.openCommunityModal = (kind) => {
            const cfg = COMMUNITY_FORMS[kind];
            if (!cfg) return;
            if (isForcedProfileMode) return;
            if (!currentUser) return showToast('প্রথমে লগইন করুন', 'circle-x', 'text-rose-400');
            const form = document.getElementById(cfg.form);
            if (form) form.reset();
            communityResetImage(kind);
            if (kind === 'news') {
                const area = document.getElementById('nwsArea');
                if (area && userProfile) area.value = [userProfile.upazila, userProfile.district].filter(Boolean).join(', ');
            }
            const m = document.getElementById(cfg.modal);
            if (!m) return;
            m.classList.remove('hidden'); m.classList.add('flex');
            document.body.classList.add('overflow-hidden');
            refreshIcons();
        };

        window.closeCommunityModal = (kind) => {
            const cfg = COMMUNITY_FORMS[kind];
            if (!cfg) return;
            const m = document.getElementById(cfg.modal);
            if (m) { m.classList.add('hidden'); m.classList.remove('flex'); }
            document.body.classList.remove('overflow-hidden');
        };
        // ব্যাক-বাটন/Escape/লগআউট সিস্টেম 'close' + মোডাল-আইডি নামে ফাংশন খোঁজে, তাই এই নামগুলোও দরকার
        window.closeUserTrainRequestModal = () => window.closeCommunityModal('train');
        window.closeUserLaunchRequestModal = () => window.closeCommunityModal('launch');
        window.closeUserNewsRequestModal = () => window.closeCommunityModal('news');
        window.closeUserNoticeRequestModal = () => window.closeCommunityModal('notice');
        Object.keys(COMMUNITY_FORMS).forEach(kind => {
            const id = COMMUNITY_FORMS[kind].modal;
            document.getElementById(id)?.addEventListener('click', (ev) => { if (ev.target.id === id) window.closeCommunityModal(kind); });
        });

        window.handleCommunitySubmit = async (e, kind) => {
            e.preventDefault();
            const cfg = COMMUNITY_FORMS[kind];
            if (!cfg) return;
            if (isForcedProfileMode) return;
            if (!currentUser) return showToast('প্রথমে লগইন করুন', 'circle-x', 'text-rose-400');
            if (!firebaseReady) return showToast('Firebase কনফিগার হয়নি', 'triangle-alert', 'text-rose-400');
            const v = (id) => (document.getElementById(id)?.value || '').trim();
            const bad = (msg) => showToast(msg, 'circle-x', 'text-rose-400');
            const phoneOk = (x) => /^01[3-9]\d{8}$/.test(x);
            let data = {};
            const userPhone = String(userProfile?.phone || '').trim();

            if (kind === 'train') {
                data = { trainName: v('trnName'), trainNumber: v('trnNumber'), fromStation: v('trnFrom'), departTime: v('trnDepart'),
                         toStation: v('trnTo'), arriveTime: v('trnArrive'), weeklyOffDay: v('trnOffDay'), note: v('trnNote') };
                if (data.trainName.length < 2) return bad('ট্রেনের নাম দিন');
                if (!data.fromStation) return bad('ছাড়ার স্টেশনের নাম দিন');
                if (!data.departTime) return bad('ছাড়ার সময় দিন');
                if (!data.toStation) return bad('গন্তব্য স্টেশনের নাম দিন');
                if (!data.arriveTime) return bad('পৌঁছানোর সময় দিন');
            } else if (kind === 'launch') {
                data = { fromGhat: v('lchFrom'), toGhat: v('lchTo'), launchName: v('lchName'), departTime: v('lchDepart'),
                         authorityPhone: v('lchAuthPhone'), note: v('lchNote') };
                if (!data.fromGhat) return bad('ছাড়ার ঘাটের নাম দিন');
                if (!data.toGhat) return bad('গন্তব্য ঘাটের নাম দিন');
                if (data.launchName.length < 2) return bad('লঞ্চের নাম দিন');
                if (!data.departTime) return bad('ছাড়ার সময় দিন');
                if (data.authorityPhone && !phoneOk(data.authorityPhone)) return bad('লঞ্চ কর্তৃপক্ষের সঠিক ১১ ডিজিটের নম্বর দিন');
            } else if (kind === 'news') {
                data = { title: v('nwsTitle'), body: v('nwsBody'), area: v('nwsArea') };
                if (data.title.length < 5) return bad('খবরের শিরোনাম কমপক্ষে ৫ অক্ষরের দিন');
                if (data.body.length < 20) return bad('খবরের বিস্তারিত বিবরণ কমপক্ষে ২০ অক্ষরের দিন');
            } else if (kind === 'notice') {
                data = { title: v('ntcTitle'), body: v('ntcBody') };
                if (data.title.length < 5) return bad('নোটিশের শিরোনাম কমপক্ষে ৫ অক্ষরের দিন');
                if (data.body.length < 10) return bad('নোটিশের বিস্তারিত কমপক্ষে ১০ অক্ষরের দিন');
            }
            if (!phoneOk(userPhone)) return bad('আপনার প্রোফাইলে সঠিক মোবাইল নম্বর পাওয়া যায়নি। প্রোফাইলে নম্বর যোগ করুন।');

            const btn = document.getElementById(cfg.btn);
            const setBtn = (html) => { if (btn) { btn.innerHTML = html; refreshIcons(); } };
            if (btn) btn.disabled = true;
            setBtn('<i data-lucide="loader-circle" class="w-4 h-4 animate-spin"></i> যাচাই করা হচ্ছে...');
            try {
                // অ্যাকাউন্ট-ভিত্তিক রেট-লিমিট: প্রতিটি ধরনের (train/launch/news/notice) সর্বোচ্চ ১টি করে ২৪ ঘণ্টায়
                const allowed = await rgGuardOrBlock(kind);
                if (!allowed) return;
                if ((kind === 'news' || kind === 'notice') && communityImageFiles[kind]) {
                    setBtn('<i data-lucide="loader-circle" class="w-4 h-4 animate-spin"></i> ছবি আপলোড হচ্ছে...');
                    try { data.imageUrl = await uploadToCloudinary(communityImageFiles[kind]); }
                    catch (imgErr) { return bad('ছবি আপলোড ব্যর্থ হয়েছে, আবার চেষ্টা করুন'); }
                } else if (kind === 'news' || kind === 'notice') {
                    data.imageUrl = '';
                }
                setBtn('<i data-lucide="loader-circle" class="w-4 h-4 animate-spin"></i> পাঠানো হচ্ছে...');
                const reqRef = doc(collection(db, cfg.coll));
                const b = writeBatch(db);
                b.set(reqRef, {
                    ...data,
                    submitterUid: currentUser.uid,
                    submitterName: userProfile?.fullName || '',
                    submitterPhone: userPhone,
                    submitterEmail: userProfile?.email || currentUser.email || '',
                    status: 'pending',
                    createdAt: serverTimestamp()
                });
                rgApplyToBatch(b, currentUser.uid, kind);
                await b.commit();
                const okMsg = (kind === 'train' || kind === 'launch')
                    ? 'সময়সূচীর তথ্য জমা হয়েছে! অ্যাডমিন যাচাই করে প্রকাশ করবেন।'
                    : (kind === 'news' ? 'খবর জমা হয়েছে! অ্যাডমিন যাচাই করার পর প্রকাশিত হবে।' : 'নোটিশ জমা হয়েছে! অ্যাডমিন যাচাই করার পর প্রকাশিত হবে।');
                showToast(okMsg, 'check-circle', 'text-violet-400');
                window.closeCommunityModal(kind);
                communityResetImage(kind);
            } catch (err) {
                showToast('পাঠাতে ব্যর্থ: ' + (err.code || err.message), 'circle-x', 'text-rose-400');
            } finally {
                if (btn) btn.disabled = false;
                setBtn(COMMUNITY_SEND_LABEL);
            }
        };

        // ========== BLOOD ==========
        let bloodDistrictFilterOn = false;

        function getUserBloodDistrict() {
            return (userProfile && userProfile.district) ? String(userProfile.district).trim() : '';
        }

        function donorMatchesDistrict(d, district) {
            if (!district) return true;
            const dn = district.toLowerCase();
            if (d.district && String(d.district).toLowerCase() === dn) return true;
            // Fallback for older records that only have free-text location
            const loc = String(d.location || '').toLowerCase();
            return loc.includes(dn);
        }

        function updateBloodDistrictToggleUI() {
            const btn = document.getElementById('bloodDistrictToggleBtn');
            const knob = document.getElementById('bloodDistrictToggleKnob');
            const label = document.getElementById('bloodDistrictToggleLabel');
            if (!btn || !knob || !label) return;
            const district = getUserBloodDistrict();
            const on = bloodDistrictFilterOn && !!currentUser && !!district;
            btn.setAttribute('aria-pressed', on ? 'true' : 'false');
            if (on) {
                btn.className = 'group relative inline-flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-full bg-violet-600/25 border border-violet-400/60 shadow-md shadow-violet-600/20 transition-all duration-300 touch-target active:scale-95';
                knob.className = 'relative flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-violet-400 to-violet-600 text-white shadow-lg shadow-violet-500/40 transition-all duration-300 ring-2 ring-violet-300/50';
                label.className = 'text-[10px] font-bold text-violet-300 max-w-[5.5rem] truncate leading-tight';
            } else {
                btn.className = 'group relative inline-flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-full bg-slate-700/70 border border-slate-500/50 shadow-inner transition-all duration-300 touch-target active:scale-95';
                knob.className = 'relative flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-slate-400 to-slate-600 text-white shadow-md transition-all duration-300';
                label.className = 'text-[10px] font-semibold text-slate-300 max-w-[5.5rem] truncate leading-tight';
            }
            if (!currentUser) {
                label.textContent = 'লগইন';
            } else if (!district) {
                label.textContent = 'জেলা নেই';
                label.className = 'text-[10px] font-semibold text-amber-400 max-w-[5.5rem] truncate leading-tight';
            } else {
                label.textContent = district;
            }
            if (typeof refreshIcons === 'function') refreshIcons();
        }

        window.toggleBloodDistrictFilter = () => {
            if (!currentUser) {
                showAuthScreen();
                switchAuthTab('login');
                return;
            }
            const district = getUserBloodDistrict();
            if (!district) {
                showToast('প্রোফাইলে জেলা যোগ করুন', 'map-pin', 'text-amber-400');
                return;
            }
            bloodDistrictFilterOn = !bloodDistrictFilterOn;
            updateBloodDistrictToggleUI();
            filterBloodDonors();
        };

        window.resetBloodDistrictFilter = () => {
            if (!bloodDistrictFilterOn) return;
            bloodDistrictFilterOn = false;
            updateBloodDistrictToggleUI();
        };

        window.filterBloodDonors = () => {
            if (isForcedProfileMode) return;
            const grid = document.getElementById('bloodDonorsGrid');
            if (!grid) return;
            updateBloodDistrictToggleUI();
            const group = document.getElementById('bloodGroupFilter').value;
            const search = getSearchValue();
            let filtered = group === 'all' ? bloodDonors.slice() : bloodDonors.filter(d => d.group === group);
            if (bloodDistrictFilterOn && currentUser) {
                const district = getUserBloodDistrict();
                if (district) filtered = filtered.filter(d => donorMatchesDistrict(d, district));
            }
            if (search) filtered = filtered.filter(d =>
                (d.name || '').toLowerCase().includes(search) ||
                (d.location || '').toLowerCase().includes(search) ||
                (d.district || '').toLowerCase().includes(search) ||
                (d.upazila || '').toLowerCase().includes(search) ||
                (d.group || '').toLowerCase().includes(search)
            );
            if (filtered.length === 0) {
                const emptyMsg = bloodDistrictFilterOn
                    ? 'আপনার জেলায় কোনো রক্তদাতা পাওয়া যায়নি।'
                    : 'কোনো রক্তদাতা নিবন্ধিত নেই।';
                grid.innerHTML = `<div class="col-span-full text-center py-8 text-slate-400 text-xs"><i data-lucide="droplet" class="w-8 h-8 text-rose-400 mb-2 mx-auto"></i>${emptyMsg}</div>`;
                refreshIcons(); return;
            }
            grid.innerHTML = filtered.map(d => {
                const locLine = [d.upazila, d.district].filter(Boolean).join(', ') || d.location || '';
                const extra = d.address ? ` · ${d.address}` : '';
                const numClean = String(d.phone || '').replace(/[^0-9+]/g, '');
                const itemId = d.id || numClean || Math.random().toString(36).slice(2);
                return `<div class="ae-flip-card" data-section="blood" data-id="${esc(itemId)}" data-name="${esc(d.name || '')}" data-number="${esc(numClean)}">
                  <div class="ae-flip-inner">
                    <div class="ae-flip-front">
                      <div class="bg-[#0b0714] p-3.5 rounded-2xl border border-violet-900/40 flex items-center justify-between gap-2">
                        <div class="flex items-center gap-2.5 min-w-0">
                          <div class="w-10 h-10 bg-gradient-to-br from-rose-600 to-red-600 text-white font-black text-sm rounded-xl flex items-center justify-center shrink-0 shadow-md shadow-rose-600/30">${esc(d.group || '?')}</div>
                          <div class="min-w-0"><h4 data-user-content="true" class="font-bold text-slate-200 text-xs truncate">${esc(d.name || '')}</h4><p data-user-content="true" class="text-[10px] text-slate-400 truncate">${esc(locLine + extra)}</p></div>
                        </div>
                        <a href="${currentUser ? `tel:${esc(numClean)}` : '#guest-login'}" data-eid="b:${esc(itemId)}" data-service-name="Blood Donor: ${esc(d.name || '')} (${esc(d.group || '')})" onclick="return aeEmgCallRed(this, event);" class="call-action ae-emg-call${aeEmgRedUntil['b:' + itemId] ? ' ae-call-red' : ''} bg-violet-600 hover:bg-violet-700 text-white text-[11px] font-bold px-3 py-2 rounded-xl touch-target flex items-center gap-1 shadow-lg shadow-violet-600/30"><i data-lucide="phone" class="w-3 h-3"></i> কল</a>
                      </div>
                    </div>
                    <div class="ae-flip-back">
                      <button type="button" class="ae-report-btn" onclick="aeSubmitReport(this)"><i data-lucide="flag" class="w-4 h-4"></i> রিপোর্ট</button>
                    </div>
                  </div>
                </div>`;
            }).join('');
            if (typeof aeEmgApplyRed === 'function') aeEmgApplyRed();
            refreshIcons();
        };

        // ========== CHAT RENDERING WITH OFFLINE/PENDING STATES ==========
        function renderChatMessages(opts) {
            if (isForcedProfileMode) return;
            const box = document.getElementById('chatMessages');
            if (!box) return;
            const prevTop = box.scrollTop;
            if (chatMessages.length === 0) {
                box.innerHTML = `<div class="flex flex-col items-center justify-center py-10 text-center px-4">
                    <div class="w-16 h-16 rounded-full bg-gradient-to-br from-violet-600/30 to-violet-600/20 border border-violet-500/40 flex items-center justify-center mb-3"><i data-lucide="messages-square" class="w-8 h-8 text-violet-400"></i></div>
                    <h4 class="text-sm font-bold text-slate-200 mb-1">স্বাগতম!</h4>
                    <p class="text-xs text-slate-400 max-w-xs mb-4">এখনো কোনো মেসেজ নেই।</p>
                </div>`;
                refreshIcons(); return;
            }
            box.innerHTML = chatMessages.map(msg => {
                if (msg.sender === 'system') {
                    return `<div class="flex justify-center my-2 px-6">
                        <span class="mesesu-system-watermark text-[11px] text-slate-400 text-center leading-relaxed select-none">${esc(msg.text)}</span>
                    </div>`;
                }
                if (msg.sender === 'user') {
                    const pending = msg.pending === true;
                    const wasOffline = msg.offlineSent === true;
                    return `<div class="flex gap-2 max-w-[85%] ml-auto justify-end">
                        <div class="bg-gradient-to-br from-violet-600 to-violet-600 text-white px-3 py-1.5 rounded-2xl rounded-tr-none shadow-lg shadow-violet-600/30 ${pending ? 'opacity-70' : ''}">
                            <p data-user-content="true" class="text-sm leading-snug">${esc(msg.text)}</p>
                            <div class="flex items-center justify-end gap-1 mt-0.5">
                                ${pending
                                    ? `<span class="text-[9px] text-amber-200 flex items-center gap-0.5"><i data-lucide="clock" class="w-2.5 h-2.5"></i>${wasOffline ? 'অফলাইন — net এলে যাবে' : 'পাঠানো হচ্ছে...'}</span>`
                                    : `<span class="text-[9px] text-violet-200 flex items-center gap-0.5">${mesesuTickHtml(msg)}${esc(msg.time || '')}</span>`
                                }
                            </div>
                        </div>
                    </div>`;
                }
                let sideAvatar;
                if (msg.isDm === true) {
                    const ph = (typeof mesesuPeer !== 'undefined' && mesesuPeer && mesesuPeer.photoURL) ? mesesuPeer.photoURL : '';
                    sideAvatar = `<div class="w-7 h-7 rounded-full overflow-hidden bg-violet-800/80 text-violet-200 flex items-center justify-center shrink-0 shadow-md shadow-violet-600/30">${ph ? `<img src="${esc(ph)}" alt="" class="w-full h-full object-cover" loading="lazy">` : `<i data-lucide="user" class="w-3.5 h-3.5"></i>`}</div>`;
                } else {
                    sideAvatar = `<div class="w-7 h-7 rounded-full bg-gradient-to-br from-violet-600 to-violet-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-violet-600/30"><i data-lucide="headset" class="w-3.5 h-3.5"></i></div>`;
                }
                return `<div class="flex gap-2 max-w-[85%]">
                    ${sideAvatar}
                    <div class="bg-[#181127] text-slate-100 px-3 py-1.5 rounded-2xl rounded-tl-none border border-violet-900/60">
                        <p data-user-content="true" class="text-sm leading-snug">${esc(msg.text)}</p>
                        <span data-user-content="true" class="text-[9px] text-slate-500 mt-0.5 block">${esc(msg.time || '')}</span>
                    </div>
                </div>`;
            }).join('');
            box.scrollTop = (opts && opts.keepScroll) ? prevTop : box.scrollHeight;
            refreshIcons();
            // Refresh admin last-message preview on Mesesu inbox list
            try {
                if (typeof mesesuMode !== 'undefined' && mesesuMode === 'inbox' && typeof mesesuRenderThreads === 'function') {
                    mesesuRenderThreads(typeof mesesuApprovedThreads !== 'undefined' ? mesesuApprovedThreads : []);
                }
            } catch (e) {}
        }
        // ========== MESESU (community messenger inbox) ==========
        const DM_PERMISSION_TEXT = 'আমাকে কি আপনার সাথে মেসেজ করার অনুমতি দিবেন?';
        let mesesuMode = 'inbox'; // inbox | admin | dm
        let mesesuPeer = null; // { id, fullName, photoURL, isPremium }
        let mesesuDmPermission = 'none'; // none | pending | approved | rejected
        let mesesuPermissionRequester = null;
        let mesesuPermissionRejectedBy = null; // রিজেক্ট করেছে এমন ব্যক্তির uid
        let mesesuPermissionRejectedAt = 0; // রিজেক্টের সময় (ms)
        let unsubscribeDm = null;
        let unsubscribeDmThread = null; // থ্রেড ডকুমেন্টের লাইভ লিস্টেনার (permission স্টেট)
        let unsubscribeInbox = null;
        let mesesuInboxCache = [];
        let mesesuUsersCache = [];
        // মেসেজ রিকুয়েস্ট / রিজেক্টেড মেসেজ লিস্ট (থ্রি-ডট মেনু)
        let mesesuApprovedThreads = []; // মূল চ্যাট লিস্টে যা দেখা যাবে (approved + আমার পাঠানো pending)
        let mesesuRequestsCache = []; // আমার কাছে আসা pending রিকুয়েস্ট (আমি requester নই)
        let mesesuSubView = null; // null | 'requests' | 'rejected' — কোন সাব-ভিউ খোলা আছে
        const mesesuVerifiedInbox = new Set(); // সার্ভার থেকে যাচাই করা pending ইনবক্স ডকুমেন্ট
        let mesesuRejectedCache = []; // আমি যাদের রিজেক্ট করেছি, ৫ দিনের মধ্যে
        // ===== Mesesu v2 স্টেট: আনরিড ব্যাজ, টিক, প্রেজেন্স =====
        let mesesuUnsubPeerDoc = null;     // খোলা DM-এর পিয়ারের users ডক লাইভ লিস্টেনার
        let mesesuPeerLive = null;         // পিয়ারের সর্বশেষ users ডেটা
        let mesesuThreadReadMap = {};      // dmThreads/{tid}.readAt -> { uid: ms }
        let mesesuBadgeSeenMs = 0;         // হেডার ব্যাজ "দেখা হয়েছে" ওয়াটারমার্ক (সার্ভার-টাইম ms)
        let mesesuBadgeSavedMs = 0;
        let mesesuBadgeSaveTimer = null;
        let mesesuInboxUid = null;
        let mesesuAdminLastSeenMs = 0;
        let mesesuReadInFlight = false;
        let mesesuReadLastTry = 0;
        let mesesuReadRetry = null;
        let mesesuRenderTimer = null;
        const mesesuPeerWatch = new Map(); // peerUid -> unsubscribe
        const mesesuPeerData = {};         // peerUid -> users ডক ডেটা (ইনবক্স স্ট্যাটাস ডটের জন্য)
        const MESESU_FIVE_DAYS_MS = 5 * 24 * 60 * 60 * 1000; // চ্যাট মেসেজ + রিজেক্ট ব্লক মেয়াদ: ৫ দিন
        const MESESU_ADMIN_ONE_DAY_MS = 24 * 60 * 60 * 1000; // অ্যাডমিন চ্যাট মেসেজ মেয়াদ: ১ দিন
        function mesesuTsMillis(ts) {
            try { return ts?.toDate ? ts.toDate().getTime() : (ts ? new Date(ts).getTime() : 0); } catch (e) { return 0; }
        }
        function mesesuRejectDaysLeft() {
            if (!mesesuPermissionRejectedAt) return 5;
            const passed = Date.now() - mesesuPermissionRejectedAt;
            return Math.max(1, Math.ceil((MESESU_FIVE_DAYS_MS - passed) / MESESU_ADMIN_ONE_DAY_MS));
        }

        function mesesuFirstName(full) {
            const p = String(full || '').trim().split(/\s+/).filter(Boolean);
            return p[0] || 'ইউজার';
        }
        function mesesuHasBlue(u) {
            if (!u) return false;
            if (u.isPremium || u.verified || u.blueBadge) return true;
            try {
                const toMs = (v) => v?.toDate ? v.toDate().getTime() : (v ? new Date(v).getTime() : 0);
                // পুরনো ফিল্ড
                if ((toMs(u.premiumExpiresAt) || 0) > Date.now()) return true;
                // অ্যাপের আসল প্রিমিয়াম ফিল্ড: premiumExpiry (নিজের প্রোফাইলে isUserPremium এটা দিয়েই হয়, প্রিমিয়াম সিস্টেম লাইভ থাকলে)
                const live = (typeof isPremiumSystemLive === 'function') ? isPremiumSystemLive() : true;
                if (live && (toMs(u.premiumExpiry) || 0) > Date.now()) return true;
                return false;
            } catch (e) { return false; }
        }
        /** Official Meta / Facebook-style verified badge (scalloped shape + gradient + white check) */
        function aeVerifiedBadgeHTML(size) {
            const sz = size === 'sm' ? ' ae-verified-sm' : (size === 'lg' ? ' ae-verified-lg' : '');
            return `<span class="ae-verified-badge${sz}" title="Verified" aria-label="Verified"><svg viewBox="0 0 120 120" aria-hidden="true"><use href="#i-verified-badge"/></svg></span>`;
        }
        /** Realistic online: isOnline flag + lastSeen within 8 minutes */
        function mesesuIsReallyOnline(u) {
            if (!u || u.isOnline !== true) return false;
            try {
                const ls = u.lastSeen?.toDate ? u.lastSeen.toDate() : (u.lastSeen ? new Date(u.lastSeen) : null);
                if (!ls || Number.isNaN(ls.getTime())) return false;
                return (Date.now() - ls.getTime()) < 8 * 60 * 1000;
            } catch (e) { return false; }
        }
        function mesesuThreadId(a, b) {
            return [a, b].sort().join('_');
        }
        function mesesuAvatarHtml(photoURL, sizeClass) {
            if (photoURL) return `<img src="${esc(photoURL)}" alt="" class="${sizeClass} rounded-full object-cover">`;
            return `<div class="${sizeClass} rounded-full bg-violet-800/80 flex items-center justify-center"><i data-lucide="user" class="w-1/2 h-1/2 text-violet-200"></i></div>`;
        }
        // ================= Mesesu v2 হেল্পার =================
        /** ইনবক্স লিস্ট আর চ্যাট হেডার — দুই জায়গায় একই ব্লু টিক লজিক */
        function mesesuPeerBlue(peerId, u) {
            if (mesesuHasBlue(u)) return true;
            const row = (mesesuInboxCache || []).find(x => (x.peerId || x.id) === peerId);
            return !!(row && row.peerBlue);
        }
        /** আপডেট ৭: হেডারের "Active X ago" (ইংরেজি) */
        function mesesuActiveAgoText(u) {
            const ms = mesesuTsMillis(u && u.lastSeen);
            if (!ms) return 'Offline';
            const mins = Math.max(0, Math.floor((Date.now() - ms) / 60000));
            if (mins < 1) return 'Active just now';
            if (mins < 60) return `Active ${mins} minute${mins === 1 ? '' : 's'} ago`;
            const hrs = Math.floor(mins / 60);
            if (hrs < 24) return `Active ${hrs} hour${hrs === 1 ? '' : 's'} ago`;
            const days = Math.floor(hrs / 24);
            return `Active ${days} day${days === 1 ? '' : 's'} ago`;
        }
        /** আপডেট ৬: নিজের পাঠানো মেসেজের স্ট্যাটাস — 'sent' | 'delivered' | 'seen' */
        function mesesuOwnMsgStatus(msg) {
            const t = msg.createdMs || mesesuTsMillis(msg.createdAt) || Date.now();
            if (msg.isDm === true && typeof mesesuPeer !== 'undefined' && mesesuPeer) {
                const readMs = mesesuThreadReadMap[mesesuPeer.id] || 0;
                if (readMs && readMs >= t) return 'seen';
                const u = mesesuPeerLive;
                if (u) {
                    if (mesesuIsReallyOnline(u)) return 'delivered';
                    const ls = mesesuTsMillis(u.lastSeen);
                    if (ls && ls >= t) return 'delivered'; // মেসেজের পরে প্রাপক অনলাইনে এসেছিল
                }
                return 'sent';
            }
            // অ্যাডমিন সাপোর্ট চ্যাট
            if (msg.seenByAdmin === true || msg.readByAdmin === true) return 'seen';
            if (isAdminOnline || (mesesuAdminLastSeenMs && mesesuAdminLastSeenMs >= t)) return 'delivered';
            return 'sent';
        }
        function mesesuTickHtml(msg) {
            const st = mesesuOwnMsgStatus(msg);
            if (st === 'sent') return '<i data-lucide="check" class="w-2.5 h-2.5"></i>';
            if (st === 'seen') return '<i data-lucide="check-check" class="w-3 h-3" stroke-width="3" style="color:#7dd3fc"></i>';
            return '<i data-lucide="check-check" class="w-2.5 h-2.5"></i>';
        }
        function mesesuRowBadge(n) {
            n = Number(n) || 0;
            if (n < 1) return '';
            return `<span class="mesesu-unread-badge">${n > 9 ? '9+' : n}</span>`;
        }
        function mesesuAdminUnreadCount() {
            try {
                const localRead = getLocallyReadMessageIds();
                return (adminChatMessages || []).filter(m => m.sender === 'admin' && !m.isDm && m.readByUser !== true && !localRead.has(m.id)).length;
            } catch (e) { return 0; }
        }
        // ---------- আপডেট ১: হেডার ব্যাজ (চ্যাট গণনা) ----------
        function mesesuBadgeRows() {
            return (mesesuApprovedThreads || []).filter(t => !t._pendingSent).concat(mesesuRequestsCache || []);
        }
        function mesesuBadgeChatCount() {
            if (!currentUser) return 0;
            const seen = mesesuBadgeSeenMs || 0;
            let n = 0;
            try {
                const localRead = getLocallyReadMessageIds();
                const au = (adminChatMessages || []).filter(m => m.sender === 'admin' && !m.isDm && m.readByUser !== true && !localRead.has(m.id));
                if (au.length) {
                    const lastMs = Math.max.apply(null, au.map(m => mesesuTsMillis(m.createdAt) || Date.now()));
                    if (lastMs > seen) n++;
                }
            } catch (e) {}
            mesesuBadgeRows().forEach(t => {
                if ((Number(t.unreadCount) || 0) > 0 && mesesuTsMillis(t.lastAt) > seen) n++;
            });
            return n;
        }
        /** Mesesu-তে ঢুকলে/থাকলে: এ পর্যন্ত জানা সব অ্যাক্টিভিটি "দেখা হয়েছে" ধরে ওয়াটারমার্ক এগিয়ে দেয় (সার্ভার-টাইম ভিত্তিক, ক্লক-স্কিউ নেই) */
        function mesesuAckBadge() {
            if (!currentUser) return;
            let mx = mesesuBadgeSeenMs || 0;
            try {
                (mesesuInboxCache || []).forEach(t => { const v = mesesuTsMillis(t.lastAt); if (v > mx) mx = v; });
                (adminChatMessages || []).forEach(m => { const v = mesesuTsMillis(m.createdAt); if (v > mx) mx = v; });
            } catch (e) {}
            if (mx <= (mesesuBadgeSeenMs || 0)) return;
            mesesuBadgeSeenMs = mx;
            lsSet('amar-mesesu-badgeseen-' + currentUser.uid, String(mx));
            if (!firebaseReady) return;
            clearTimeout(mesesuBadgeSaveTimer);
            mesesuBadgeSaveTimer = setTimeout(() => {
                if (!currentUser || mesesuBadgeSavedMs >= mesesuBadgeSeenMs) return;
                mesesuBadgeSavedMs = mesesuBadgeSeenMs;
                setDoc(doc(db, 'users', currentUser.uid), { mesesuBadgeSeenAt: mesesuBadgeSeenMs }, { merge: true })
                    .catch(e => console.warn('badge seen save', e?.code || e?.message));
            }, 1200);
        }
        // ---------- খোলা DM-এর পিয়ার লাইভ (আপডেট ৩, ৬, ৭) ----------
        function mesesuRenderPeerHeader() {
            if (mesesuMode !== 'dm' || !mesesuPeer) return;
            const u = mesesuPeerLive || {};
            const online = mesesuIsReallyOnline(u);
            const tick = document.getElementById('threadBlueTick');
            if (tick) tick.classList.toggle('hidden', !mesesuPeerBlue(mesesuPeer.id, u));
            const dot = document.getElementById('adminStatusDot');
            if (dot) {
                dot.classList.remove('hidden');
                // Messenger-style green online / gray offline corner light
                dot.className = online
                    ? 'ae-msgr-online absolute z-20'
                    : 'ae-msgr-offline absolute z-20';
            }
            const label = document.getElementById('adminStatusLabel');
            if (label) {
                label.textContent = online ? 'অনলাইন' : mesesuActiveAgoText(u);
                label.className = online
                    ? 'text-[10px] text-emerald-500 font-medium ae-msgr-online-label'
                    : 'text-[10px] text-slate-400 font-medium';
            }
        }
        function mesesuStopPeerWatch() {
            if (mesesuUnsubPeerDoc) { try { mesesuUnsubPeerDoc(); } catch (e) {} mesesuUnsubPeerDoc = null; }
        }
        function mesesuStartPeerWatch(peerId) {
            mesesuStopPeerWatch();
            if (!firebaseReady || !peerId) return;
            mesesuUnsubPeerDoc = onSnapshot(doc(db, 'users', peerId), snap => {
                if (mesesuMode !== 'dm' || !mesesuPeer || mesesuPeer.id !== peerId || !snap.exists()) return;
                mesesuPeerLive = { id: peerId, ...snap.data() };
                mesesuPeer.isPremium = mesesuPeerBlue(peerId, mesesuPeerLive);
                mesesuPeer.isOnline = mesesuIsReallyOnline(mesesuPeerLive);
                mesesuRenderPeerHeader();
                renderChatMessages({ keepScroll: true });
            }, err => console.warn('peer watch', err?.code || err?.message));
        }
        // ---------- আপডেট ২/৬: DM পড়া হয়েছে মার্ক ----------
        async function mesesuMarkDmRead() {
            try {
                if (!currentUser || !firebaseReady || mesesuMode !== 'dm' || !mesesuPeer) return;
                if (currentTab !== 'chat' || document.visibilityState === 'hidden') return;
                if (mesesuReadInFlight) return;
                if (Date.now() - mesesuReadLastTry < 1500) {
                    if (!mesesuReadRetry) mesesuReadRetry = setTimeout(() => { mesesuReadRetry = null; mesesuMarkDmRead(); }, 1600);
                    return;
                }
                const peerId = mesesuPeer.id, myUid = currentUser.uid;
                const tid = mesesuThreadId(myUid, peerId);
                const row = (mesesuInboxCache || []).find(x => (x.peerId || x.id) === peerId);
                const needInbox = !!row && (Number(row.unreadCount) || 0) > 0;
                let lastPeerMs = 0;
                (chatMessages || []).forEach(m => { if (m.isDm && m.sender === 'admin' && (m.createdMs || 0) > lastPeerMs) lastPeerMs = m.createdMs; });
                const needThread = mesesuDmPermission !== 'none' && lastPeerMs > (mesesuThreadReadMap[myUid] || 0);
                if (!needInbox && !needThread) return;
                mesesuReadInFlight = true; mesesuReadLastTry = Date.now();
                try {
                    if (needThread) await setDoc(doc(db, 'dmThreads', tid), { readAt: { [myUid]: serverTimestamp() } }, { merge: true });
                    if (needInbox) await setDoc(doc(db, 'users', myUid, 'inbox', peerId), { unreadCount: 0, lastReadAt: serverTimestamp() }, { merge: true });
                } finally { mesesuReadInFlight = false; }
            } catch (e) { console.warn('mark dm read', e?.code || e?.message); }
        }
        // ---------- আপডেট ৮: ইনবক্স রো-র স্ট্যাটাস ডটের জন্য পিয়ার ওয়াচার ----------
        function mesesuScheduleThreadsRender() {
            clearTimeout(mesesuRenderTimer);
            mesesuRenderTimer = setTimeout(() => {
                if (currentTab === 'chat' && mesesuMode === 'inbox' && !mesesuSubView) mesesuRenderThreads(mesesuApprovedThreads || []);
            }, 250);
        }
        function mesesuStopPeerWatchers() {
            mesesuPeerWatch.forEach(un => { try { un(); } catch (e) {} });
            mesesuPeerWatch.clear();
        }
        function mesesuSyncPeerWatchers() {
            if (!currentUser || !firebaseReady) return;
            const ids = [];
            (mesesuApprovedThreads || []).forEach(t => {
                const id = t.peerId || t.id;
                if (id && id !== currentUser.uid && !ids.includes(id)) ids.push(id);
            });
            const want = new Set(ids.slice(0, 40));
            mesesuPeerWatch.forEach((un, id) => {
                if (!want.has(id)) { try { un(); } catch (e) {} mesesuPeerWatch.delete(id); delete mesesuPeerData[id]; }
            });
            const sig = (x) => x ? [mesesuIsReallyOnline(x) ? 1 : 0, mesesuHasBlue(x) ? 1 : 0].join('|') : '';
            want.forEach(id => {
                if (mesesuPeerWatch.has(id)) return;
                const un = onSnapshot(doc(db, 'users', id), snap => {
                    if (!snap.exists()) return;
                    const prev = mesesuPeerData[id];
                    mesesuPeerData[id] = snap.data();
                    if (sig(prev) !== sig(mesesuPeerData[id])) mesesuScheduleThreadsRender();
                }, () => {});
                mesesuPeerWatch.set(id, un);
            });
        }
        // প্রতি ১ মিনিটে: "Active X ago", অনলাইন-মেয়াদ ও টিক রিফ্রেশ
        if (!window.__mesesuMinuteTick) {
            window.__mesesuMinuteTick = setInterval(() => {
                try {
                    if (!currentUser || currentTab !== 'chat') return;
                    if (mesesuMode === 'dm') { mesesuRenderPeerHeader(); renderChatMessages({ keepScroll: true }); }
                    else if (mesesuMode === 'inbox' && !mesesuSubView) mesesuRenderThreads(mesesuApprovedThreads || []);
                } catch (e) {}
            }, 60000);
        }
        // ================= Mesesu: ইউজার→ইউজার পুশ নোটিফিকেশন =================
        async function mesesuPushToPeer(peerId, kind, text) {
            try {
                if (!currentUser || !peerId || !APPS_SCRIPT_URL) return;
                let token = (mesesuPeerLive && mesesuPeerLive.id === peerId && mesesuPeerLive.fcmToken) || '';
                if (!token) {
                    const u = (mesesuUsersCache || []).find(x => x.id === peerId);
                    token = (u && u.fcmToken) || '';
                }
                if (!token) {
                    try { const snap = await getDoc(doc(db, 'users', peerId)); if (snap.exists()) token = snap.data().fcmToken || ''; } catch (e) {}
                }
                // টোকেন নেই = প্রাপক নোটিফিকেশন Allow করেননি; একই ডিভাইসে নিজেকেও পাঠানো হবে না
                if (!token || token === (userProfile && userProfile.fcmToken)) return;
                const myName = (userProfile && userProfile.fullName) || (currentUser.displayName) || 'ইউজার';
                let body;
                if (kind === 'request') body = 'আপনাকে মেসেজের অনুরোধ পাঠিয়েছেন';
                else {
                    const t = String(text || '').trim();
                    body = t.length > 100 ? t.slice(0, 100).trimEnd() + '...' : t;
                }
                const payload = {
                    title: myName,
                    body,
                    tokens: [token],
                    image: '',
                    clickAction: 'chat:' + currentUser.uid,
                    scheduleAt: null,
                    secret: PUSH_SECRET
                };
                fetch(APPS_SCRIPT_URL, { method: 'POST', body: JSON.stringify(payload), keepalive: true }).catch(() => {});
            } catch (e) { console.warn('mesesu push', e); }
        }
        window.mesesuOpenFromPush = (uid) => {
            if (!uid) return;
            try { switchTab('chat'); setTimeout(() => { if (window.mesesuOpenUser) window.mesesuOpenUser(uid); }, 200); } catch (e) { console.warn(e); }
        };
        function mesesuShowInbox() {
            mesesuMode = 'inbox';
            mesesuPeer = null;
            if (unsubscribeDm) { try { unsubscribeDm(); } catch (e) {} unsubscribeDm = null; }
            if (unsubscribeDmThread) { try { unsubscribeDmThread(); } catch (e) {} unsubscribeDmThread = null; }
            mesesuStopPeerWatch(); mesesuPeerLive = null; mesesuThreadReadMap = {};
            document.getElementById('mesesuInbox')?.classList.remove('hidden');
            document.getElementById('mesesuThreadView')?.classList.add('hidden');
            const search = document.getElementById('mesesuSearchInput');
            if (search) search.value = '';
            document.getElementById('mesesuSearchResults')?.classList.add('hidden');
            mesesuApplySubViewVisibility(); // সাব-ভিউ (রিকুয়েস্ট/রিজেক্টেড) খোলা থাকলে মূল লিস্ট আর একসাথে দেখাবে না
            // ইনবক্স: থ্রেড মোড বন্ধ — নিচের নেভ দেখাবে
            document.body.classList.remove('chat-thread');
            document.body.classList.remove('chat-kb-open');
            document.documentElement.style.setProperty('--kb-offset', '0px');
            const bottomNav = document.getElementById('bottomNav');
            if (bottomNav && currentTab === 'chat') bottomNav.classList.remove('nav-hidden');
            // Always show Admin Support row immediately
            mesesuRenderThreads(mesesuApprovedThreads || []);
            if (currentUser && firebaseReady) {
                mesesuLoadPeopleRow();
                mesesuListenInbox();
                mesesuSyncPeerWatchers();
            } else {
                mesesuRenderPeopleRow([]);
            }
            refreshIcons();
        }
        window.mesesuShowInbox = mesesuShowInbox;
        window.mesesuBackToInbox = () => {
            mesesuShowInbox();
            updateUnreadBadge();
        };

        async function mesesuLoadPeopleRow() {
            if (!firebaseReady || !currentUser) return;
            try {
                const snap = await getDocs(query(collection(db, 'users'), limit(80)));
                let users = snap.docs.map(d => ({ id: d.id, ...d.data() })).filter(u => u.id !== currentUser.uid);
                mesesuUsersCache = users;
                const online = users.filter(u => mesesuIsReallyOnline(u));
                const offline = users.filter(u => !mesesuIsReallyOnline(u));
                const pick = (arr, n) => shuffleArray(arr.slice()).slice(0, n);
                // Prefer real online users first, fill rest with offline — no fake online
                let selected = pick(online, Math.min(6, online.length));
                if (selected.length < 10) selected = selected.concat(pick(offline, 10 - selected.length));
                selected = selected.slice(0, 10);
                mesesuRenderPeopleRow(selected);
            } catch (e) {
                console.warn('mesesu people', e);
                mesesuRenderPeopleRow([]);
            }
        }
        function mesesuRenderPeopleRow(list) {
            const row = document.getElementById('mesesuPeopleRow');
            if (!row) return;
            const meName = mesesuFirstName(userProfile?.fullName || currentUser?.displayName || 'আমি');
            const mePhoto = userProfile?.photoURL || '';
            const meOnline = !!(currentUser && navigator.onLine);
            let html = `<div class="mesesu-person ${meOnline ? 'online' : ''}" title="আপনার প্রোফাইল">
                <div class="mesesu-person-avatar"><div class="mesesu-person-avatar-inner">${mePhoto ? `<img src="${esc(mePhoto)}" alt="">` : `<i data-lucide="user" class="w-6 h-6 text-white"></i>`}</div>
                ${meOnline ? '<span class="mesesu-online-dot" title="অনলাইন"></span>' : ''}
                </div>
                <div class="mesesu-person-name font-semibold">${esc(meName)}</div>
            </div>`;
            (list || []).forEach(u => {
                const online = mesesuIsReallyOnline(u);
                html += `<div class="mesesu-person ${online ? 'online' : ''}" onclick="mesesuOpenUser('${esc(u.id)}')">
                    <div class="mesesu-person-avatar">
                      <div class="mesesu-person-avatar-inner">${u.photoURL ? `<img src="${esc(u.photoURL)}" alt="">` : `<i data-lucide="user" class="w-6 h-6 text-white"></i>`}</div>
                      ${online ? '<span class="mesesu-online-dot" title="অনলাইন"></span>' : ''}
                    </div>
                    <div class="mesesu-person-name">${esc(mesesuFirstName(u.fullName))}${mesesuHasBlue(u) ? ' ' + aeVerifiedBadgeHTML('sm') : ''}</div>
                </div>`;
            });
            row.innerHTML = html;
            refreshIcons();
        }
        function mesesuListenInbox() {
            if (!currentUser || !firebaseReady) return;
            // লগইনের পর থেকেই একটাই লিস্টেনার চলে (হোমপেজ ব্যাজের জন্য); একই ইউজারের জন্য আবার সাবস্ক্রাইব করে না
            if (unsubscribeInbox && mesesuInboxUid === currentUser.uid) return;
            if (unsubscribeInbox) { try { unsubscribeInbox(); } catch (e) {} unsubscribeInbox = null; }
            mesesuInboxUid = currentUser.uid;
            mesesuInboxCache = [];
            const q = query(collection(db, 'users', currentUser.uid, 'inbox'), orderBy('lastAt', 'desc'));
            unsubscribeInbox = onSnapshot(q, snap => {
                mesesuInboxCache = snap.docs.map(d => ({ id: d.id, ...d.data() }));
                mesesuHandleInboxUpdate();
            }, err => {
                console.warn('inbox listen', err);
                // fallback without orderBy if index missing
                unsubscribeInbox = onSnapshot(collection(db, 'users', currentUser.uid, 'inbox'), snap2 => {
                    mesesuInboxCache = snap2.docs.map(d => ({ id: d.id, ...d.data() }));
                    mesesuInboxCache.sort((a, b) => (b.lastAt?.toMillis?.() || 0) - (a.lastAt?.toMillis?.() || 0));
                    mesesuHandleInboxUpdate();
                });
            });
        }
        /** ইনবক্সের র্যাজ ডেটাকে ৩ ভাগে ভাগ করে: approved (মূল লিস্ট), requests (আমার কাছে আসা pending), rejected (আমি রিজেক্ট করেছি, ৫ দিনের মধ্যে) */
        function mesesuPartitionInbox() {
            const myUid = currentUser?.uid;
            const approved = [], requests = [], rejected = [];
            (mesesuInboxCache || []).forEach(t => {
                const status = t.permissionStatus || 'approved'; // পুরনো থ্রেড যেগুলোতে স্ট্যাটাস নেই, সেগুলো approved ধরা হবে
                if (status === 'pending') {
                    if (t.permissionRequester === myUid) {
                        approved.push(Object.assign({}, t, { _pendingSent: true }));
                    } else {
                        // আমার পাঠানো নয় — সার্ভারের থ্রেড দেখে দিক/স্ট্যাটাস যাচাই না হওয়া পর্যন্ত (পুরনো ডকুমেন্টে requester নেই) রিকুয়েস্টে দেখানো হবে না
                        if (!mesesuVerifiedInbox.has(t.id + '|' + mesesuTsMillis(t.lastAt)) || !t.permissionRequester) return;
                        requests.push(t);
                    }
                } else if (status === 'rejected') {
                    const rejAt = mesesuTsMillis(t.rejectedAt);
                    const within = rejAt && (Date.now() - rejAt) < MESESU_FIVE_DAYS_MS;
                    if (t.rejectedBy === myUid && within) rejected.push(t);
                    // মেয়াদ শেষ হলে বা আমি রিজেক্টার না হলে — কোথাও দেখানো হবে না (৫ দিন পর স্বয়ংক্রিয়ভাবে রিসেট হবে)
                } else {
                    approved.push(t);
                }
            });
            mesesuApprovedThreads = approved;
            mesesuRequestsCache = requests;
            mesesuRejectedCache = rejected;
        }
        function mesesuUpdateReqBadge() {
            const n = mesesuRequestsCache.length;
            const badge = document.getElementById('mesesuReqBadge');
            const inline = document.getElementById('mesesuReqCountInline');
            if (badge) { if (n > 0) { badge.textContent = n > 99 ? '৯৯+' : String(n); badge.classList.remove('hidden'); } else badge.classList.add('hidden'); }
            if (inline) { if (n > 0) { inline.textContent = String(n); inline.classList.remove('hidden'); } else inline.classList.add('hidden'); }
        }
        /** আমার পাঠানো নয় এমন pending ইনবক্স ডকুমেন্ট থ্রেডের আসল ডেটার সাথে মিলিয়ে ঠিক করে (পুরনো/বাসি ডেটার কারণে ভুল রিকুয়েস্ট এড়াতে) */
        async function mesesuVerifyPendingInbox() {
            if (!currentUser || !firebaseReady) return;
            const myUid = currentUser.uid;
            const todo = (mesesuInboxCache || []).filter(t => (t.permissionStatus || 'approved') === 'pending'
                && t.permissionRequester !== myUid
                && !mesesuVerifiedInbox.has(t.id + '|' + mesesuTsMillis(t.lastAt)));
            if (!todo.length) return;
            for (const t of todo) {
                const key = t.id + '|' + mesesuTsMillis(t.lastAt);
                mesesuVerifiedInbox.add(key); // ব্যর্থ হলেও লুপ এড়াতে একবারই চেষ্টা
                try {
                    const peerId = t.peerId || t.id;
                    const tid = mesesuThreadId(myUid, peerId);
                    let tSnap;
                    try { tSnap = await getDocFromServer(doc(db, 'dmThreads', tid)); } catch (e) { tSnap = await getDoc(doc(db, 'dmThreads', tid)); }
                    const patch = tSnap.exists()
                        ? (() => { const d = tSnap.data(); return { permissionStatus: d.permissionStatus || 'approved', permissionRequester: d.permissionRequester || null, rejectedBy: d.rejectedBy || null, rejectedAt: d.rejectedAt || null }; })()
                        : { permissionStatus: 'approved' };
                    const differs = patch.permissionStatus !== t.permissionStatus
                        || ('permissionRequester' in patch && (patch.permissionRequester || null) !== (t.permissionRequester || null));
                    if (differs) {
                        Object.assign(t, patch);
                        setDoc(doc(db, 'users', myUid, 'inbox', t.id), patch, { merge: true }).catch(() => {});
                    }
                } catch (e) { console.warn('verify inbox', e); }
            }
            mesesuHandleInboxUpdate();
        }
        function mesesuHandleInboxUpdate() {
            mesesuVerifyPendingInbox();
            mesesuPartitionInbox();
            if (currentTab === 'chat') {
                mesesuRenderThreads(mesesuApprovedThreads);
                mesesuSyncPeerWatchers();
            }
            mesesuUpdateReqBadge();
            if (!document.getElementById('mesesuRequestsView')?.classList.contains('hidden')) mesesuRenderRequestsList();
            if (!document.getElementById('mesesuRejectedView')?.classList.contains('hidden')) mesesuRenderRejectedList();
            try { updateUnreadBadge(); } catch (e) {}
            if (mesesuMode === 'dm') mesesuMarkDmRead();
        }
        // থ্রি-ডট মেনু খোলা/বন্ধ
        function mesesuToggleMenu(e) {
            e?.stopPropagation();
            document.getElementById('mesesuMenuDropdown')?.classList.toggle('hidden');
        }
        document.addEventListener('click', (e) => {
            const wrap = document.getElementById('mesesuMenuWrap');
            if (wrap && !wrap.contains(e.target)) document.getElementById('mesesuMenuDropdown')?.classList.add('hidden');
        });
        /** একটাই জায়গা থেকে ঠিক হয় কোন প্যানেল দেখা যাবে — একসাথে দুটো দেখানোর সুযোগ নেই */
        function mesesuApplySubViewVisibility() {
            const v = mesesuSubView;
            const show = (id, on) => document.getElementById(id)?.classList.toggle('hidden', !on);
            show('mesesuPeopleRow', !v);
            show('mesesuThreadList', !v);
            show('mesesuRequestsView', v === 'requests');
            show('mesesuRejectedView', v === 'rejected');
            if (v === 'requests') mesesuRenderRequestsList();
            if (v === 'rejected') mesesuRenderRejectedList();
        }
        function mesesuOpenRequests() {
            document.getElementById('mesesuMenuDropdown')?.classList.add('hidden');
            document.getElementById('mesesuSearchResults')?.classList.add('hidden');
            mesesuSubView = 'requests';
            mesesuApplySubViewVisibility();
        }
        function mesesuOpenRejected() {
            document.getElementById('mesesuMenuDropdown')?.classList.add('hidden');
            document.getElementById('mesesuSearchResults')?.classList.add('hidden');
            mesesuSubView = 'rejected';
            mesesuApplySubViewVisibility();
        }
        function mesesuCloseSubView() {
            mesesuSubView = null;
            mesesuApplySubViewVisibility();
        }
        function mesesuRenderRequestsList() {
            const box = document.getElementById('mesesuRequestsList');
            if (!box) return;
            if (!mesesuRequestsCache.length) {
                box.innerHTML = `<div class="text-center py-12 px-4"><p class="text-sm font-bold text-slate-300">কোনো মেসেজ রিকুয়েস্ট নেই</p><p class="text-xs text-slate-500 mt-1">কেউ আপনাকে মেসেজ করার অনুরোধ পাঠালে এখানে দেখা যাবে</p></div>`;
                refreshIcons(); return;
            }
            box.innerHTML = mesesuRequestsCache.map(t => {
                const tick = t.peerBlue ? aeVerifiedBadgeHTML() : '';
                const preview = mesesuPreviewText(t.lastMessage || '', 6);
                return `<div class="mesesu-thread-row" onclick="mesesuOpenUser('${esc(t.peerId || t.id)}')">
                    <div class="w-12 h-12 rounded-full overflow-hidden shrink-0 bg-violet-900/50 flex items-center justify-center">
                        ${t.peerPhoto ? `<img src="${esc(t.peerPhoto)}" class="w-full h-full object-cover" alt="">` : `<i data-lucide="user" class="w-6 h-6 text-violet-300"></i>`}
                    </div>
                    <div class="flex-1 min-w-0">
                        <p class="text-sm font-bold text-slate-100 truncate flex items-center gap-1">${esc(t.peerName || 'ইউজার')} ${tick}</p>
                        <p class="text-xs text-slate-400 truncate mt-0.5">${esc(preview)}</p>
                    </div>
                </div>`;
            }).join('');
            refreshIcons();
        }
        function mesesuRenderRejectedList() {
            const box = document.getElementById('mesesuRejectedList');
            if (!box) return;
            if (!mesesuRejectedCache.length) {
                box.innerHTML = `<div class="text-center py-12 px-4"><p class="text-sm font-bold text-slate-300">কোনো রিজেক্টেড মেসেজ নেই</p><p class="text-xs text-slate-500 mt-1">আপনি যাদের রিকুয়েস্ট রিজেক্ট করেছেন তারা এখানে ৫ দিনের জন্য দেখা যাবে</p></div>`;
                refreshIcons(); return;
            }
            box.innerHTML = mesesuRejectedCache.map(t => {
                const rejAt = mesesuTsMillis(t.rejectedAt);
                const daysLeft = Math.max(1, Math.ceil((MESESU_FIVE_DAYS_MS - (Date.now() - rejAt)) / MESESU_ADMIN_ONE_DAY_MS));
                return `<div class="mesesu-thread-row" onclick="mesesuOpenUser('${esc(t.peerId || t.id)}')">
                    <div class="w-12 h-12 rounded-full overflow-hidden shrink-0 bg-rose-900/30 flex items-center justify-center">
                        ${t.peerPhoto ? `<img src="${esc(t.peerPhoto)}" class="w-full h-full object-cover opacity-50" alt="">` : `<i data-lucide="user-x" class="w-6 h-6 text-rose-300"></i>`}
                    </div>
                    <div class="flex-1 min-w-0">
                        <p class="text-sm font-bold text-slate-100 truncate">${esc(t.peerName || 'ইউজার')}</p>
                        <p class="text-xs text-rose-400 truncate mt-0.5">আপনি রিজেক্ট করেছেন · আর ${daysLeft} দিন বাকি</p>
                    </div>
                </div>`;
            }).join('');
            refreshIcons();
        }
        window.mesesuToggleMenu = mesesuToggleMenu;
        window.mesesuOpenRequests = mesesuOpenRequests;
        window.mesesuOpenRejected = mesesuOpenRejected;
        window.mesesuCloseSubView = mesesuCloseSubView;
        function mesesuPreviewText(text, maxWords) {
            const words = String(text || '').trim().split(/\s+/).filter(Boolean);
            if (!words.length) return '';
            const n = maxWords || 5;
            if (words.length <= n) return words.join(' ');
            return words.slice(0, n).join(' ') + '...';
        }
        function mesesuAdminLastPreview() {
            // Latest message from the real Admin Support thread only.
            if (!adminChatMessages || !adminChatMessages.length) return 'অ্যাডমিনের সাথে কথা বলুন';
            const last = adminChatMessages[adminChatMessages.length - 1];
            const raw = (last && last.text) ? String(last.text) : '';
            const prev = mesesuPreviewText(raw, 5);
            return prev || 'অ্যাডমিনের সাথে কথা বলুন';
        }
        function mesesuRenderThreads(list) {
            const box = document.getElementById('mesesuThreads');
            const empty = document.getElementById('mesesuEmptyState');
            if (!box) return;
            const adminOnline = !!isAdminOnline;
            const adminPreview = mesesuAdminLastPreview();
            const adminUnread = mesesuAdminUnreadCount();
            // Pinned Admin Support — verified badge by name; online/offline on avatar corner
            let html = `<div class="mesesu-thread-row" onclick="mesesuOpenAdmin()">
                <div class="w-12 h-12 rounded-full bg-gradient-to-br from-violet-600 to-violet-700 flex items-center justify-center shrink-0 relative" style="overflow:visible">
                    <i data-lucide="headset" class="w-6 h-6 text-white"></i>
                    <span class="mesesu-admin-online-dot ${adminOnline ? 'on' : 'off'}" title="${adminOnline ? 'অনলাইন' : 'অফলাইন'}"></span>
                </div>
                <div class="flex-1 min-w-0">
                    <div class="flex items-center justify-between gap-2">
                        <p class="text-sm font-bold text-slate-100 truncate flex items-center gap-1">
                            অ্যাডমিন সাপোর্ট
                            ${aeVerifiedBadgeHTML()}
                        </p>
                        <span class="text-[10px] text-slate-500 shrink-0">${adminOnline ? 'অনলাইন' : 'অফলাইন'}</span>
                    </div>
                    <div class="flex items-center justify-between gap-2 mt-0.5">
                        <p class="text-xs text-slate-400 truncate ${adminUnread ? 'font-semibold' : ''}">${esc(adminPreview)}</p>
                        ${mesesuRowBadge(adminUnread)}
                    </div>
                </div>
            </div>`;
            const rows = list || [];
            if (empty) empty.classList.add('hidden');
            rows.forEach(t => {
                const pid = t.peerId || t.id;
                const live = mesesuPeerData[pid] || (mesesuUsersCache || []).find(u => u.id === pid) || null;
                const tick = mesesuPeerBlue(pid, live) ? aeVerifiedBadgeHTML() : '';
                const isOn = live ? mesesuIsReallyOnline(live) : false;
                const timeStr = t.lastAt?.toDate ? t.lastAt.toDate().toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' }) : '';
                const preview = t._pendingSent ? 'অনুমতির অপেক্ষায়...' : mesesuPreviewText(t.lastMessage || '', 5);
                const unread = t._pendingSent ? 0 : (Number(t.unreadCount) || 0);
                html += `<div class="mesesu-thread-row" onclick="mesesuOpenUser('${esc(pid)}')">
                    <div class="relative w-12 h-12 shrink-0">
                        <div class="w-12 h-12 rounded-full overflow-hidden bg-violet-900/50 flex items-center justify-center">
                            ${t.peerPhoto ? `<img src="${esc(t.peerPhoto)}" class="w-full h-full object-cover" alt="">` : `<i data-lucide="user" class="w-6 h-6 text-violet-300"></i>`}
                        </div>
                        <span class="mesesu-admin-online-dot ${isOn ? 'on' : 'off'}" title="${isOn ? 'অনলাইন' : 'অফলাইন'}"></span>
                    </div>
                    <div class="flex-1 min-w-0">
                        <div class="flex items-center justify-between gap-2">
                            <p class="text-sm font-bold text-slate-100 truncate flex items-center gap-1">${esc(t.peerName || 'ইউজার')} ${tick}</p>
                            <span class="text-[10px] text-slate-500 shrink-0">${esc(timeStr)}</span>
                        </div>
                        <div class="flex items-center justify-between gap-2 mt-0.5">
                            <p class="text-xs text-slate-400 truncate ${unread ? 'font-semibold' : ''}">${esc(preview)}</p>
                            ${mesesuRowBadge(unread)}
                        </div>
                    </div>
                </div>`;
            });
            if (!rows.length) {
                html += `<div class="text-center py-12 px-4">
                    <p class="text-sm font-bold text-slate-300">কোনো চ্যাট নেই</p>
                    <p class="text-xs text-slate-500 mt-1">উপরের প্রোফাইল থেকে কাউকে বেছে মেসেজের অনুমতি চান</p>
                </div>`;
            }
            box.innerHTML = html;
            refreshIcons();
        }
        window.mesesuOpenAdmin = async () => {
            // Switch mode first so a late DM snapshot cannot overwrite Admin Support state.
            mesesuMode = 'admin';
            mesesuPeer = null;
            mesesuStopPeerWatch(); mesesuPeerLive = null; mesesuThreadReadMap = {};
            if (unsubscribeDm) { try { unsubscribeDm(); } catch (e) {} unsubscribeDm = null; }
            if (unsubscribeDmThread) { try { unsubscribeDmThread(); } catch (e) {} unsubscribeDmThread = null; }
            mesesuDmPermission = 'none';
            mesesuPermissionRequester = null;
            chatMessages = [];
            document.getElementById('chatMessages')?.replaceChildren();
            document.getElementById('mesesuInbox')?.classList.add('hidden');
            document.getElementById('mesesuThreadView')?.classList.remove('hidden');
            // থ্রেড মোড: দুই নেভ লুকানো + নোটিফ বন্ধ
            document.body.classList.add('chat-thread');
            if (typeof closeNotifPanel === 'function') { try { closeNotifPanel(); } catch (e) {} }
            const bottomNav = document.getElementById('bottomNav');
            if (bottomNav) bottomNav.classList.add('nav-hidden');
            document.getElementById('threadTitle').textContent = 'অ্যাডমিন সাপোর্ট';
            document.getElementById('threadBlueTick')?.classList.remove('hidden');
            const statusDot = document.getElementById('adminStatusDot');
            if (statusDot) {
                statusDot.classList.remove('hidden');
                statusDot.style.boxShadow = '';
                // Messenger-style green online / gray offline corner light
                statusDot.className = isAdminOnline
                    ? 'ae-msgr-online absolute z-20'
                    : 'ae-msgr-offline absolute z-20';
            }
            const statusLabel = document.getElementById('adminStatusLabel');
            if (statusLabel) {
                statusLabel.textContent = isAdminOnline ? 'অনলাইন' : 'অফলাইন';
                statusLabel.className = isAdminOnline
                    ? 'text-[10px] text-emerald-500 font-medium ae-msgr-online-label'
                    : 'text-[10px] text-slate-400 font-medium';
            }
            const img = document.getElementById('threadAvatarImg');
            const ic = document.getElementById('threadAvatarIcon');
            if (img) { img.classList.add('hidden'); img.src = ''; }
            if (ic) { ic.classList.remove('hidden'); ic.setAttribute('data-lucide', 'headset'); }
            document.getElementById('dmPermissionBanner')?.classList.add('hidden');
            const adminInput = document.getElementById('chatInput');
            if (adminInput) {
                adminInput.disabled = false;
                adminInput.readOnly = false;
                adminInput.placeholder = 'আপনার বার্তা লিখুন...';
                adminInput.value = '';
            }
            updateChatActionButton();

            // Fetch the real Admin Support thread again; never reuse DM messages.
            if (currentUser && firebaseReady) {
                // ১ দিনের বেশি পুরনো অ্যাডমিন-চ্যাট মেসেজ নিরবে ক্লিনআপ (চ্যাট লিস্ট এন্ট্রি কখনো মুছবে না)
                await mesesuAutoCleanAdminMessages().catch(() => {});
                try {
                    const adminQuery = query(
                        collection(db, `chats/${currentUser.uid}/messages`),
                        orderBy('createdAt', 'asc')
                    );
                    const adminSnap = await getDocs(adminQuery);
                    adminChatMessages = adminSnap.docs.map(d => ({ id: d.id, ...d.data() }));
                    if (mesesuMode === 'admin') {
                        chatMessages = adminChatMessages.slice();
                        renderChatMessages();
                        await markMessagesAsRead();
                    }
                } catch (err) {
                    console.warn('Admin Support refresh failed:', err?.code || err?.message);
                    // Keep the listener cache if the one-time refresh is unavailable.
                    if (mesesuMode === 'admin') {
                        chatMessages = adminChatMessages.slice();
                        renderChatMessages();
                    }
                }
            } else {
                chatMessages = adminChatMessages.slice();
                renderChatMessages();
            }
            updateUnreadBadge();
            refreshIcons();
        };
        window.mesesuOpenUser = async (peerId) => {
            if (!currentUser || !peerId || peerId === currentUser.uid) return;
            if (!firebaseReady) return showToast('Firebase কনফিগার হয়নি', 'triangle-alert', 'text-rose-400');
            let peer = mesesuUsersCache.find(u => u.id === peerId);
            if (!peer) {
                try {
                    const snap = await getDoc(doc(db, 'users', peerId));
                    if (!snap.exists()) return showToast('ব্যবহারকারী পাওয়া যায়নি', 'circle-x', 'text-rose-400');
                    peer = { id: peerId, ...snap.data() };
                } catch (e) {
                    return showToast('লোড ব্যর্থ', 'circle-x', 'text-rose-400');
                }
            }
            mesesuMode = 'dm';
            // আগের চ্যাটের permission স্টেট নতুন থ্রেডে ঢুকতে দেওয়া হবে না
            mesesuDmPermission = 'none';
            mesesuPermissionRequester = null;
            mesesuPermissionRejectedBy = null;
            mesesuPermissionRejectedAt = 0;
            if (unsubscribeDmThread) { try { unsubscribeDmThread(); } catch (e) {} unsubscribeDmThread = null; }
            {
                const lockInput = document.getElementById('chatInput');
                if (lockInput) { lockInput.value = ''; lockInput.readOnly = true; lockInput.placeholder = 'লোড হচ্ছে...'; }
            }
            const peerOnline = mesesuIsReallyOnline(peer);
            mesesuPeer = { id: peer.id, fullName: peer.fullName || 'ইউজার', photoURL: peer.photoURL || '', isPremium: mesesuPeerBlue(peer.id, peer), isOnline: peerOnline };
            mesesuPeerLive = peer; mesesuThreadReadMap = {};
            document.getElementById('mesesuInbox')?.classList.add('hidden');
            document.getElementById('mesesuThreadView')?.classList.remove('hidden');
            // থ্রেড মোড: দুই নেভ লুকানো + নোটিফ বন্ধ
            document.body.classList.add('chat-thread');
            if (typeof closeNotifPanel === 'function') { try { closeNotifPanel(); } catch (e) {} }
            const bottomNavDm = document.getElementById('bottomNav');
            if (bottomNavDm) bottomNavDm.classList.add('nav-hidden');
            document.getElementById('threadTitle').textContent = mesesuPeer.fullName;
            /* ব্লু ভেরিফাই ব্যাজ — প্রিমিয়াম/verified ইউজার হলে দেখাবে */
            document.getElementById('threadBlueTick')?.classList.toggle('hidden', !mesesuPeer.isPremium);
            /* অনলাইন/অফলাইন ব্যাজ — মেসেঞ্জার স্টাইল সবুজ লাইট */
            const statusDot = document.getElementById('adminStatusDot');
            if (statusDot) {
                statusDot.classList.remove('hidden');
                statusDot.style.boxShadow = '';
                statusDot.className = peerOnline
                    ? 'ae-msgr-online absolute z-20'
                    : 'ae-msgr-offline absolute z-20';
            }
            const statusLabel = document.getElementById('adminStatusLabel');
            if (statusLabel) {
                statusLabel.textContent = peerOnline ? 'অনলাইন' : 'অফলাইন';
                statusLabel.className = peerOnline
                    ? 'text-[10px] text-emerald-500 font-medium ae-msgr-online-label'
                    : 'text-[10px] text-slate-400 font-medium';
            }
            const img = document.getElementById('threadAvatarImg');
            const ic = document.getElementById('threadAvatarIcon');
            if (mesesuPeer.photoURL && img) {
                img.src = mesesuPeer.photoURL; img.classList.remove('hidden');
                if (ic) ic.classList.add('hidden');
            } else {
                if (img) { img.classList.add('hidden'); img.src = ''; }
                if (ic) { ic.classList.remove('hidden'); ic.setAttribute('data-lucide', 'user'); }
            }
            mesesuRenderPeerHeader();
            mesesuStartPeerWatch(peerId);
            chatMessages = [];
            renderChatMessages();
            await mesesuOpenDmThread(peerId);
            refreshIcons();
        };
        /* থ্রেডের permission স্টেট সার্ভার থেকে সরাসরি পড়ে (অফলাইন ক্যাশের পুরনো ডেটা এড়াতে) */
        /** ৫ দিন পার হয়ে গেলে রিজেক্ট করা থ্রেড স্বয়ংক্রিয়ভাবে 'none'-এ রিসেট হবে এবং সব মেসেজ (watermark বাদে) মুছে যাবে */
        async function mesesuMaybeExpireRejection(tid, d, peerId) {
            if (!d || d.permissionStatus !== 'rejected') return d;
            const rejAt = mesesuTsMillis(d.rejectedAt);
            if (!rejAt || (Date.now() - rejAt) < MESESU_FIVE_DAYS_MS) return d;
            try {
                await setDoc(doc(db, 'dmThreads', tid), { permissionStatus: 'none', permissionRequester: null, rejectedBy: null, rejectedAt: null }, { merge: true });
                await mesesuClearThreadMessages(tid);
                await setDoc(doc(db, 'users', currentUser.uid, 'inbox', peerId), { permissionStatus: 'none', rejectedBy: null, rejectedAt: null, lastMessage: '' }, { merge: true });
                await setDoc(doc(db, 'users', peerId, 'inbox', currentUser.uid), { permissionStatus: 'none', rejectedBy: null, rejectedAt: null, lastMessage: '' }, { merge: true });
            } catch (e) { console.warn('expire reject', e); }
            return Object.assign({}, d, { permissionStatus: 'none', permissionRequester: null, rejectedBy: null, rejectedAt: null });
        }
        async function mesesuSyncThreadState(peerIdArg) {
            if (!currentUser || !firebaseReady) return;
            const peerId = peerIdArg || (mesesuPeer && mesesuPeer.id);
            if (!peerId) return;
            const tid = mesesuThreadId(currentUser.uid, peerId);
            let d = null, ok = false;
            try {
                const tSnap = await getDocFromServer(doc(db, 'dmThreads', tid));
                d = tSnap.exists() ? tSnap.data() : null;
                ok = true;
            } catch (e) {
                try {
                    const tSnap2 = await getDoc(doc(db, 'dmThreads', tid));
                    d = tSnap2.exists() ? tSnap2.data() : null;
                    ok = true;
                } catch (e2) { ok = false; }
            }
            if (!ok) return;
            d = await mesesuMaybeExpireRejection(tid, d, peerId);
            if (mesesuMode !== 'dm' || !mesesuPeer || mesesuPeer.id !== peerId) return;
            const np = d ? (d.permissionStatus || 'none') : 'none';
            const nr = d ? (d.permissionRequester || null) : null;
            const nrb = d ? (d.rejectedBy || null) : null;
            const nra = d ? mesesuTsMillis(d.rejectedAt) : 0;
            const changed = (np !== mesesuDmPermission) || (nr !== mesesuPermissionRequester) || (nrb !== mesesuPermissionRejectedBy);
            mesesuDmPermission = np;
            mesesuPermissionRequester = nr;
            mesesuPermissionRejectedBy = nrb;
            mesesuPermissionRejectedAt = nra;
            if (changed) mesesuApplyPermissionUi();
        }
        async function mesesuOpenDmThread(peerId) {
            const tid = mesesuThreadId(currentUser.uid, peerId);
            // প্রথমে সার্ভার থেকে নিশ্চিত স্টেট নিন (এতে ৫ দিন পার হওয়া রিজেক্ট অটো-রিসেট হয়ে যাবে)
            await mesesuSyncThreadState(peerId);
            mesesuApplyPermissionUi();
            // ৫ দিনের পুরনো মেসেজ (watermark বাদে) নিরবে ক্লিনআপ — ভিজিট করার সময় চলে
            mesesuAutoCleanOldMessages(tid).catch(() => {});

            // থ্রেড ডকুমেন্ট লাইভ শুনুন — permissionStatus/permissionRequester/rejectedBy বদলালে সাথে সাথে UI আপডেট
            if (unsubscribeDmThread) { try { unsubscribeDmThread(); } catch (e) {} unsubscribeDmThread = null; }
            unsubscribeDmThread = onSnapshot(doc(db, 'dmThreads', tid), tSnap => {
                if (mesesuMode !== 'dm' || !mesesuPeer || mesesuPeer.id !== peerId) return;
                // পড়া-রসিদ (seen): dmThreads/{tid}.readAt = { uid: Timestamp }
                try {
                    const dd0 = tSnap.exists() ? tSnap.data() : null;
                    const ra = dd0 && dd0.readAt;
                    if (ra && typeof ra === 'object') {
                        let ch = false;
                        Object.keys(ra).forEach(k => {
                            const ms = mesesuTsMillis(ra[k]);
                            if (ms && ms !== mesesuThreadReadMap[k]) { mesesuThreadReadMap[k] = ms; ch = true; }
                        });
                        if (ch) renderChatMessages({ keepScroll: true });
                    }
                } catch (e) {}
                // ক্যাশ থেকে আসা snapshot-এ পুরনো স্টেট থাকতে পারে; সার্ভারের snapshot-ই চূড়ান্ত
                if (tSnap.metadata && tSnap.metadata.fromCache && tSnap.exists()) return;
                const d = tSnap.exists() ? tSnap.data() : null;
                const np = d ? (d.permissionStatus || 'none') : 'none';
                const nr = d ? (d.permissionRequester || null) : null;
                const nrb = d ? (d.rejectedBy || null) : null;
                const nra = d ? mesesuTsMillis(d.rejectedAt) : 0;
                if (np !== mesesuDmPermission || nr !== mesesuPermissionRequester || nrb !== mesesuPermissionRejectedBy) {
                    mesesuDmPermission = np;
                    mesesuPermissionRequester = nr;
                    mesesuPermissionRejectedBy = nrb;
                    mesesuPermissionRejectedAt = nra;
                    mesesuApplyPermissionUi();
                }
            }, err => console.warn('dm thread', err));

            if (unsubscribeDm) { try { unsubscribeDm(); } catch (e) {} }
            const q = query(collection(db, 'dmThreads', tid, 'messages'), orderBy('createdAt', 'asc'));
            unsubscribeDm = onSnapshot(q, snap => {
                if (mesesuMode !== 'dm' || !mesesuPeer || mesesuPeer.id !== peerId) return;
                chatMessages = snap.docs.map(d => {
                    const m = d.data();
                    // এপ্রুভের পর স্থায়ী watermark বার্তা — কোনো চ্যাট বাবল/বক্স ছাড়া হালকা জলছাপ টেক্সট হিসেবে দেখানো হবে
                    if (m.senderId === 'system' || m.type === 'system-approved') {
                        return { id: d.id, sender: 'system', text: m.text || '', time: m.time || '', isDm: true, permanent: true };
                    }
                    return {
                        id: d.id,
                        sender: m.senderId === currentUser.uid ? 'user' : 'admin',
                        text: m.text || '',
                        time: m.time || '',
                        uid: m.senderId,
                        userName: m.senderName || '',
                        readByUser: true,
                        createdMs: mesesuTsMillis(m.createdAt),
                        isDm: true
                    };
                });
                // নোট: এখন থেকে শুধু অপর পক্ষের রিপ্লাই দিলেই স্বয়ংক্রিয়ভাবে অনুমতি দেওয়া হয় না —
                // প্রাপককে অবশ্যই এপ্রুভ/রিজেক্ট বাটনে ক্লিক করতে হবে (নিচের mesesuApproveCurrentRequest দেখুন)।
                renderChatMessages();
                mesesuMarkDmRead();
            }, err => console.warn('dm messages', err));
        }
        function mesesuApplyPermissionUi() {
            const input = document.getElementById('chatInput');
            const banner = document.getElementById('dmPermissionBanner');
            const actionBar = document.getElementById('dmRequestActionBar');
            const rejectedBanner = document.getElementById('dmRejectedBanner');
            const chatForm = document.getElementById('chatForm');
            if (mesesuMode !== 'dm') {
                banner?.classList.add('hidden');
                actionBar?.classList.add('hidden');
                rejectedBanner?.classList.add('hidden');
                chatForm?.classList.remove('hidden');
                if (input) { input.disabled = false; input.placeholder = 'আপনার বার্তা লিখুন...'; input.readOnly = false; }
                return;
            }
            // প্রতিবার আগে সব লুকিয়ে, নিচে যেটা প্রযোজ্য সেটাই দেখানো হবে
            actionBar?.classList.add('hidden');
            rejectedBanner?.classList.add('hidden');
            banner?.classList.add('hidden');
            chatForm?.classList.remove('hidden');

            if (mesesuDmPermission === 'none') {
                if (input) {
                    input.value = DM_PERMISSION_TEXT;
                    input.readOnly = true;
                    input.disabled = false;
                    input.placeholder = DM_PERMISSION_TEXT;
                }
                updateChatActionButton();
            } else if (mesesuDmPermission === 'pending' && mesesuPermissionRequester === currentUser?.uid) {
                // আমি অনুমতি চেয়েছি, এখনো সিদ্ধান্ত আসেনি — অপেক্ষার ব্যানার, ইনপুট বন্ধ
                banner?.classList.remove('hidden');
                chatForm?.classList.add('hidden');
                if (input) { input.value = ''; input.readOnly = true; input.disabled = true; input.placeholder = 'উত্তরের অপেক্ষায়...'; }
            } else if (mesesuDmPermission === 'pending') {
                // আমি প্রাপক — এপ্রুভ/রিজেক্ট ছাড়া কিছুই করতে পারবো না, ফ্রি টেক্সট রিপ্লাই বন্ধ
                chatForm?.classList.add('hidden');
                actionBar?.classList.remove('hidden');
                if (input) { input.value = ''; input.readOnly = true; input.disabled = true; input.placeholder = 'এপ্রুভ অথবা রিজেক্ট করুন'; }
            } else if (mesesuDmPermission === 'rejected') {
                // রিজেক্ট হওয়া অবস্থা — ৫ দিন উভয় পাশে ব্লক; কে রিজেক্ট করেছে তার ওপর ভিত্তি করে ভিন্ন বার্তা
                chatForm?.classList.add('hidden');
                const iAmRejecter = mesesuPermissionRejectedBy === currentUser?.uid;
                const daysLeft = mesesuRejectDaysLeft();
                if (rejectedBanner) {
                    rejectedBanner.textContent = iAmRejecter
                        ? `আপনি ${mesesuPeer?.fullName || 'এই ব্যবহারকারী'} কে রিজেক্ট করেছেন, দয়া করে ${daysLeft} দিন পর আবার চেষ্টা করুন`
                        : 'আপনার মেসেজ এখনো এপ্রুভ করা হয়নি';
                    rejectedBanner.classList.remove('hidden');
                }
                if (input) { input.value = ''; input.readOnly = true; input.disabled = true; input.placeholder = ''; }
            } else {
                // approved — স্বাভাবিক চ্যাট
                if (input) { input.value = ''; input.readOnly = false; input.disabled = false; input.placeholder = 'আপনার বার্তা লিখুন...'; }
                updateChatActionButton();
            }
        }
        /** এপ্রুভের পর স্থায়ী watermark বার্তা — কখনো অটো-ডিলিট হবে না */
        function mesesuApprovalWatermarkText() {
            return currentLang === 'en' ? 'You can now message each other' : 'আপনারা এখন থেকে একে অপরকে মেসেজ করতে পারবেন';
        }
        async function mesesuInsertApprovalWatermark(tid) {
            const time = new Date().toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' });
            try {
                await addDoc(collection(db, 'dmThreads', tid, 'messages'), {
                    senderId: 'system', type: 'system-approved', permanent: true,
                    text: mesesuApprovalWatermarkText(), time, createdAt: serverTimestamp()
                });
            } catch (e) { console.warn('watermark insert', e); }
        }
        async function mesesuSendDm(text) {
            if (!mesesuPeer || !currentUser) return;
            const peerId = mesesuPeer.id;
            const tid = mesesuThreadId(currentUser.uid, peerId);
            const time = new Date().toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' });
            // পাঠানোর আগে সার্ভার থেকে সর্বশেষ permission স্টেট নিশ্চিত করা (৫ দিন পার হওয়া রিজেক্ট এখানেই অটো-রিসেট হয়)
            const prevPerm = mesesuDmPermission;
            await mesesuSyncThreadState(peerId);
            if (mesesuMode !== 'dm' || !mesesuPeer || mesesuPeer.id !== peerId) return;

            // রিজেক্ট করা অবস্থায় — কে রিজেক্ট করেছে তার ওপর ভিত্তি করে ভিন্ন বার্তা, "রিজেক্ট হয়েছে" শব্দ কখনো অনুরোধকারীকে বলা হবে না
            if (mesesuDmPermission === 'rejected') {
                const iAmRejecter = mesesuPermissionRejectedBy === currentUser.uid;
                const daysLeft = mesesuRejectDaysLeft();
                mesesuApplyPermissionUi();
                return showToast(
                    iAmRejecter ? `আপনি এই ব্যবহারকারীকে রিজেক্ট করেছেন, দয়া করে ${daysLeft} দিন পর আবার চেষ্টা করুন` : 'আপনার মেসেজ এখনো এপ্রুভ করা হয়নি',
                    'lock', 'text-rose-400'
                );
            }
            // দুজনেই একসাথে অনুমতি চাইলে (কেউ কাউকে এপ্রুভ/রিজেক্ট করার আগেই): সরাসরি approved + watermark
            if (prevPerm === 'none' && mesesuDmPermission === 'pending' && mesesuPermissionRequester && mesesuPermissionRequester !== currentUser.uid) {
                mesesuDmPermission = 'approved';
                try {
                    await setDoc(doc(db, 'dmThreads', tid), { permissionStatus: 'approved', approvedAt: serverTimestamp(), rejectedBy: null, rejectedAt: null }, { merge: true });
                    await mesesuInsertApprovalWatermark(tid);
                    await setDoc(doc(db, 'users', currentUser.uid, 'inbox', peerId), { permissionStatus: 'approved' }, { merge: true });
                    await setDoc(doc(db, 'users', peerId, 'inbox', currentUser.uid), { permissionStatus: 'approved' }, { merge: true });
                } catch (e) {}
                mesesuApplyPermissionUi();
                return showToast('অপর পক্ষ আগেই অনুমতি চেয়েছে — এখন মেসেজ করতে পারবেন', 'check', 'text-violet-400');
            }
            if (mesesuDmPermission === 'pending' && mesesuPermissionRequester === currentUser.uid) {
                return showToast('উত্তর না আসা পর্যন্ত মেসেজ পাঠানো যাবে না', 'lock', 'text-amber-400');
            }
            if (mesesuDmPermission === 'pending' && mesesuPermissionRequester !== currentUser.uid) {
                // আমি প্রাপক — এপ্রুভ/রিজেক্ট বাটন ছাড়া ফ্রি-টেক্সট রিপ্লাই দেওয়া যাবে না
                mesesuApplyPermissionUi();
                return showToast('অনুগ্রহ করে প্রথমে এপ্রুভ অথবা রিজেক্ট করুন', 'lock', 'text-amber-400');
            }
            const isPermission = mesesuDmPermission === 'none';
            const msgText = isPermission ? DM_PERMISSION_TEXT : text;
            if (isPermission) {
                await setDoc(doc(db, 'dmThreads', tid), {
                    members: [currentUser.uid, peerId],
                    permissionStatus: 'pending',
                    permissionRequester: currentUser.uid,
                    rejectedBy: null, rejectedAt: null,
                    updatedAt: serverTimestamp(),
                    lastMessage: msgText,
                    lastMessageAt: serverTimestamp()
                }, { merge: true });
                mesesuDmPermission = 'pending';
                mesesuPermissionRequester = currentUser.uid;
            } else {
                // এই পয়েন্টে mesesuDmPermission === 'approved', কারণ 'none'/'pending'/'rejected' সব ওপরেই হ্যান্ডেল হয়ে গেছে
                const payload = {
                    members: [currentUser.uid, peerId],
                    updatedAt: serverTimestamp(),
                    lastMessage: msgText,
                    lastMessageAt: serverTimestamp()
                };
                await setDoc(doc(db, 'dmThreads', tid), payload, { merge: true });
            }
            await addDoc(collection(db, 'dmThreads', tid, 'messages'), {
                senderId: currentUser.uid,
                senderName: userProfile?.fullName || 'ইউজার',
                text: msgText,
                time,
                type: isPermission ? 'permission' : 'text',
                createdAt: serverTimestamp()
            });
            // mirror inbox both sides
            const myInbox = {
                peerId, peerName: mesesuPeer.fullName, peerPhoto: mesesuPeer.photoURL || '',
                peerBlue: !!mesesuPeer.isPremium,
                lastMessage: msgText, lastAt: serverTimestamp(),
                permissionStatus: mesesuDmPermission,
                permissionRequester: mesesuPermissionRequester || null
            };
            const peerInbox = {
                peerId: currentUser.uid,
                peerName: userProfile?.fullName || 'ইউজার',
                peerPhoto: userProfile?.photoURL || '',
                peerBlue: !!isUserPremium,
                lastMessage: msgText, lastAt: serverTimestamp(),
                permissionStatus: mesesuDmPermission,
                permissionRequester: mesesuPermissionRequester || null
            };
            await setDoc(doc(db, 'users', currentUser.uid, 'inbox', peerId), myInbox, { merge: true });
            await setDoc(doc(db, 'users', peerId, 'inbox', currentUser.uid), peerInbox, { merge: true });
            // আপডেট ২: প্রাপকের ইনবক্সে আনরিড +1 (আলাদা রাইট — ব্যর্থ হলেও মেসেজ পাঠানো ভাঙবে না)
            setDoc(doc(db, 'users', peerId, 'inbox', currentUser.uid), { unreadCount: increment(1) }, { merge: true })
                .catch(e => console.warn('unread inc', e?.code || e?.message));
            mesesuPushToPeer(peerId, isPermission ? 'request' : 'message', msgText);
            mesesuApplyPermissionUi();
            try { playAppSound('send'); } catch (e) {}
        }
        /** প্রাপক রিকুয়েস্ট এপ্রুভ করলে: স্ট্যাটাস approved, স্থায়ী watermark বার্তা যোগ হবে (কখনো অটো-ডিলিট হবে না) */
        window.mesesuApproveCurrentRequest = async () => {
            if (!mesesuPeer || !currentUser || !firebaseReady) return;
            const peerId = mesesuPeer.id;
            const tid = mesesuThreadId(currentUser.uid, peerId);
            try {
                await setDoc(doc(db, 'dmThreads', tid), { permissionStatus: 'approved', approvedAt: serverTimestamp(), rejectedBy: null, rejectedAt: null }, { merge: true });
                await mesesuInsertApprovalWatermark(tid);
                await setDoc(doc(db, 'users', currentUser.uid, 'inbox', peerId), { permissionStatus: 'approved' }, { merge: true });
                await setDoc(doc(db, 'users', peerId, 'inbox', currentUser.uid), { permissionStatus: 'approved' }, { merge: true });
                mesesuDmPermission = 'approved';
                mesesuPermissionRejectedBy = null;
                mesesuApplyPermissionUi();
                showToast('অনুমোদন করা হয়েছে, এখন থেকে মেসেজ করতে পারবেন', 'check', 'text-violet-400');
            } catch (e) {
                console.warn('approve request', e);
                showToast('এপ্রুভ ব্যর্থ হয়েছে', 'triangle-alert', 'text-rose-400');
            }
        };
        /** প্রাপক রিকুয়েস্ট রিজেক্ট করলে: উভয় পক্ষ ৫ দিনের জন্য ব্লক, থ্রেড "রিজেক্টেড মেসেজ" লিস্টে চলে যায় */
        window.mesesuRejectCurrentRequest = async () => {
            if (!mesesuPeer || !currentUser || !firebaseReady) return;
            const peerId = mesesuPeer.id;
            const tid = mesesuThreadId(currentUser.uid, peerId);
            try {
                await setDoc(doc(db, 'dmThreads', tid), { permissionStatus: 'rejected', rejectedBy: currentUser.uid, rejectedAt: serverTimestamp() }, { merge: true });
                await setDoc(doc(db, 'users', currentUser.uid, 'inbox', peerId), { permissionStatus: 'rejected', rejectedBy: currentUser.uid, rejectedAt: serverTimestamp() }, { merge: true });
                await setDoc(doc(db, 'users', peerId, 'inbox', currentUser.uid), { permissionStatus: 'rejected', rejectedBy: currentUser.uid, rejectedAt: serverTimestamp() }, { merge: true });
                mesesuDmPermission = 'rejected';
                mesesuPermissionRejectedBy = currentUser.uid;
                mesesuPermissionRejectedAt = Date.now();
                showToast('রিকুয়েস্ট রিজেক্ট করা হয়েছে', 'user-x', 'text-rose-400');
                mesesuShowInbox();
            } catch (e) {
                console.warn('reject request', e);
                showToast('রিজেক্ট ব্যর্থ হয়েছে', 'triangle-alert', 'text-rose-400');
            }
        };
        /** watermark বাদে থ্রেডের সব মেসেজ ডিলিট করে — রিজেক্ট-মেয়াদ শেষে ব্যবহৃত হয় */
        async function mesesuClearThreadMessages(tid) {
            try {
                const snap = await getDocs(collection(db, 'dmThreads', tid, 'messages'));
                const batch = writeBatch(db);
                let count = 0;
                snap.docs.forEach(d => {
                    const m = d.data();
                    if (!m.permanent) { batch.delete(d.ref); count++; }
                });
                if (count > 0) await batch.commit();
            } catch (e) { console.warn('clear thread messages', e); }
        }
        /** থ্রেড খোলার সময় ৫ দিনের বেশি পুরনো মেসেজ (watermark বাদে) স্বয়ংক্রিয়ভাবে মুছে ফেলে — স্টোরেজ বাঁচাতে */
        async function mesesuAutoCleanOldMessages(tid) {
            if (!firebaseReady) return;
            try {
                const snap = await getDocs(collection(db, 'dmThreads', tid, 'messages'));
                const batch = writeBatch(db);
                let count = 0;
                const cutoff = Date.now() - MESESU_FIVE_DAYS_MS;
                snap.docs.forEach(d => {
                    const m = d.data();
                    if (m.permanent) return; // approval watermark কখনো মুছবে না
                    const t = mesesuTsMillis(m.createdAt);
                    if (t && t < cutoff) { batch.delete(d.ref); count++; }
                });
                if (count > 0) await batch.commit();
            } catch (e) { console.warn('auto clean dm messages', e); }
        }
        /** অ্যাডমিন সাপোর্ট চ্যাটের ১ দিনের বেশি পুরনো মেসেজ মুছে ফেলে — চ্যাট লিস্টে "অ্যাডমিন সাপোর্ট" এন্ট্রি কখনো মুছবে না */
        async function mesesuAutoCleanAdminMessages() {
            if (!currentUser || !firebaseReady) return;
            try {
                const snap = await getDocs(collection(db, `chats/${currentUser.uid}/messages`));
                const batch = writeBatch(db);
                let count = 0;
                const cutoff = Date.now() - MESESU_ADMIN_ONE_DAY_MS;
                snap.docs.forEach(d => {
                    const m = d.data();
                    const t = mesesuTsMillis(m.createdAt);
                    if (t && t < cutoff) { batch.delete(d.ref); count++; }
                });
                if (count > 0) await batch.commit();
            } catch (e) { console.warn('auto clean admin messages', e); }
        }

        // Search users as you type
        (() => {
            const bind = () => {
                const input = document.getElementById('mesesuSearchInput');
                if (!input || input.dataset.bound) return;
                input.dataset.bound = '1';
                input.addEventListener('input', () => {
                    const q = input.value.trim().toLowerCase();
                    const res = document.getElementById('mesesuSearchResults');
                    const listWrap = document.getElementById('mesesuThreadList');
                    if (!q) {
                        res?.classList.add('hidden');
                        mesesuApplySubViewVisibility();
                        return;
                    }
                    listWrap?.classList.add('hidden');
                    document.getElementById('mesesuPeopleRow')?.classList.add('hidden');
                    document.getElementById('mesesuRequestsView')?.classList.add('hidden');
                    document.getElementById('mesesuRejectedView')?.classList.add('hidden');
                    res?.classList.remove('hidden');
                    const hits = (mesesuUsersCache || []).filter(u =>
                        String(u.fullName || '').toLowerCase().includes(q) ||
                        String(u.email || '').toLowerCase().includes(q)
                    ).slice(0, 30);
                    if (!hits.length) {
                        res.innerHTML = `<p class="text-center text-xs text-slate-500 py-8">কোনো ব্যবহারকারী পাওয়া যায়নি</p>`;
                        return;
                    }
                    res.innerHTML = hits.map(u => `<div class="mesesu-thread-row" onclick="mesesuOpenUser('${esc(u.id)}')">
                        <div class="w-11 h-11 rounded-full overflow-hidden shrink-0 bg-violet-900/50 flex items-center justify-center">
                            ${u.photoURL ? `<img src="${esc(u.photoURL)}" class="w-full h-full object-cover" alt="">` : `<i data-lucide="user" class="w-5 h-5 text-violet-300"></i>`}
                        </div>
                        <div class="min-w-0 flex-1">
                            <p class="text-sm font-bold text-slate-100 truncate flex items-center gap-1">${esc(u.fullName || 'ইউজার')}${mesesuHasBlue(u) ? ' ' + aeVerifiedBadgeHTML() : ''}</p>
                            <p class="text-[10px] text-slate-500">${u.isOnline ? 'অনলাইন' : 'অফলাইন'}</p>
                        </div>
                    </div>`).join('');
                    refreshIcons();
                });
            };
            if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
            else bind();
            setTimeout(bind, 800);
        })();

        window.focusChatInput = () => { if (isForcedProfileMode) return; const i = document.getElementById('chatInput'); if (i) i.focus(); };

        /* সবসময় Messenger-style সবুজ সেন্ড বাটন (Gemini আইকন সরানো) */
        const SEND_BTN_HTML = `<span class="chat-btn-send flex items-center justify-center"><i data-lucide="send" class="w-5 h-5"></i></span>`;

        function updateChatActionButton() {
            const btn = document.getElementById('chatSendBtn');
            if (!btn) return;
            btn.dataset.mode = 'send';
            btn.setAttribute('aria-label', 'পাঠান');
            btn.classList.remove('chat-gemini-mode');
            btn.classList.add('chat-send-mode');
            btn.type = 'submit';
            if (!btn.querySelector('.chat-btn-send') || btn.querySelector('.chat-btn-gemini')) {
                btn.innerHTML = SEND_BTN_HTML;
                if (typeof refreshIcons === 'function') refreshIcons();
            }
        }
        function bindChatActionToggle() {
            const btn = document.getElementById('chatSendBtn');
            if (!btn || btn.dataset.sendBound) return;
            btn.dataset.sendBound = '1';
            updateChatActionButton();
        }
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindChatActionToggle);
        else bindChatActionToggle();
        setTimeout(bindChatActionToggle, 500);

        // ========== KEYBOARD AWARE INPUT (Messenger/Instagram style) ==========
        // visualViewport দিয়ে কীবোর্ড উচ্চতা মাপা — ইনপুট কীবোর্ডের উপরে থাকে
        (() => {
            const root = document.documentElement;
            let lastKb = 0;
            function applyKeyboardOffset() {
                if (!document.body.classList.contains('chat-active') || !document.body.classList.contains('chat-thread')) {
                    root.style.setProperty('--kb-offset', '0px');
                    document.body.classList.remove('chat-kb-open');
                    lastKb = 0;
                    return;
                }
                const vv = window.visualViewport;
                if (!vv) return;
                // কীবোর্ড খোলা হলে visualViewport.height কমে যায়
                const fullH = window.innerHeight || document.documentElement.clientHeight;
                const kb = Math.max(0, Math.round(fullH - vv.height - (vv.offsetTop || 0)));
                // ছোট পার্থক্য (অ্যাড্রেস বার) উপেক্ষা
                const effective = kb > 80 ? kb : 0;
                if (effective !== lastKb) {
                    lastKb = effective;
                    root.style.setProperty('--kb-offset', effective + 'px');
                    document.body.classList.toggle('chat-kb-open', effective > 0);
                    // মেসেজ লিস্ট নিচে স্ক্রল রাখা
                    const box = document.getElementById('chatMessages');
                    if (box && effective > 0) {
                        requestAnimationFrame(() => { box.scrollTop = box.scrollHeight; });
                    }
                }
            }
            if (window.visualViewport) {
                window.visualViewport.addEventListener('resize', applyKeyboardOffset);
                window.visualViewport.addEventListener('scroll', applyKeyboardOffset);
            }
            window.addEventListener('resize', applyKeyboardOffset);
            // ইনপুট ফোকাস/ব্লার
            document.addEventListener('focusin', (e) => {
                if (e.target && e.target.id === 'chatInput') {
                    setTimeout(applyKeyboardOffset, 50);
                    setTimeout(applyKeyboardOffset, 300);
                }
            });
            document.addEventListener('focusout', (e) => {
                if (e.target && e.target.id === 'chatInput') {
                    setTimeout(() => {
                        root.style.setProperty('--kb-offset', '0px');
                        document.body.classList.remove('chat-kb-open');
                        lastKb = 0;
                    }, 80);
                }
            });
        })();

        // ========== BOTTOM NAV AUTO-HIDE ON KEYBOARD (চ্যাট স্ক্রিন বাদে বাকি সব জায়গায়) ==========
        // চ্যাট স্ক্রিনের উপরের visualViewport লজিকে হাত না দিয়ে, সাইটের অন্য সব স্ক্রিনে
        // কিবোর্ড খুললে #bottomNav-কে Instagram/Messenger স্টাইলে লুকিয়ে ফেলা হয়।
        (() => {
            let navHidden = false;
            function isChatScreen() {
                return document.body.classList.contains('chat-active') && document.body.classList.contains('chat-thread');
            }
            function updateNavKeyboardState() {
                // চ্যাট স্ক্রিনে এই লজিক কিছু করবে না — ওটা আগের মতোই চলবে
                if (isChatScreen()) {
                    if (navHidden) {
                        document.body.classList.remove('nav-kb-hidden');
                        navHidden = false;
                    }
                    return;
                }
                const vv = window.visualViewport;
                if (!vv) return;
                const fullH = window.innerHeight || document.documentElement.clientHeight;
                const kb = Math.max(0, Math.round(fullH - vv.height - (vv.offsetTop || 0)));
                // ছোট পার্থক্য (ঠিকানা বার লুকানো/দেখানো) উপেক্ষা করা হচ্ছে
                const open = kb > 80;
                if (open !== navHidden) {
                    navHidden = open;
                    document.body.classList.toggle('nav-kb-hidden', open);
                }
            }
            if (window.visualViewport) {
                window.visualViewport.addEventListener('resize', updateNavKeyboardState);
                window.visualViewport.addEventListener('scroll', updateNavKeyboardState);
            }
            window.addEventListener('resize', updateNavKeyboardState);
            document.addEventListener('focusout', () => { setTimeout(updateNavKeyboardState, 80); });
        })();

        // ========== CHAT SEND WITH OFFLINE OPTIMISTIC UI ==========
        window.handleSendChatMessage = async (e) => {
            e.preventDefault();
            if (isForcedProfileMode) return;
            if (!currentUser) return showToast('প্রথমে লগইন করুন', 'circle-x', 'text-rose-400');
            if (!firebaseReady) return showToast('Firebase কনফিগার হয়নি', 'triangle-alert', 'text-rose-400');

            const rate = checkRateLimit('chat');
            if (!rate.allowed) return showToast(`${rate.remaining} সেকেন্ড অপেক্ষা করুন`, 'clock', 'text-amber-400');

            const input = document.getElementById('chatInput');
            const text = input.value.trim();
            if (!text) {
                updateChatActionButton();
                return;
            }

            // Community DM path
            if (typeof mesesuMode !== 'undefined' && mesesuMode === 'dm') {
                if (mesesuDmPermission === 'pending' && mesesuPermissionRequester === currentUser.uid) {
                    // লোকাল স্টেট পুরনো হতে পারে — ব্লক করার আগে সার্ভার থেকে যাচাই
                    await mesesuSyncThreadState();
                    if (mesesuDmPermission === 'pending' && mesesuPermissionRequester === currentUser.uid) {
                        return showToast('উত্তর না আসা পর্যন্ত মেসেজ পাঠানো যাবে না', 'lock', 'text-amber-400');
                    }
                }
                const btn = document.getElementById('chatSendBtn');
                btn.disabled = true;
                try {
                    await mesesuSendDm(text);
                    if (mesesuDmPermission !== 'none') {
                        input.value = '';
                        updateChatActionButton();
                    }
                } catch (err) {
                    showToast('পাঠানো যায়নি: ' + (err.code || err.message), 'circle-x', 'text-rose-400');
                } finally {
                    btn.disabled = false;
                    updateChatActionButton();
                }
                return;
            }
            // Inbox mode — no direct send
            if (typeof mesesuMode !== 'undefined' && mesesuMode === 'inbox') return;

            const isOnline = navigator.onLine;
            const time = new Date().toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' });
            const tempId = 'temp-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7);

            const optimisticMsg = {
                id: tempId, sender: 'user', text, time,
                uid: currentUser.uid,
                userName: userProfile?.fullName || 'ইউজার',
                readByUser: true, pending: true, offline: !isOnline
            };
            chatMessages.push(optimisticMsg);
            renderChatMessages();
            input.value = '';
            updateChatActionButton();

            const btn = document.getElementById('chatSendBtn');
            btn.disabled = true;
            const prevMode = btn.dataset.mode;
            btn.innerHTML = '<i data-lucide="loader-circle" class="w-4 h-4 animate-spin"></i>';
            btn.classList.remove('chat-gemini-mode');
            btn.classList.add('chat-send-mode');
            refreshIcons();

            try {
                await addDoc(collection(db, `chats/${currentUser.uid}/messages`), {
                    sender: 'user', text, time,
                    uid: currentUser.uid,
                    userName: userProfile?.fullName || 'ইউজার',
                    readByUser: true,
                    createdAt: serverTimestamp(),
                    deliveredAt: isOnline ? serverTimestamp() : null,
                    offlineSent: !isOnline,
                    tempId: tempId
                });
                try { playAppSound('send'); } catch (e) {}
                setRateLimit('chat');

                if (!isOnline) {
                    showToast('অফলাইন — net ফিরলে auto যাবে', 'wifi-off', 'text-amber-400');
                } else if (!isAdminOnline) {
                    const key = `autoReply_${currentUser.uid}`;
                    const last = parseInt(lsGet(key, '0'), 10);
                    if (Date.now() - last > 3600000) {
                        try {
                            await addDoc(collection(db, `chats/${currentUser.uid}/messages`), {
                                sender: 'admin', text: 'অ্যাডমিন অফলাইনে আছেন, শীঘ্রই উত্তর দেবেন।', time,
                                uid: currentUser.uid, userName: 'অ্যাডমিন', readByUser: false, createdAt: serverTimestamp(),
                                deliveredAt: serverTimestamp()
                            });
                            lsSet(key, String(Date.now()));
                        } catch (e) { console.warn('Auto reply failed', e); }
                    }
                }
            } catch (err) {
                chatMessages = chatMessages.filter(m => m.id !== tempId);
                renderChatMessages();
                showToast('পাঠানো যায়নি: ' + (err.code || err.message), 'circle-x', 'text-rose-400');
            } finally {
                btn.disabled = false;
                updateChatActionButton();
            }
        };

        function getLocallyReadMessageIds() { const arr = lsGetJSON(`amar-chat-read-${currentUid()}`, []); return new Set(Array.isArray(arr) ? arr : []); }
        function markMessagesAsReadLocally() {
            const s = getLocallyReadMessageIds();
            adminChatMessages.filter(m => m.sender === 'admin' && !m.isDm).forEach(m => s.add(m.id));
            const arr = [...s];
            lsSetJSON(`amar-chat-read-${currentUid()}`, arr.length > CHAT_READ_MAX ? arr.slice(-CHAT_READ_MAX) : arr);
        }
        async function markMessagesAsRead() {
            if (!currentUser || !firebaseReady || isForcedProfileMode || mesesuMode !== 'admin') return;

            // Only documents from the real Admin Support collection are eligible.
            const unread = adminChatMessages.filter(m =>
                m.sender === 'admin' && !m.isDm && m.readByUser !== true
            );
            if (!unread.length) {
                markMessagesAsReadLocally();
                updateUnreadBadge();
                return;
            }

            try {
                // Firestore write batches are limited to 500 operations; use safe chunks.
                for (let i = 0; i < unread.length; i += 450) {
                    const batch = writeBatch(db);
                    unread.slice(i, i + 450).forEach(m => {
                        batch.update(doc(db, `chats/${currentUser.uid}/messages`, m.id), { readByUser: true });
                    });
                    await batch.commit();
                }

                const readIds = new Set(unread.map(m => m.id));
                adminChatMessages = adminChatMessages.map(m =>
                    readIds.has(m.id) ? { ...m, readByUser: true } : m
                );
                if (mesesuMode !== 'dm') chatMessages = adminChatMessages.slice();
                markMessagesAsReadLocally();
            } catch (e) {
                // Do not mark locally if Firestore rejected the update.
                console.warn('Admin Support read receipt failed:', e?.code || e?.message);
            }
            updateUnreadBadge();
        }
        function updateUnreadBadge() {
            const b = document.getElementById('adminUnreadBadge');
            if (!b) return;
            // Mesesu-তে থাকলে সব "দেখা হয়েছে" ধরা হয় — হোমে ফিরলে ব্যাজ ফিরবে না
            if (currentUser && currentTab === 'chat') { try { mesesuAckBadge(); } catch (e) {} }
            // ব্যাজ = কতগুলো চ্যাটে নতুন অ্যাক্টিভিটি (মেসেজ সংখ্যা নয়); ৯-এর বেশি হলে "9+"
            const n = (currentUser && currentTab !== 'chat') ? mesesuBadgeChatCount() : 0;
            if (n > 0) { b.textContent = n > 9 ? '9+' : String(n); b.classList.remove('hidden'); b.classList.add('flex'); }
            else { b.classList.add('hidden'); b.classList.remove('flex'); }
        }
        function updateAdminStatus(isOnline, lastSeen) {
            const dot = document.getElementById('adminStatusDot');
            const label = document.getElementById('adminStatusLabel');
            if (!dot || !label) return;
            /* শুধু অ্যাডমিন থ্রেডে আপডেট করুন (DM-এ আলাদা হ্যান্ডল) */
            if (typeof mesesuMode !== 'undefined' && mesesuMode === 'dm') return;
            dot.classList.remove('hidden');
            dot.style.boxShadow = '';
            if (isOnline) {
                // Messenger-style green online light on avatar corner
                dot.className = 'ae-msgr-online absolute z-20';
                label.textContent = 'অনলাইন';
                label.className = 'text-[10px] text-emerald-500 font-medium ae-msgr-online-label';
            } else {
                dot.className = 'ae-msgr-offline absolute z-20';
                if (lastSeen) {
                    const mins = Math.floor((Date.now() - lastSeen.getTime()) / 60000);
                    if (mins < 1) label.textContent = 'এইমাত্র সক্রিয় ছিলেন';
                    else if (mins < 60) label.textContent = `${mins} মিনিট আগে`;
                    else if (mins < 1440) label.textContent = `${Math.floor(mins / 60)} ঘণ্টা আগে`;
                    else label.textContent = `${Math.floor(mins / 1440)} দিন আগে`;
                } else label.textContent = 'অফলাইন';
                label.className = 'text-[10px] text-slate-400 font-medium';
            }
        }

        // ========== PROVIDER FORM ==========
        // ----- Provider media type (Image OR Video, never both) -----
        function getProviderMediaType() {
            const r = document.querySelector('#providerForm input[name="provMediaType"]:checked');
            return r && r.value === 'video' ? 'video' : 'image';
        }
        function clearProviderImage() {
            selectedProviderImage = null;
            const inp = document.getElementById('provImageInput'); if (inp) inp.value = '';
            const pv = document.getElementById('provImagePreview'); if (pv) { pv.classList.add('hidden'); pv.removeAttribute('src'); }
            const pr = document.getElementById('provImagePrompt'); if (pr) pr.classList.remove('hidden');
            const zn = document.getElementById('provImageZone'); if (zn) zn.classList.remove('has-image');
        }
        window.setProviderMediaType = (type) => {
            type = type === 'video' ? 'video' : 'image';
            const radio = document.querySelector('#providerForm input[name="provMediaType"][value="' + type + '"]');
            if (radio) radio.checked = true;
            document.getElementById('provMediaOptImage')?.classList.toggle('active', type === 'image');
            document.getElementById('provMediaOptVideo')?.classList.toggle('active', type === 'video');
            document.getElementById('provImageWrap')?.classList.toggle('hidden', type !== 'image');
            document.getElementById('provVideoWrap')?.classList.toggle('hidden', type !== 'video');
            if (type === 'image') {
                const v = document.getElementById('provVideoUrl'); if (v) v.value = '';
            } else {
                clearProviderImage();
            }
        };
        window.onProviderVideoInput = () => {
            const v = document.getElementById('provVideoUrl');
            if (v && v.value.trim()) clearProviderImage();
        };
        // Loads a direct video in a hidden <video>, resolves with its real size (or an error reason)
        function checkProviderVideoResolution(url) {
            return new Promise((resolve) => {
                const vid = document.createElement('video');
                vid.preload = 'metadata'; vid.muted = true; vid.playsInline = true;
                vid.style.cssText = 'position:fixed;left:-9999px;top:-9999px;width:1px;height:1px;opacity:0;pointer-events:none;';
                let done = false;
                const finish = (res) => {
                    if (done) return; done = true;
                    clearTimeout(timer);
                    vid.onloadedmetadata = null; vid.onerror = null;
                    try { vid.removeAttribute('src'); vid.load(); } catch (_) {}
                    vid.remove();
                    resolve(res);
                };
                const timer = setTimeout(() => finish({ ok: false }), 15000);
                vid.onloadedmetadata = () => finish({ ok: true, w: vid.videoWidth, h: vid.videoHeight });
                vid.onerror = () => finish({ ok: false });
                document.body.appendChild(vid);
                vid.src = url;
            });
        }
        window.previewProviderImage = (e) => {
            if (isForcedProfileMode) return;
            const file = e.target.files[0];
            if (!file) return;
            if (file.size > 3 * 1024 * 1024) { showToast('ছবির সাইজ ৩MB এর কম হতে হবে', 'circle-x', 'text-rose-400'); e.target.value = ''; return; }
            if (!file.type.startsWith('image/')) { showToast('শুধু ছবি ফাইল দিন', 'circle-x', 'text-rose-400'); e.target.value = ''; return; }
            selectedProviderImage = file;
            const _pvu = document.getElementById('provVideoUrl'); if (_pvu) _pvu.value = '';
            const r = new FileReader();
            r.onload = ev => {
                const pv = document.getElementById('provImagePreview');
                const pr = document.getElementById('provImagePrompt');
                const zn = document.getElementById('provImageZone');
                pv.src = ev.target.result; pv.classList.remove('hidden'); pr.classList.add('hidden'); zn.classList.add('has-image');
            };
            r.readAsDataURL(file);
        };
        window.openProviderModal = () => {
            if (isForcedProfileMode) return;
            if (!userProfile) return showToast('প্রথমে লগইন করুন', 'circle-x', 'text-rose-400');
            document.getElementById('provServiceTitle').value = '';
            document.getElementById('provProviderName').value = userProfile.fullName || '';
            document.getElementById('provDistrict').value = userProfile.district || '';
            document.getElementById('provUpazila').value = userProfile.upazila || '';
            document.getElementById('provPhone').value = userProfile.phone || '';
            document.getElementById('provWebsite').value = '';
            document.getElementById('provWhatsapp').value = '';
            document.getElementById('provFacebook').value = '';
            document.getElementById('provServiceDetails').value = '';
            document.getElementById('provDescCount').textContent = '0';
            document.getElementById('provImagePreview').classList.add('hidden');
            document.getElementById('provImagePrompt').classList.remove('hidden');
            document.getElementById('provImageZone').classList.remove('has-image');
            document.getElementById('provImageInput').value = '';
            selectedProviderImage = null;
            document.getElementById('provVideoUrl').value = '';
            setProviderMediaType('image');
            const desc = document.getElementById('provServiceDetails');
            desc.oninput = () => { document.getElementById('provDescCount').textContent = desc.value.length; };
            updateProviderCooldownUI();
            document.getElementById('providerModal').classList.remove('hidden');
            document.body.classList.add('overflow-hidden');
            refreshIcons();
        };
        window.closeProviderModal = () => {
            document.getElementById('providerModal').classList.add('hidden');
            document.getElementById('providerForm').reset();
            document.getElementById('provImagePreview').classList.add('hidden');
            document.getElementById('provImagePrompt').classList.remove('hidden');
            document.getElementById('provImageZone').classList.remove('has-image');
            selectedProviderImage = null;
            document.getElementById('provVideoUrl').value = '';
            setProviderMediaType('image');
            document.body.classList.remove('overflow-hidden');
        };
        function updateProviderCooldownUI() {
            const rate = checkRateLimit('provider');
            const textEl = document.getElementById('providerCooldownText');
            const btn = document.getElementById('providerSubmitBtn');
            if (!textEl || !btn) return;
            if (!rate.allowed) {
                textEl.classList.remove('hidden');
                textEl.querySelector('span').textContent = `পরবর্তী আবেদনের জন্য ${rate.remaining} সেকেন্ড অপেক্ষা করুন`;
                btn.disabled = true; btn.classList.add('opacity-60', 'cursor-not-allowed');
            } else {
                textEl.classList.add('hidden'); btn.disabled = false; btn.classList.remove('opacity-60', 'cursor-not-allowed');
            }
        }
        window.handleProviderSubmit = async (e) => {
            e.preventDefault();
            if (isForcedProfileMode) return;
            if (!currentUser) return showToast('প্রথমে লগইন করুন', 'circle-x', 'text-rose-400');
            if (!firebaseReady) return showToast('Firebase কনফিগার হয়নি', 'triangle-alert', 'text-rose-400');
            const rate = checkRateLimit('provider');
            if (!rate.allowed) return showToast(`${rate.remaining} সেকেন্ড অপেক্ষা করুন`, 'clock', 'text-amber-400');
            const title = document.getElementById('provServiceTitle').value.trim();
            const providerName = document.getElementById('provProviderName').value.trim();
            const district = document.getElementById('provDistrict').value.trim();
            const upazila = document.getElementById('provUpazila').value.trim();
            const phone = document.getElementById('provPhone').value.trim();
            const website = document.getElementById('provWebsite').value.trim();
            const whatsapp = document.getElementById('provWhatsapp').value.trim();
            const facebook = document.getElementById('provFacebook').value.trim();
            const details = document.getElementById('provServiceDetails').value.trim();
            if (title.length < 3) return showToast('সেবার নাম কমপক্ষে ৩ অক্ষর', 'circle-x', 'text-rose-400');
            if (providerName.length < 2) return showToast('সঠিক নাম দিন', 'circle-x', 'text-rose-400');
            if (!/^01[3-9]\d{8}$/.test(phone)) return showToast('সঠিক মোবাইল নম্বর দিন', 'circle-x', 'text-rose-400');
            if (!district) return showToast('জেলা নির্বাচন করুন', 'circle-x', 'text-rose-400');
            if (!upazila) return showToast('উপজেলা নির্বাচন করুন', 'circle-x', 'text-rose-400');
            if (details.length < 10) return showToast('বিস্তারিত কমপক্ষে ১০ অক্ষর', 'circle-x', 'text-rose-400');
            if (website && !/^https?:\/\//i.test(website)) return showToast('ওয়েবসাইট লিংক http/https দিয়ে শুরু করুন', 'circle-x', 'text-rose-400');
            if (facebook && !/^https?:\/\//i.test(facebook)) return showToast('Facebook লিংক http/https দিয়ে শুরু করুন', 'circle-x', 'text-rose-400');
            const mediaType = getProviderMediaType();
            let videoUrl = '';
            if (mediaType === 'video') {
                videoUrl = (document.getElementById('provVideoUrl').value || '').trim();
                if (!videoUrl) return showToast(t('prov.videoRequired'), 'circle-x', 'text-rose-400');
                if (!/^https?:\/\//i.test(videoUrl) || !aeParseVideo(videoUrl)) return showToast(t('prov.videoInvalid'), 'circle-x', 'text-rose-400');
            }
            const btn = document.getElementById('providerSubmitBtn');
            btn.disabled = true;
            try {
                if (mediaType === 'video' && aeParseVideo(videoUrl).type === 'direct') {
                    btn.innerHTML = '<i data-lucide="loader-circle" class="w-4 h-4 animate-spin"></i> ' + t('prov.videoChecking'); refreshIcons();
                    const chk = await checkProviderVideoResolution(videoUrl);
                    if (!chk.ok || !chk.w || !chk.h) return showToast(t('prov.videoMeta'), 'circle-x', 'text-rose-400');
                    if (chk.w !== 1920 || chk.h !== 1080) return showToast(t('prov.videoRes'), 'circle-x', 'text-rose-400');
                }
                let imageUrl = '';
                if (mediaType === 'image' && selectedProviderImage) {
                    btn.innerHTML = '<i data-lucide="loader-circle" class="w-4 h-4 animate-spin"></i> ছবি আপলোড...'; refreshIcons();
                    imageUrl = await uploadToCloudinary(selectedProviderImage);
                }
                const allowed = await rgGuardOrBlock('provider');
                if (!allowed) return;
                btn.innerHTML = '<i data-lucide="loader-circle" class="w-4 h-4 animate-spin"></i> পাঠানো হচ্ছে...'; refreshIcons();
                const provRef = doc(collection(db, 'providerApplications'));
                const provBatch = writeBatch(db);
                provBatch.set(provRef, {
                    title, providerName, district, upazila, location: `${upazila}, ${district}`,
                    phone, website: website || '', whatsapp: whatsapp || '', facebook: facebook || '',
                    details, description: details,
                    mediaType, image: imageUrl, imageUrl: imageUrl, videoUrl: videoUrl,
                    applicantName: providerName, applicantEmail: userProfile?.email || '', applicantUid: currentUser.uid,
                    status: 'pending', createdAt: serverTimestamp()
                });
                rgApplyToBatch(provBatch, currentUser.uid, 'provider');
                await provBatch.commit();
                setRateLimit('provider');
                showToast('আবেদন জমা হয়েছে! অ্যাডমিন অনুমোদনের অপেক্ষায়।', 'circle-check', 'text-violet-400');
                closeProviderModal();
            } catch (err) {
                showToast('জমা ব্যর্থ: ' + (err.code || err.message), 'circle-x', 'text-rose-400');
            } finally {
                btn.disabled = false;
                btn.innerHTML = '<i data-lucide="send" class="w-4 h-4"></i> আবেদন জমা দিন';
                refreshIcons();
            }
        };

        // ========== FEEDBACK ==========
        window.openFeedbackModal = () => {
            if (isForcedProfileMode) return;
            if (!currentUser) return showToast('প্রথমে লগইন করুন', 'circle-x', 'text-rose-400');
            document.getElementById('feedbackForm').reset();
            updateFeedbackCooldownUI();
            document.getElementById('feedbackModal').classList.remove('hidden');
            document.getElementById('feedbackModal').classList.add('flex');
            document.body.classList.add('overflow-hidden');
            refreshIcons();
        };
        window.closeFeedbackModal = () => {
            document.getElementById('feedbackModal').classList.add('hidden');
            document.getElementById('feedbackModal').classList.remove('flex');
            document.getElementById('feedbackForm').reset();
            document.body.classList.remove('overflow-hidden');
        };
        function updateFeedbackCooldownUI() {
            const rate = checkRateLimit('feedback');
            const t = document.getElementById('feedbackCooldownText');
            const b = document.getElementById('feedbackSubmitBtn');
            if (!t || !b) return;
            if (!rate.allowed) { t.classList.remove('hidden'); t.querySelector('span').textContent = `${rate.remaining} সেকেন্ড অপেক্ষা করুন`; b.disabled = true; b.classList.add('opacity-60'); }
            else { t.classList.add('hidden'); b.disabled = false; b.classList.remove('opacity-60'); }
        }
        window.handleFeedbackSubmit = async (e) => {
            e.preventDefault();
            if (isForcedProfileMode) return;
            if (!currentUser) return showToast('প্রথমে লগইন করুন', 'circle-x', 'text-rose-400');
            if (!firebaseReady) return showToast('Firebase কনফিগার হয়নি', 'triangle-alert', 'text-rose-400');
            const rate = checkRateLimit('feedback');
            if (!rate.allowed) return showToast(`${rate.remaining} সেকেন্ড অপেক্ষা করুন`, 'clock', 'text-amber-400');
            const type = document.getElementById('feedbackType').value;
            const subject = document.getElementById('feedbackSubject').value.trim();
            const message = document.getElementById('feedbackMessage').value.trim();
            const btn = document.getElementById('feedbackSubmitBtn');
            btn.disabled = true; btn.innerHTML = '<i data-lucide="loader-circle" class="w-4 h-4 animate-spin"></i> পাঠানো হচ্ছে...'; refreshIcons();
            try {
                await addDoc(collection(db, 'feedback'), {
                    type, subject, message, uid: currentUser.uid, name: userProfile?.fullName || '',
                    email: userProfile?.email || '', phone: userProfile?.phone || '', status: 'pending', createdAt: serverTimestamp()
                });
                setRateLimit('feedback');
                showToast('পাঠানো হয়েছে! ধন্যবাদ।', 'check-circle', 'text-violet-400');
                closeFeedbackModal();
            } catch (err) { showToast('ব্যর্থ: ' + (err.code || err.message), 'circle-x', 'text-rose-400'); }
            finally { btn.disabled = false; btn.innerHTML = '<i data-lucide="send" class="w-4 h-4"></i> পাঠান'; refreshIcons(); }
        };

        // ========== RESULT MODAL ==========
        const RESULT_URL = 'https://result.bteb.gov.bd/result-search';
        let resultLoaderTimer = null;
        window.openResultModal = () => {
            if (isForcedProfileMode) return;
            const m = document.getElementById('resultModal');
            const f = document.getElementById('resultFrame');
            const loader = document.getElementById('resultLoader');
            loader.classList.remove('hidden');
            if (!f.getAttribute('src')) {
                f.onload = () => { loader.classList.add('hidden'); clearTimeout(resultLoaderTimer); };
                f.src = RESULT_URL;
            } else { loader.classList.add('hidden'); }
            clearTimeout(resultLoaderTimer);
            resultLoaderTimer = setTimeout(() => loader.classList.add('hidden'), 12000);
            m.classList.remove('hidden'); m.classList.add('flex');
            document.body.classList.add('overflow-hidden');
            refreshIcons();
        };
        window.closeResultModal = () => {
            const m = document.getElementById('resultModal');
            m.classList.add('hidden'); m.classList.remove('flex');
            document.body.classList.remove('overflow-hidden');
        };
        window.downloadResultPdf = () => {
            // Cross-site page: browser cannot read its content, so open it and guide the user to Save as PDF
            window.open(RESULT_URL, '_blank', 'noopener');
            showToast('রেজাল্ট দেখার পর ব্রাউজার মেনু থেকে Print → Save as PDF চাপুন', 'file-down', 'text-violet-400');
        };
        document.getElementById('resultModal')?.addEventListener('click', (e) => { if (e.target.id === 'resultModal') closeResultModal(); });

        // ========== ABOUT/TERMS ==========
        window.openAboutModal = () => { if (isForcedProfileMode) return; document.getElementById('aboutModal').classList.remove('hidden'); document.getElementById('aboutModal').classList.add('flex'); document.body.classList.add('overflow-hidden'); refreshIcons(); };
        window.closeAboutModal = () => { document.getElementById('aboutModal').classList.add('hidden'); document.getElementById('aboutModal').classList.remove('flex'); document.body.classList.remove('overflow-hidden'); };
        window.openTermsModal = () => { if (isForcedProfileMode) return; document.getElementById('termsModal').classList.remove('hidden'); document.getElementById('termsModal').classList.add('flex'); document.body.classList.add('overflow-hidden'); refreshIcons(); };
        window.closeTermsModal = () => { document.getElementById('termsModal').classList.add('hidden'); document.getElementById('termsModal').classList.remove('flex'); document.body.classList.remove('overflow-hidden'); };
        
        window.openPremiumActionModal = () => {
            if (!isPremiumSystemLive()) return showToast('প্রিমিয়াম সাবস্ক্রিপশন বর্তমানে উপলব্ধ নয়', 'crown', 'text-slate-400');
            if (isForcedProfileMode) return;
            if (!currentUser) { showAuthScreen(); switchAuthTab('login'); return; }
            // আগে এখানে মোডাল (পপ-আপ) খুলতো, এখন একটি পূর্ণ পেজে (tab) নিয়ে যাওয়া হচ্ছে
            // যাতে নিচের নেভিগেশন বার সবসময় দেখা যায়।
            switchTab('create');
        };
        window.closePremiumActionModal = () => {
            // মোডাল আর ব্যবহার হয় না, তাই এটি এখন শুধু হোম পেজে ফিরিয়ে নেয়
            // (ভুলক্রমে কোথাও এখনো কল হলে অ্যাপ যেন ভেঙে না পড়ে, তার জন্য রাখা হলো)।
            const m = document.getElementById('premiumActionModal');
            if (m) { m.classList.add('hidden'); m.classList.remove('flex'); }
            document.body.classList.remove('overflow-hidden');
        };

        // ========== ক্রিয়েট পেজের "i" তথ্য-মোডাল (প্রতিটি অপশনের বাংলা/ইংরেজি বর্ণনা) ==========
        const AE_CREATE_INFO = {
            service: { icon: 'briefcase', theme: 'violet', badge: 'free',
                bn: { title: 'সেবা যুক্ত করুন', body: [
                    'আপনার নিজের কোনো সেবা, ব্যবসা বা পেশাগত কার্যক্রম অথবা আপনার পরিচিত এলাকার যেকোনো সেবাদাতার তথ্য এখানে যুক্ত করতে পারবেন। এর মাধ্যমে এলাকার বিভিন্ন সেবা ও সেবাদাতার তথ্য এক জায়গায় সংরক্ষিত হবে, যা স্থানীয় মানুষের প্রয়োজনীয় সেবা খুঁজে পেতে সাহায্য করবে।'] },
                en: { title: 'Add a Service', body: [
                    'Add your own services, businesses, or professional activities, as well as information about other service providers in your area. Help build a useful local service directory where people can easily discover the services they need.'] } },
            blood: { icon: 'droplet', theme: 'rose', badge: 'free',
                bn: { title: 'রক্তদাতা হিসেবে যোগ দিন', body: [
                    'আপনি স্বেচ্ছায় রক্তদান করতে আগ্রহী হলে এখানে রক্তদাতা হিসেবে নিবন্ধন করতে পারবেন। এছাড়া আপনার পরিচিত কোনো স্বেচ্ছাসেবী রক্তদাতার তথ্যও তার সম্মতিতে জমা দিতে পারবেন। যাচাই শেষে তথ্য রক্তদাতা তালিকায় যুক্ত হবে, যাতে জরুরি প্রয়োজনে মানুষ সহজে রক্তদাতা খুঁজে পেতে পারে।'] },
                en: { title: 'Join as a Blood Donor', body: [
                    'Register yourself as a voluntary blood donor or submit information about another willing donor with their consent. After verification, the information will be added to the blood donor directory to help people find donors during emergencies.'] } },
            emergency: { icon: 'phone-call', theme: 'violet', badge: 'free',
                bn: { title: 'জরুরি তথ্য যুক্ত করুন', body: [
                    'আপনার এলাকার হাসপাতাল, অ্যাম্বুলেন্স, ফায়ার সার্ভিস, পুলিশ, জরুরি হেল্পলাইনসহ যেকোনো প্রয়োজনীয় জরুরি যোগাযোগের তথ্য এখানে জমা দিতে পারবেন। আপনার দেওয়া তথ্য যাচাই করে জরুরি তথ্য বিভাগে যুক্ত করা হবে, যাতে বিপদের সময় মানুষ দ্রুত প্রয়োজনীয় যোগাযোগ নম্বর খুঁজে পায়।'] },
                en: { title: 'Add Emergency Information', body: [
                    'Submit important emergency contact information for your area, including hospitals, ambulance services, fire services, police, and emergency helplines. Verified information will be added to the emergency directory to help people quickly find the contacts they need.'] } },
            train: { icon: 'train-front', theme: 'sky', badge: 'free',
                bn: { title: 'ট্রেনের সময়সূচি জমা দিন', body: [
                    'আপনার জানা ট্রেনের সময়সূচি, রুট, স্টেশন, যাত্রার সময় বা নতুন কোনো তথ্য এখানে জমা দিতে পারবেন। এর মাধ্যমে ওয়েবসাইটের ট্রেন সংক্রান্ত তথ্য নিয়মিত সমৃদ্ধ করতে এবং যাত্রীদের প্রয়োজনীয় তথ্য পেতে সাহায্য করতে পারবেন।'] },
                en: { title: 'Submit Train Schedule', body: [
                    "Contribute train schedules, routes, station details, departure times, or updated railway information. Help improve the website's railway information directory and make it easier for passengers to access useful travel information."] } },
            launch: { icon: 'ship', theme: 'teal', badge: 'free',
                bn: { title: 'লঞ্চের সময়সূচি জমা দিন', body: [
                    'আপনার জানা লঞ্চের সময়সূচি, যাত্রার রুট, ঘাটের নাম, ছাড়ার সময় এবং অন্যান্য প্রয়োজনীয় তথ্য এখানে জমা দিতে পারবেন। আপনার সহযোগিতায় এলাকার নৌযান চলাচলের তথ্য আরও সমৃদ্ধ হবে এবং যাত্রীরা প্রয়োজনীয় তথ্য সহজে জানতে পারবেন।'] },
                en: { title: 'Submit Launch Schedule', body: [
                    'Contribute launch schedules, travel routes, terminal names, departure times, and other relevant information. Help improve local water transport information and make travel details easier for everyone to access.'] } },
            news: { icon: 'newspaper', theme: 'amber', badge: 'free',
                bn: { title: 'সংবাদ পাঠান', body: [
                    'আপনার এলাকার গুরুত্বপূর্ণ ঘটনা, স্থানীয় সংবাদ, সামাজিক কার্যক্রম, উন্নয়নমূলক কাজ বা জনসাধারণের জন্য প্রয়োজনীয় যেকোনো তথ্য আমাদের জানাতে পারবেন। আপনার পাঠানো সংবাদ যাচাই করে ওয়েবসাইটে প্রকাশ করা হতে পারে। এর মাধ্যমে এলাকার খবর ও গুরুত্বপূর্ণ ঘটনাগুলো সবার কাছে পৌঁছে দিতে পারবেন।'] },
                en: { title: 'Send News', body: [
                    "Share important local events, community news, social activities, development initiatives, or other useful information. Your submitted news may be published after verification, helping keep everyone informed about what's happening in their area."] } },
            notice: { icon: 'bell', theme: 'rose', badge: 'free',
                bn: { title: 'বিজ্ঞপ্তি পাঠান', body: [
                    'আপনার এলাকার গুরুত্বপূর্ণ ঘোষণা, জরুরি সতর্কবার্তা, আবহাওয়া সংক্রান্ত সতর্কতা, জনসচেতনতামূলক বার্তা বা প্রয়োজনীয় বিজ্ঞপ্তি এখানে জমা দিতে পারবেন। যাচাই শেষে অ্যাডমিন বিজ্ঞপ্তিটি প্রকাশ করবেন, যাতে এলাকার মানুষ সময়মতো গুরুত্বপূর্ণ তথ্য জানতে পারে।'] },
                en: { title: 'Send Notice', body: [
                    'Submit important local announcements, emergency alerts, weather warnings, public awareness messages, or other essential notices. After verification, the admin may publish the notice to keep local residents informed about important updates.'] } },
            ad: { icon: 'megaphone', theme: 'premium', badge: 'premium',
                bn: { title: 'বিজ্ঞাপন প্রচার করুন', body: [
                    'আপনার ব্যবসা, পণ্য, প্রতিষ্ঠান, সেবা বা যেকোনো প্রচারণামূলক বিজ্ঞাপন আমার এলাকা ওয়েবসাইটের মাধ্যমে স্থানীয় মানুষের কাছে পৌঁছে দিন। বিজ্ঞাপন প্রচারের মাধ্যমে আপনার ব্যবসা বা সেবার পরিচিতি বাড়াতে এবং সম্ভাব্য গ্রাহকদের কাছে পৌঁছাতে পারবেন।'],
                    sections: [
                        { icon: 'circle-help', title: 'কেন এই সুবিধাটি প্রিমিয়াম রাখা হয়েছে?', paras: [
                            'আমার এলাকা একটি সম্পূর্ণ ব্যক্তিগত উদ্যোগে তৈরি ও পরিচালিত ওয়েবসাইট। একজন শিক্ষার্থী হিসেবে নিজের প্রচেষ্টায় এবং কোনো সংশ্লিষ্ট প্রতিষ্ঠান বা সংস্থার আর্থিক সহযোগিতা ছাড়াই আমি এই প্ল্যাটফর্মটি তৈরি করেছি।',
                            'ওয়েবসাইটটি সবার জন্য উন্মুক্ত রাখতে ডোমেইন, হোস্টিং এবং অন্যান্য প্রযুক্তিগত সুবিধা যতটা সম্ভব বিনামূল্যে ব্যবহার করার চেষ্টা করছি। তবে ওয়েবসাইট পরিচালনার পাশাপাশি Firebase-এর মতো সার্ভিসে ডেটাবেজ সংরক্ষণ, তথ্য পড়া-লেখা (Database Reads & Writes), ডেটা ট্রান্সফার এবং অন্যান্য প্রযুক্তিগত কার্যক্রমের জন্য ভবিষ্যতে খরচ হতে পারে।',
                            'এই খরচগুলো সামাল দেওয়া, ওয়েবসাইটের রক্ষণাবেক্ষণ, উন্নয়ন এবং নতুন নতুন সুবিধা যুক্ত করার উদ্দেশ্যেই বিজ্ঞাপন প্রচারের জন্য Premium ব্যবস্থা রাখা হয়েছে।'] },
                        { icon: 'sparkles', tone: 'good', title: 'আপনার জন্য সুখবর!', paras: [
                            'প্রিমিয়াম বিজ্ঞাপন সুবিধা রাখা হলেও ওয়েবসাইটের সাধারণ ব্যবহারকারীদের জন্য কোনো বাধ্যতামূলক Premium Subscription নেই। আপনি কোনো প্রিমিয়াম সাবস্ক্রিপশন না কিনেই ওয়েবসাইটের সকল সাধারণ সেবা বিনামূল্যে উপভোগ করতে পারবেন।',
                            'আপনার সহযোগিতা ও অংশগ্রহণই আমার এলাকা ওয়েবসাইটকে আরও উন্নত করতে সাহায্য করবে।'] }
                    ] },
                en: { title: 'Promote Your Ad', body: [
                    'Promote your business, products, organization, services, or promotional campaigns through the Amar Elaka platform. Reach local audiences, increase your visibility, and connect with potential customers.'],
                    sections: [
                        { icon: 'circle-help', title: 'Why Is This Feature Premium?', paras: [
                            'Amar Elaka is an independently developed and managed platform, created through my own initiative as a student, without financial support from any related institution or organization.',
                            'My goal is to keep the platform accessible to everyone by using free domain, hosting, and other available technology services wherever possible. However, maintaining a website involves ongoing technical expenses, including Firebase database storage, database reads and writes, data transfer, maintenance, and other operational costs.',
                            'The Premium advertising feature has been introduced to help cover these expenses, support continuous website maintenance, and fund future improvements and new features.'] },
                        { icon: 'sparkles', tone: 'good', title: 'Good News for Everyone!', paras: [
                            'Although advertising is a Premium feature, there is no mandatory Premium Subscription for regular users. You can continue enjoying all the regular services of the Amar Elaka website completely free of charge without purchasing any Premium Subscription.',
                            'Your support and participation will help us make Amar Elaka better for everyone.'] }
                    ] }
            }
        };

        function aeCiEl(tag, cls, text) {
            const el = document.createElement(tag);
            if (cls) el.className = cls;
            if (text != null) el.textContent = text;
            return el;
        }
        function aeCiIcon(name) { const i = document.createElement('i'); i.setAttribute('data-lucide', name); return i; }

        window.openAeCreateInfo = (key) => {
            const data = AE_CREATE_INFO[key];
            const modal = document.getElementById('aeCreateInfoModal');
            if (!data || !modal) return;
            const en = currentLang === 'en';
            const t = en ? data.en : data.bn;

            document.getElementById('aeCiSheet').setAttribute('data-theme', data.theme);
            const ico = document.getElementById('aeCiIco');
            ico.textContent = '';
            ico.appendChild(aeCiIcon(data.icon));
            document.getElementById('aeCiEyebrow').textContent = en ? 'About this option' : 'এই অপশন সম্পর্কে';
            document.getElementById('aeCiTitle').textContent = t.title;
            const badge = document.getElementById('aeCiBadge');
            const isPremium = data.badge === 'premium';
            badge.className = 'ae-badge ' + (isPremium ? 'ae-badge-premium' : 'ae-badge-free');
            badge.textContent = isPremium ? (en ? 'Premium' : 'প্রিমিয়াম') : (en ? 'Free' : 'ফ্রি');
            document.getElementById('aeCiOk').textContent = en ? 'Got it' : 'বুঝেছি';

            const body = document.getElementById('aeCiBody');
            body.textContent = '';
            t.body.forEach(p => body.appendChild(aeCiEl('p', 'ae-ci-p', p)));
            (t.sections || []).forEach(sec => {
                const box = aeCiEl('div', 'ae-ci-sec' + (sec.tone === 'good' ? ' ae-ci-sec-good' : ''));
                const head = aeCiEl('div', 'ae-ci-sec-head');
                const hi = aeCiEl('span', 'ae-ci-sec-ico');
                hi.appendChild(aeCiIcon(sec.icon));
                head.appendChild(hi);
                head.appendChild(aeCiEl('h4', null, sec.title));
                box.appendChild(head);
                sec.paras.forEach(p => box.appendChild(aeCiEl('p', 'ae-ci-p', p)));
                body.appendChild(box);
            });
            body.scrollTop = 0;

            modal.classList.remove('hidden');
            modal.classList.add('flex');
            document.body.classList.add('overflow-hidden');
            if (typeof refreshIcons === 'function') refreshIcons();
        };
        window.closeAeCreateInfoModal = () => {
            const modal = document.getElementById('aeCreateInfoModal');
            if (!modal) return;
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            document.body.classList.remove('overflow-hidden');
        };
        document.getElementById('aeCreateInfoModal')?.addEventListener('click', (e) => {
            if (e.target && e.target.id === 'aeCreateInfoModal') window.closeAeCreateInfoModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key !== 'Escape') return;
            const modal = document.getElementById('aeCreateInfoModal');
            if (modal && !modal.classList.contains('hidden')) window.closeAeCreateInfoModal();
        });

        ['feedbackModal', 'aboutModal', 'termsModal', 'providerModal', 'categoryModal', 'userEmergencyRequestModal', 'userBloodRequestModal', 'premiumActionModal', 'contactModal', 'ratingModal'].forEach(id => {
            document.getElementById(id)?.addEventListener('click', (e) => {
                if (e.target.id === id) {
                    if (id === 'feedbackModal') closeFeedbackModal();
                    else if (id === 'aboutModal') closeAboutModal();
                    else if (id === 'termsModal') closeTermsModal();
                    else if (id === 'providerModal') closeProviderModal();
                    else if (id === 'categoryModal') closeCategoryModal();
                    else if (id === 'userEmergencyRequestModal') closeUserEmergencyRequestModal();
                    else if (id === 'userBloodRequestModal') closeUserBloodRequestModal();
                    else if (id === 'premiumActionModal') closePremiumActionModal();
                    else if (id === 'contactModal') closeContactModal();
                    else if (id === 'ratingModal') closeRatingModal();
                }
            });
        });
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                closeNoticeModal(); closeFeedbackModal(); closeAboutModal(); closeTermsModal(); closeResultModal();
                closeProviderModal(); closeCategoryModal(); closeEditProfileModal();
                closeSidebar(); closeNotifPanel(); closeServiceDetailModal();
                closeUserEmergencyRequestModal();
                closeUserBloodRequestModal();
                closeUserTrainRequestModal(); closeUserLaunchRequestModal(); closeUserNewsRequestModal(); closeUserNoticeRequestModal();
                closePremiumActionModal();
                closePromotionFormModal();
                closeContactModal();
                closeRatingModal();
                closeChangePasswordModal();
                closeChatInfoModal();
            }
        });

        // ========== CATEGORY MODAL ==========
        window.openCategoryModal = () => {
            if (isForcedProfileMode) return;
            const searchInput = document.getElementById('modalCategorySearch');
            if (searchInput) searchInput.value = '';
            document.getElementById('categoryModal').classList.remove('hidden');
            renderModalCategories(categories);
            document.body.classList.add('overflow-hidden');
            refreshIcons();
        };
        window.closeCategoryModal = () => { document.getElementById('categoryModal').classList.add('hidden'); document.body.classList.remove('overflow-hidden'); };
        function renderModalCategories(list) {
            if (isForcedProfileMode) return;
            const c = document.getElementById('modalCategoriesList');
            if (!c) return;
            if (!list.length) { c.innerHTML = '<div class="col-span-full text-center py-8 text-slate-400 text-xs">কোনো ক্যাটাগরি নেই।</div>'; refreshIcons(); return; }
            c.innerHTML = list.map(cat => {
                const icon = faToLucide(cat.icon);
                return `<button onclick="selectCategoryFromModal('${esc(cat.id)}')" class="p-3 rounded-2xl border text-left transition flex items-center gap-2.5 ${activeCategory === cat.id ? 'is-active bg-violet-950/80 border-violet-500 text-violet-300 font-bold shadow-lg shadow-violet-600/20' : 'is-inactive bg-[#0b0714] border-violet-900/40 text-slate-200 hover:border-violet-600/60 font-medium'}">
                    <div class="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${activeCategory === cat.id ? 'bg-gradient-to-br from-violet-600 to-violet-600 text-white' : 'bg-violet-950/60 text-violet-400'}"><i data-lucide="${esc(icon)}" class="w-3.5 h-3.5"></i></div>
                    <span class="text-xs truncate">${esc(cat.name)}</span>
                </button>`;
            }).join('');
            refreshIcons();
        }
        window.filterModalCategories = () => {
            if (isForcedProfileMode) return;
            const q = document.getElementById('modalCategorySearch').value.toLowerCase().trim();
            renderModalCategories(categories.filter(c => (c.name || '').toLowerCase().includes(q)));
        };
        window.selectCategoryFromModal = (id) => { if (isForcedProfileMode) return; filterCategory(id); closeCategoryModal(); };

        // ========== REALTIME LISTENERS ==========
        function attachRealtimeListeners() {
            if (!firebaseReady) return;
            if (currentUser) attachAppSettingsListener();
            if (unsubPromotions) unsubPromotions();
            unsubPromotions = onSnapshot(query(collection(db, 'promotions'), where('status', '==', 'approved')), snap => {
                promotionsCache = snap.docs.map(d => ({ id: d.id, ...d.data() }));
                lastActivePromoCount = getActivePromotions().length;
                if (typeof renderServices === 'function' && servicesFirstLoadDone) renderServices(true);
            }, err => console.warn('promotions listener:', err.code || err.message));

            if (unsubCategories) unsubCategories();
            unsubCategories = onSnapshot(collection(db, 'categories'), snap => {
                const adminCats = snap.docs.map(d => ({ id: d.id, ...d.data() }));
                categories = [{ id: 'all', name: 'সকল সেবা', icon: 'fa-border-all' }, ...adminCats];
                renderCategoryChips();
                // Category in-app notification disabled (too noisy for users)
                // if (currentUser) {
                //     trackCollectionUpdates('categories', categories, (item) => {
                //         addNotification({ id: `cat-${item.id}`, type: 'category', title: 'নতুন ক্যাটাগরি যোগ হয়েছে', body: item.name || 'নতুন ক্যাটাগরি', icon: 'layers' });
                //     });
                // }
            }, err => console.warn('categories listener:', err.code || err.message));

            if (unsubEmergency) unsubEmergency();
            unsubEmergency = onSnapshot(collection(db, 'emergency'), snap => {
                emergencyList = snap.docs.map(d => ({ id: d.id, ...d.data() }));
                renderEmergency();
                // Emergency number in-app notification disabled (too noisy for users)
                // if (currentUser) {
                //     trackCollectionUpdates('emergency', emergencyList, (item) => {
                //         addNotification({ id: `emg-${item.id}`, type: 'emergency', title: 'নতুন জরুরি নম্বর', body: `${item.title || ''} — ${item.number || ''}`, icon: 'phone-call' });
                //     });
                // }
            }, err => console.warn('emergency listener:', err.code || err.message));

            if (unsubBlood) unsubBlood();
            unsubBlood = onSnapshot(collection(db, 'bloodDonors'), snap => {
                bloodDonors = snap.docs.map(d => ({ id: d.id, ...d.data() }));
                filterBloodDonors();
            }, err => console.warn('blood listener:', err.code || err.message));

            if (unsubNotices) unsubNotices();
            unsubNotices = onSnapshot(collection(db, 'notices'), snap => {
                notices = snap.docs.map(d => ({ id: d.id, ...d.data() }));
                renderNotices();
                if (currentUser) {
                    trackCollectionUpdates('notices', notices, (item) => {
                        addNotification({ id: `ntc-${item.id}`, type: 'notice', title: 'নতুন নোটিশ প্রকাশিত', body: item.title || item.heading || 'নতুন ঘোষণা', icon: 'megaphone', clickAction: `notice:${item.id}` });
                    });
                }
            }, err => console.warn('notices listener:', err.code || err.message));

            // অ্যাডমিন-অনুমোদিত কমিউনিটি খবর (status == 'approved') — খবর ট্যাবের উপরে দেখানো হয়, ক্লিকে ওয়েবসাইটের ভেতরের মোডালে খোলে
            if (unsubCommunityNews) unsubCommunityNews();
            unsubCommunityNews = onSnapshot(query(collection(db, 'newsSubmissions'), where('status', '==', 'approved')), snap => {
                const list = snap.docs.map(d => ({ id: d.id, ...d.data() }));
                const ms = (x) => (x.createdAt && x.createdAt.toMillis) ? x.createdAt.toMillis() : ((x.createdAt && x.createdAt.seconds) ? x.createdAt.seconds * 1000 : 0);
                list.sort((a, b) => ms(b) - ms(a));
                list.forEach(x => { x._ms = ms(x); });
                if (typeof window.aeSetCommunityNews === 'function') window.aeSetCommunityNews(list);
            }, err => console.warn('community news listener:', err.code || err.message));

            // অ্যাডমিনের যোগ করা লঞ্চ ও ট্রেনের সময়সূচী (সবার জন্য পড়া যায়)
            if (unsubLaunchAdmin) unsubLaunchAdmin();
            unsubLaunchAdmin = onSnapshot(collection(db, 'launchSchedules'), snap => {
                if (typeof window.aeSetLaunchAdmin === 'function') window.aeSetLaunchAdmin(snap.docs.map(d => ({ id: d.id, ...d.data() })));
            }, err => console.warn('launch schedules listener:', err.code || err.message));
            if (unsubTrainAdmin) unsubTrainAdmin();
            unsubTrainAdmin = onSnapshot(collection(db, 'trainSchedules'), snap => {
                if (typeof window.aeSetTrainAdmin === 'function') window.aeSetTrainAdmin(snap.docs.map(d => ({ id: d.id, ...d.data() })));
            }, err => console.warn('train schedules listener:', err.code || err.message));

            if (unsubscribeAdminStatus) unsubscribeAdminStatus();
            unsubscribeAdminStatus = onSnapshot(doc(db, 'adminStatus', 'current'), (snap) => {
                if (snap.exists()) {
                    const data = snap.data();
                    const lastSeen = data.lastSeen?.toDate?.() || null;
                    isAdminOnline = data.online === true && lastSeen && (Date.now() - lastSeen.getTime() < 5 * 60 * 1000);
                    mesesuAdminLastSeenMs = lastSeen ? lastSeen.getTime() : 0;
                    updateAdminStatus(isAdminOnline, lastSeen);
                    try { if (currentTab === 'chat' && mesesuMode === 'admin') renderChatMessages({ keepScroll: true }); } catch (e) {}
                } else { isAdminOnline = false; updateAdminStatus(false, null); }
            }, (err) => { isAdminOnline = false; updateAdminStatus(false, null); });
        }


        // ========== CHANGE PASSWORD ==========
        window.openChangePasswordModal = () => {
            if (!currentUser) return showToast('প্রথমে লগইন করুন', 'circle-x', 'text-rose-400');
            document.getElementById('changePasswordForm').reset();
            const m = document.getElementById('changePasswordModal');
            m.classList.remove('hidden'); m.classList.add('flex');
            document.body.classList.add('overflow-hidden');
            refreshIcons();
        };
        window.closeChangePasswordModal = () => {
            const m = document.getElementById('changePasswordModal');
            m.classList.add('hidden'); m.classList.remove('flex');
            document.body.classList.remove('overflow-hidden');
        };
        window.handleChangePassword = async (e) => {
            e.preventDefault();
            if (!currentUser || !firebaseReady) return showToast('লগইন নেই', 'circle-x', 'text-rose-400');
            const oldPass = document.getElementById('oldPassword').value;
            const newPass = document.getElementById('newPassword').value;
            const confirmPass = document.getElementById('confirmNewPassword').value;
            if (newPass.length < 6) return showToast('নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে', 'circle-x', 'text-rose-400');
            if (newPass !== confirmPass) return showToast('নতুন পাসওয়ার্ড মিলছে না', 'circle-x', 'text-rose-400');
            const btn = document.getElementById('changePasswordBtn');
            btn.disabled = true;
            btn.innerHTML = '<i data-lucide="loader-circle" class="w-4 h-4 animate-spin"></i> অপেক্ষা করুন...';
            refreshIcons();
            try {
                const cred = EmailAuthProvider.credential(currentUser.email, oldPass);
                await reauthenticateWithCredential(currentUser, cred);
                await updatePassword(currentUser, newPass);
                closeChangePasswordModal();
                showToast('পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে!', 'circle-check', 'text-violet-400');
            } catch (err) {
                console.error(err);
                let msg = 'পাসওয়ার্ড পরিবর্তন ব্যর্থ';
                if (err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') msg = 'পুরনো পাসওয়ার্ড ভুল';
                else if (err.code === 'auth/too-many-requests') msg = 'অনেকবার চেষ্টা করেছেন, কিছুক্ষণ পর চেষ্টা করুন';
                else if (err.code === 'auth/requires-recent-login') msg = 'আবার লগইন করে চেষ্টা করুন';
                showToast(msg, 'circle-x', 'text-rose-400');
            } finally {
                btn.disabled = false;
                btn.innerHTML = '<i data-lucide="check" class="w-4 h-4"></i> পাসওয়ার্ড পরিবর্তন করুন';
                refreshIcons();
            }
        };

        // ========== CHAT INFO MODAL ==========
        window.openChatInfoModal = () => {
            // Directly open Website Feedback (no intermediate options modal)
            if (typeof openFeedbackModal === 'function') openFeedbackModal();
            else {
                const m = document.getElementById('chatInfoModal');
                if (m) { m.classList.remove('hidden'); m.classList.add('flex'); document.body.classList.add('overflow-hidden'); }
                if (typeof refreshIcons === 'function') refreshIcons();
            }
        };
        window.closeChatInfoModal = () => {
            const m = document.getElementById('chatInfoModal');
            m.classList.add('hidden'); m.classList.remove('flex');
            document.body.classList.remove('overflow-hidden');
        };



        // ========== DOWNLOAD APP SYSTEM (App Store style + real streamed progress) ==========
        let mainAppDownloadLink = '';
        const AE_APK_PATH = '/downloads/amar-elaka.apk';   // একই ডোমেইনে APK
        const AE_APK_NAME = 'Amar-Elaka.apk';
        const AE_APK_FALLBACK_BYTES = 50 * 1024 * 1024;     // Content-Length না পেলে
        const AE_APP_VERSION = '2.1.6';
        const AE_APK_SIZE_LABEL = '~50 MB';                 // ডাউনলোড পেজে সবসময় এই আনুমানিক সাইজ দেখাবে
        let aeApkBusy = false, aeApkTotal = 0, aeApkSizeKnown = false;
        const aeL = (bn, en) => (typeof currentLang !== 'undefined' && currentLang === 'en') ? en : bn;
        const aeMB = b => (b / 1048576).toFixed(1) + ' MB';
        const aeApkUrl = () => {
            const u = mainAppDownloadLink || window.__appDownloadUrl || '';
            return (typeof u === 'string' && (u.startsWith('/') || u.startsWith(location.origin))) ? u : AE_APK_PATH;
        };
        function aeApplyPageTexts() {
            const m = document.getElementById('downloadAppModal'); if (!m) return;
            m.querySelectorAll('[data-bn]').forEach(el => { el.textContent = aeL(el.dataset.bn, el.dataset.en); });
            const v = document.getElementById('apVer'); if (v) v.textContent = AE_APP_VERSION;
            if (!aeApkBusy) { const g = document.getElementById('apGetT'); if (g) g.textContent = aeL('ডাউনলোড', 'Download'); }
        }
        async function aeLoadApkSize() {
            if (aeApkSizeKnown) return;
            try {
                const r = await fetch(aeApkUrl(), { method: 'HEAD', cache: 'no-store' });
                const n = parseInt(r.headers.get('Content-Length'), 10);
                if (r.ok && n > 0) { aeApkTotal = n; aeApkSizeKnown = true; }
            } catch (e) {}
            const el = document.getElementById('apSize');
            if (el) el.textContent = AE_APK_SIZE_LABEL;
        }
        window.openDownloadAppModal = () => {
            const m = document.getElementById('downloadAppModal'); if (!m) return;
            m.classList.remove('hidden');
            document.body.classList.add('overflow-hidden');
            try { if (typeof closeSidebar === 'function') closeSidebar(); } catch (e) {}
            aeApplyPageTexts(); aeLoadApkSize();
            if (typeof refreshIcons === 'function') refreshIcons();
        };
        window.closeDownloadAppModal = () => {
            const m = document.getElementById('downloadAppModal'); if (!m) return;
            m.classList.add('hidden');
            document.body.classList.remove('overflow-hidden');
            if (window.__aeDlLink) {
                // শেয়ার লিংক থেকে আসা গেস্ট: হোমে ফেরার পর নতুন করে ৩ মিনিট পাবে
                window.__aeDlLink = false;
                try { history.replaceState(history.state, '', '/'); } catch (e) {}
                try { sessionStorage.removeItem('ae_guest_started_at'); sessionStorage.removeItem('ae_guest_preview_expired'); } catch (e) {}
            }
            if (!currentUser) startGuestPreviewTimer();
        };
        // পুল-টু-রিফ্রেশ সম্পূর্ণ বন্ধ: ডাউনলোড পেজ খোলা থাকলে উপরে টেনে নামালে রিফ্রেশ হবে না
        (function aeBlockPullRefresh() {
            let y0 = 0;
            document.addEventListener('touchstart', e => { if (e.touches.length === 1) y0 = e.touches[0].clientY; }, { passive: true });
            document.addEventListener('touchmove', e => {
                const m = document.getElementById('downloadAppModal');
                if (!m || m.classList.contains('hidden')) return;
                const dy = e.touches[0].clientY - y0;
                if (dy > 0 && m.scrollTop <= 0 && e.cancelable) e.preventDefault();
                const ind = document.getElementById('amarElakaPullRefresh');
                if (ind && !ind.classList.contains('ptr-refreshing')) { ind.classList.remove('ptr-visible', 'ptr-armed'); ind.style.opacity = '0'; }
            }, { passive: false });
        })();
        window.closeOtherDownloadSources = () => {};
        window.handleMainAppDownload = () => { openDownloadAppModal(); };
        const AE_SHARE_TEXT = [
            '📱 Download the Amar Elaka App',
            'আপনার এলাকার সকল গুরুত্বপূর্ণ তথ্য ও প্রয়োজনীয় সেবা এখন হাতের মুঠোয়!',
            'আমার এলাকা (Amar Elaka) অ্যাপের মাধ্যমে সহজেই যুক্ত থাকুন আপনার এলাকার বিভিন্ন তথ্য, আপডেট ও প্রয়োজনীয় সেবার সঙ্গে।',
            'অ্যাপটি ডাউনলোড করুন এবং ডিজিটালভাবে যুক্ত থাকুন আপনার এলাকার সঙ্গে।',
            '🌐 Website: https://www.amarelaka.shop',
            '📲 Download App:\nhttps://www.amarelaka.shop/download',
            'আমার এলাকা — আপনার এলাকার ডিজিটাল ঠিকানা।'
        ].join('\n\n');
        window.aeShareApp = async () => {
            if (navigator.share) {
                try { await navigator.share({ text: AE_SHARE_TEXT }); }
                catch (e) { if (e?.name !== 'AbortError') await copyShareUrl(AE_SHARE_TEXT); }
            } else await copyShareUrl(AE_SHARE_TEXT);
        };
        // /download লিংক থেকে এলে ডাউনলোড পেজের আইকন, সাইজ ও ভাষা লোড হবে
        if (window.__aeDlLink) setTimeout(() => openDownloadAppModal(), 0);
        function aeDock(on, err) {
            const d = document.getElementById('apDock'); if (!d) return;
            d.classList.toggle('show', on); d.classList.toggle('err', !!err);
        }
        function aeRender(loaded, total, speed) {
            const pct = total ? Math.min(100, loaded / total * 100) : 0, p1 = pct.toFixed(1) + '%';
            const $ = id => document.getElementById(id);
            $('apBar').style.width = pct + '%';
            $('apPct').textContent = Math.floor(pct) + '%';
            $('apTrack').setAttribute('aria-valuenow', Math.floor(pct));
            $('apDone').textContent = aeMB(loaded);
            $('apLeft').textContent = aeMB(Math.max(0, total - loaded));
            if (speed != null) {
                $('apSpd').textContent = speed > 0 ? (speed / 1048576).toFixed(1) + ' MB/s' : '—';
                const sec = speed > 0 ? Math.ceil((total - loaded) / speed) : 0;
                $('apEta').textContent = speed > 0 ? (sec >= 60 ? Math.floor(sec / 60) + aeL(' মি ', 'm ') + (sec % 60) + aeL(' সে', 's') : sec + aeL(' সে', 's')) : '—';
            }
            $('apDF').style.width = pct + '%'; $('apT1').textContent = p1; $('apT2').textContent = p1;
            $('apT2').style.clipPath = 'inset(0 ' + (100 - pct) + '% 0 0)';
        }
        function aeFail(msg) {
            aeApkBusy = false; aeDock(false);
            const $ = id => document.getElementById(id);
            $('apGet').disabled = false; $('apGetT').textContent = aeL('আবার চেষ্টা করুন', 'Try again');
            $('apLive').className = 'ap-card ap-live show fail';
            $('apState').textContent = aeL('ব্যর্থ', 'Failed');
            $('apEr').innerHTML = '<svg class="ic" aria-hidden="true"><use href="#i-x-circle"/></svg> <b>' + aeL('ডাউনলোড ব্যর্থ হয়েছে', 'Download failed') + '</b><br>' + msg +
                '<br><a href="' + aeApkUrl() + '" download>' + aeL('সরাসরি ডাউনলোড লিংক (প্রগ্রেস ছাড়া)', 'Direct download link (no progress)') + '</a>';
        }
        window.aeStartApkDownload = async () => {
            if (aeApkBusy) return;
            aeApkBusy = true;
            const $ = id => document.getElementById(id);
            $('apGet').disabled = true; $('apGetT').textContent = aeL('ডাউনলোড চলছে…', 'Downloading…');
            $('apLive').className = 'ap-card ap-live show';
            $('apState').textContent = aeL('সংযোগ হচ্ছে…', 'Connecting…');
            const guess = aeApkTotal || AE_APK_FALLBACK_BYTES;
            aeRender(0, guess, 0); aeDock(true);
            try {
                const res = await fetch(aeApkUrl(), { cache: 'no-store' });
                if (!res.ok) throw new Error('HTTP ' + res.status);
                if (!res.body || !res.body.getReader) throw new Error('NO_STREAM');
                let total = parseInt(res.headers.get('Content-Length'), 10);
                if (!total || isNaN(total)) total = guess;
                aeApkTotal = total; aeApkSizeKnown = true; $('apSize').textContent = AE_APK_SIZE_LABEL;
                $('apState').textContent = aeL('ডাউনলোড হচ্ছে…', 'Downloading…');
                const rd = res.body.getReader(), chunks = []; let loaded = 0, lastT = performance.now(), lastB = 0, speed = 0;
                for (;;) {
                    const r = await rd.read(); if (r.done) break;
                    chunks.push(r.value); loaded += r.value.length;
                    const now = performance.now();
                    if (now - lastT > 400) { speed = (loaded - lastB) / ((now - lastT) / 1000); lastT = now; lastB = loaded; }
                    aeRender(loaded, Math.max(total, loaded), speed);
                }
                aeRender(loaded, loaded, 0); $('apEta').textContent = '0';
                const blob = new Blob(chunks, { type: 'application/vnd.android.package-archive' });
                if (blob.size < 1048576) throw new Error('BAD_FILE');
                const url = URL.createObjectURL(blob), a = document.createElement('a');
                a.href = url; a.download = AE_APK_NAME; document.body.appendChild(a); a.click(); a.remove();
                setTimeout(() => URL.revokeObjectURL(url), 60000);
                aeApkBusy = false; $('apGet').disabled = false; $('apGetT').textContent = aeL('আবার ডাউনলোড', 'Download again');
                $('apLive').className = 'ap-card ap-live show done';
                $('apState').textContent = aeL('সম্পন্ন', 'Completed');
                $('apOk').innerHTML = '<svg class="ic" aria-hidden="true"><use href="#i-check-circle"/></svg> <b>' + aeL('ডাউনলোড সম্পন্ন!', 'Download complete!') + '</b><br>' +
                    aeL('ফাইলটি খুলে Install করুন। প্রয়োজনে “Install unknown apps” অনুমতি দিন।', 'Open the file and tap Install. Allow “Install unknown apps” if asked.');
                setTimeout(() => aeDock(false), 3500);
            } catch (e) {
                const m = String(e && e.message || e);
                aeFail(m === 'NO_STREAM' ? aeL('আপনার ব্রাউজার লাইভ প্রগ্রেস সমর্থন করে না।', 'Your browser does not support live progress.') :
                       m.indexOf('HTTP') === 0 ? aeL('সার্ভার থেকে ফাইল পাওয়া যায়নি (' + m + ').', 'File not found on server (' + m + ').') :
                       m === 'BAD_FILE' ? aeL('ফাইলটি সম্পূর্ণ আসেনি, আবার চেষ্টা করুন।', 'The file was incomplete, please retry.') :
                       aeL('ইন্টারনেট সংযোগ বিচ্ছিন্ন হয়েছে বা সার্ভার অনুরোধ আটকে দিয়েছে।', 'Connection lost or the server blocked the request.'));
            }
        };
        // Admin settings (appSettings) থেকে একই-ডোমেইন লিংক এলে সেটি ব্যবহার হবে
        function applyDownloadConfigFromSettings(data) {
            if (!data) return;
            const u = data.appDownloadUrl || data.downloadAppUrl || data.mainDownloadLink;
            if (u) { mainAppDownloadLink = u; window.__appDownloadUrl = u; }
        }

        // ========== WEATHER v2 (WeatherAPI.com) — বাস্তবধর্মী ক্যানভাস অ্যানিমেশন + জেলা ভিত্তিক ডিফল্ট ==========
        const WEATHER_API_KEY = '26598531301d4ad2b4e170112262111';
        const WEATHER_BASE = 'https://api.weatherapi.com/v1';

        // ৬৪ জেলার সদরের সঠিক স্থানাঙ্ক (নাম দিয়ে সার্চ করলে ভুল জায়গা আসত, তাই lat/lon দিয়ে লোড হয়)
        const WX_DISTRICTS = {
            'ঢাকা':[23.8103,90.4125,'Dhaka'],'গাজীপুর':[23.9999,90.4203,'Gazipur'],'নারায়ণগঞ্জ':[23.6238,90.5000,'Narayanganj'],'নরসিংদী':[23.9322,90.7151,'Narsingdi'],
            'মানিকগঞ্জ':[23.8617,90.0003,'Manikganj'],'মুন্সিগঞ্জ':[23.5422,90.5305,'Munshiganj'],'রাজবাড়ী':[23.7574,89.6444,'Rajbari'],'ফরিদপুর':[23.6070,89.8429,'Faridpur'],
            'গোপালগঞ্জ':[23.0051,89.8266,'Gopalganj'],'মাদারীপুর':[23.1641,90.1896,'Madaripur'],'শরীয়তপুর':[23.2423,90.4348,'Shariatpur'],'কিশোরগঞ্জ':[24.4449,90.7766,'Kishoreganj'],
            'টাঙ্গাইল':[24.2513,89.9167,'Tangail'],'শেরপুর':[25.0204,90.0153,'Sherpur'],'ময়মনসিংহ':[24.7471,90.4203,'Mymensingh'],'জামালপুর':[24.9375,89.9372,'Jamalpur'],
            'নেত্রকোণা':[24.8708,90.7279,'Netrokona'],'চট্টগ্রাম':[22.3569,91.7832,'Chattogram'],'কুমিল্লা':[23.4607,91.1809,'Cumilla'],'ফেনী':[23.0159,91.3976,'Feni'],
            'ব্রাহ্মণবাড়িয়া':[23.9571,91.1115,'Brahmanbaria'],'রাঙ্গামাটি':[22.6567,92.1732,'Rangamati'],'নোয়াখালী':[22.8696,91.0995,'Noakhali'],'চাঁদপুর':[23.2333,90.6713,'Chandpur'],
            'লক্ষ্মীপুর':[22.9425,90.8412,'Lakshmipur'],'কক্সবাজার':[21.4272,92.0058,'Coxs Bazar'],'খাগড়াছড়ি':[23.1193,91.9847,'Khagrachhari'],'বান্দরবান':[22.1953,92.2184,'Bandarban'],
            'রাজশাহী':[24.3745,88.6042,'Rajshahi'],'চাঁপাইনবাবগঞ্জ':[24.5965,88.2775,'Chapainawabganj'],'নওগাঁ':[24.8078,88.9411,'Naogaon'],'নাটোর':[24.4206,89.0000,'Natore'],
            'পাবনা':[24.0064,89.2372,'Pabna'],'সিরাজগঞ্জ':[24.4534,89.7006,'Sirajganj'],'বগুড়া':[24.8465,89.3773,'Bogura'],'জয়পুরহাট':[25.0947,89.0945,'Joypurhat'],
            'খুলনা':[22.8456,89.5403,'Khulna'],'বাগেরহাট':[22.6602,89.7856,'Bagerhat'],'সাতক্ষীরা':[22.7185,89.0705,'Satkhira'],'যশোর':[23.1667,89.2081,'Jashore'],
            'ঝিনাইদহ':[23.5448,89.1539,'Jhenaidah'],'মাগুরা':[23.4873,89.4199,'Magura'],'নড়াইল':[23.1725,89.5126,'Narail'],'কুষ্টিয়া':[23.9013,89.1200,'Kushtia'],
            'চুয়াডাঙ্গা':[23.6402,88.8418,'Chuadanga'],'মেহেরপুর':[23.7622,88.6318,'Meherpur'],'বরিশাল':[22.7010,90.3535,'Barishal'],'ভোলা':[22.6859,90.6482,'Bhola'],
            'পটুয়াখালী':[22.3596,90.3299,'Patuakhali'],'পিরোজপুর':[22.5841,89.9720,'Pirojpur'],'ঝালকাঠি':[22.6406,90.1987,'Jhalokathi'],'বরগুনা':[22.1590,90.1256,'Barguna'],
            'সিলেট':[24.8949,91.8687,'Sylhet'],'মৌলভীবাজার':[24.4829,91.7774,'Moulvibazar'],'হবিগঞ্জ':[24.3740,91.4156,'Habiganj'],'সুনামগঞ্জ':[25.0658,91.3950,'Sunamganj'],
            'রংপুর':[25.7439,89.2752,'Rangpur'],'গাইবান্ধা':[25.3297,89.5430,'Gaibandha'],'কুড়িগ্রাম':[25.8054,89.6361,'Kurigram'],'লালমনিরহাট':[25.9923,89.2847,'Lalmonirhat'],
            'নীলফামারী':[25.9318,88.8560,'Nilphamari'],'ঠাকুরগাঁও':[26.0337,88.4617,'Thakurgaon'],'পঞ্চগড়':[26.3411,88.5541,'Panchagarh'],'দিনাজপুর':[25.6279,88.6332,'Dinajpur']
        };
        /* উপজেলা অনুযায়ী আবহাওয়ার স্থানাঙ্ক [অক্ষাংশ, দ্রাঘিমাংশ] — ডেটা: bd-geocode (নুহিল)। তালিকায় না থাকলে জেলা সদরের তথ্য দেখানো হয়। */
        const WX_UPAZILAS = {
            'ঢাকা':{'ধামরাই':[23.9390,90.1408],'দোহার':[23.6016,90.1084],'কেরানীগঞ্জ':[23.6943,90.3437],'নবাবগঞ্জ':[23.6724,90.1608],'সাভার':[23.8800,90.2806]},
            'গাজীপুর':{'গাজীপুর সদর':[24.0849,90.4248],'কালিয়াকৈর':[24.1022,90.2656],'কালীগঞ্জ':[23.9648,90.5552],'কাপাসিয়া':[24.1478,90.6005],'শ্রীপুর':[24.2058,90.4436]},
            'নারায়ণগঞ্জ':{'নারায়ণগঞ্জ সদর':[23.6127,90.4697],'আড়াইহাজার':[23.7643,90.6694],'বন্দর':[23.6409,90.5455],'রূপগঞ্জ':[23.8124,90.5400],'সোনারগাঁ':[23.6747,90.5943]},
            'নরসিংদী':{'নরসিংদী সদর':[23.8691,90.7080],'বেলাবো':[24.1015,90.8487],'মনোহরদী':[24.1608,90.7308],'পলাশ':[23.9564,90.6499],'রায়পুরা':[23.9619,90.8721],'শিবপুর':[24.0276,90.7470]},
            'মানিকগঞ্জ':{'মানিকগঞ্জ সদর':[23.8367,90.0300],'ঘিওর':[23.8744,89.9039],'দৌলতপুর':[23.9562,89.7986],'শিবালয়':[23.8384,89.8108],'সাটুরিয়া':[23.9585,90.0010],'সিঙ্গাইর':[23.7834,90.1540],'হরিরামপুর':[23.7207,89.9459]},
            'মুন্সিগঞ্জ':{'মুন্সিগঞ্জ সদর':[23.4875,90.5261],'গজারিয়া':[23.5472,90.6290],'লৌহজং':[23.4692,90.3435],'শ্রীনগর':[23.5464,90.2636],'সিরাজদিখান':[23.5976,90.3580],'টঙ্গীবাড়ী':[23.4748,90.4528]},
            'রাজবাড়ী':{'রাজবাড়ী সদর':[23.7172,89.6561],'গোয়ালন্দ':[23.7558,89.7652],'পাংশা':[23.7890,89.3878],'বালিয়াকান্দি':[23.6506,89.5517],'কালুখালী':[23.7419,89.4753]},
            'ফরিদপুর':{'ফরিদপুর সদর':[23.5974,89.8127],'আলফাডাঙ্গা':[23.2951,89.6703],'বোয়ালমারী':[23.3987,89.6924],'সদরপুর':[23.4984,90.0509],'নগরকান্দা':[23.4343,89.8956],'ভাঙ্গা':[23.3891,90.0100],'চরভদ্রাসন':[23.5901,89.9801],'মধুখালী':[23.5411,89.6111],'সালথা':[23.4180,89.8008]},
            'গোপালগঞ্জ':{'গোপালগঞ্জ সদর':[23.0606,89.8477],'কাশিয়ানী':[23.1913,89.7952],'কোটালীপাড়া':[23.0105,90.0202],'টুঙ্গিপাড়া':[22.9236,89.9022],'মুকসুদপুর':[23.2661,89.9158]},
            'মাদারীপুর':{'মাদারীপুর সদর':[23.1912,90.1784],'কালকিনি':[23.0670,90.2807],'রাজৈর':[23.2021,90.0386],'শিবচর':[23.3732,90.1760],'ডাসার':[23.0920,90.1607]},
            'শরীয়তপুর':{'শরীয়তপুর সদর':[23.2188,90.3167],'ডামুড্যা':[23.1399,90.4226],'নড়িয়া':[23.3058,90.4277],'ভেদরগঞ্জ':[23.2477,90.5136],'জাজিরা':[23.3656,90.3237],'গোসাইরহাট':[23.0817,90.4569]},
            'কিশোরগঞ্জ':{'কিশোরগঞ্জ সদর':[24.4260,90.7833],'অষ্টগ্রাম':[24.3236,91.1225],'বাজিতপুর':[24.2266,90.9485],'ভৈরব':[24.1022,90.9812],'হোসেনপুর':[24.4483,90.6634],'ইটনা':[24.5509,91.0841],'করিমগঞ্জ':[24.4543,90.8964],'কটিয়াদি':[24.2952,90.8208],'কুলিয়ারচর':[24.1531,90.8866],'মিঠামইন':[24.4331,91.1109],'নিকলী':[24.3383,90.9609],'পাকুন্দিয়া':[24.3215,90.6937],'তাড়াইল':[24.5509,90.8905]},
            'টাঙ্গাইল':{'টাঙ্গাইল সদর':[24.2596,89.8671],'বাসাইল':[24.2338,90.0402],'ভুঞাপুর':[24.4772,89.8159],'দেলদুয়ার':[24.1475,89.9390],'ঘাটাইল':[24.4737,90.0530],'গোপালপুর':[24.5724,89.9018],'কালিহাতী':[24.3597,89.9467],'মধুপুর':[24.6501,90.0623],'মির্জাপুর':[24.1181,90.1072],'নাগরপুর':[24.0506,89.8755],'সখীপুর':[24.3063,90.1749],'ধনবাড়ী':[24.6875,89.9335]},
            'চট্টগ্রাম':{'আনোয়ারা':[22.1976,91.8787],'বাঁশখালী':[22.0173,91.9381],'বোয়ালখালী':[22.3773,91.9662],'চন্দনাইশ':[22.2124,92.0645],'ফটিকছড়ি':[22.7555,91.7489],'হাটহাজারী':[22.5262,91.7978],'লোহাগাড়া':[21.9861,92.1120],'মীরসরাই':[22.8039,91.5476],'পটিয়া':[22.2931,91.9874],'রাঙ্গুনিয়া':[22.4662,92.0683],'রাউজান':[22.5197,91.9173],'সন্দ্বীপ':[22.5106,91.4579],'সীতাকুণ্ড':[22.5430,91.6569],'সাতকানিয়া':[22.1059,92.0595],'কর্ণফুলী':[22.2872,91.8460]},
            'কুমিল্লা':{'কুমিল্লা আদর্শ সদর':[23.4798,91.1567],'কুমিল্লা সদর দক্ষিণ':[23.3883,91.2022],'বরুড়া':[23.3569,91.0400],'ব্রাহ্মণপাড়া':[23.6470,91.0960],'বুড়িচং':[23.5352,91.1169],'চান্দিনা':[23.4463,90.9448],'চৌদ্দগ্রাম':[23.2218,91.2797],'দাউদকান্দি':[23.5029,90.7731],'দেবিদ্বার':[23.5797,90.9981],'হোমনা':[23.6800,90.8115],'লাকসাম':[23.2314,91.1049],'লালমাই':[23.2977,91.1594],'মনোহরগঞ্জ':[23.1385,91.0667],'মেঘনা':[23.6258,90.6902],'মুরাদনগর':[23.6781,90.9428],'নাঙ্গলকোট':[23.1403,91.2091],'তিতাস':[23.5909,90.7955]},
            'ফেনী':{'ফেনী সদর':[22.9907,91.4159],'ছাগলনাইয়া':[23.0202,91.5065],'দাগনভূঁইয়া':[22.9720,91.3000],'পরশুরাম':[23.2024,91.4385],'ফুলগাজী':[23.1185,91.4416],'সোনাগাজী':[22.8538,91.3969]},
            'ব্রাহ্মণবাড়িয়া':{'ব্রাহ্মণবাড়িয়া সদর':[23.9499,91.1159],'আখাউড়া':[23.8407,91.1902],'আশুগঞ্জ':[24.0181,91.0183],'কসবা':[23.7609,91.1313],'বাঞ্ছারামপুর':[23.7805,90.8073],'বিজয়নগর':[23.9915,91.2274],'নবীনগর':[23.8633,90.9797],'নাসিরনগর':[24.1823,91.1871],'সরাইল':[24.1025,91.1132]},
            'রাঙ্গামাটি':{'রাঙ্গামাটি সদর':[22.6451,92.2014],'বাঘাইছড়ি':[23.3828,92.2371],'বরকল':[22.8310,92.3461],'কাউখালী':[22.6235,92.0123],'বিলাইছড়ি':[22.2574,92.4831],'জুরাছড়ি':[22.5593,92.4555],'কাপ্তাই':[22.4624,92.2017],'লংগদু':[22.9701,92.2167],'নানিয়ারচর':[22.8337,92.0726],'রাজস্থলী':[22.3716,92.2446]},
            'নোয়াখালী':{'নোয়াখালী সদর':[22.8083,91.0487],'বেগমগঞ্জ':[22.9309,91.0943],'চাটখিল':[23.0533,90.9637],'কোম্পানীগঞ্জ':[22.7587,91.3008],'হাতিয়া':[22.3482,91.0914],'কবিরহাট':[22.8109,91.1993],'সেনবাগ':[22.9906,91.2127],'সোনাইমুড়ী':[23.0263,91.0778],'সুবর্ণচর':[22.6192,91.1564]},
            'চাঁদপুর':{'চাঁদপুর সদর':[23.2318,90.6514],'ফরিদগঞ্জ':[23.1442,90.7619],'হাইমচর':[23.0766,90.6172],'হাজীগঞ্জ':[23.2578,90.8375],'কচুয়া':[23.3593,90.8829],'মতলব উত্তর':[23.4101,90.6411],'মতলব দক্ষিণ':[23.3482,90.7473],'শাহরাস্তি':[23.2059,90.9569]},
            'লক্ষ্মীপুর':{'লক্ষ্মীপুর সদর':[22.9113,90.8439],'কমলনগর':[22.7574,90.8538],'রায়পুর':[23.0047,90.7315],'রামগঞ্জ':[23.0968,90.8727],'রামগতি':[22.6249,90.9222]},
            'কক্সবাজার':{'কক্সবাজার সদর':[21.4661,92.0156],'চকরিয়া':[21.7411,92.0517],'কুতুবদিয়া':[21.8380,91.8625],'উখিয়া':[21.2281,92.1153],'মহেশখালী':[21.6072,91.9196],'পেকুয়া':[21.8159,91.9447],'রামু':[21.4388,92.1204],'টেকনাফ':[20.9693,92.2371],'ঈদগাঁও':[21.5558,92.0592]},
            'খাগড়াছড়ি':{'খাগড়াছড়ি সদর':[23.1584,91.9983],'দীঘিনালা':[23.4158,92.0590],'লক্ষ্মীছড়ি':[22.7836,91.9311],'মহালছড়ি':[22.9835,92.0495],'মানিকছড়ি':[22.8519,91.8268],'মাটিরাঙ্গা':[23.1627,91.8549],'পানছড়ি':[23.3422,91.9246],'রামগড়':[22.9540,91.7761],'গুইমারা':[22.9582,91.9226]},
            'বান্দরবান':{'বান্দরবান সদর':[22.0655,92.2327],'আলীকদম':[21.5962,92.4034],'লামা':[21.8103,92.2116],'নাইক্ষ্যংছড়ি':[21.4714,92.2430],'রোয়াংছড়ি':[22.1994,92.3519],'রুমা':[22.0078,92.4486],'থানচি':[21.6426,92.5333]},
            'রাজশাহী':{'বাগমারা':[24.5936,88.8092],'বাঘা':[24.2059,88.8340],'চারঘাট':[24.3012,88.7751],'দুর্গাপুর':[24.4683,88.7609],'গোদাগাড়ী':[24.4831,88.4149],'মোহনপুর':[24.5548,88.6408],'পবা':[24.3381,88.5907],'পুঠিয়া':[24.4115,88.8274],'তানোর':[24.6199,88.5309]},
            'চাঁপাইনবাবগঞ্জ':{'চাঁপাইনবাবগঞ্জ সদর':[24.5653,88.2581],'ভোলাহাট':[24.8972,88.2095],'গোমস্তাপুর':[24.8586,88.3554],'নাচোল':[24.7271,88.3963],'শিবগঞ্জ':[24.7050,88.1549]},
            'নওগাঁ':{'নওগাঁ সদর':[24.8120,88.8980],'আত্রাই':[24.6248,88.9891],'বদলগাছী':[24.9675,88.9425],'ধামইরহাট':[25.1305,88.8242],'মহাদেবপুর':[24.9218,88.7637],'মান্দা':[24.7463,88.7120],'নিয়ামতপুর':[24.8305,88.5502],'পত্নীতলা':[25.0775,88.7146],'পোরশা':[24.9950,88.5174],'রাণীনগর':[24.7117,89.0201],'সাপাহার':[25.1194,88.5307]},
            'নাটোর':{'নাটোর সদর':[24.3971,88.9900],'বড়াইগ্রাম':[24.2732,89.1500],'বাগাতিপাড়া':[24.3133,88.9479],'গুরুদাসপুর':[24.3737,89.2054],'লালপুর':[24.1998,88.9857],'সিংড়া':[24.5244,89.1843],'নলডাঙ্গা':[24.5060,88.9756]},
            'পাবনা':{'পাবনা সদর':[23.9949,89.2811],'আটঘরিয়া':[24.1074,89.2827],'বেড়া':[23.9425,89.6572],'ভাঙ্গুড়া':[24.2389,89.3964],'চাটমোহর':[24.2241,89.3032],'ঈশ্বরদী':[24.0802,89.0943],'ফরিদপুর':[24.1581,89.4495],'সুজানগর':[23.8978,89.5140],'সাঁথিয়া':[24.0434,89.5159]},
            'সিরাজগঞ্জ':{'সিরাজগঞ্জ সদর':[24.4943,89.6896],'বেলকুচি':[24.2979,89.7015],'চৌহালী':[24.1394,89.7574],'কামারখন্দ':[24.3775,89.6423],'কাজীপুর':[24.6716,89.6889],'রায়গঞ্জ':[24.4922,89.5153],'শাহজাদপুর':[24.1630,89.6307],'তাড়াশ':[24.4454,89.3578],'উল্লাপাড়া':[24.3278,89.5182]},
            'বগুড়া':{'বগুড়া সদর':[24.8954,89.3561],'আদমদীঘি':[24.8001,89.0597],'ধুনট':[24.6826,89.5502],'দুপচাঁচিয়া':[24.8824,89.1398],'গাবতলী':[24.8872,89.4648],'কাহালু':[24.8325,89.2514],'নন্দীগ্রাম':[24.6812,89.2272],'শাজাহানপুর':[24.7602,89.3756],'সারিয়াকান্দি':[24.8789,89.6166],'শেরপুর':[24.6287,89.4226],'শিবগঞ্জ':[25.0168,89.3065],'সোনাতলা':[24.9974,89.5142]},
            'জয়পুরহাট':{'জয়পুরহাট সদর':[25.1077,89.0215],'আক্কেলপুর':[24.9335,89.0420],'কালাই':[25.0781,89.1988],'ক্ষেতলাল':[25.0234,89.1177],'পাঁচবিবি':[25.2050,89.0719]},
            'খুলনা':{'বটিয়াঘাটা':[22.7133,89.5149],'দাকোপ':[22.2420,89.5264],'ডুমুরিয়া':[22.8058,89.3980],'দিঘলিয়া':[22.9215,89.5538],'কয়রা':[22.0779,89.3951],'পাইকগাছা':[22.5901,89.3402],'ফুলতলা':[22.9483,89.4542],'রূপসা':[22.8192,89.6362],'তেরখাদা':[22.9140,89.6551]},
            'বাগেরহাট':{'বাগেরহাট সদর':[22.6761,89.7627],'চিতলমারী':[22.8111,89.8653],'ফকিরহাট':[22.7426,89.6661],'কচুয়া':[22.6521,89.8739],'মোল্লাহাট':[22.8842,89.7730],'মোংলা':[22.1165,89.6597],'মোড়েলগঞ্জ':[22.4833,89.8342],'রামপাল':[22.5903,89.6514],'শরণখোলা':[22.0631,89.8217]},
            'সাতক্ষীরা':{'সাতক্ষীরা সদর':[22.7203,89.0383],'আশাশুনি':[22.5192,89.1874],'দেবহাটা':[22.5965,89.0135],'কলারোয়া':[22.8803,89.0302],'কালিগঞ্জ':[22.4474,89.0624],'শ্যামনগর':[22.0122,89.1806],'তালা':[22.7399,89.2106]},
            'যশোর':{'যশোর সদর':[23.1825,89.2189],'অভয়নগর':[23.0177,89.4197],'বাঘারপাড়া':[23.2425,89.3354],'চৌগাছা':[23.2633,89.0233],'ঝিকরগাছা':[23.0687,89.0543],'কেশবপুর':[22.8804,89.2315],'মণিরামপুর':[23.0065,89.2199],'শার্শা':[23.0448,88.9411]},
            'ঝিনাইদহ':{'ঝিনাইদহ সদর':[23.5164,89.1575],'কালীগঞ্জ':[23.3696,89.1523],'কোটচাঁদপুর':[23.4450,89.0014],'মহেশপুর':[23.3202,88.8597],'শৈলকুপা':[23.6636,89.2426],'হরিণাকুন্ডু':[23.6435,89.0769]},
            'মাগুরা':{'মাগুরা সদর':[23.4519,89.4124],'মোহাম্মদপুর':[23.4001,89.5507],'শালিখা':[23.3477,89.3593],'শ্রীপুর':[23.5977,89.4241]},
            'নড়াইল':{'নড়াইল সদর':[23.1549,89.4951],'কালিয়া':[23.0292,89.6416],'লোহাগড়া':[23.2042,89.6242]},
            'কুষ্টিয়া':{'কুষ্টিয়া সদর':[23.8245,89.0898],'ভেড়ামারা':[24.0563,88.9812],'দৌলতপুর':[24.0343,88.8355],'খোকসা':[23.8108,89.3004],'কুমারখালী':[23.8582,89.2103],'মিরপুর':[23.8972,88.9862]},
            'চুয়াডাঙ্গা':{'চুয়াডাঙ্গা সদর':[23.5895,88.8854],'আলমডাঙ্গা':[23.7295,88.9082],'দামুড়হুদা':[23.5920,88.7398],'জীবননগর':[23.4430,88.8503]},
            'মেহেরপুর':{'মেহেরপুর সদর':[23.7653,88.6614],'গাংনী':[23.8574,88.7707],'মুজিবনগর':[23.6680,88.6207]},
            'বরিশাল':{'বরিশাল সদর':[22.7148,90.4096],'আগৈলঝাড়া':[22.9676,90.1405],'বাবুগঞ্জ':[22.8246,90.3127],'বাকেরগঞ্জ':[22.5548,90.3901],'বানারীপাড়া':[22.8112,90.1292],'গৌরনদী':[22.9698,90.2429],'হিজলা':[22.9628,90.5518],'মেহেন্দিগঞ্জ':[22.8160,90.5190],'মুলাদী':[22.9551,90.3760],'উজিরপুর':[22.8657,90.1650]},
            'ভোলা':{'ভোলা সদর':[22.7072,90.6305],'বোরহানউদ্দিন':[22.4854,90.7154],'চরফ্যাশন':[22.0449,90.7246],'দৌলতখান':[22.6421,90.7455],'লালমোহন':[22.3023,90.7714],'মনপুরা':[22.2222,90.9431],'তজুমদ্দিন':[22.4525,90.8598]},
            'পটুয়াখালী':{'পটুয়াখালী সদর':[22.3345,90.3293],'বাউফল':[22.4373,90.5465],'দশমিনা':[22.2508,90.5543],'দুমকি':[22.4483,90.3731],'গলাচিপা':[22.1478,90.4605],'কলাপাড়া':[21.9337,90.2217],'মির্জাগঞ্জ':[22.3555,90.2174],'রাঙ্গাবালী':[21.9316,90.4305]},
            'পিরোজপুর':{'পিরোজপুর সদর':[22.6092,89.9793],'ভান্ডারিয়া':[22.4518,90.0197],'কাউখালী':[22.6063,90.0573],'মঠবাড়িয়া':[22.2829,89.9493],'নাজিরপুর':[22.7699,89.9748],'নেছারাবাদ':[22.7214,90.0856],'ইন্দুরকানী':[22.4662,89.9652]},
            'ঝালকাঠি':{'ঝালকাঠি সদর':[22.6798,90.1928],'কাঠালিয়া':[22.4194,90.1021],'নলছিটি':[22.6010,90.2715],'রাজাপুর':[22.5497,90.1309]},
            'বরগুনা':{'বরগুনা সদর':[22.1269,90.1017],'আমতলী':[22.1465,90.2700],'বামনা':[22.2723,90.0573],'বেতাগী':[22.3482,90.1494],'পাথরঘাটা':[22.0897,89.9594],'তালতলী':[21.9676,90.1006]},
            'সিলেট':{'সিলেট সদর':[24.9443,91.8459],'বালাগঞ্জ':[24.6887,91.8299],'বিয়ানীবাজার':[24.8493,92.1596],'বিশ্বনাথ':[24.8347,91.7281],'কোম্পানীগঞ্জ':[25.0799,91.7731],'ফেঞ্চুগঞ্জ':[24.6936,91.9630],'গোলাপগঞ্জ':[24.8105,92.0184],'গোয়াইনঘাট':[25.0815,91.9590],'জৈন্তাপুর':[25.0580,92.1045],'কানাইঘাট':[24.9932,92.2191],'জকিগঞ্জ':[24.9253,92.3679],'দক্ষিণ সুরমা':[24.8171,91.8771],'ওসমানীনগর':[24.7034,91.7319]},
            'মৌলভীবাজার':{'মৌলভীবাজার সদর':[24.4994,91.7132],'বড়লেখা':[24.7085,92.1764],'জুড়ী':[24.5539,92.1452],'কমলগঞ্জ':[24.3169,91.8602],'কুলাউড়া':[24.4900,92.0151],'রাজনগর':[24.5652,91.8635],'শ্রীমঙ্গল':[24.3022,91.6990]},
            'হবিগঞ্জ':{'হবিগঞ্জ সদর':[24.3509,91.4158],'আজমিরীগঞ্জ':[24.5535,91.2814],'বাহুবল':[24.3614,91.5446],'বানিয়াচং':[24.4988,91.3669],'চুনারুঘাট':[24.1800,91.5158],'লাখাই':[24.2985,91.2609],'মাধবপুর':[24.1204,91.3374],'নবীগঞ্জ':[24.5707,91.5482],'শায়েস্তাগঞ্জ':[24.2750,91.4068]},
            'সুনামগঞ্জ':{'সুনামগঞ্জ সদর':[25.0539,91.4000],'বিশ্বম্ভরপুর':[25.1089,91.3152],'ছাতক':[24.9489,91.6145],'দিরাই':[24.7874,91.3361],'ধর্মপাশা':[24.9443,91.0638],'দোয়ারাবাজার':[25.0716,91.5612],'জগন্নাথপুর':[24.7502,91.5567],'জামালগঞ্জ':[24.9559,91.2033],'শাল্লা':[24.6875,91.2589],'তাহিরপুর':[25.1290,91.1637],'মধ্যনগর':[25.0902,91.0133]},
            'রংপুর':{'রংপুর সদর':[25.7512,89.1506],'বদরগঞ্জ':[25.6678,89.0549],'গঙ্গাচড়া':[25.8802,89.2010],'কাউনিয়া':[25.7664,89.3937],'মিঠাপুকুর':[25.5721,89.2609],'পীরগাছা':[25.6650,89.4223],'পীরগঞ্জ':[25.4258,89.2747],'তারাগঞ্জ':[25.7834,89.0333]},
            'গাইবান্ধা':{'গাইবান্ধা সদর':[25.3500,89.5656],'ফুলছড়ি':[25.2538,89.6533],'গোবিন্দগঞ্জ':[25.1577,89.3697],'পলাশবাড়ী':[25.2651,89.3918],'সাদুল্লাপুর':[25.3949,89.4257],'সাঘাটা':[25.1252,89.5635],'সুন্দরগঞ্জ':[25.5102,89.5618]},
            'কুড়িগ্রাম':{'কুড়িগ্রাম সদর':[25.8273,89.6915],'ভুরুঙ্গামারী':[26.1155,89.6934],'চিলমারী':[25.5639,89.7182],'ফুলবাড়ী':[25.9477,89.5717],'নাগেশ্বরী':[25.9599,89.7395],'রাজারহাট':[25.7874,89.5416],'রাজিবপুর':[25.4443,89.7642],'রৌমারী':[25.5931,89.8281],'উলিপুর':[25.6897,89.6687]},
            'লালমনিরহাট':{'লালমনিরহাট সদর':[25.8787,89.4534],'আদিতমারী':[25.9430,89.3682],'হাতীবান্ধা':[26.1203,89.1436],'কালীগঞ্জ':[25.9856,89.2417],'পাটগ্রাম':[26.3434,89.0195]},
            'নীলফামারী':{'নীলফামারী সদর':[25.9420,88.8547],'ডিমলা':[26.1731,88.9739],'ডোমার':[26.1596,88.8254],'জলঢাকা':[26.0312,88.9936],'কিশোরগঞ্জ':[25.8980,89.0331],'সৈয়দপুর':[25.8037,88.9205]},
            'ঠাকুরগাঁও':{'ঠাকুরগাঁও সদর':[26.0717,88.4638],'বালিয়াডাঙ্গী':[26.1082,88.2635],'হরিপুর':[25.8788,88.1545],'পীরগঞ্জ':[25.8425,88.3679],'রাণীশংকৈল':[25.9408,88.2459]},
            'পঞ্চগড়':{'পঞ্চগড় সদর':[26.3648,88.5911],'আটোয়ারী':[26.2508,88.4246],'বোদা':[26.2350,88.6188],'দেবীগঞ্জ':[26.1270,88.7174],'তেঁতুলিয়া':[26.5125,88.4306]},
            'দিনাজপুর':{'দিনাজপুর সদর':[25.6082,88.6757],'বিরল':[25.6469,88.5472],'বীরগঞ্জ':[25.9294,88.6258],'বিরামপুর':[25.3799,88.9634],'বোচাগঞ্জ':[25.7862,88.4533],'চিরিরবন্দর':[25.6667,88.7833],'ফুলবাড়ী':[25.4714,88.9007],'ঘোড়াঘাট':[25.2873,89.2148],'হাকিমপুর':[25.2928,89.0612],'কাহারোল':[25.8025,88.5985],'খানসামা':[25.8717,88.7646],'নবাবগঞ্জ':[25.4209,89.0906],'পার্বতীপুর':[25.6198,88.9230]},
            'ময়মনসিংহ':{'ময়মনসিংহ সদর':[24.8461,90.2642],'ভালুকা':[24.3816,90.3539],'ধোবাউড়া':[25.1012,90.5256],'ফুলবাড়িয়া':[24.5868,90.2562],'গফরগাঁও':[24.3937,90.5499],'গৌরীপুর':[24.7565,90.5861],'হালুয়াঘাট':[25.0841,90.3521],'ঈশ্বরগঞ্জ':[24.6448,90.5995],'মুক্তাগাছা':[24.7443,90.2055],'নান্দাইল':[24.5495,90.6768],'ফুলপুর':[24.9529,90.3529],'ত্রিশাল':[24.5637,90.4104],'তারাকান্দা':[24.8641,90.4634]},
            'জামালপুর':{'জামালপুর সদর':[24.8428,90.0152],'বকশীগঞ্জ':[25.2144,89.8522],'দেওয়ানগঞ্জ':[25.2680,89.7663],'ইসলামপুর':[25.0756,89.7631],'মাদারগঞ্জ':[24.8851,89.7418],'মেলান্দহ':[24.9560,89.8280],'সরিষাবাড়ী':[24.7216,89.8306]},
            'নেত্রকোণা':{'নেত্রকোণা সদর':[24.8872,90.7381],'আটপাড়া':[24.7940,90.8771],'বারহাট্টা':[24.9223,90.8851],'দুর্গাপুর':[25.0891,90.6833],'খালিয়াজুরী':[24.7050,91.1218],'কলমাকান্দা':[25.0776,90.8576],'কেন্দুয়া':[24.6780,90.8022],'মদন':[24.6783,90.9670],'মোহনগঞ্জ':[24.8279,91.0234],'পূর্বধলা':[24.9340,90.6029]},
            'শেরপুর':{'শেরপুর সদর':[24.9908,90.0216],'ঝিনাইগাতী':[25.1824,90.0541],'নকলা':[24.9580,90.1848],'নালিতাবাড়ী':[25.1173,90.1844],'শ্রীবরদী':[25.1648,89.9571]}
        };
        const WX_EN_ALIAS = { chittagong:'চট্টগ্রাম', comilla:'কুমিল্লা', jessore:'যশোর', bogra:'বগুড়া', barisal:'বরিশাল', coxbazar:'কক্সবাজার', coxsbazar:'কক্সবাজার', laxmipur:'লক্ষ্মীপুর', chapainawabganj:'চাঁপাইনবাবগঞ্জ', nawabganj:'চাঁপাইনবাবগঞ্জ', jhalakathi:'ঝালকাঠি', moulvibazar:'মৌলভীবাজার', netrakona:'নেত্রকোণা', khagrachari:'খাগড়াছড়ি' };

        const WX_BN_DIGITS = '০১২৩৪৫৬৭৮৯';
        const WX_WEEKDAYS = ['রবিবার','সোমবার','মঙ্গলবার','বুধবার','বৃহস্পতিবার','শুক্রবার','শনিবার'];
        const WX_MONTHS = ['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'];
        const wxBn = n => String(n).replace(/\d/g, d => WX_BN_DIGITS[d]);

        let weatherLastReq = null;      // শেষ রিকোয়েস্ট (Retry-এর জন্য)
        let weatherReqId = 0;
        let weatherSearchTimer = null;
        let weatherLoadedOnce = false;
        let wxMainAbort = null, wxSearchAbort = null;
        let wxSugItems = [];
        const wxCache = new Map();      // key -> {t, data}
        const WX_CACHE_MS = 5 * 60 * 1000;
        let wxState = { tz: 'Asia/Dhaka', sr: null, ss: null, ill: 50, wax: true, phase: 'day' };
        let wxClockTimer = null;

        /* ---------- জেলা খোঁজা ---------- */
        function wxDistInfo(bn) { const d = WX_DISTRICTS[bn]; return d ? { bn, lat: d[0], lon: d[1], en: d[2] } : null; }
        function wxFindDistrict(raw) {
            let v = String(raw || '').trim().replace(/\s*(জেলা|district|zila|zilla)\s*$/i, '').trim();
            if (!v) return null;
            if (WX_DISTRICTS[v]) return wxDistInfo(v);
            const low = v.toLowerCase().replace(/[^a-z]/g, '');
            if (low) {
                if (WX_EN_ALIAS[low]) return wxDistInfo(WX_EN_ALIAS[low]);
                for (const k in WX_DISTRICTS) if (WX_DISTRICTS[k][2].toLowerCase().replace(/[^a-z]/g, '') === low) return wxDistInfo(k);
            }
            for (const k in WX_DISTRICTS) if (v.includes(k) || k.includes(v)) return wxDistInfo(k);
            return null;
        }
        function wxNearestDistrict(lat, lon) {
            const R = 6371, rad = Math.PI / 180;
            let best = null, bd = 1e9;
            for (const k in WX_DISTRICTS) {
                const [la, lo] = WX_DISTRICTS[k];
                const a = Math.sin((la - lat) * rad / 2) ** 2 + Math.cos(lat * rad) * Math.cos(la * rad) * Math.sin((lo - lon) * rad / 2) ** 2;
                const d = 2 * R * Math.asin(Math.sqrt(a));
                if (d < bd) { bd = d; best = k; }
            }
            return { bn: best, km: bd };
        }
        const wxInBD = (lat, lon) => lat > 20.5 && lat < 26.8 && lon > 88.0 && lon < 92.8;

        /* ---------- সময় (বাংলাদেশ সময় / ১২-ঘণ্টা বাংলা) ---------- */
        function wxParts(tz) {
            const now = new Date();
            try {
                const f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', weekday: 'short' });
                const o = {}; f.formatToParts(now).forEach(p => { o[p.type] = p.value; });
                const wd = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(o.weekday);
                return { y: +o.year, mo: +o.month, d: +o.day, h: (+o.hour) % 24, m: +o.minute, wd: wd < 0 ? 0 : wd };
            } catch (e) {
                const u = new Date(now.getTime() + 6 * 3600 * 1000); // UTC+6 (বাংলাদেশ)
                return { y: u.getUTCFullYear(), mo: u.getUTCMonth() + 1, d: u.getUTCDate(), h: u.getUTCHours(), m: u.getUTCMinutes(), wd: u.getUTCDay() };
            }
        }
        function wxPeriod(h) {
            if (h >= 4 && h < 6) return 'ভোর';
            if (h >= 6 && h < 12) return 'সকাল';
            if (h >= 12 && h < 15) return 'দুপুর';
            if (h >= 15 && h < 17) return 'বিকাল';
            if (h >= 17 && h < 19) return 'সন্ধ্যা';
            return 'রাত';
        }
        function wxTimeBn(h, m) { return `${wxPeriod(h)} ${wxBn(h % 12 || 12)}:${wxBn(String(m).padStart(2, '0'))}`; }
        function wxParseAstro(t) {
            const m = /(\d+):(\d+)\s*(AM|PM)/i.exec(t || '');
            if (!m) return null;
            let h = (+m[1]) % 12; if (/PM/i.test(m[3])) h += 12;
            return h * 60 + (+m[2]);
        }
        function wxPhaseAt(min, sr, ss) {
            if (sr == null || ss == null) return (min >= 360 && min < 1080) ? 'day' : 'night';
            if (min >= sr - 35 && min < sr + 35) return 'dawn';
            if (min >= ss - 35 && min < ss + 35) return 'dusk';
            if (min >= sr + 35 && min < ss - 35) return 'day';
            return 'night';
        }
        function wxStampBn(raw) {
            const m = String(raw || '').match(/(\d{4})-(\d{2})-(\d{2})[ T](\d{1,2}):(\d{2})/);
            if (!m) return '';
            return `${wxBn(+m[3])} ${WX_MONTHS[+m[2] - 1]}, ${wxTimeBn(+m[4], +m[5])}`;
        }
        /* এই মুহূর্তের (বর্তমান) আবহাওয়ার জন্য কঠোর নিয়ম:
           "বৃষ্টির সম্ভাবনা/আশেপাশে" কোডকে (1063, 1066, 1069, 1072, 1087) বৃষ্টি চলছে বলে দেখানো হয় না।
           বৃষ্টির ছবি/অ্যানিমেশন শুধু তখনই, যখন মাপা বৃষ্টি (precip) অন্তত ০.১ মিমি অথবা কোড নিজেই সত্যিকারের বৃষ্টি বলছে। */
        function wxKindNow(code, text, precip, temp, cloud) {
            code = Number(code) || 0; precip = Number(precip) || 0; cloud = Number(cloud);
            const POSSIBLE = [1063, 1066, 1069, 1072, 1087];
            if (POSSIBLE.includes(code) && precip < 0.2) {
                const c = isNaN(cloud) ? 70 : cloud;
                const k = c >= 85 ? 'overcast' : c >= 50 ? 'cloudy' : 'partly';
                const base = k === 'overcast' ? { cover: .9, dark: .22 } : k === 'cloudy' ? { cover: .65, dark: .08 } : { cover: .38, dark: 0 };
                return Object.assign({ kind: k, rain: 0, snow: 0, fog: 0, possible: true }, base);
            }
            return wxKind(code, '', precip >= 0.1 ? precip : 0, temp);
        }
        /* দিনের পূর্বাভাসের আইকন: "বৃষ্টির সম্ভাবনা" কম (৫০% এর নিচে) হলে বৃষ্টির ছবি নয়; ছোট মাপের বৃষ্টি/লেখা দেখে ছবি ঠিক হয় না */
        function wxKindDay(day) {
            day = day || {};
            const code = Number(day.condition?.code) || 0;
            const chance = Number(day.daily_chance_of_rain) || 0, tp = Number(day.totalprecip_mm) || 0;
            if ([1063, 1066, 1069, 1072, 1087].includes(code) && chance < 50) return { kind: 'cloudy', cover: .65, dark: .08, rain: 0, snow: 0, fog: 0 };
            return wxKind(code, '', (chance >= 50 || tp >= 2) ? tp : 0, day.avgtemp_c);
        }
        function wxDayText(day) {
            const code = Number(day?.condition?.code) || 0, chance = Number(day?.daily_chance_of_rain) || 0;
            if ([1063, 1066, 1069, 1072, 1087].includes(code) && chance < 50) return 'আশেপাশে বৃষ্টির সম্ভাবনা';
            return day?.condition?.text || '—';
        }
        function wxBnAgo(epoch) {
            if (!epoch) return '';
            const m = Math.max(0, Math.floor((Date.now() / 1000 - Number(epoch)) / 60));
            if (m < 1) return 'এইমাত্র আপডেট';
            if (m < 60) return `${wxBn(m)} মিনিট আগের তথ্য`;
            return `${wxBn(Math.floor(m / 60))} ঘণ্টা আগের তথ্য`;
        }
        function wxPaintAgo() {
            const e = document.getElementById('weatherLastUpdated');
            if (!e || !wxState.updText) return;
            const ago = wxBnAgo(wxState.updEpoch);
            e.textContent = wxState.updText + (ago ? ' · ' + ago : '');
        }
        function wxFindUpazila(distRaw, upRaw) {
            const up = String(upRaw || '').trim(); if (!up) return null;
            const raw = String(distRaw || '').trim(), di = wxFindDistrict(raw);
            for (const dk of [raw, di && di.bn]) {
                const t = dk && WX_UPAZILAS[dk] && WX_UPAZILAS[dk][up];
                if (t) return { lat: t[0], lon: t[1], label: `${up}, ${dk}` };
            }
            return null;
        }
        let wxAutoTimer = null, wxAgoTimer = null;
        function wxAutoStart() {
            clearInterval(wxAutoTimer);
            wxAutoTimer = setInterval(() => {
                try {
                    if (document.visibilityState !== 'visible' || !weatherLastReq) return;
                    const c = document.getElementById('weatherCurrentCard');
                    if (!c || c.classList.contains('hidden') || c.offsetParent === null) return;
                    weatherLoad(weatherLastReq.lat, weatherLastReq.lon, weatherLastReq.meta, { force: true, silent: true });
                } catch (e) {}
            }, WX_CACHE_MS);
        }
        function wxTickClock() {
            const p = wxParts(wxState.tz);
            const isBD = wxState.tz === 'Asia/Dhaka';
            const el = document.getElementById('weatherLocalTime');
            if (el) el.textContent = `${isBD ? 'বাংলাদেশ সময়' : 'স্থানীয় সময়'}: ${WX_WEEKDAYS[p.wd]}, ${wxBn(p.d)} ${WX_MONTHS[p.mo - 1]} · ${wxTimeBn(p.h, p.m)}`;
            const ph = wxPhaseAt(p.h * 60 + p.m, wxState.sr, wxState.ss);
            if (ph !== wxState.phase) { wxState.phase = ph; try { WxScene.set(wxSceneTime()); } catch (e) {} }
        }
        function wxSceneTime() {
            const p = wxParts(wxState.tz), min = p.h * 60 + p.m, { sr, ss } = wxState;
            let sunP = .5, moonP = .5;
            if (sr != null && ss != null) {
                sunP = Math.max(0, Math.min(1, (min - sr) / Math.max(1, ss - sr)));
                const nightLen = ((sr + 1440 - ss) % 1440) || 720;
                moonP = Math.max(0, Math.min(1, (((min - ss) % 1440 + 1440) % 1440) / nightLen));
            }
            return { phase: wxState.phase, sunP, moonP, ill: wxState.ill, wax: wxState.wax };
        }

        /* ---------- আবহাওয়ার ধরন ---------- */
        function wxKind(code, text, precip, temp) {
            code = Number(code) || 0; text = String(text || '').toLowerCase(); precip = Number(precip) || 0;
            const inn = (arr) => arr.includes(code);
            if (inn([1087, 1273, 1276, 1279, 1282]) || /বজ্র|thunder/.test(text)) return { kind: 'thunder', cover: 1, dark: .9, rain: .8, snow: 0, fog: 0, thunder: true };
            if (inn([1066, 1069, 1072, 1114, 1117, 1204, 1207, 1210, 1213, 1216, 1219, 1222, 1225, 1237, 1249, 1252, 1255, 1258, 1261, 1264]) || /তুষার|snow|বরফ|sleet/.test(text)) return { kind: 'snow', cover: .9, dark: .1, rain: 0, snow: 1, fog: 0 };
            if (inn([1192, 1195, 1201, 1243, 1246]) || precip >= 4 || /ভারী বৃষ্টি|heavy rain|torrential/.test(text)) return { kind: 'heavyrain', cover: 1, dark: .55, rain: 1, snow: 0, fog: 0 };
            if (inn([1186, 1189])) return { kind: 'rain', cover: .95, dark: .38, rain: .65, snow: 0, fog: 0 };
            if (inn([1063, 1150, 1153, 1168, 1171, 1180, 1183, 1198, 1240]) || precip > 0 || /বৃষ্টি|rain|drizzle|shower/.test(text)) return { kind: 'rain', cover: .9, dark: .28, rain: .35, snow: 0, fog: 0 };
            if (inn([1135, 1147]) || /fog/.test(text)) return { kind: 'fog', cover: .55, dark: .05, rain: 0, snow: 0, fog: 1 };
            if (inn([1030]) || /কুয়াশা|mist|ধোঁয়া|haze/.test(text)) return { kind: 'mist', cover: .45, dark: .02, rain: 0, snow: 0, fog: .6 };
            if (code === 1009 || /overcast|ঘন মেঘ/.test(text)) return { kind: 'overcast', cover: .9, dark: .22, rain: 0, snow: 0, fog: 0 };
            if (code === 1006 || /মেঘ|cloud/.test(text) && code !== 1003) return { kind: 'cloudy', cover: .65, dark: .08, rain: 0, snow: 0, fog: 0 };
            if (code === 1003 || /আংশিক|partly/.test(text)) return { kind: 'partly', cover: .38, dark: 0, rain: 0, snow: 0, fog: 0 };
            return { kind: 'clear', cover: .05, dark: 0, rain: 0, snow: 0, fog: 0 };
        }

        /* ---------- প্রফেশনাল SVG আইকন ---------- */
        function wxIcon(kind, isDay) {
            const CL = (fill, tr) => `<g class="wxi-cloud" ${tr ? `transform="${tr}"` : ''} fill="url(#${fill})"><circle cx="25" cy="38" r="10"/><circle cx="36" cy="31" r="12"/><circle cx="47" cy="39" r="9"/><rect x="15" y="37" width="40" height="11" rx="5.5"/></g>`;
            const SUN = (cx, cy, r, rays) => `<g transform="translate(${cx} ${cy})"><g class="wxi-rays" stroke="#ffc83d" stroke-width="3" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(a => `<line x1="0" y1="${-(r + 5)}" x2="0" y2="${-(r + 5 + rays)}" transform="rotate(${a})"/>`).join('')}</g><circle r="${r}" fill="url(#wxg-sun)"/></g>`;
            const MOON = (tr) => `<g ${tr ? `transform="${tr}"` : ''}><path d="M38 12a19 19 0 1 0 14 31A16 16 0 0 1 38 12z" fill="url(#wxg-moon)"/><circle class="wxi-tw" cx="50" cy="16" r="1.6" fill="#fff"/><circle class="wxi-tw t2" cx="56" cy="27" r="1.2" fill="#fff"/></g>`;
            let body = '';
            switch (kind) {
                case 'clear': body = isDay ? SUN(32, 32, 12, 7) : MOON(); break;
                case 'partly': body = (isDay ? SUN(24, 24, 9, 5) : MOON('translate(-12 -8) scale(.8)')) + CL('wxg-cloud', 'translate(3 5)'); break;
                case 'cloudy': body = CL('wxg-cloud-d', 'translate(-6 -6) scale(.85)') + CL('wxg-cloud', 'translate(4 4)'); break;
                case 'overcast': body = CL('wxg-cloud-d', 'translate(-5 -5) scale(.85)') + CL('wxg-cloud-d', 'translate(3 5)'); break;
                case 'rain': case 'heavyrain': {
                    const n = kind === 'heavyrain' ? 4 : 3;
                    let drops = ''; for (let i = 0; i < n; i++) { const x = 22 + i * (kind === 'heavyrain' ? 7 : 10); drops += `<line class="wxi-drop d${i}" x1="${x}" y1="50" x2="${x - 3}" y2="57" stroke="#5ab4ff" stroke-width="2.8" stroke-linecap="round"/>`; }
                    body = CL('wxg-cloud-d', 'translate(0 -6)') + drops; break; }
                case 'thunder': body = CL('wxg-cloud-d', 'translate(0 -7)') + `<path class="wxi-bolt" d="M35 38 L26 53 H32 L29 63 L42 46 H35 L39 38Z" fill="#ffd23f" stroke="#ff9a1f" stroke-width=".8" stroke-linejoin="round"/>`; break;
                case 'snow': body = CL('wxg-cloud', 'translate(0 -6)') + [24, 34, 44].map((x, i) => `<circle class="wxi-flake f${i}" cx="${x}" cy="52" r="2.4" fill="#fff"/>`).join(''); break;
                case 'fog': case 'mist': body = CL('wxg-cloud', 'translate(0 -8)') + [50, 55, 60].map((y, i) => `<line class="wxi-fog fg${i}" x1="${16 + i * 3}" y1="${y}" x2="${46 + i * 3}" y2="${y}" stroke="#dbe4ee" stroke-width="3" stroke-linecap="round"/>`).join(''); break;
                default: body = SUN(32, 32, 12, 7);
            }
            return `<svg viewBox="0 0 64 64" class="wxi" aria-hidden="true">${body}</svg>`;
        }

        /* ---------- আবহাওয়া অনুযায়ী মজার কথা ---------- */
        function wxFunLines(o) {
            const L = [];
            const add = (arr, n, tag) => { arr.slice().sort(() => Math.random() - .5).slice(0, n).forEach(([e, t]) => L.push({ e, t, tag })); };
            const tm = o.tom;
            if (tm) {
                const ch = tm.chance || 0;
                if (ch >= 60) add([
                    ['umbrella', `কালকে ছাতা নিয়ে বের হন — বৃষ্টির সম্ভাবনা ${ch}%!`],
                    ['bowl', 'বৃষ্টির দিনে খিচুড়ি আর ইলিশ ভাজা — আজই বাজার সেরে রাখুন'],
                    ['shoe', 'কালকে নতুন জুতা তুলে রাখুন, কাদাপানিতে মন খারাপ হবে'],
                    ['shirt', 'কালকের জন্য কাপড় রোদে শুকাতে দেবেন না, বৃষ্টি সব ভিজিয়ে দিতে পারে'],
                    ['backpack', 'ব্যাগে রেইনকোট বা পলিথিন রাখুন, বই-খাতা ভিজলে মুশকিল!'],
                    ['bus', 'বৃষ্টিতে রাস্তায় জ্যাম হতে পারে, একটু আগে রওনা দিন']], 4, 'আগামীকাল');
                else if (ch >= 30) add([
                    ['cloud-sun', 'কালকে বৃষ্টি আসতে পারে — ছাতাটা ব্যাগে রাখলে ক্ষতি নেই'],
                    ['cloud', 'আকাশের মেজাজের ভরসা নেই, বের হওয়ার আগে একবার আকাশটা দেখে নিন'],
                    ['shirt', 'কালকে হালকা জ্যাকেট বা ওড়না সঙ্গে রাখুন']], 2, 'আগামীকাল');
                else add([
                    ['smile', 'কালকে বৃষ্টির ভয় নেই — ছাতা বাসায় রেখে নির্ভয়ে ঘুরুন'],
                    ['shirt', 'কালকে কাপড় ধোয়ার সেরা দিন, রোদে ঝটপট শুকিয়ে যাবে']], 2, 'আগামীকাল');
                if (tm.max >= 33) add([
                    ['cup', 'কালকে গরম বেশি — সাথে পানির বোতল রাখুন'],
                    ['sun', 'রোদে বের হলে টুপি বা ছাতা মাথায় দিন'],
                    ['droplet', 'ডাবের পানি বা লেবুর শরবতে শরীর ঠান্ডা রাখুন']], 2, 'আগামীকাল');
                if (tm.min <= 16) add([
                    ['shirt', 'কালকে সকালে বেশ ঠান্ডা — হালকা সোয়েটার গায়ে দিন'],
                    ['bowl', 'শীতের দিনে ভাপা পিঠা আর খেজুরের রসের কথা মনে পড়ছে না?']], 1, 'আগামীকাল');
            }
            const c = o.cur;
            if (c.thunder) add([['bolt', 'বজ্রপাতের সময় খোলা মাঠে বা গাছের নিচে দাঁড়াবেন না'], ['home', 'ঝড়-বৃষ্টিতে নিরাপদ আশ্রয়ে থাকুন, দরকার ছাড়া বের হবেন না'], ['plug', 'ঝড়ের সময় ফোন চার্জে দিয়ে কথা বলা এড়িয়ে চলুন']], 2, 'এখন');
            if (c.fog) add([['car', 'কুয়াশায় রাস্তা ঝাপসা — গাড়ি চালালে হেডলাইট জ্বালান'], ['mask', 'কুয়াশায় ধুলাবালি বেশি, বাইরে গেলে মাস্ক পরুন']], 2, 'এখন');
            if (c.rain > 0 && !c.thunder) add([['cloud-rain', 'এখন বৃষ্টি হচ্ছে — জানালার পাশে বসে চায়ের কাপে চুমুক দেওয়ার সময়'], ['music', 'বৃষ্টির শব্দে পুরনো গান শুনলে মন ভালো হয়ে যায়']], 1, 'এখন');
            if (c.temp <= 17) add([['coffee', 'এমন ঠান্ডায় গরম চায়ের কাপই আসল সঙ্গী'], ['bed', 'কম্বলের নিচে আজ ঘুম বেশি মিষ্টি লাগবে']], 1, 'এখন');
            if (c.temp >= 34) add([['flame', 'বাইরে বেশ গরম — দুপুরে অকারণে রোদে ঘুরবেন না']], 1, 'এখন');
            if (c.uv >= 8) add([['bottle', 'ইউভি অনেক বেশি — সানস্ক্রিন বা ছাতা ব্যবহার করুন']], 1, 'এখন');
            if (c.humidity >= 85) add([['droplets', 'আর্দ্রতা বেশি, গা চিটচিট করবে — ফ্যান ছেড়ে বসুন']], 1, 'এখন');
            if (c.wind >= 25) add([['wind', 'বাতাস জোরালো — ঘুড়ি ওড়ানোর পারফেক্ট দিন! তবে ছাতা সামলে']], 1, 'এখন');
            if (c.night) add([['moon', 'রাত হয়েছে — মোবাইল রেখে আজ তাড়াতাড়ি ঘুমিয়ে পড়ুন'], ['star', 'আকাশ পরিষ্কার থাকলে একটু তারা গুনে দেখুন']], 1, 'এখন');
            else if (c.kind === 'clear' || c.kind === 'partly') add([['sun', 'চমৎকার আবহাওয়া — বন্ধুদের সাথে চা-আড্ডার জন্য পারফেক্ট'], ['walk', 'আজ একটু হেঁটে আসুন, শরীরও ভালো থাকবে মনও']], 1, 'এখন');
            const fill = [['droplet', 'দিনে অন্তত ৮ গ্লাস পানি খেতে ভুলবেন না'], ['mobile', 'বের হওয়ার আগে একবার আবহাওয়া দেখে নিন — ঠিক যেমন এখন দেখছেন'], ['leaf', 'আবহাওয়া যেমনই হোক, হাসিমুখে দিন শুরু করুন'], ['sparkles', 'বাইরে থেকে ফিরে হাত ধুতে ভুলবেন না']];
            add(fill, Math.max(0, 6 - L.length), 'টিপস');
            const seen = new Set();
            return L.filter(x => !seen.has(x.t) && seen.add(x.t)).slice(0, 8);
        }
        let wxFunList = [], wxFunIdx = 0, wxFunTimer = null;
        function wxFunShow(i) {
            const card = document.getElementById('weatherFunCard'); if (!card || !wxFunList.length) return;
            wxFunIdx = (i + wxFunList.length) % wxFunList.length;
            const it = wxFunList[wxFunIdx];
            const box = card.querySelector('.wx-fun-body');
            box.classList.add('out');
            setTimeout(() => {
                card.querySelector('.wx-fun-emoji').innerHTML = '<svg class="ic" aria-hidden="true"><use href="#i-' + it.e + '"/></svg>';
                card.querySelector('.wx-fun-tag').textContent = it.tag;
                card.querySelector('.wx-fun-text').textContent = it.t;
                card.querySelector('.wx-fun-dots').innerHTML = wxFunList.map((_, k) => `<i class="${k === wxFunIdx ? 'on' : ''}"></i>`).join('');
                box.classList.remove('out');
            }, 220);
        }
        window.weatherFunNext = () => { wxFunShow(wxFunIdx + 1); wxFunRestart(); };
        function wxFunRestart() {
            clearInterval(wxFunTimer);
            wxFunTimer = setInterval(() => {
                const v = document.getElementById('view-weather');
                if (!v || v.classList.contains('hidden') || document.hidden) return;
                wxFunShow(wxFunIdx + 1);
            }, 6500);
        }
        function wxFunSet(list) {
            wxFunList = list; wxFunIdx = 0;
            const card = document.getElementById('weatherFunCard');
            if (!card) return;
            if (!list.length) { card.classList.add('hidden'); return; }
            card.classList.remove('hidden');
            const it = list[0];
            card.querySelector('.wx-fun-emoji').innerHTML = '<svg class="ic" aria-hidden="true"><use href="#i-' + it.e + '"/></svg>';
            card.querySelector('.wx-fun-tag').textContent = it.tag;
            card.querySelector('.wx-fun-text').textContent = it.t;
            card.querySelector('.wx-fun-dots').innerHTML = list.map((_, k) => `<i class="${k === 0 ? 'on' : ''}"></i>`).join('');
            wxFunRestart();
        }

        /* =====================================================================
           WxScene — ক্যানভাস ভিত্তিক বাস্তবধর্মী আবহাওয়া দৃশ্য
           (আকাশের গ্রেডিয়েন্ট, সূর্য/চাঁদ/তারা, নরম মেঘ, বৃষ্টি, কাচে পানির ফোঁটা,
            বজ্রপাত, কুয়াশা, তুষার)
           ===================================================================== */
        const WxScene = (() => {
            const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
            const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
            const shade = (a, f) => a.map(v => v * f);
            const rgba = (a, al) => `rgba(${a[0] | 0},${a[1] | 0},${a[2] | 0},${al})`;
            const rnd = (seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647);
            const BASE = { day: ['#1672d0', '#4aa6ee', '#b6e2f8'], dawn: ['#35457f', '#d9806f', '#ffd7a3'], dusk: ['#28366e', '#bf5468', '#ffb067'], night: ['#040918', '#0b1838', '#1a2d58'] };
            const GREY = { day: ['#6d7c8b', '#92a0ad', '#c1cad2'], dawn: ['#4b5266', '#8c8189', '#c7ae9a'], dusk: ['#3f4559', '#85737d', '#c29a86'], night: ['#0a1019', '#121a26', '#1d2836'] };
            const CLOUD = { day: ['#ffffff', '#b4c2d3'], dawn: ['#ffe2c4', '#9d7a98'], dusk: ['#ffc89a', '#7a5679'], night: ['#8493b2', '#1e2a45'] };
            const CLOUDG = { day: ['#cdd4dc', '#76808c'], dawn: ['#b9aeb3', '#6f6670'], dusk: ['#b59a94', '#5f5360'], night: ['#4a566b', '#171e2d'] };
            const FOGC = { day: '#e6edf2', dawn: '#f0d9cf', dusk: '#e0c3bf', night: '#4a5a74' };

            let cv, ctx, W = 0, H = 0, dpr = 1, raf = 0, running = false, visible = true, last = 0, t = 0, io = null, ro = null;
            const reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
            const P = { kind: 'clear', cover: .05, dark: 0, rain: 0, snow: 0, fog: 0, thunder: false, wind: 8, phase: 'day', sunP: .5, moonP: .5, ill: 60, wax: true };
            let sprites = [], clouds = [], drops = [], glass = [], flakes = [], stars = [], fogSpr = null, fogBanks = [], moonSpr = null;
            let bolt = null, flash = 0, nextBolt = 3, shoot = null, nextShoot = 6;

            const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
            function blob(x, px, py, r, col, a) {
                const g = x.createRadialGradient(px, py, r * .1, px, py, r);
                g.addColorStop(0, rgba(col, a)); g.addColorStop(.6, rgba(col, a * .72)); g.addColorStop(1, rgba(col, 0));
                x.fillStyle = g; x.beginPath(); x.arc(px, py, r, 0, 6.2832); x.fill();
            }
            function cloudColors() {
                const base = CLOUD[P.phase], grey = CLOUDG[P.phase], k = Math.min(1, P.cover * .95);
                const f = 1 - P.dark * .55;
                return [shade(mix(hex(base[0]), hex(grey[0]), k), f), shade(mix(hex(base[1]), hex(grey[1]), k), f)];
            }
            function makeCloud(seed, top, bot) {
                const w = 300, h = 140, c = mk(w, h), x = c.getContext('2d'), r = rnd(seed), puffs = [];
                const n = 16 + Math.floor(r() * 8);
                for (let i = 0; i < n; i++) {
                    const px = w * (.18 + .64 * r()), spread = 1 - Math.abs(px / w - .5) * 1.7;
                    const rad = h * (.16 + .22 * r()) * (.55 + spread * .6);
                    puffs.push([px, h * (.64 - .34 * spread * r()), rad]);
                }
                for (let i = 0; i < 6; i++) puffs.push([w * (.2 + .12 * i), h * .68, h * .16]);
                puffs.forEach(([px, py, rad]) => blob(x, px, py, rad, bot, .95));
                puffs.forEach(([px, py, rad]) => blob(x, px - rad * .12, py - rad * .3, rad * .78, top, .82));
                x.globalCompositeOperation = 'destination-out';
                const g = x.createLinearGradient(0, h * .74, 0, h); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)');
                x.fillStyle = g; x.fillRect(0, h * .74, w, h * .26);
                return c;
            }
            function makeMoon() {
                const s = 160, c = mk(s, s), x = c.getContext('2d'), r = 62, cx = 80, cy = 80;
                const g = x.createRadialGradient(cx - 18, cy - 18, 8, cx, cy, r); g.addColorStop(0, '#fffef4'); g.addColorStop(1, '#d6dcea');
                x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 6.2832); x.fill();
                [[-22, -14, 13], [14, 10, 17], [-6, 28, 9], [26, -26, 8], [-30, 16, 7]].forEach(([dx, dy, rr]) => blob(x, cx + dx, cy + dy, rr, [150, 160, 182], .35));
                const k = Math.max(0, Math.min(1, P.ill / 100));
                if (k < .985) {
                    x.globalCompositeOperation = 'destination-out';
                    const sx = cx + (P.wax ? -1 : 1) * 2 * r * k;
                    const sg = x.createRadialGradient(sx, cy, r * .86, sx, cy, r * 1.06); sg.addColorStop(0, 'rgba(0,0,0,1)'); sg.addColorStop(1, 'rgba(0,0,0,0)');
                    x.fillStyle = sg; x.beginPath(); x.arc(sx, cy, r * 1.08, 0, 6.2832); x.fill();
                    x.globalCompositeOperation = 'destination-over';
                    x.fillStyle = 'rgba(170,185,215,.16)'; x.beginPath(); x.arc(cx, cy, r, 0, 6.2832); x.fill();
                }
                return c;
            }
            function makeFog() {
                const w = 640, h = 190, c = mk(w, h), x = c.getContext('2d'), r = rnd(77), col = hex(FOGC[P.phase]);
                for (let i = 0; i < 26; i++) blob(x, w * r(), h * (.3 + .4 * r()), h * (.28 + .3 * r()), col, .2);
                return c;
            }
            function skyColors() {
                const b = BASE[P.phase].map(hex), g = GREY[P.phase].map(hex);
                const f = 1 - P.dark * (P.phase === 'night' ? .5 : .62);
                const fc = hex(FOGC[P.phase]);
                return b.map((c, i) => {
                    let m = shade(mix(c, g[i], P.cover), f);
                    if (P.fog > 0) m = mix(m, shade(fc, P.phase === 'night' ? .55 : .8), P.fog * .5);
                    return m;
                });
            }

            function rebuild() {
                if (!W) return;
                const [top, bot] = cloudColors();
                sprites = [1, 2, 3, 4].map(i => makeCloud(i * 977, top, bot));
                const night = P.phase === 'night';
                let cnt = Math.round(2 + P.cover * 9);
                if (P.kind === 'clear') cnt = night ? 1 : 3;
                const r = rnd(4242), sc0 = Math.max(.7, W / 360);
                clouds = [];
                for (let i = 0; i < cnt; i++) {
                    const sc = (.7 + r() * 1.3) * sc0;
                    clouds.push({ s: Math.floor(r() * 4), x: r() * (W + 300 * sc) - 300 * sc * .5, y: H * (.0 + r() * .5), sc, sp: (5 + r() * 9) * (.5 + P.wind / 22), a: .55 + r() * .4, front: r() > .5 });
                }
                clouds.sort((a, b) => a.sc - b.sc);
                // বৃষ্টির রেখা
                const area = (W * H) / (360 * 300);
                const dn = P.rain > 0 ? Math.max(40, Math.min(420, Math.round((50 + 280 * P.rain) * area))) : 0;
                drops = Array.from({ length: dn }, () => { const z = .4 + Math.random() * .6; return { x: Math.random() * (W + 80) - 40, y: Math.random() * H, z, len: 9 + z * 20, sp: 520 + z * 620 }; });
                // কাচে পানির ফোঁটা
                const gn = P.rain > 0 ? Math.round((8 + P.rain * 14) * Math.min(1.4, area)) : 0;
                glass = Array.from({ length: gn }, () => ({ x: Math.random() * W, y: Math.random() * H * .95, r: 1.6 + Math.random() * 2.8, vy: 0, wait: Math.random() * 6, sliding: false, dist: 0, trail: 0 }));
                flakes = P.snow > 0 ? Array.from({ length: Math.round(90 * area) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: .8 + Math.random() * 2.6, sp: 25 + Math.random() * 55, ph: Math.random() * 6.28 })) : [];
                if (!stars.length || stars.length !== 110) stars = Array.from({ length: 110 }, () => ({ x: Math.random(), y: Math.random() * .75, r: .4 + Math.random() * 1.1, ph: Math.random() * 6.28, sp: 1 + Math.random() * 2.5 }));
                moonSpr = makeMoon();
                fogSpr = P.fog > 0 ? makeFog() : null;
                fogBanks = P.fog > 0 ? [0, 1, 2, 3].map(i => ({ y: H * (.18 + i * .22), x: -Math.random() * 300, sp: (i % 2 ? -1 : 1) * (4 + Math.random() * 7), a: P.fog * (.55 + Math.random() * .35), sc: 1 + Math.random() * .6 })) : [];
            }

            function resize() {
                if (!cv) return;
                const w = cv.clientWidth, h = cv.clientHeight;
                if (w < 10 || h < 10) return;
                dpr = Math.min(2, window.devicePixelRatio || 1);
                if (Math.abs(w - W) > 1 || Math.abs(h - H) > 1) {
                    W = w; H = h; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
                    rebuild();
                }
            }

            function genBolt(x1, y1, x2, y2, d, out) {
                const L = Math.hypot(x2 - x1, y2 - y1);
                if (d <= 0 || L < 8) { out.push([x2, y2]); return; }
                const mx = (x1 + x2) / 2 + (Math.random() - .5) * L * .5, my = (y1 + y2) / 2 + (Math.random() - .5) * 8;
                genBolt(x1, y1, mx, my, d - 1, out); genBolt(mx, my, x2, y2, d - 1, out);
            }
            function newBolt() {
                const x0 = W * (.15 + Math.random() * .7), y1 = H * (.5 + Math.random() * .3);
                const main = [[x0, 0]]; genBolt(x0, 0, x0 + (Math.random() - .5) * 80, y1, 5, main);
                const br = [];
                for (let i = 0; i < 2; i++) {
                    const p = main[Math.floor(main.length * (.3 + Math.random() * .4))], pts = [p];
                    genBolt(p[0], p[1], p[0] + (Math.random() - .5) * 120, p[1] + 50 + Math.random() * 60, 3, pts); br.push(pts);
                }
                bolt = { main, br, life: 0 };
                flash = 1;
            }

            function update(dt) {
                t += dt;
                const slant = Math.min(.55, P.wind / 70) + .08;
                clouds.forEach(c => { c.x += c.sp * dt; if (c.x > W + 20) c.x = -300 * c.sc; });
                drops.forEach(d => { d.y += d.sp * dt; d.x += d.sp * slant * dt; if (d.y > H + 20) { d.y = -d.len; d.x = Math.random() * (W + 80) - 60; } });
                glass.forEach(g => {
                    g.wait -= dt;
                    if (g.sliding) {
                        g.vy = Math.min(75, g.vy + 65 * dt); g.y += g.vy * dt; g.trail += g.vy * dt; g.dist -= g.vy * dt;
                        if (g.dist <= 0) { g.sliding = false; g.vy = 0; g.wait = 2 + Math.random() * 6; }
                    } else {
                        if (g.wait <= 0) { g.sliding = true; g.dist = 25 + Math.random() * 110; g.vy = 8; }
                        if (g.trail > 0) g.trail = Math.max(0, g.trail - 9 * dt);
                    }
                    if (g.y > H + 10) { g.y = -4; g.x = Math.random() * W; g.trail = 0; g.sliding = false; g.wait = 1 + Math.random() * 4; }
                });
                flakes.forEach(f => { f.y += f.sp * dt; f.x += Math.sin(t * .8 + f.ph) * 14 * dt + P.wind * .3 * dt; if (f.y > H + 6) { f.y = -6; f.x = Math.random() * W; } if (f.x > W + 6) f.x = -6; });
                fogBanks.forEach(b => { b.x += b.sp * dt; const w = 640 * b.sc; if (b.x > W) b.x = -w; if (b.x < -w) b.x = W; });
                if (P.thunder) {
                    nextBolt -= dt;
                    if (nextBolt <= 0) { if (Math.random() < .6) newBolt(); else flash = .8; nextBolt = 3 + Math.random() * 6; }
                }
                if (bolt) { bolt.life += dt; if (bolt.life > .5) bolt = null; }
                flash = Math.max(0, flash - dt * 2.6);
                if (P.phase === 'night' && P.cover < .3) {
                    nextShoot -= dt;
                    if (nextShoot <= 0 && !shoot) { shoot = { x: W * (.2 + Math.random() * .6), y: H * (.05 + Math.random() * .25), life: 0 }; nextShoot = 7 + Math.random() * 9; }
                }
                if (shoot) { shoot.life += dt; if (shoot.life > .8) shoot = null; }
            }

            function draw() {
                if (!ctx || !W) return;
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                ctx.clearRect(0, 0, W, H);
                // আকাশ
                const sc = skyColors();
                const sg = ctx.createLinearGradient(0, 0, 0, H);
                sg.addColorStop(0, rgba(sc[0], 1)); sg.addColorStop(.55, rgba(sc[1], 1)); sg.addColorStop(1, rgba(sc[2], 1));
                ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);

                const clear = 1 - Math.min(1, P.cover * 1.05);
                // তারা
                const sa = P.phase === 'night' ? clear : (P.phase === 'dawn' || P.phase === 'dusk') ? clear * .25 : 0;
                if (sa > .02) {
                    stars.forEach(s => {
                        const a = sa * (.55 + .45 * Math.sin(t * s.sp + s.ph));
                        ctx.fillStyle = `rgba(255,255,255,${a})`; ctx.beginPath(); ctx.arc(s.x * W, s.y * H, s.r, 0, 6.2832); ctx.fill();
                        if (s.r > 1.2) { ctx.fillStyle = `rgba(200,220,255,${a * .25})`; ctx.beginPath(); ctx.arc(s.x * W, s.y * H, s.r * 3, 0, 6.2832); ctx.fill(); }
                    });
                    if (shoot) {
                        const p = shoot.life / .8, x = shoot.x + p * 150, y = shoot.y + p * 70, a = Math.sin(p * Math.PI);
                        const g = ctx.createLinearGradient(x, y, x - 60, y - 28); g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(1, 'rgba(255,255,255,0)');
                        ctx.strokeStyle = g; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 60, y - 28); ctx.stroke();
                    }
                }
                // চাঁদ
                if (P.phase === 'night') {
                    const a = Math.max(.12, 1 - P.cover * .88), mx = W * (.14 + .72 * P.moonP), my = H * (.52 - .4 * Math.sin(Math.PI * P.moonP)) + 6;
                    const gl = ctx.createRadialGradient(mx, my, 6, mx, my, W * .42);
                    gl.addColorStop(0, `rgba(190,210,255,${.32 * a})`); gl.addColorStop(1, 'rgba(190,210,255,0)');
                    ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H);
                    ctx.globalAlpha = a; ctx.drawImage(moonSpr, mx - 24, my - 24, 48, 48); ctx.globalAlpha = 1;
                }
                // সূর্য
                if (P.phase !== 'night') {
                    const a = Math.max(0, 1 - P.cover * .92), sx = W * (.1 + .8 * P.sunP), sy = H * (.58 - .46 * Math.sin(Math.PI * P.sunP)) + 4;
                    if (a > .03) {
                        const warm = P.phase === 'day' ? [255, 236, 170] : [255, 150, 90];
                        const gl = ctx.createRadialGradient(sx, sy, 4, sx, sy, W * .62);
                        gl.addColorStop(0, rgba(warm, .55 * a)); gl.addColorStop(.25, rgba(warm, .22 * a)); gl.addColorStop(1, rgba(warm, 0));
                        ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H);
                        if (P.cover < .55) {
                            ctx.save(); ctx.translate(sx, sy); ctx.rotate(t * .03); ctx.globalCompositeOperation = 'lighter';
                            for (let i = 0; i < 10; i++) {
                                ctx.rotate(6.2832 / 10);
                                const rg = ctx.createLinearGradient(0, 0, 0, -W * .8); rg.addColorStop(0, rgba(warm, .13 * a)); rg.addColorStop(1, rgba(warm, 0));
                                ctx.fillStyle = rg; ctx.beginPath(); ctx.moveTo(-5, 0); ctx.lineTo(5, 0); ctx.lineTo(20, -W * .8); ctx.lineTo(-20, -W * .8); ctx.fill();
                            }
                            ctx.restore();
                        }
                        const core = ctx.createRadialGradient(sx, sy, 0, sx, sy, 24);
                        core.addColorStop(0, `rgba(255,255,245,${a})`); core.addColorStop(.5, rgba(P.phase === 'day' ? [255, 238, 160] : [255, 170, 100], .95 * a)); core.addColorStop(1, rgba(warm, 0));
                        ctx.fillStyle = core; ctx.beginPath(); ctx.arc(sx, sy, 24, 0, 6.2832); ctx.fill();
                    }
                }
                // মেঘ (পেছনের স্তর)
                const ca = .35 + .65 * Math.min(1, P.cover * 1.6);
                const drawCloud = c => { ctx.globalAlpha = c.a * ca; ctx.drawImage(sprites[c.s], c.x, c.y, 300 * c.sc, 140 * c.sc); };
                clouds.forEach(c => { if (!c.front) drawCloud(c); });
                // ঘন মেঘের ছাদ
                if (P.cover > .6) {
                    ctx.globalAlpha = 1;
                    const dk = shade(hex(GREY[P.phase][0]), (P.phase === 'night' ? .55 : .7) * (1 - P.dark * .5));
                    const cg = ctx.createLinearGradient(0, 0, 0, H * .62);
                    cg.addColorStop(0, rgba(dk, .75 * Math.min(1, (P.cover - .5) * 2))); cg.addColorStop(1, rgba(dk, 0));
                    ctx.fillStyle = cg; ctx.fillRect(0, 0, W, H * .62);
                }
                clouds.forEach(c => { if (c.front) drawCloud(c); });
                ctx.globalAlpha = 1;
                // কুয়াশা
                if (P.fog > 0 && fogSpr) {
                    fogBanks.forEach(b => { ctx.globalAlpha = b.a; ctx.drawImage(fogSpr, b.x, b.y, 640 * b.sc, 190 * b.sc); });
                    ctx.globalAlpha = 1;
                    const fc = hex(FOGC[P.phase]), vg = ctx.createLinearGradient(0, 0, 0, H);
                    vg.addColorStop(0, rgba(fc, .06 * P.fog)); vg.addColorStop(1, rgba(fc, .34 * P.fog));
                    ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
                }
                // বৃষ্টি
                if (drops.length) {
                    const slant = Math.min(.55, P.wind / 70) + .08;
                    [[.7, .22, .8], [1.01, .5, 1.4]].forEach(([zmax, al, lw], bi) => {
                        ctx.strokeStyle = `rgba(205,228,255,${al})`; ctx.lineWidth = lw; ctx.beginPath();
                        drops.forEach(d => { if ((bi === 0 && d.z <= .7) || (bi === 1 && d.z > .7)) { ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - d.len * slant, d.y - d.len); } });
                        ctx.stroke();
                    });
                    const mg = ctx.createLinearGradient(0, H * .7, 0, H); mg.addColorStop(0, 'rgba(220,235,255,0)'); mg.addColorStop(1, `rgba(220,235,255,${.12 * P.rain})`);
                    ctx.fillStyle = mg; ctx.fillRect(0, H * .7, W, H * .3);
                }
                // তুষার
                flakes.forEach(f => { ctx.fillStyle = `rgba(255,255,255,${.4 + f.r * .18})`; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.2832); ctx.fill(); });
                // বজ্রপাত
                if (bolt) {
                    const l = bolt.life, a = l < .08 ? 1 : l < .14 ? .25 : l < .22 ? 1 : Math.max(0, 1 - (l - .22) / .28);
                    const strokePts = (pts, w, al) => { ctx.lineWidth = w; ctx.strokeStyle = `rgba(255,255,255,${al})`; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); };
                    ctx.save(); ctx.lineJoin = 'round'; ctx.shadowColor = 'rgba(160,195,255,.95)'; ctx.shadowBlur = 18;
                    strokePts(bolt.main, 2.6, a); bolt.br.forEach(b => strokePts(b, 1.4, a * .8));
                    ctx.restore();
                }
                if (flash > .01) { ctx.fillStyle = `rgba(205,220,255,${flash * .38})`; ctx.fillRect(0, 0, W, H); }
                // কাচে পানির ফোঁটা
                glass.forEach(g => {
                    if (g.trail > 0) { ctx.strokeStyle = 'rgba(255,255,255,.10)'; ctx.lineWidth = g.r * .8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(g.x, g.y - g.trail); ctx.lineTo(g.x, g.y); ctx.stroke(); }
                    const gr = ctx.createRadialGradient(g.x - g.r * .3, g.y - g.r * .35, g.r * .1, g.x, g.y, g.r * 1.05);
                    gr.addColorStop(0, 'rgba(255,255,255,.6)'); gr.addColorStop(.4, 'rgba(255,255,255,.07)'); gr.addColorStop(1, 'rgba(255,255,255,.3)');
                    ctx.fillStyle = gr; ctx.beginPath(); ctx.ellipse(g.x, g.y, g.r * .82, g.r * 1.05, 0, 0, 6.2832); ctx.fill();
                });
                // ভিগনেট
                const vg2 = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .35, W / 2, H / 2, Math.max(W, H) * .75);
                vg2.addColorStop(0, 'rgba(0,0,0,0)'); vg2.addColorStop(1, 'rgba(0,0,0,.28)');
                ctx.fillStyle = vg2; ctx.fillRect(0, 0, W, H);
            }

            function loop(ts) {
                if (!running) return;
                raf = requestAnimationFrame(loop);
                const dt = Math.min(.05, (ts - last) / 1000); last = ts;
                if (dt <= 0) return;
                if (!W) resize();
                if (!W) return;
                update(dt); draw();
            }
            function start() {
                if (running || reduced || !cv || !visible || document.hidden) return;
                running = true; last = performance.now(); raf = requestAnimationFrame(loop);
            }
            function stop() { running = false; cancelAnimationFrame(raf); }

            return {
                mount(canvas) {
                    if (cv === canvas) return;
                    cv = canvas; ctx = cv.getContext('2d');
                    if ('ResizeObserver' in window) { ro = new ResizeObserver(() => { resize(); if (!running) draw(); }); ro.observe(cv); }
                    if ('IntersectionObserver' in window) { io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) { resize(); start(); } else stop(); }, { threshold: .01 }); io.observe(cv); }
                    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else start(); });
                },
                set(p) { Object.assign(P, p); resize(); rebuild(); if (W) { draw(); start(); } },
                _P: P, _draw: draw, _resize: resize, _update: update
            };
        })();

        /* ---------- UI সাহায্যকারী ---------- */
        function weatherHideAll() {
            ['weatherLoading', 'weatherError', 'weatherCurrentCard', 'weatherFunCard', 'weatherTomorrowCard', 'weatherForecastCard', 'weatherDistrictTip'].forEach(id => document.getElementById(id)?.classList.add('hidden'));
            document.getElementById('weatherSuggestions')?.classList.add('hidden');
        }
        function weatherShowLoading() { weatherHideAll(); document.getElementById('weatherLoading')?.classList.remove('hidden'); }
        function weatherShowError(msg) {
            weatherHideAll();
            const t = document.getElementById('weatherErrorText');
            if (t) t.textContent = msg || 'আবহাওয়া পাওয়া যায়নি। ইন্টারনেট চেক করে আবার চেষ্টা করুন।';
            document.getElementById('weatherError')?.classList.remove('hidden');
        }
        async function weatherFetchJson(path, params = {}, signal) {
            const q = new URLSearchParams({ key: WEATHER_API_KEY, lang: 'bn', ...params });
            const res = await fetch(`${WEATHER_BASE}${path}?${q.toString()}`, { signal, cache: 'no-store' });
            if (!res.ok) { const b = await res.text().catch(() => ''); throw new Error(`HTTP ${res.status}${b ? ': ' + b.slice(0, 80) : ''}`); }
            return res.json();
        }
        function weatherBnChance(pct) {
            const n = Number(pct) || 0;
            if (n >= 70) return `${n}% — বৃষ্টি হওয়ার সম্ভাবনা বেশি`;
            if (n >= 40) return `${n}% — মাঝারি সম্ভাবনা`;
            if (n >= 15) return `${n}% — কম সম্ভাবনা`;
            return `${n}% — প্রায় বৃষ্টিহীন`;
        }
        function weatherBnSun(day) {
            const k = wxKindDay(day).kind;
            return ({ clear: 'রোদ উঠবে / আকাশ পরিষ্কার', partly: 'আংশিক মেঘলা, মাঝে মাঝে রোদ', cloudy: 'মেঘলা আকাশ', overcast: 'ঘন মেঘে ঢাকা আকাশ', rain: 'মেঘলা ও বৃষ্টির সম্ভাবনা', heavyrain: 'মেঘলা ও ভারী বৃষ্টি', thunder: 'বজ্রসহ ঝড়-বৃষ্টি', snow: 'তুষারপাত', fog: 'ঘন কুয়াশা', mist: 'কুয়াশাচ্ছন্ন আকাশ' })[k] || (day?.condition?.text || 'সাধারণ আবহাওয়া');
        }
        function weatherFormatDateBn(dateStr) {
            const m = String(dateStr).match(/(\d{4})-(\d{2})-(\d{2})/);
            if (!m) return dateStr;
            const d = new Date(+m[1], +m[2] - 1, +m[3], 12);
            return `${WX_WEEKDAYS[d.getDay()]} ${wxBn(+m[3])} ${WX_MONTHS[+m[2] - 1]}`;
        }

        /* ---------- রেন্ডার ---------- */
        function weatherRender(data, meta) {
            meta = meta || {};
            if (!data || !data.location || !data.current) { weatherShowError('ডেটা পাওয়া যায়নি'); return; }
            weatherHideAll();
            const loc = data.location, cur = data.current, forecast = data.forecast?.forecastday || [];
            const astro = forecast[0]?.astro || {};
            wxState.tz = loc.tz_id || 'Asia/Dhaka';
            wxState.sr = wxParseAstro(astro.sunrise); wxState.ss = wxParseAstro(astro.sunset);
            wxState.ill = Number(astro.moon_illumination); if (isNaN(wxState.ill)) wxState.ill = 60;
            wxState.wax = !/wan|last/i.test(astro.moon_phase || '');
            const pp = wxParts(wxState.tz);
            wxState.phase = (wxState.sr == null) ? (cur.is_day === 1 ? 'day' : 'night') : wxPhaseAt(pp.h * 60 + pp.m, wxState.sr, wxState.ss);
            const isDay = wxState.phase !== 'night';

            const K = wxKindNow(cur.condition?.code, cur.condition?.text, cur.precip_mm, cur.temp_c, cur.cloud);
            const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };

            const isBD = /bangladesh/i.test(loc.country || '');
            const name = meta.label || [loc.name, loc.region].filter(Boolean).join(', ');
            set('weatherLocationName', `${name} · ${isBD ? 'বাংলাদেশ' : (loc.country || '')}`);
            { const sb = document.getElementById('weatherSourceBadge'); if (sb) sb.innerHTML = meta.kind === 'upazila' ? '<svg class="ic" aria-hidden="true"><use href="#i-map-pin"/></svg> আপনার উপজেলা' : meta.kind === 'home' ? '<svg class="ic" aria-hidden="true"><use href="#i-map-pin"/></svg> আপনার জেলা (সদর)' : meta.kind === 'gps' ? '<svg class="ic" aria-hidden="true"><use href="#i-crosshair"/></svg> লাইভ লোকেশন' : '<svg class="ic" aria-hidden="true"><use href="#i-search"/></svg> সার্চ করা স্থান'; }
            wxTickClock();
            clearInterval(wxClockTimer); wxClockTimer = setInterval(wxTickClock, 20000);
            set('weatherTemp', `${Math.round(cur.temp_c)}°`);
            set('weatherFeelsLike', `অনুভূত ${Math.round(cur.feelslike_c)}°`);
            set('weatherCondition', K.possible ? 'আশেপাশে বৃষ্টির সম্ভাবনা' : (cur.condition?.text || '—'));
            document.getElementById('weatherIcon').innerHTML = wxIcon(K.kind, isDay);
            wxState.updText = cur.last_updated ? 'আপডেট: ' + wxStampBn(cur.last_updated) : '';
            wxState.updEpoch = cur.last_updated_epoch || 0;
            wxPaintAgo();
            clearInterval(wxAgoTimer); wxAgoTimer = setInterval(wxPaintAgo, 30000);
            { // এই মুহূর্তে বৃষ্টি হচ্ছে কি না — স্পষ্ট করে বলা
                const pr = Number(cur.precip_mm) || 0;
                let nn = 'এখন বৃষ্টি হচ্ছে না';
                if (K.possible) nn = 'এখন বৃষ্টি মাপা যায়নি — আশেপাশে বৃষ্টির সম্ভাবনা আছে';
                else if (K.snow > 0) nn = 'এখন তুষার/শিলাবৃষ্টির তথ্য আছে';
                else if (K.rain > 0) nn = pr >= 0.1 ? `এখন বৃষ্টি হচ্ছে (মাপা: ${wxBn(pr.toFixed(1))} মিমি)` : 'আবহাওয়া মডেল অনুযায়ী এখন হালকা বৃষ্টি হচ্ছে';
                set('weatherNowNote', nn);
            }
            wxAutoStart();
            set('weatherHumidity', `${cur.humidity}%`);
            set('weatherWind', `${Math.round(cur.wind_kph)} কিমি/ঘণ্টা`);
            const todayChance = forecast[0]?.day?.daily_chance_of_rain;
            set('weatherRainChance', todayChance != null ? `${todayChance}%` : (cur.precip_mm > 0 ? 'হ্যাঁ' : 'কম'));
            set('weatherUv', String(cur.uv ?? '—'));
        
            document.getElementById('weatherCurrentCard')?.classList.remove('hidden');
            try {
                WxScene.mount(document.getElementById('weatherCanvas'));
                WxScene.set(Object.assign({ kind: K.kind, cover: K.cover, dark: K.dark, rain: K.rain, snow: K.snow, fog: K.fog, thunder: !!K.thunder, wind: Number(cur.wind_kph) || 0 }, wxSceneTime()));
            } catch (e) { console.warn('weather scene', e); }

            // আগামীকাল
            const tomorrow = forecast[1];
            let tomInfo = null;
            if (tomorrow) {
                const d = tomorrow.day, chance = d.daily_chance_of_rain ?? 0;
                tomInfo = { chance, max: d.maxtemp_c, min: d.mintemp_c };
                document.getElementById('weatherTomorrowCard')?.classList.remove('hidden');
                set('weatherTomorrowDate', weatherFormatDateBn(tomorrow.date));
                document.getElementById('weatherTomorrowIcon').innerHTML = wxIcon(wxKindDay(d).kind, true);
                set('weatherTomorrowCond', wxDayText(d));
                set('weatherTomorrowTemp', `সর্বোচ্চ ${Math.round(d.maxtemp_c)}° · সর্বনিম্ন ${Math.round(d.mintemp_c)}°`);
                set('weatherTomorrowRain', weatherBnChance(chance));
                set('weatherTomorrowSun', weatherBnSun(d));
                let note = chance >= 60 ? 'আগামীকাল ছাতা সাথে রাখুন। বাইরে বের হলে সাবধানে থাকুন।' : chance >= 30 ? 'হালকা বৃষ্টি হতে পারে। প্রয়োজনে ছাতা নিন।' : 'আগামীকাল সাধারণত শুষ্ক থাকার সম্ভাবনা বেশি।';
                if (d.maxtemp_c >= 35) note += ' তাপমাত্রা বেশ বেশি থাকতে পারে।';
                set('weatherTomorrowNote', note);
            }

            // মজার কথা
            wxFunSet(wxFunLines({ tom: tomInfo, cur: { kind: K.kind, temp: cur.temp_c, humidity: cur.humidity, wind: cur.wind_kph, uv: cur.uv, rain: K.rain, thunder: !!K.thunder, fog: K.fog > 0, night: !isDay } }));

            // আজ ও আগামীকাল
            const list = document.getElementById('weatherForecastList');
            if (list && forecast.length) {
                list.innerHTML = forecast.slice(0, 3).map((fd, i) => {
                    const day = fd.day, kk = wxKindDay(day).kind;
                    return `<div class="flex items-center gap-3 rounded-xl bg-[#0b0714]/70 border border-violet-900/25 px-3 py-2.5">
                        <div class="wx-icon-sm shrink-0">${wxIcon(kk, true)}</div>
                        <div class="flex-1 min-w-0"><p class="text-xs font-bold text-slate-100">${['আজ', 'আগামীকাল', 'পরশু'][i] || ''}</p><p class="text-[10px] text-slate-400 truncate">${wxDayText(day)}</p></div>
                        <div class="text-right shrink-0"><p class="text-xs font-bold text-white">${Math.round(day.maxtemp_c)}° / ${Math.round(day.mintemp_c)}°</p><p class="text-[10px] text-sky-400">বৃষ্টি ${day.daily_chance_of_rain ?? 0}%</p></div>
                    </div>`;
                }).join('');
                document.getElementById('weatherForecastCard')?.classList.remove('hidden');
            }

            // নিজ জেলার টিপ
            const tip = document.getElementById('weatherDistrictTip'), tipText = document.getElementById('weatherDistrictTipText');
            if (tip && tipText && (meta.kind === 'home' || meta.kind === 'upazila') && tomorrow) {
                tipText.textContent = ` আপনার ${meta.kind === 'upazila' ? 'এলাকা' : 'জেলা'} (${meta.label})-এ আগামীকাল ${weatherBnChance(tomorrow.day.daily_chance_of_rain || 0)}। ${weatherBnSun(tomorrow.day)}।`;
                tip.classList.remove('hidden');
            } else if (tip) tip.classList.add('hidden');

            weatherLoadedOnce = true;
            if (typeof refreshIcons === 'function') refreshIcons();
        }

        /* ---------- লোড ---------- */
        async function weatherLoad(lat, lon, meta, opts = {}) {
            weatherLastReq = { lat, lon, meta };
            const key = `${(+lat).toFixed(3)},${(+lon).toFixed(3)}`;
            const hit = wxCache.get(key);
            const reqId = ++weatherReqId;
            if (hit && !opts.force && Date.now() - hit.t < WX_CACHE_MS) { weatherRender(hit.data, meta); return; }
            if (!opts.silent) weatherShowLoading();
            try { wxMainAbort?.abort(); } catch (e) {}
            wxMainAbort = new AbortController();
            try {
                const data = await weatherFetchJson('/forecast.json', { q: `${lat},${lon}`, days: '3', aqi: 'no' }, wxMainAbort.signal);
                if (reqId !== weatherReqId) return;
                wxCache.set(key, { t: Date.now(), data });
                weatherRender(data, meta);
            } catch (err) {
                if (err.name === 'AbortError' || reqId !== weatherReqId) return;
                console.warn('weather load', err);
                if (opts.silent) return;
                weatherShowError('আবহাওয়া লোড করা যায়নি। ইন্টারনেট চেক করে আবার চেষ্টা করুন।');
            }
        }
        async function wxWaitDistrict() {
            for (let i = 0; i < 14; i++) {
                const d = (typeof userProfile !== 'undefined' && userProfile && userProfile.district) ? String(userProfile.district).trim() : '';
                if (d) return d;
                await new Promise(r => setTimeout(r, 250));
            }
            return '';
        }
        async function weatherLoadHome(force) {
            weatherShowLoading();
            const d = await wxWaitDistrict();
            const upz = (typeof userProfile !== 'undefined' && userProfile && userProfile.upazila) ? String(userProfile.upazila).trim() : '';
            const uInfo = wxFindUpazila(d, upz);
            if (uInfo) return weatherLoad(uInfo.lat, uInfo.lon, { label: uInfo.label, kind: 'upazila' }, { force });
            const info = wxFindDistrict(d);
            if (info) return weatherLoad(info.lat, info.lon, { label: info.bn, kind: 'home' }, { force });
            if (d) { // তালিকায় নেই — নাম দিয়ে চেষ্টা
                try {
                    const data = await weatherFetchJson('/forecast.json', { q: `${d}, Bangladesh`, days: '3', aqi: 'no' });
                    return weatherRender(data, { label: d, kind: 'home' });
                } catch (e) {}
            }
            const dh = wxDistInfo('ঢাকা');
            weatherLoad(dh.lat, dh.lon, { label: dh.bn, kind: 'search' }, { force });
        }

        /* ---------- হোমপেজ সার্চ বারের পাশের তাপমাত্রা ব্যাজ ---------- */
        let homeTempReqId = 0;
        let homeTempLast = { key: '', t: 0 };
        const HOME_TEMP_CACHE_MS = 10 * 60 * 1000;
        function homeTempBn(n) { return String(n); /* always English digits for homepage badge */ }
        function setHomeTempText(text, hint) {
            const val = document.getElementById('homeTempValue');
            const badge = document.getElementById('homeTempBadge');
            if (val) val.textContent = text;
            if (badge && hint) { badge.title = hint; badge.setAttribute('aria-label', hint); }
        }
        async function updateHomeTemp() {
            const badge = document.getElementById('homeTempBadge');
            if (!badge || badge.hidden) return;
            const reqId = ++homeTempReqId;
            // গেস্ট মোড: সবসময় ০০°C
            if (!currentUser) {
                homeTempLast = { key: 'guest', t: Date.now() };
                setHomeTempText('00°C', 'Guest mode');
                return;
            }
            try {
                if (homeTempLast.key === 'guest' || !homeTempLast.key) {
                    const aeCachedTemp = lsGetJSON('ae-home-temp', null); // 👈 নতুন: আগের তাপমাত্রা থাকলে সাথে সাথে দেখানো
                    if (aeCachedTemp && aeCachedTemp.text) {
                        setHomeTempText(aeCachedTemp.text, 'Loading temperature');
                    } else {
                        setHomeTempText('--°C', 'Loading temperature');
                    }
                }
                const d = await wxWaitDistrict();
                if (reqId !== homeTempReqId) return;
                const upz = (userProfile && userProfile.upazila) ? String(userProfile.upazila).trim() : '';
                let loc = wxFindUpazila(d, upz);
                if (!loc) {
                    const info = wxFindDistrict(d);
                    if (info) loc = { lat: info.lat, lon: info.lon, label: info.bn };
                }
                if (!loc) { homeTempLast = { key: '', t: 0 }; setHomeTempText('--°C', 'Location not found'); return; }
                const key = `${currentUser.uid}|${d}|${upz}`;
                const fresh = homeTempLast.key === key && (Date.now() - homeTempLast.t) < HOME_TEMP_CACHE_MS;
                if (fresh) return;
                const data = await weatherFetchJson('/current.json', { q: `${loc.lat},${loc.lon}`, aqi: 'no' });
                if (reqId !== homeTempReqId || !currentUser) return;
                const t = Number(data && data.current && data.current.temp_c);
                if (!Number.isFinite(t)) throw new Error('no temp');
                homeTempLast = { key, t: Date.now() };
                const aeTempText = `${homeTempBn(Math.round(t))}°C`;
                setHomeTempText(aeTempText, `Current temperature in ${loc.label}`);
                lsSetJSON('ae-home-temp', { text: aeTempText, key, t: homeTempLast.t }); // 👈 নতুন: পরেরবার সাথে সাথে দেখানোর জন্য সেভ
            } catch (e) {
                if (reqId !== homeTempReqId) return;
                homeTempLast = { key: '', t: 0 };
                setHomeTempText('--°C', 'Temperature unavailable');
            }
        }

        /* ---------- লাইভ লোকেশন ---------- */
        async function wxReverseName(lat, lon) {
            try {
                const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 4500);
                const r = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=bn`, { signal: ctl.signal });
                clearTimeout(tm);
                if (!r.ok) return '';
                const j = await r.json();
                const a = j.locality || j.city || '';
                const b = j.principalSubdivision ? String(j.principalSubdivision).replace(/\s*(বিভাগ|Division)\s*$/i, '') : '';
                return [a, b && b !== a ? b : ''].filter(Boolean).join(', ');
            } catch (e) { return ''; }
        }
        function wxGeo(opts) { return new Promise((res, rej) => navigator.geolocation.getCurrentPosition(res, rej, opts)); }
        window.weatherUseMyLocation = async () => {
            const homeFallback = () => weatherLoadHome(false);
            if (!navigator.geolocation) { showToast('এই ডিভাইসে লোকেশন সাপোর্ট নেই', 'map-pin-off', 'text-amber-400'); return homeFallback(); }
            if (window.isSecureContext === false) { showToast('লোকেশনের জন্য https সংযোগ লাগবে', 'map-pin-off', 'text-amber-400'); return homeFallback(); }
            if (/FBAN|FBAV|FB_IAB|Instagram|Messenger|Line\//i.test(navigator.userAgent)) {
                weatherShowError('এই অ্যাপের ভেতরের ব্রাউজারে লোকেশন বন্ধ থাকে। ওয়েবসাইটটি Chrome/ডিফল্ট ব্রাউজারে খুলে লাইভ লোকেশন চেষ্টা করুন।');
                return;
            }
            try {
                if (navigator.permissions?.query) {
                    const st = await navigator.permissions.query({ name: 'geolocation' });
                    if (st.state === 'denied') {
                        weatherShowError('লোকেশন অনুমতি বন্ধ আছে। ব্রাউজারের ঠিকানা-বারের তালা আইকনে চাপ দিন → সাইট সেটিংস → লোকেশন → "অনুমতি দিন" করে আবার চেষ্টা করুন।');
                        return;
                    }
                }
            } catch (e) {}
            weatherShowLoading();
            let pos;
            try { pos = await wxGeo({ enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 }); }
            catch (e1) {
                if (e1 && e1.code === 1) { weatherShowError('লোকেশন অনুমতি দেওয়া হয়নি। ব্রাউজারের সাইট সেটিংস থেকে লোকেশন "অনুমতি দিন" করে আবার চেষ্টা করুন।'); return; }
                try { pos = await wxGeo({ enableHighAccuracy: false, timeout: 15000, maximumAge: 300000 }); }
                catch (e2) { showToast('লোকেশন পাওয়া যায়নি — আপনার জেলার আবহাওয়া দেখানো হচ্ছে', 'map-pin-off', 'text-amber-400'); return homeFallback(); }
            }
            const lat = pos.coords.latitude, lon = pos.coords.longitude;
            let label = await wxReverseName(lat, lon);
            if (!label) {
                if (wxInBD(lat, lon)) { const n = wxNearestDistrict(lat, lon); label = `${n.bn} এর কাছাকাছি`; } else label = 'আপনার অবস্থান';
            }
            weatherLoad(lat, lon, { label, kind: 'gps' }, { force: true });
        };

        window.weatherOnOpen = () => {
            const inp = document.getElementById('weatherSearchInput'); if (inp) inp.value = '';
            document.getElementById('weatherSearchClear')?.classList.add('hidden');
            document.getElementById('weatherSuggestions')?.classList.add('hidden');
            weatherLoadHome(false); // সবসময় নিজের জেলা দিয়ে শুরু
        };
        window.weatherRefreshHome = () => { window.weatherClearSearch(); return weatherLoadHome(true); };   // পুল-টু-রিফ্রেশ: আগের সার্চ মুছে নিজের জেলা
        window.weatherRetry = () => {
            if (weatherLastReq) weatherLoad(weatherLastReq.lat, weatherLastReq.lon, weatherLastReq.meta, { force: true });
            else weatherLoadHome(true);
        };
        window.weatherClearSearch = () => {
            const inp = document.getElementById('weatherSearchInput'); if (inp) inp.value = '';
            document.getElementById('weatherSearchClear')?.classList.add('hidden');
            document.getElementById('weatherSuggestions')?.classList.add('hidden');
        };

        /* ---------- সার্চ ---------- */
        function wxLocalMatches(q) {
            const ql = q.toLowerCase().replace(/\s+/g, ''), out = [];
            for (const k in WX_DISTRICTS) {
                const en = WX_DISTRICTS[k][2].toLowerCase().replace(/\s+/g, '');
                if (k.startsWith(q) || k.includes(q) || en.startsWith(ql) || (ql.length > 2 && en.includes(ql))) out.push({ label: k, title: `${k} জেলা`, sub: WX_DISTRICTS[k][2], lat: WX_DISTRICTS[k][0], lon: WX_DISTRICTS[k][1], bd: true, local: true });
            }
            return out.sort((a, b) => (a.label.startsWith(q) ? 0 : 1) - (b.label.startsWith(q) ? 0 : 1)).slice(0, 6);
        }
        async function wxApiMatches(q) {
            try { wxSearchAbort?.abort(); } catch (e) {}
            wxSearchAbort = new AbortController();
            let list = await weatherFetchJson('/search.json', { q }, wxSearchAbort.signal);
            if (!Array.isArray(list)) return [];
            const ql = q.toLowerCase();
            list = list.slice().sort((a, b) => {
                const ab = /bangladesh/i.test(a.country || '') ? 0 : 1, bb = /bangladesh/i.test(b.country || '') ? 0 : 1;
                if (ab !== bb) return ab - bb;
                const as = (a.name || '').toLowerCase().startsWith(ql) ? 0 : 1, bs = (b.name || '').toLowerCase().startsWith(ql) ? 0 : 1;
                return as - bs;
            });
            return list.slice(0, 8).map(i => ({ label: [i.name, i.region].filter(Boolean).join(', '), title: [i.name, i.region, i.country].filter(Boolean).join(', '), sub: '', lat: i.lat, lon: i.lon, bd: /bangladesh/i.test(i.country || ''), local: false }));
        }
        function wxPlaceSuggestions() {
            const box = document.getElementById('weatherSuggestions'), wrap = document.getElementById('weatherSearchWrap');
            if (!box || !wrap) return;
            const r = wrap.getBoundingClientRect(), vv = window.visualViewport;
            const top = r.bottom + 6, bottomLimit = vv ? (vv.offsetTop + vv.height) : window.innerHeight;
            box.style.left = r.left + 'px'; box.style.width = r.width + 'px'; box.style.top = top + 'px';
            box.style.maxHeight = Math.max(130, Math.min(bottomLimit - top - 10, 380)) + 'px';
        }
        function wxRenderSuggestions(items) {
            const box = document.getElementById('weatherSuggestions'); if (!box) return;
            wxSugItems = items;
            if (!items.length) box.innerHTML = '<div class="px-3 py-3 text-xs text-slate-400">কোনো স্থান পাওয়া যায়নি</div>';
            else box.innerHTML = items.map((it, i) => `<button type="button" class="weather-sug-btn w-full text-left px-3 py-2.5 text-xs text-slate-100 hover:bg-violet-900/40 border-b border-violet-900/20 last:border-0 flex items-center gap-2" onclick="weatherPickSuggestion(${i})">
                <i data-lucide="${it.local ? 'map-pinned' : 'map-pin'}" class="w-3.5 h-3.5 text-violet-400 shrink-0"></i>
                <span class="truncate flex-1">${it.title.replace(/</g, '&lt;')}${it.sub ? ` <span class="text-slate-400">· ${it.sub}</span>` : ''}</span>
                ${it.bd ? '<span class="text-[9px] font-bold text-violet-400 shrink-0">BD</span>' : ''}</button>`).join('');
            wxPlaceSuggestions();
            box.classList.remove('hidden');
            if (typeof refreshIcons === 'function') refreshIcons();
        }
        window.weatherOnSearchInput = (val) => {
            const q = String(val || '').trim();
            document.getElementById('weatherSearchClear')?.classList.toggle('hidden', !q);
            clearTimeout(weatherSearchTimer);
            if (!q) { document.getElementById('weatherSuggestions')?.classList.add('hidden'); return; }
            const local = wxLocalMatches(q);
            if (local.length) wxRenderSuggestions(local);
            weatherSearchTimer = setTimeout(async () => {
                try {
                    const api = q.length >= 2 ? await wxApiMatches(q) : [];
                    const seen = new Set(local.map(l => `${l.lat.toFixed(1)},${l.lon.toFixed(1)}`));
                    const merged = local.concat(api.filter(a => !seen.has(`${(+a.lat).toFixed(1)},${(+a.lon).toFixed(1)}`)));
                    if ((document.getElementById('weatherSearchInput')?.value || '').trim() === q) wxRenderSuggestions(merged);
                } catch (e) { if (e.name !== 'AbortError') console.warn('weather search', e); }
            }, 240);
        };
        window.weatherPickSuggestion = (i) => {
            const it = wxSugItems[i]; if (!it) return;
            const inp = document.getElementById('weatherSearchInput'); if (inp) { inp.value = it.label; inp.blur(); }
            document.getElementById('weatherSuggestions')?.classList.add('hidden');
            document.getElementById('weatherSearchClear')?.classList.remove('hidden');
            weatherLoad(+it.lat, +it.lon, { label: it.label, kind: 'search' }, {});
        };
        window.weatherSearchSubmit = async () => {
            const q = (document.getElementById('weatherSearchInput')?.value || '').trim(); if (!q) return;
            document.getElementById('weatherSuggestions')?.classList.add('hidden');
            let items = wxLocalMatches(q);
            if (!items.length) { try { items = await wxApiMatches(q); } catch (e) {} }
            if (!items.length) { wxRenderSuggestions([]); return; }
            wxSugItems = items; weatherPickSuggestion(0);
        };
        window.weatherSelectSuggestion = (q) => { const i = document.getElementById('weatherSearchInput'); if (i) i.value = q; weatherSearchSubmit(); };

        (function wxInit() {
            // সার্চ লিস্ট body-তে নিয়ে যাওয়া — যাতে কোনো কার্ডের নিচে চাপা/কাটা না পড়ে
            const box = document.getElementById('weatherSuggestions');
            if (box && box.parentElement !== document.body) {
                document.body.appendChild(box);
                box.classList.remove('absolute', 'left-0', 'right-0', 'top-full', 'mt-1.5', 'z-[80]');
                box.style.position = 'fixed'; box.style.zIndex = '150';
            }
            const inp = document.getElementById('weatherSearchInput'), wrap = document.getElementById('weatherSearchWrap');
            inp?.addEventListener('focus', () => {
                setTimeout(() => { wrap?.scrollIntoView({ behavior: 'smooth', block: 'start' }); setTimeout(wxPlaceSuggestions, 350); }, 250);
                if (inp.value.trim()) window.weatherOnSearchInput(inp.value);
            });
            const rep = () => { if (!document.getElementById('weatherSuggestions')?.classList.contains('hidden')) wxPlaceSuggestions(); };
            window.addEventListener('scroll', rep, { passive: true }); window.addEventListener('resize', rep);
            window.visualViewport?.addEventListener('resize', rep); window.visualViewport?.addEventListener('scroll', rep);
            document.addEventListener('click', (e) => {
                const b = document.getElementById('weatherSuggestions');
                if (b && !e.target.closest?.('#weatherSearchWrap, #weatherSuggestions')) b.classList.add('hidden');
            });
        })();


        // ========== BOOT ==========
        document.getElementById('footerYear').textContent = new Date().getFullYear();
        const aF = document.getElementById('aboutFooterYear'); if (aF) aF.textContent = new Date().getFullYear();
        renderCategoryChips();
        renderNotices();
        renderEmergency();
        filterBloodDonors();
        renderChatMessages();
        renderNotifications();
        updateNotifBadge();
        updateCurrentPlanDisplay();
        updateThemeButtonsUI(); // Added to set initial UI state for theme buttons
        // Restore last tab on refresh (page persistence)
        try {
            const savedTab = sessionStorage.getItem('amar-elaka-tab');
            if (savedTab && document.getElementById('view-' + savedTab)) {
                // delay slightly so DOM & auth are ready; guests can only use public tabs
                setTimeout(() => {
                    const publicTabs = ['services', 'emergency', 'blood', 'news', 'launch', 'train'];
                    if (currentUser || publicTabs.includes(savedTab)) {
                        switchTab(location.pathname.startsWith('/portfolio') ? 'portfolio' : ['/blood', '/emergency'].includes(location.pathname) ? location.pathname.slice(1) : savedTab);
                    }
                }, 100);
            }
        } catch (e) {}
        refreshIcons();
        updateOnlineUI(); // Initial offline banner state
        // Show default packages immediately; Firestore will override when ready
        try { renderSubscriptionPackages(); updatePaymentNumberDisplay(); } catch (e) {}
        if (firebaseReady) attachAppSettingsListener(); // Premium launch + packages + payment numbers

        // ========== AUTO-HIDING BOTTOM NAVIGATION ==========
        let lastScrollTop = 0;
        const scrollThreshold = 50;
        let ticking = false;
        const bottomNavElement = document.getElementById('bottomNav');
        let navHideTimer = null;

        function setBottomNavHidden(hidden) {
            if (!bottomNavElement) return;
            if (isForcedProfileMode) return;
            bottomNavElement.classList.toggle('nav-hidden', !!hidden);
            document.body.classList.toggle('nav-is-hidden', !!hidden);
            // Expand notif page to bottom when nav hides
            const np = document.getElementById('notifPanel');
            if (np && document.body.classList.contains('notif-page-open')) {
                np.style.bottom = hidden ? '0px' : '';
            }
        }
        window.setBottomNavHidden = setBottomNavHidden;

        window.addEventListener('scroll', () => {
            if (isForcedProfileMode) return;
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    if (document.body.classList.contains('overflow-hidden') && !document.body.classList.contains('notif-page-open')) {
                        ticking = false;
                        return;
                    }
                    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                    if (scrollTop > lastScrollTop && scrollTop > scrollThreshold) {
                        setBottomNavHidden(true);
                    } else if (scrollTop < lastScrollTop - 4) {
                        setBottomNavHidden(false);
                    }
                    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });

        // Tap/click anywhere (except bottom nav / form controls) temporarily hides bottom nav — all sections
        document.addEventListener('click', (event) => {
            if (isForcedProfileMode) return;
            if (!currentUser && !document.getElementById('appContent')?.classList.contains('flex')) return;
            const t = event.target;
            if (!t || !t.closest) return;
            if (t.closest('#bottomNav, .bottom-nav, input, textarea, select, button, a, [contenteditable="true"], .notif-menu-pop, .modal-sheet, #sidebarDrawer, #sidebarBackdrop')) return;
            // Hide on content tap; show again after idle
            setBottomNavHidden(true);
            if (navHideTimer) clearTimeout(navHideTimer);
            navHideTimer = setTimeout(() => setBottomNavHidden(false), 2800);
        }, true);

        // Notif list scroll also toggles nav
        document.getElementById('notifList')?.addEventListener('scroll', () => {
            const el = document.getElementById('notifList');
            if (!el) return;
            if (el.scrollTop > 24) setBottomNavHidden(true);
            else setBottomNavHidden(false);
        }, { passive: true });

        // Guest preview interaction gate: ads, service cards, phone actions and protected controls require auth.
        document.addEventListener('click', (event) => {
            if (currentUser) return;
            const promo = event.target.closest('.promotion-card');
            const serviceAction = event.target.closest('.service-card .action-btn, .service-card a.call-action, .service-card');
            const phoneAction = event.target.closest('a[href^="tel:"], a.call-action');
            if (promo || serviceAction || phoneAction) {
                event.preventDefault(); event.stopPropagation();
                showAuthScreen(); switchAuthTab('login');
            }
        }, true);

        // ========== AUTH STATE LISTENER ==========
        if (firebaseReady) {
            onAuthStateChanged(auth, async (user) => {
                currentUser = user;
                hideSplash();
                
                if (user) {
                    stopGuestPreviewTimer();
                    sessionStorage.removeItem('ae_guest_preview_expired');
                    sessionStorage.removeItem('ae_guest_started_at');
                    hideAuthScreen();
                    aeStartReactionSession(user.uid);
                    startReqGuardSession(user.uid);
                    if (!sessionStorage.getItem('ae_user_visit_logged')) { sessionStorage.setItem('ae_user_visit_logged', '1'); writeSiteAnalyticsEvent('user_visit'); }

                    try {
                        onSnapshot(doc(db, 'users', user.uid), (docSnap) => {
                            if (docSnap.exists()) { 
                                userProfile = docSnap.data({ serverTimestamps: 'estimate' }); 
                                updateProfileUI(); 
                                syncThemeFromProfile(userProfile);
                                // Re-check if profile becomes complete/incomplete dynamically
                                if (!isForcedProfileMode && !isProfileComplete(userProfile)) {
                                    isForcedProfileMode = true;
                                    document.body.classList.add('force-profile-mode');
                                    setTimeout(() => {
                                        openEditProfileModal(true);
                                        showToast('শর্টকাট লগইনের জন্য অনুগ্রহ করে প্রোফাইল সম্পূর্ণ করুন!', 'shield-alert', 'text-amber-400');
                                    }, 500);
                                }
                            }
                        }, (e) => console.warn('User profile listener', e));

                        const snap = await getDoc(doc(db, 'users', user.uid));
                        userProfile = snap.exists() ? snap.data() : { email: user.email, fullName: user.displayName || user.email?.split('@')[0] || 'নাগরিক' };
                        updateProfileUI();
                        syncThemeFromProfile(userProfile);
                        attachRealtimeListeners();

                        // NEW FORCE PROFILE CHECK
                        if (!isProfileComplete(userProfile)) {
                            isForcedProfileMode = true;
                            document.body.classList.add('force-profile-mode');
                            setTimeout(() => {
                                openEditProfileModal(true);
                                showToast('শর্টকাট লগইনের জন্য অনুগ্রহ করে প্রোফাইল সম্পূর্ণ করুন!', 'shield-alert', 'text-amber-400');
                            }, 500);
                        } else {
                            isForcedProfileMode = false;
                            document.body.classList.remove('force-profile-mode');
                        }

                        // Start homepage services immediately — do not wait for lastLogin / push / favorites.
                        // loadServiceBatch is guarded by servicesLoading so duplicate calls are safe.
                        let earlyServicesPromise = null;
                        if (!isForcedProfileMode) {
                            earlyServicesPromise = loadServiceBatch(true);
                        }

                        try { await setDoc(doc(db, 'users', user.uid), { lastLogin: serverTimestamp() }, { merge: true }); await syncServerClock(user.uid); } catch (e) {}
                        const authEntryKind = sessionStorage.getItem('amar-welcome-pending');
                        if (authEntryKind === 'register') writeSiteAnalyticsEvent('register');
                        else { logSessionEvent(user.uid, 'login'); writeSiteAnalyticsEvent('login'); }

                        flushPendingActivity();
                        startUserHeartbeat();
                        startChatAutoClear();
                        startActivityTracking();
                        setupPushNotifications();
                        try { startUserActivitySession(); } catch (e) { console.warn(e); }

                        // ফ্লাটার থেকে আসা pending FCM টোকেন থাকলে লগইনের সাথে সাথে সেভ করুন
                        try {
                            const pendingFcm = sessionStorage.getItem('pending_fcm_token');
                            if (pendingFcm) saveTokenToFirestore(pendingFcm, user.uid);
                        } catch (e) {}

                        let pendingKind = null;
                        try { pendingKind = sessionStorage.getItem('amar-welcome-pending'); if (pendingKind) sessionStorage.removeItem('amar-welcome-pending'); } catch (e) {}
                        if (pendingKind) pushWelcomeNotification(pendingKind);

                        updateNotifBadge();
                        renderNotifications();

                        // Favorites in parallel; services already started earlier when profile is complete.
                        const favoritesLoadPromise = loadUserFavorites();
                        const servicesLoadPromise = earlyServicesPromise || loadServiceBatch(true);
                        await Promise.all([servicesLoadPromise, favoritesLoadPromise]);
                        // Restore last tab after login
                        try {
                            const savedTab = sessionStorage.getItem('amar-elaka-tab');
                            if (savedTab && document.getElementById('view-' + savedTab) && savedTab !== 'services') {
                                switchTab(location.pathname.startsWith('/portfolio') ? 'portfolio' : ['/blood', '/emergency'].includes(location.pathname) ? location.pathname.slice(1) : savedTab);
                            }
                        } catch (e) {}
                        // নোটিফিকেশন লিংক ?chat=<uid> থাকলে সরাসরি ওই চ্যাট খুলবে
                        try {
                            const cu = new URLSearchParams(location.search).get('chat');
                            if (cu) {
                                history.replaceState(null, '', location.pathname + location.hash);
                                setTimeout(() => window.mesesuOpenFromPush(cu), 600);
                            }
                        } catch (e) {}

                        if (unsubscribeChat) unsubscribeChat();
                        chatInitialLoadDone = false;
                        const q = query(collection(db, `chats/${user.uid}/messages`), orderBy('createdAt', 'asc'));
                        unsubscribeChat = onSnapshot(q, snap => {
                            const isInitial = !chatInitialLoadDone;
                            chatInitialLoadDone = true;
                            adminChatMessages = snap.docs.map(d => ({ id: d.id, ...d.data() }));
                            // Do not let the Admin listener overwrite an open community DM.
                            if (mesesuMode !== 'dm') {
                                chatMessages = adminChatMessages.slice();
                                renderChatMessages();
                            }
                            updateUnreadBadge();
                            if (currentTab === 'chat' && mesesuMode === 'admin') setTimeout(async () => await markMessagesAsRead(), 500);
                            if (!isInitial) {
                                snap.docChanges().forEach(change => {
                                    if (change.type === 'added') {
                                        const msg = change.doc.data();
                                        if (msg.sender === 'admin' && currentTab !== 'chat') {
                                            addNotification({ id: `adminreply-${change.doc.id}`, type: 'chat', title: 'অ্যাডমিন সাপোর্টের উত্তর', body: (msg.text || '').substring(0, 100), icon: 'headset', clickAction: 'chat' });
                                        }
                                    }
                                });
                            }
                        }, err => console.warn('chat listener:', err.code || err.message));
                        // Mesesu ইনবক্স লিস্টেনার লগইনের পর থেকেই চলবে (হোমপেজ ব্যাজ + আনরিড কাউন্ট)
                        try {
                            mesesuBadgeSeenMs = Math.max(Number(userProfile?.mesesuBadgeSeenAt) || 0, parseInt(lsGet('amar-mesesu-badgeseen-' + user.uid, '0'), 10) || 0);
                            mesesuBadgeSavedMs = mesesuBadgeSeenMs;
                            mesesuListenInbox();
                        } catch (e) { console.warn('mesesu inbox start', e); }
                    } catch (e) {
                        console.error(e);
                        showToast('প্রোফাইল লোড ব্যর্থ: ' + e.message, 'circle-x', 'text-rose-400');
                    }
                } else {
                    userProfile = null; currentUser = null; chatInitialLoadDone = false; adminChatMessages = []; chatMessages = [];
                    try { updateHomeTemp(); } catch (e) {}
                    isForcedProfileMode = false;
                    document.body.classList.remove('force-profile-mode');
                    if (unsubscribeChat) { unsubscribeChat(); unsubscribeChat = null; }
                    try { if (unsubscribeInbox) unsubscribeInbox(); } catch (e) {}
                    unsubscribeInbox = null; mesesuInboxUid = null;
                    mesesuInboxCache = []; mesesuApprovedThreads = []; mesesuRequestsCache = []; mesesuRejectedCache = [];
                    mesesuBadgeSeenMs = 0; mesesuBadgeSavedMs = 0;
                    try { mesesuStopPeerWatchers(); mesesuStopPeerWatch(); } catch (e) {}
                    if (unsubscribeAdminStatus) { unsubscribeAdminStatus(); unsubscribeAdminStatus = null; }
                    [unsubCategories, unsubEmergency, unsubBlood, unsubNotices, unsubPromotions, unsubCommunityNews, unsubLaunchAdmin, unsubTrainAdmin].forEach(fn => { try { fn?.(); } catch(e){} });
                    unsubCategories = unsubEmergency = unsubBlood = unsubNotices = unsubPromotions = unsubCommunityNews = unsubLaunchAdmin = unsubTrainAdmin = null;
                    try { if (typeof window.aeSetCommunityNews === 'function') window.aeSetCommunityNews([]); } catch(e){}
                    // Stop account/payment configuration listener for guests.
                    if (unsubAppSettings) { try { unsubAppSettings(); } catch (e) {} unsubAppSettings = null; }
                    aeStopReactionSession();
                    stopReqGuardSession();
                    promotionsCache = []; closePromotionFormModal();

                    if (heartbeatInterval) { clearInterval(heartbeatInterval); heartbeatInterval = null; }
                    if (activityUpdateInterval) { clearInterval(activityUpdateInterval); activityUpdateInterval = null; }
                    if (servicesObserver) { servicesObserver.disconnect(); servicesObserver = null; }
                    if (noticeSliderInterval) { clearInterval(noticeSliderInterval); noticeSliderInterval = null; }
                    lastActivityTimestamp = null;
                    chatMessages = [];
                    userFavorites = new Set(); favoritesLoaded = false;
                    favoritesCache = [];
                    servicesCache = []; servicesSeenIds = new Set();
                    serviceDataCache = new Map();
                    resetAdFeedState();
                    allServiceIds = []; shuffledIds = []; currentBatchIndex = 0;
                    servicesFirstLoadDone = false; servicesLoopCount = 0;
                    servicesFullIndexReady = false; servicesFullIndexLoading = false;
                    allServicesFullCache = null;
                    lastRenderedCount = 0; lastAdCountAtRender = -1;
                    animationQueueCounter = 0; wasInSearchMode = false;
                    const grid = document.getElementById('servicesGrid'); if (grid) grid.innerHTML = '';
                    const favGrid = document.getElementById('favoritesGrid'); if (favGrid) favGrid.innerHTML = '';
                    
                    isUserPremium = false;
                    activeCategory = 'all';
                    myUpazilaFilterOn = false;
                    currentTab = 'services';
                    document.body.classList.remove('chat-active');

                    // নিচের নেভের প্রোফাইল ছবি রিসেট: আগের ব্যবহারকারীর ছবি গেস্টকে দেখাবে না
                    try {
                        const bnavPic = document.getElementById('bnavProfilePic');
                        const bnavIcon = document.getElementById('bnavProfileIcon');
                        if (bnavPic) { bnavPic.classList.add('hidden'); bnavPic.removeAttribute('src'); }
                        if (bnavIcon) bnavIcon.classList.remove('hidden');
                    } catch (e) {}
                    renderChatMessages(); renderNotifications(); updateNotifBadge(); updateCurrentPlanDisplay(); renderFavorites();
                    showGuestApp();
                    // Public preview data: guests may read only the collections shown in the public sections.
                    if (firebaseReady) { attachRealtimeListeners(); loadServiceBatch(true); }
                }
            });
        }

        window.addEventListener('load', refreshIcons);

        // পেজ লোডের পর ফ্লাটার অ্যাপের কাছে FCM টোকেন চাওয়া
        function requestNativeFcmToken() {
            try {
                if (window.FlutterBridge) {
                    window.FlutterBridge.postMessage('request_fcm_token');
                }
            } catch (e) { console.warn('FCM token request failed', e); }
        }
        if (document.readyState === 'complete') requestNativeFcmToken();
        else window.addEventListener('load', requestNativeFcmToken);
        setTimeout(refreshIcons, 300);
        setTimeout(refreshIcons, 1200);
    
        // ========== AMAR ELAKA: SECTION-AWARE PULL TO REFRESH ==========
        (() => {
            const ICON_BY_TAB = {
                services: 'house',
                emergency: 'siren',
                blood: 'droplet',
                weather: 'cloud-sun',
                profile: 'user-round',
                chat: 'headset'
            };
            const LABEL_BY_TAB = {
                services: 'Home',
                emergency: 'জরুরী',
                blood: 'রক্ত',
                weather: 'আবহাওয়া',
                profile: 'Profile',
                chat: 'Admin Support'
            };
            const THRESHOLD = 78;
            const MAX_PULL = 112;
            let ptrStartY = 0;
            let ptrStartX = 0;
            let ptrPull = 0;
            let ptrTracking = false;
            let ptrRefreshing = false;
            let ptrScrollTarget = null;
            let ptrIndicator = null;

            function ensurePtrIndicator() {
                if (ptrIndicator) return ptrIndicator;
                ptrIndicator = document.createElement('div');
                ptrIndicator.id = 'amarElakaPullRefresh';
                ptrIndicator.setAttribute('role', 'status');
                ptrIndicator.setAttribute('aria-live', 'polite');
                ptrIndicator.innerHTML = '<span class="ptr-ring"></span><i class="ptr-icon" data-lucide="house"></i>';
                document.body.appendChild(ptrIndicator);
                if (typeof refreshIcons === 'function') refreshIcons();
                return ptrIndicator;
            }

            function getPtrTab() {
                return ICON_BY_TAB[currentTab] ? currentTab : 'services';
            }

            function updatePtrIcon() {
                const el = ensurePtrIndicator();
                const tab = getPtrTab();
                el.classList.toggle('ptr-blood', tab === 'blood');
                const icon = ICON_BY_TAB[tab] || 'house';
                const oldIcon = el.querySelector('.ptr-icon');
                if (oldIcon && oldIcon.getAttribute('data-lucide') !== icon) {
                    oldIcon.setAttribute('data-lucide', icon);
                    oldIcon.innerHTML = '';
                    if (typeof refreshIcons === 'function') refreshIcons();
                }
                el.setAttribute('aria-label', `${LABEL_BY_TAB[tab] || 'Home'} রিফ্রেশ হচ্ছে`);
                return el;
            }

            function setPtrPull(distance) {
                const el = updatePtrIcon();
                ptrPull = Math.max(0, Math.min(MAX_PULL, distance));
                const progress = Math.min(1, ptrPull / THRESHOLD);
                const eased = Math.min(1, progress * (0.82 + progress * 0.18));
                el.style.top = `${8 + eased * 37}px`;
                el.style.opacity = String(Math.min(1, progress * 1.25));
                el.style.transform = `translate(-50%, ${-20 + eased * 20}px) scale(${0.82 + eased * 0.18})`;
                el.classList.add('ptr-visible');
                el.classList.toggle('ptr-armed', ptrPull >= THRESHOLD);
                const ring = el.querySelector('.ptr-ring');
                if (ring) ring.style.opacity = String(0.22 + progress * 0.78);
            }

            function hidePtr() {
                if (!ptrIndicator || ptrRefreshing) return;
                ptrIndicator.classList.remove('ptr-visible', 'ptr-armed');
                ptrIndicator.style.opacity = '0';
                ptrIndicator.style.top = '8px';
                ptrIndicator.style.transform = 'translate(-50%, -72px) scale(.82)';
                const ring = ptrIndicator.querySelector('.ptr-ring');
                if (ring) ring.style.opacity = '.25';
                ptrPull = 0;
            }

            function findEligibleScrollTarget(target) {
                // শুধুমাত্র হোমপেজে (সেবাসমূহ ট্যাব) পুল-টু-রিফ্রেশ সক্রিয় থাকবে — অন্য কোনো পেজে নয়।
                if (currentTab !== 'services') return null;
                return (window.scrollY <= 0 || document.documentElement.scrollTop <= 0) ? window : null;
            }

            async function refreshCurrentSection() {
                if (ptrRefreshing) return;
                ptrRefreshing = true;
                const tab = getPtrTab();
                const el = updatePtrIcon();
                el.classList.add('ptr-visible', 'ptr-refreshing');
                el.classList.remove('ptr-armed');
                el.style.opacity = '1';
                el.style.top = '8px';
                el.style.transform = 'translate(-50%, 0) scale(1)';

                try {
                    if (!firebaseReady || !navigator.onLine) {
                        // Keep locally cached content visible when offline; no forced reload.
                        if (tab === 'services') renderServices();
                        else if (tab === 'emergency') renderEmergency();
                        else if (tab === 'blood') filterBloodDonors();
                        else if (tab === 'weather' && typeof weatherRefreshHome === 'function') weatherRefreshHome();
                        else if (tab === 'profile') updateProfileUI();
                        else if (tab === 'chat') renderChatMessages();
                        if (!navigator.onLine) {
                            showToast('অফলাইন — সংরক্ষিত ডেটা দেখানো হচ্ছে', 'wifi-off', 'text-amber-400');
                        }
                    } else if (tab === 'services') {
                        await loadServiceBatch(true);
                        // Home also displays notices; refresh their snapshot without replacing listeners.
                        const noticeSnap = await getDocs(collection(db, 'notices'));
                        notices = noticeSnap.docs.map(d => ({ id: d.id, ...d.data() }));
                        renderNotices();
                    } else if (tab === 'emergency') {
                        const snap = await getDocs(collection(db, 'emergency'));
                        emergencyList = snap.docs.map(d => ({ id: d.id, ...d.data() }));
                        renderEmergency();
                    } else if (tab === 'blood') {
                        const snap = await getDocs(collection(db, 'bloodDonors'));
                        bloodDonors = snap.docs.map(d => ({ id: d.id, ...d.data() }));
                        filterBloodDonors();
                    } else if (tab === 'weather') {
                        if (typeof weatherRefreshHome === 'function') await weatherRefreshHome();
                    } else if (tab === 'profile') {
                        if (currentUser) {
                            const snap = await getDoc(doc(db, 'users', currentUser.uid));
                            if (snap.exists()) userProfile = snap.data();
                        }
                        updateProfileUI();
                        updateCurrentPlanDisplay();
                    } else if (tab === 'chat') {
                        if (currentUser) {
                            const q = query(collection(db, `chats/${currentUser.uid}/messages`), orderBy('createdAt', 'asc'));
                            const snap = await getDocs(q);
                            chatMessages = snap.docs.map(d => ({ id: d.id, ...d.data() }));
                        }
                        renderChatMessages();
                        updateUnreadBadge();
                    }
                    if (typeof refreshIcons === 'function') refreshIcons();
                } catch (err) {
                    console.warn('Pull-to-refresh failed:', err);
                    showToast('রিফ্রেশ করা যায়নি — আবার চেষ্টা করুন', 'wifi-off', 'text-rose-400');
                } finally {
                    // Keep the ring visible briefly so the completion feels deliberate.
                    setTimeout(() => {
                        ptrRefreshing = false;
                        if (ptrIndicator) {
                            ptrIndicator.classList.remove('ptr-refreshing', 'ptr-visible', 'ptr-armed');
                            ptrIndicator.style.opacity = '0';
                            ptrIndicator.style.top = '8px';
                            ptrIndicator.style.transform = 'translate(-50%, -72px) scale(.82)';
                        }
                        ptrPull = 0;
                    }, 380);
                }
            }

            document.addEventListener('touchstart', (event) => {
                if (ptrRefreshing || event.touches.length !== 1) return;
                if (document.body.classList.contains('overflow-hidden')) return;
                const aeDlPage = document.getElementById('downloadAppModal');
                if (aeDlPage && !aeDlPage.classList.contains('hidden')) return; // ডাউনলোড পেজ খোলা থাকলে পুল-টু-রিফ্রেশ বন্ধ
                const target = event.target;
                if (target.closest('#view-map')) return; // ম্যাপ টানলে পুল-টু-রিফ্রেশ চালু হবে না
                if (target.closest('input, textarea, select, button, a, [contenteditable="true"]')) return;
                const scrollTarget = findEligibleScrollTarget(target);
                if (!scrollTarget) return;
                ptrScrollTarget = scrollTarget;
                ptrStartY = event.touches[0].clientY;
                ptrStartX = event.touches[0].clientX;
                ptrPull = 0;
                ptrTracking = true;
            }, { passive: true });

            document.addEventListener('touchmove', (event) => {
                if (!ptrTracking || ptrRefreshing || event.touches.length !== 1) return;
                const aeDlPage2 = document.getElementById('downloadAppModal');
                if (aeDlPage2 && !aeDlPage2.classList.contains('hidden')) { ptrTracking = false; hidePtr(); return; }
                const dy = event.touches[0].clientY - ptrStartY;
                const dx = event.touches[0].clientX - ptrStartX;
                if (Math.abs(dx) > Math.abs(dy) * 1.15) {
                    ptrTracking = false;
                    hidePtr();
                    return;
                }
                if (dy <= 0) {
                    hidePtr();
                    return;
                }
                if (ptrScrollTarget === window) {
                    if (window.scrollY > 0 || document.documentElement.scrollTop > 0) {
                        ptrTracking = false;
                        hidePtr();
                        return;
                    }
                } else if (ptrScrollTarget && ptrScrollTarget.scrollTop > 0) {
                    ptrTracking = false;
                    hidePtr();
                    return;
                }
                // Keep native vertical touch scrolling enabled. The page-level overscroll
                // behavior already suppresses browser pull-to-refresh where supported.
                setPtrPull(Math.min(MAX_PULL, dy * 0.58));
            }, { passive: false });

            function finishPtrGesture() {
                if (!ptrTracking) return;
                ptrTracking = false;
                if (ptrPull >= THRESHOLD) {
                    refreshCurrentSection();
                } else {
                    hidePtr();
                }
                ptrScrollTarget = null;
            }
            document.addEventListener('touchend', finishPtrGesture, { passive: true });
            document.addEventListener('touchcancel', () => {
                ptrTracking = false;
                ptrScrollTarget = null;
                hidePtr();
            }, { passive: true });

            // Update the icon immediately whenever the existing tab switcher changes section.
            const originalSwitchTab = window.switchTab;
            if (typeof originalSwitchTab === 'function') {
                window.switchTab = (...args) => {
                    const result = originalSwitchTab(...args);
                    updatePtrIcon();
                    return result;
                };
            }
            ensurePtrIndicator();
            updatePtrIcon();
        })();

        // ========== BACK BUTTON নেভিগেশন (ওয়েবসাইট থেকে বের না করে আগের পেজে ফেরা) ==========
        (function aeBackNavigation() {
            const TAB_HOME = 'services';
            const EXIT_WINDOW_MS = 2000;
            const MODAL_IDS = ['aeVideoModal','providerModal','serviceDetailModal','promotionDetailModal','categoryModal','noticeModal','feedbackModal','ratingModal','aboutModal','termsModal','resultModal','contactModal','editProfileModal','changePasswordModal','chatInfoModal','userEmergencyRequestModal','userBloodRequestModal','userTrainRequestModal','userLaunchRequestModal','userNewsRequestModal','userNoticeRequestModal','promotionFormModal','premiumActionModal','aeCreateInfoModal','downloadAppModal','otherDownloadSourcesModal','newsArticleModal'];
            let tabStack = [{ tab: TAB_HOME, scroll: 0 }];
            let internalNav = false;
            let armed = false;
            let lastHomeBackAt = 0;

            function visible(el) {
                if (!el || el.classList.contains('hidden')) return false;
                const cs = getComputedStyle(el);
                return cs.display !== 'none' && cs.visibility !== 'hidden';
            }
            function capName(id) { return 'close' + id.charAt(0).toUpperCase() + id.slice(1); }

            // সবচেয়ে উপরের খোলা মোডাল/ফর্ম খুঁজে বের করা
            function topOpenModal() {
                const set = new Set();
                MODAL_IDS.forEach(id => { const el = document.getElementById(id); if (el) set.add(el); });
                document.querySelectorAll('.modal-sheet-parent').forEach(el => set.add(el));
                let best = null, bestZ = -1, bestIdx = -1, idx = 0;
                set.forEach(el => {
                    idx++;
                    if (!visible(el)) return;
                    const cs = getComputedStyle(el);
                    if (cs.position !== 'fixed') return;
                    const z = parseInt(cs.zIndex, 10) || 0;
                    if (z > bestZ || (z === bestZ && idx > bestIdx)) { best = el; bestZ = z; bestIdx = idx; }
                });
                return best;
            }
            function closeModalEl(el) {
                const id = el.id || '';
                const fn = id ? window[capName(id)] : null;
                if (typeof fn === 'function') { try { fn(); } catch (e) {} }
                if (visible(el)) {
                    el.classList.add('hidden'); el.classList.remove('flex');
                    try { document.body.classList.remove('overflow-hidden'); } catch (e) {}
                }
            }
            function sidebarOpen() {
                const d = document.getElementById('sidebarDrawer');
                return !!d && d.classList.contains('translate-x-0');
            }
            function toastSafe(msg, icon, color) { try { showToast(msg, icon, color); } catch (e) {} }

            function scrollTo(y) {
                const go = () => { try { window.scrollTo(0, y || 0); } catch (e) {} };
                requestAnimationFrame(go); setTimeout(go, 80); setTimeout(go, 250);
            }

            // ব্যাক চাপলে কী হবে — true মানে ওয়েবসাইট থেকে বের হওয়া যাবে
            function handleBack() {
                // ১) প্রোফাইল সম্পূর্ণ করা বাধ্যতামূলক হলে বের/ক্লোজ হবে না
                if (isForcedProfileMode) {
                    toastSafe('অনুগ্রহ করে আগে প্রোফাইল সম্পূর্ণ করুন!', 'shield-alert', 'text-rose-400');
                    return false;
                }
                // ফেস লগইন পেজ খোলা থাকলে আগে সেটি
                if (document.getElementById('facePage') || document.getElementById('faceModal')) { window.aeFaceBack?.(); return false; }
                // ২) খোলা ফর্ম / মোডাল / ডিটেইল পপআপ
                const modal = topOpenModal();
                if (modal) { closeModalEl(modal); return false; }
                // ৩) চ্যাট মেনু ড্রপডাউন
                const dd = document.getElementById('mesesuMenuDropdown');
                if (dd && !dd.classList.contains('hidden')) { dd.classList.add('hidden'); return false; }
                // ৪) সাইডবার
                if (sidebarOpen()) { try { closeSidebar(); } catch (e) {} return false; }
                // ৫) নোটিফিকেশন পেজ
                if (document.body.classList.contains('notif-page-open')) { try { closeNotifPanel(); } catch (e) {} return false; }
                // ৬) চ্যাটের ভেতরের পেজ (রিকুয়েস্ট/থ্রেড) → আগের চ্যাট স্তরে
                if (currentTab === 'chat') {
                    try {
                        if (typeof mesesuSubView !== 'undefined' && mesesuSubView) { mesesuCloseSubView(); return false; }
                        if (document.body.classList.contains('chat-thread')) { mesesuBackToInbox(); return false; }
                    } catch (e) {}
                }
                // ৭) লগইন/রেজিস্টার পেজ
                const authEl = document.getElementById('authSection');
                if (authEl && !authEl.classList.contains('hidden')) {
                    const rForm = document.getElementById('registerForm');
                    if (rForm && !rForm.classList.contains('hidden')) { try { switchAuthTab('login'); } catch (e) {} return false; }
                    let expired = false;
                    try { expired = !location.pathname.startsWith('/portfolio') && sessionStorage.getItem('ae_guest_preview_expired') === '1'; } catch (e) {}
                    if (!currentUser && !expired) { showGuestApp(); return false; }
                    // গেস্ট সময় শেষ: লগইন বাধ্যতামূলক, তাই ভেতরে ফেরানো যাবে না → বের হওয়ার নিয়ম
                    return confirmExit();
                }
                // ৮) আগের পেজে (ট্যাবে) ফেরা
                while (tabStack.length > 1) {
                    tabStack.pop();
                    const target = tabStack[tabStack.length - 1];
                    internalNav = true;
                    try { window.switchTab(target.tab); } catch (e) {}
                    internalNav = false;
                    if (currentTab === target.tab) { scrollTo(target.scroll); return false; }
                }
                // ৯) স্ট্যাক ফাঁকা কিন্তু হোমে নেই (যেমন সরাসরি শেষ দেখা ট্যাবে খুলেছে) → হোমে
                if (currentTab !== TAB_HOME) {
                    internalNav = true;
                    try { window.switchTab(TAB_HOME); } catch (e) {}
                    internalNav = false;
                    tabStack = [{ tab: TAB_HOME, scroll: 0 }];
                    if (currentTab === TAB_HOME) { scrollTo(0); return false; }
                }
                // ১০) হোম পেজ: ২ বার ব্যাক চাপলে তবেই বের হবে
                return confirmExit();
            }
            function confirmExit() {
                const now = Date.now();
                if (now - lastHomeBackAt <= EXIT_WINDOW_MS) { lastHomeBackAt = 0; return true; }
                lastHomeBackAt = now;
                toastSafe('বের হতে আবার ব্যাক চাপুন', 'log-out', 'text-slate-300');
                return false;
            }

            // --- ব্রাউজার হিস্টরি গার্ড ---
            function arm() {
                if (armed) return;
                try {
                    if (history.state && history.state.ae === 'app') { armed = true; return; }
                    history.replaceState({ ae: 'guard' }, '', location.href);
                    history.pushState({ ae: 'app' }, '', location.href);
                    armed = true;
                } catch (e) {}
            }
            ['pointerdown', 'touchstart', 'keydown', 'click'].forEach(ev => {
                window.addEventListener(ev, function once() {
                    arm();
                    if (armed) window.removeEventListener(ev, once, true);
                }, { capture: true, passive: true });
            });
            // পেজ রিলোডের পর আগের গার্ড থাকলে সেটিই ব্যবহার হবে
            try { if (history.state && history.state.ae === 'app') armed = true; } catch (e) {}

            window.addEventListener('popstate', (e) => {
                const st = e.state;
                if (!st || st.ae !== 'guard') return;   // শুধু গার্ড এন্ট্রিতে ফেরাই "ব্যাক"
                let exit = false;
                try { exit = handleBack(); } catch (err) { console.warn('back handler', err); }
                if (exit) {
                    armed = false;
                    try { history.back(); } catch (err) {}
                } else {
                    try { history.pushState({ ae: 'app' }, '', location.href); } catch (err) {}
                }
            });

            // --- ট্যাব পরিবর্তনের ইতিহাস রাখা ---
            const origSwitchTab = window.switchTab;
            if (typeof origSwitchTab === 'function') {
                window.switchTab = function (tabName, ...rest) {
                    const before = currentTab;
                    const scrollBefore = window.scrollY || 0;
                    const result = origSwitchTab.call(this, tabName, ...rest);
                    if (!internalNav && currentTab !== before) {
                        if (currentTab === TAB_HOME) {
                            tabStack = [{ tab: TAB_HOME, scroll: 0 }];
                        } else {
                            if (tabStack.length) tabStack[tabStack.length - 1].scroll = scrollBefore;
                            tabStack.push({ tab: currentTab, scroll: 0 });
                            if (tabStack.length > 40) tabStack.shift();
                        }
                    }
                    return result;
                };
            }
            window.__aeNavReset = () => { tabStack = [{ tab: TAB_HOME, scroll: 0 }]; lastHomeBackAt = 0; };
        })();




/* ---------- Firebase Cloud Messaging সার্ভিস ওয়ার্কার রেজিস্ট্রেশন (অপরিবর্তিত) ---------- */
        // Service Worker: শুধু http/https এ এবং ফাইলটি সত্যিই থাকলে রেজিস্টার হবে (প্রিভিউ/ফাইল মোডে TypeError আসবে না)
        if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
            window.addEventListener('load', async () => {
                try {
                    const swUrl = '/firebase-messaging-sw.js';
                    const res = await fetch(swUrl, { method: 'GET', cache: 'no-store' });
                    const type = (res.headers.get('content-type') || '').toLowerCase();
                    if (!res.ok || (type && !/javascript|ecmascript/.test(type))) {
                        console.info('SW skipped: firebase-messaging-sw.js not found at root');
                        return;
                    }
                    const registration = await navigator.serviceWorker.register(swUrl);
                    console.log('SW Registered with scope: ', registration.scope);
                } catch (err) {
                    console.info('SW not registered:', (err && err.message) || err);
                }
            });
        }


/* ---------- প্যাকেজ সেকশনে স্ক্রল করা ---------- */
        function scrollToPackages() {
            var el = document.getElementById('packagesSectionTitle');
            if (!el) return;
            var y = el.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop || 0) - 90;
            try { window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' }); }
            catch (e) { window.scrollTo(0, Math.max(0, y)); }
        }

// module স্কোপে থাকায় onclick="scrollToPackages()" কাজ করার জন্য window এ এক্সপোজ করা আবশ্যক
window.scrollToPackages = scrollToPackages;

// ========== NEWS (খবর) ==========
const NEWS_API = 'https://script.google.com/macros/s/AKfycbzlhp2lCR99K__qkaRX2BwzWFlWLwD6QOrGt910i6rXR0o6b41lur1ay1APaRKfZKCy/exec';
let newsCat = 'bd';
let newsReqId = 0;
const newsCache = {};
let newsCurrentItems = []; // বর্তমানে স্ক্রিনে দেখানো খবরের তালিকা (মোডালে খোলার জন্য ইনডেক্স দিয়ে রেফার করা হয়)

function newsTimeAgo(ms) {
    if (!ms) return '';
    const en = currentLang === 'en';
    const bn = n => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
    const m = Math.floor(Math.max(0, Date.now() - ms) / 60000);
    if (m < 1) return en ? 'Just now' : 'এইমাত্র';
    if (m < 60) return en ? `${m} min ago` : `${bn(m)} মিনিট আগে`;
    const h = Math.floor(m / 60);
    if (h < 24) return en ? `${h} hr ago` : `${bn(h)} ঘণ্টা আগে`;
    const d = Math.floor(h / 24);
    return en ? `${d} day ago` : `${bn(d)} দিন আগে`;
}
function newsSafeUrl(u) { return /^https?:\/\//i.test(u || '') ? u : ''; }
// (নোট: এলোমেলো করার জন্য নতুন কোনো shuffleArray ফাংশন বানানো হয়নি — উপরে ৪২৮৬ নং লাইনে
// SERVICE LOADER HELPERS-এ আগে থেকেই থাকা shuffleArray(arr) ফাংশনটাই এখানে পুনরায় ব্যবহার করা হচ্ছে,
// যাতে একই নামে দুইবার ফাংশন ডিক্লেয়ার হয়ে module script ক্র্যাশ না করে।)

// ছবি না থাকা বা ছবি লোড ব্যর্থ হওয়া খবরের জন্য একই রকম ডিজাইনের প্লেসহোল্ডার থাম্বনেইল
function newsPlaceholderThumbHtml() {
    return `<div class="news-thumb-ph"><i data-lucide="newspaper"></i></div>`;
}
window.newsPlaceholderThumbHtml = newsPlaceholderThumbHtml;

let communityNewsItems = []; // অ্যাডমিন-অনুমোদিত ইউজার/অ্যাডমিনের খবর (Firestore: newsSubmissions, status=approved)
let newsHasRendered = false;

function newsRender(items) {
    const box = document.getElementById('newsList');
    if (!box) return;
    newsHasRendered = true;
    newsCurrentItems = Array.isArray(items) ? items : [];
    // কমিউনিটি খবর শুধু "বাংলাদেশ" ট্যাবের উপরে দেখানো হয়
    const local = (newsCat === 'bd') ? communityNewsItems : [];
    if (!newsCurrentItems.length && !local.length) {
        box.innerHTML = `<div class="info-card p-6 text-center text-xs text-slate-400">${esc(t('news.empty'))}</div>`;
        return;
    }
    const localHtml = local.map(n => {
        const img = newsSafeUrl(n.imageUrl);
        const thumb = img
            ? `<img src="${esc(img)}" loading="lazy" referrerpolicy="no-referrer" alt="" class="news-thumb" onerror="this.parentElement.innerHTML = newsPlaceholderThumbHtml(); if (typeof refreshIcons === 'function') refreshIcons();">`
            : newsPlaceholderThumbHtml();
        const summary = String(n.body || '').replace(/\s+/g, ' ').slice(0, 140);
        return `<button type="button" onclick="openCommunityNews('${esc(n.id)}')" class="info-card flex gap-3 p-3 w-full text-left">
            <div class="news-thumb-wrap">${thumb}</div>
            <div class="min-w-0 flex-1">
                <h4 class="text-sm font-bold text-slate-100 leading-snug line-clamp-3">${esc(n.title)}</h4>
                ${summary ? `<p class="text-[11px] text-slate-400 mt-1 line-clamp-2">${esc(summary)}</p>` : ''}
                <p class="text-[10px] text-violet-400 mt-1.5 font-semibold"><span class="ae-local-badge">${esc(currentLang === 'en' ? 'Local News' : 'এলাকার খবর')}</span>${n.area ? esc(n.area) + ' · ' : ''}<span class="text-slate-500 font-normal">${esc(newsTimeAgo(n._ms))}</span></p>
            </div>
        </button>`;
    }).join('');
    // বাইরের (Google Apps Script) খবর: আগের মতোই ক্লিক করলে ব্রাউজারে (নতুন ট্যাবে) মূল লিঙ্কে নিয়ে যাবে
    const extHtml = newsCurrentItems.map((n) => {
        const link = newsSafeUrl(n.link), img = newsSafeUrl(n.img);
        const thumb = img
            ? `<img src="${esc(img)}" loading="lazy" referrerpolicy="no-referrer" alt="" class="news-thumb" onerror="this.parentElement.innerHTML = newsPlaceholderThumbHtml(); if (typeof refreshIcons === 'function') refreshIcons();">`
            : newsPlaceholderThumbHtml();
        const inner = `
            <div class="news-thumb-wrap">${thumb}</div>
            <div class="min-w-0 flex-1">
                <h4 class="text-sm font-bold text-slate-100 leading-snug line-clamp-3">${esc(n.title)}</h4>
                ${n.summary ? `<p class="text-[11px] text-slate-400 mt-1 line-clamp-2">${esc(n.summary)}</p>` : ''}
                <p class="text-[10px] text-violet-400 mt-1.5 font-semibold">${esc(n.source)} · <span class="text-slate-500 font-normal">${esc(newsTimeAgo(n.time))}</span></p>
            </div>`;
        return link
            ? `<a href="${esc(link)}" target="_blank" rel="noopener noreferrer" class="info-card flex gap-3 p-3">${inner}</a>`
            : `<div class="info-card flex gap-3 p-3">${inner}</div>`;
    }).join('');
    box.innerHTML = localHtml + extHtml;
    if (typeof refreshIcons === 'function') refreshIcons();
}

// Firestore লিসনার থেকে অনুমোদিত কমিউনিটি খবরের তালিকা আপডেট হলে খবর পেজ নতুন করে আঁকা হয়
window.aeSetCommunityNews = (list) => {
    communityNewsItems = Array.isArray(list) ? list : [];
    if (newsHasRendered) newsRender(newsCurrentItems);
};

function newsShowUpdated(at) {
    const el = document.getElementById('newsUpdated');
    if (!el || !at) return;
    el.textContent = (currentLang === 'en' ? 'Updated ' : 'আপডেট: ') + newsTimeAgo(at);
}

// force=true হলে ক্যাশ এড়িয়ে জোর করে নতুন ডেটা আনা হয় (ক্যাশ-বাস্টিং সহ); রিটার্ন ভ্যালু true/false বলে দেয় নেটওয়ার্ক রিকোয়েস্ট সফল হয়েছে কিনা।
async function newsLoad(force) {
    const box = document.getElementById('newsList');
    if (!box) return false;
    const cat = newsCat;
    const myReq = ++newsReqId;
    let cached = newsCache[cat];
    if (!cached) {
        try { cached = JSON.parse(localStorage.getItem('ae-news-' + cat) || 'null'); } catch (e) {}
        if (cached) newsCache[cat] = cached;
    }
    if (cached) { newsRender(cached.items); newsShowUpdated(cached.at); }
    if (cached && !force && Date.now() - cached.at < 10 * 60 * 1000) return true;
    if (!cached) box.innerHTML = `<div class="info-card p-6 text-center text-xs text-slate-400">${esc(t('news.loading'))}</div>`;
    try {
        // limit=100: আরও বেশি খবর চাওয়ার চেষ্টা — ব্যাকএন্ড এই প্যারামিটার সাপোর্ট না করলে এর কোনো প্রভাব পড়বে না।
        // বাস্টার (_=timestamp): জোর করে রিফ্রেশের সময় পুরোনো/ক্যাশড রেসপন্স এড়ানোর জন্য।
        const bust = force ? `&_=${Date.now()}` : '';
        const res = await fetch(`${NEWS_API}?cat=${cat}&limit=100${bust}`);
        const data = await res.json();
        const fresh = { items: Array.isArray(data.items) ? data.items : [], at: Date.now() };
        newsCache[cat] = fresh;
        try { localStorage.setItem('ae-news-' + cat, JSON.stringify(fresh)); } catch (e) {}
        if (myReq === newsReqId && cat === newsCat) { newsRender(fresh.items); newsShowUpdated(fresh.at); }
        return true;
    } catch (e) {
        if (myReq === newsReqId && !cached) {
            box.innerHTML = `<div class="info-card p-6 text-center space-y-3"><p class="text-xs text-slate-400">${esc(t('news.error'))}</p><button type="button" onclick="newsLoad(true)" class="news-cat-btn active">${esc(t('news.retry'))}</button></div>`;
        }
        return false;
    }
}

window.newsLoad = newsLoad;
window.newsSetCat = (cat) => {
    newsCat = cat === 'world' ? 'world' : 'bd';
    document.getElementById('news-cat-bd')?.classList.toggle('active', newsCat === 'bd');
    document.getElementById('news-cat-world')?.classList.toggle('active', newsCat === 'world');
    newsLoad(false);
};
function newsOnOpen() { newsLoad(false); }

// রিফ্রেশ বাটনে ক্লিক করলে: আইকন ঘোরা অ্যানিমেশন + জোর করে নতুন ডেটা আনা + সফল/ব্যর্থ টোস্ট বার্তা
// ব্যাকএন্ড প্রতি ৩০ মিনিটে একবার নতুন খবর আনে, তাই রিফ্রেশে প্রায়ই আগের মতোই (ক্যাশড) ডেটা ফিরে আসতে পারে।
// তাই প্রতিবার রিফ্রেশ ক্লিকে ইউজারকে নতুন অনুভূতি দিতে বহিরাগত খবরগুলো এলোমেলো (random) ক্রমে নতুন করে দেখানো হয়।
// এই এলোমেলো করাটা শুধু পর্দায় দেখানোর ক্রম বদলায় — newsCache ও localStorage-এ রাখা আসল সময়ক্রম অপরিবর্তিত
// থাকে, তাই পরেরবার স্বাভাবিকভাবে ট্যাব খুললে আগের মতোই সময়-অনুক্রমে (নতুন খবর আগে) দেখাবে।
window.newsRefreshClick = async () => {
    const btn = document.getElementById('newsRefreshBtn');
    const icon = document.getElementById('newsRefreshIcon');
    if (!btn || btn.disabled) return;
    btn.disabled = true;
    if (icon) icon.classList.add('news-refresh-spin');
    let ok = false;
    try {
        ok = await newsLoad(true);
        if (ok) {
            const cached = newsCache[newsCat];
            if (cached && Array.isArray(cached.items) && cached.items.length) {
                newsRender(shuffleArray(cached.items));
                newsShowUpdated(cached.at);
            }
        }
    }
    finally {
        if (icon) icon.classList.remove('news-refresh-spin');
        btn.disabled = false;
    }
    if (ok) {
        try { showToast(currentLang === 'en' ? 'News refreshed' : 'খবর রিফ্রেশ করা হয়েছে', 'check-check', 'text-emerald-400'); } catch (e) {}
    } else if (!navigator.onLine) {
        try { showToast(currentLang === 'en' ? 'Offline — check your connection' : 'অফলাইন — ইন্টারনেট সংযোগ পরীক্ষা করুন', 'wifi-off', 'text-amber-400'); } catch (e) {}
    } else {
        try { showToast(currentLang === 'en' ? 'Could not fetch news — try again' : 'নতুন খবর আনা যায়নি — আবার চেষ্টা করুন', 'wifi-off', 'text-rose-400'); } catch (e) {}
    }
};

// ইউজার/অ্যাডমিনের পাঠানো (অনুমোদিত) খবরে ক্লিক করলে ওয়েবসাইটের ভেতরেই মোডালে খোলা হবে
// (বাইরের নিউজ সাইটের খবর আর iframe-এ খোলে না — সেগুলো সরাসরি ব্রাউজারে যায়)
window.openCommunityNews = (id) => {
    const item = communityNewsItems.find(n => n.id === id);
    if (!item) return false;
    const titleEl = document.getElementById('newsModalTitle');
    const sourceEl = document.getElementById('newsModalSource');
    const bodyEl = document.getElementById('newsModalBody');
    if (titleEl) titleEl.textContent = item.title || (currentLang === 'en' ? 'News' : 'খবরের বিস্তারিত');
    if (sourceEl) sourceEl.textContent = (currentLang === 'en' ? 'Local News' : 'এলাকার খবর') + (item.area ? ' · ' + item.area : '');
    if (bodyEl) {
        const img = newsSafeUrl(item.imageUrl);
        bodyEl.innerHTML =
            (img ? `<img class="ae-news-hero" src="${esc(img)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">` : '') +
            `<p class="ae-news-meta">${esc(newsTimeAgo(item._ms))}</p>` +
            `<div class="ae-news-text">${esc(item.body || '')}</div>`;
        bodyEl.scrollTop = 0;
    }
    const m = document.getElementById('newsArticleModal');
    if (m) { m.classList.remove('hidden'); m.classList.add('flex'); }
    document.body.classList.add('overflow-hidden');
    if (typeof refreshIcons === 'function') refreshIcons();
    return false;
};
window.closeNewsArticleModal = () => {
    const m = document.getElementById('newsArticleModal');
    if (m) { m.classList.add('hidden'); m.classList.remove('flex'); }
    document.body.classList.remove('overflow-hidden');
    const bodyEl = document.getElementById('newsModalBody');
    if (bodyEl) bodyEl.innerHTML = '';
};
document.getElementById('newsArticleModal')?.addEventListener('click', (e) => { if (e.target.id === 'newsArticleModal') closeNewsArticleModal(); });

// ========== LAUNCH SCHEDULE (লঞ্চের সময়সূচী) ==========
// নতুন রুট যোগ করতে LAUNCH_ROUTES এ আরেকটি { id, from, to, list: [...] } যোগ করুন।
// প্রতিটি লঞ্চ: n = নাম, d = দেখানোর সময়, t = ২৪ ঘণ্টার সময় (HH:MM), p = মোবাইল নম্বর (ফাঁকা থাকলে কল বাটন আসবে না)
const LAUNCH_UPDATED = '২৫ নভেম্বর ২০২৬';
const LAUNCH_ROUTES = [
    {
        id: 'dhk-chd', from: 'ঢাকা', to: 'চাঁদপুর', fromEn: 'Dhaka', toEn: 'Chandpur',
        list: [
            { n: 'সোনার তরী/বাঘের হাট', d: 'সকাল ৬:৪৫', t: '06:45', p: '' },
            { n: 'এম.ভি সোনার তরী', d: 'সকাল ৭:২০', t: '07:20', p: '01716501077' },
            { n: 'এম.ভি মেঘনা রাণী', d: 'সকাল ৮:০০', t: '08:00', p: '01711008777' },
            { n: 'এম.ভি বোগদাদীয়া ৭', d: 'সকাল ৮:৩০', t: '08:30', p: '' },
            { n: 'এম.ভি আব এ জমজম-১ / এম.ভি তাকওয়া', d: 'সকাল ৯:১৫', t: '09:15', p: '01711008777' },
            { n: 'এম.ভি মিতালী-২', d: 'সকাল ৯:৫০', t: '09:50', p: '' },
            { n: 'এম.ভি স্বর্ণদ্বীপ-৮', d: 'সকাল ১০:১৫', t: '10:15', p: '' },
            { n: 'এম.ভি ইমাম হাসান-২', d: 'সকাল ১১:০০', t: '11:00', p: '01711008777' },
            { n: 'এম.ভি ইমাম হাসান-৫', d: 'সকাল ১১:৪৫', t: '11:45', p: '01711008777' },
            { n: 'এম.ভি ময়ূর-২', d: 'দুপুর ১২:৩০', t: '12:30', p: '01711008777' },
            { n: 'এম.ভি ময়ূর-৭', d: 'দুপুর ১:৩০', t: '13:30', p: '01711008777' },
            { n: 'এম.ভি ঈগল-২/৩', d: 'দুপুর ২:৩০', t: '14:30', p: '' },
            { n: 'এম.ভি রফ রফ', d: 'বিকাল ৩:৩০', t: '15:30', p: '01818002029' },
            { n: 'এম.ভি ঈগল-৭', d: 'বিকাল ৪:৩০', t: '16:30', p: '01711008777' },
            { n: 'এম.ভি সোনার তরী-১', d: 'বিকাল ৫:২০', t: '17:20', p: '01716501077' },
            { n: 'এম.ভি নিউ আল বোরাক', d: 'সন্ধ্যা ৬:৪৫', t: '18:45', p: '01818002029' },
            { n: 'এম.ভি রিপল / সোনার তরী', d: 'সন্ধ্যা ৭:৪৫', t: '19:45', p: '01716501077' },
            { n: 'এম.ভি আব এ জমজম', d: 'রাত ১১:৩০', t: '23:30', p: '01714248589' },
            { n: 'এম.ভি রফরফ', d: 'রাত ১২:০০', t: '00:00', p: '01818002029' },
            { n: 'এম.ভি শম্পা / এম.ভি প্রিন্স অব রাসেল-৩', d: 'রাত ১২:৩০', t: '00:30', p: '' }
        ]
    },
    {
        id: 'chd-dhk', from: 'চাঁদপুর', to: 'ঢাকা', fromEn: 'Chandpur', toEn: 'Dhaka',
        list: [
            { n: 'এম ভি নিউ আল-বোরাক', d: 'সকাল ৬:০০', t: '06:00', p: '01818002029' },
            { n: 'এম ভি দেশান্তর', d: 'সকাল ৬:৪৫', t: '06:45', p: '01716501077' },
            { n: 'এম ভি সোনার তরী', d: 'সকাল ৭:১৫', t: '07:15', p: '01716501077' },
            { n: 'এম ভি ঈগল-৭', d: 'সকাল ৮:০০', t: '08:00', p: '01711008777' },
            { n: 'এম ভি ঈগল-৩', d: 'সকাল ৯:০০', t: '09:00', p: '01711008777' },
            { n: 'এম ভি রফ রফ', d: 'সকাল ৯:৩০', t: '09:30', p: '01818002029' },
            { n: 'এম.ভি তুতুল / তাকওয়া', d: 'সকাল ১০:০০', t: '10:00', p: '01711008777' },
            { n: 'এম ভি বোগদাদীয়া ৮/৯', d: 'সকাল ১০:৪০', t: '10:40', p: '01712737227' },
            { n: 'এম ভি রাসেল-৩', d: 'সকাল ১১:০৫', t: '11:05', p: '01712735300' },
            { n: 'এম ভি রফরফ-২', d: 'দুপুর ১২:০০', t: '12:00', p: '01818002029' },
            { n: 'এম.ভি আব-এ-জমজম', d: 'দুপুর ১:০০', t: '13:00', p: '01714248589' },
            { n: 'এম ভি মেঘনা রাণী', d: 'দুপুর ২:০০', t: '14:00', p: '01711008777' },
            { n: 'এম ভি সোনার তরী-২', d: 'দুপুর ২:৪০', t: '14:40', p: '01716501077' },
            { n: 'এম ভি সোনার তরী-১', d: 'বিকাল ৩:৪০', t: '15:40', p: '01716501077' },
            { n: 'এম.ভি বোগদাদিয়া-৭', d: 'বিকাল ৫:০০', t: '17:00', p: '' },
            { n: 'এমভি ইমাম হাসান-৫', d: 'সন্ধ্যা ৬:০০', t: '18:00', p: '01711008777' },
            { n: 'এমভি ইমাম হাসান-০', d: 'সন্ধ্যা ৭:০০', t: '19:00', p: '01711008777' },
            { n: 'এম ভি মিতালী-৪', d: 'রাত ৯:৪০', t: '21:40', p: '01818002029' },
            { n: 'এম ভি ইমাম হাসান-২', d: 'রাত ১১:১০', t: '23:10', p: '01711008777' },
            { n: 'এম ভি জমজম-১ / তাকওয়া', d: 'রাত ১১:২০', t: '23:20', p: '01714248589' },
            { n: 'এম ভি ময়ুর-৭', d: 'রাত ১২:১৫', t: '00:15', p: '01711008777' },
            { n: 'এম ভি ময়ুর-২', d: 'রাত ১২:৪৫', t: '00:45', p: '01711008777' }
        ]
    }
];

// ===== অ্যাডমিন প্যানেল থেকে যোগ করা লঞ্চ (Firestore: launchSchedules) =====
// উপরের LAUNCH_ROUTES অপরিবর্তিত থাকে; অ্যাডমিনের যোগ করা লঞ্চ এর সাথে মিলিয়ে দেখানো হয়।
// থেকে/পর্যন্ত ঘাটের নাম কোনো বিদ্যমান রুটের সাথে মিললে সেই রুটে যুক্ত হয়, না মিললে নতুন রুট তৈরি হয়।
let launchAdminItems = [];
let launchMergedCache = null;
function launchPeriodBn(m) {
    if (m < 240) return 'রাত';
    if (m < 360) return 'ভোর';
    if (m < 720) return 'সকাল';
    if (m < 900) return 'দুপুর';
    if (m < 1080) return 'বিকাল';
    if (m < 1200) return 'সন্ধ্যা';
    return 'রাত';
}
function launchFormatBn(t) {
    const p = String(t).split(':'), h = +p[0], mm = +p[1];
    const txt = `${h % 12 || 12}:${String(mm).padStart(2, '0')}`.replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
    return `${launchPeriodBn(h * 60 + mm)} ${txt}`;
}
function launchMergedRoutes() {
    if (launchMergedCache) return launchMergedCache;
    const routes = LAUNCH_ROUTES.map(r => ({ ...r, list: r.list.slice() }));
    const touched = new Set();
    launchAdminItems.forEach(x => {
        const from = String(x.fromGhat || '').trim(), to = String(x.toGhat || '').trim();
        const name = String(x.launchName || '').trim(), t = String(x.departTime || '').trim();
        if (!from || !to || !name || !/^\d{1,2}:\d{2}$/.test(t)) return;
        let r = routes.find(y => y.from === from && y.to === to);
        if (!r) { r = { id: 'adm-' + from + '-' + to, from, to, fromEn: from, toEn: to, list: [] }; routes.push(r); }
        const tt = t.padStart(5, '0');
        r.list.push({ n: name, d: launchFormatBn(tt), t: tt, p: String(x.authorityPhone || '').trim() });
        touched.add(r);
    });
    touched.forEach(r => r.list.sort((a, b) => launchKey(launchMin(a.t)) - launchKey(launchMin(b.t))));
    launchMergedCache = routes;
    return routes;
}

let launchRouteIdx = 0, launchFilter = 'all', launchQuery = '', launchShellLang = '';

function launchL(bn, en) { return currentLang === 'en' ? en : bn; }
function launchDigits(v) { return currentLang === 'en' ? String(v) : String(v).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]); }
function launchMin(t) { const p = t.split(':'); return (+p[0]) * 60 + (+p[1]); }
// রাত ১২টার পরের লঞ্চগুলোকে আগের দিনের সার্ভিসের শেষে ধরা হয়
function launchKey(m) { return m < 240 ? m + 1440 : m; }
function launchNowMin() { const n = new Date(); return n.getHours() * 60 + n.getMinutes(); }

function launchTimeParts(item) {
    if (currentLang === 'en') {
        const m = launchMin(item.t), h = Math.floor(m / 60), mm = m % 60;
        return { time: `${h % 12 || 12}:${String(mm).padStart(2, '0')}`, period: h < 12 ? 'AM' : 'PM' };
    }
    const sp = item.d.indexOf(' ');
    return { time: item.d.slice(sp + 1), period: item.d.slice(0, sp) };
}
function launchGroup(item) {
    const m = launchMin(item.t);
    if (m >= 240 && m < 720) return 'morning';
    if (m >= 720 && m < 1080) return 'afternoon';
    return 'night';
}
function launchEta(diff) {
    const h = Math.floor(diff / 60), m = diff % 60;
    if (diff <= 0) return launchL('এখনই', 'Now');
    if (h === 0) return launchL(`${launchDigits(m)} মিনিট পরে`, `in ${m} min`);
    if (m === 0) return launchL(`${launchDigits(h)} ঘণ্টা পরে`, `in ${h} hr`);
    return launchL(`${launchDigits(h)} ঘণ্টা ${launchDigits(m)} মিনিট পরে`, `in ${h} hr ${m} min`);
}
function launchRoute() { const rs = launchMergedRoutes(); return rs[launchRouteIdx] || rs[0]; }

// পুরোপুরি ভেক্টর (SVG) এনিমেশন — নদী, ঢেউ আর একটি লঞ্চ। কোনো ছবি/স্টিকার ব্যবহার করা হয়নি।
function launchSceneSVG() {
    let reduced = false;
    try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    const anim = (tag) => reduced ? '' : tag;
    return `
    <div class="lc-scene" aria-hidden="true">
        <svg viewBox="0 0 600 150" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="lcSky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="var(--lc-sky-1,#18052e)"/>
                    <stop offset="100%" stop-color="var(--lc-sky-2,#6d28d9)"/>
                </linearGradient>
                <linearGradient id="lcWaveBack" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="var(--lc-wave-back,#7c3aed)" stop-opacity=".45"/>
                    <stop offset="100%" stop-color="var(--lc-wave-back,#7c3aed)" stop-opacity=".2"/>
                </linearGradient>
                <linearGradient id="lcWaveFront" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="var(--lc-wave-front,#8b5cf6)" stop-opacity=".9"/>
                    <stop offset="100%" stop-color="var(--lc-wave-front,#7c3aed)" stop-opacity=".95"/>
                </linearGradient>
            </defs>
            <rect x="0" y="0" width="600" height="150" fill="url(#lcSky)"/>
            <circle cx="500" cy="36" r="16" fill="var(--lc-sun,#fde68a)" opacity=".85"/>
            <g class="lc-cloud lc-cloud-a">
                <ellipse cx="110" cy="34" rx="26" ry="9" fill="#e2e8f0" opacity=".25"/>
                <ellipse cx="132" cy="30" rx="18" ry="7" fill="#e2e8f0" opacity=".25"/>
            </g>
            <g class="lc-cloud lc-cloud-b">
                <ellipse cx="320" cy="22" rx="20" ry="7" fill="#e2e8f0" opacity=".18"/>
                <ellipse cx="338" cy="19" rx="14" ry="6" fill="#e2e8f0" opacity=".18"/>
            </g>
            <g class="lc-wave-layer lc-wave-layer-back">
                <path d="M0,95 C40,80 80,80 120,95 C160,110 200,110 240,95 C280,80 320,80 360,95 C400,110 440,110 480,95 C520,80 560,80 600,95 L600,150 L0,150 Z" fill="url(#lcWaveBack)"/>
                <path transform="translate(600,0)" d="M0,95 C40,80 80,80 120,95 C160,110 200,110 240,95 C280,80 320,80 360,95 C400,110 440,110 480,95 C520,80 560,80 600,95 L600,150 L0,150 Z" fill="url(#lcWaveBack)"/>
            </g>
            <g class="lc-boat-group">
                <g class="lc-boat">
                    <path d="M136,100 L204,100 L192,114 L148,114 Z" fill="#0f172a"/>
                    <rect x="155" y="84" width="30" height="18" rx="3" fill="#f1f5f9"/>
                    <rect x="161" y="89" width="7" height="7" rx="1.5" fill="#0ea5e9"/>
                    <rect x="172" y="89" width="7" height="7" rx="1.5" fill="#0ea5e9"/>
                    <rect x="168" y="62" width="3" height="24" fill="#334155"/>
                    <path d="M171,63 L188,70 L171,76 Z" fill="#f97316"/>
                </g>
            </g>
            <g class="lc-wave-layer lc-wave-layer-front">
                <path d="M0,112 C50,98 100,98 150,112 C200,126 250,126 300,112 C350,98 400,98 450,112 C500,126 550,126 600,112 L600,150 L0,150 Z" fill="url(#lcWaveFront)"/>
                <path transform="translate(600,0)" d="M0,112 C50,98 100,98 150,112 C200,126 250,126 300,112 C350,98 400,98 450,112 C500,126 550,126 600,112 L600,150 L0,150 Z" fill="url(#lcWaveFront)"/>
            </g>
        </svg>
    </div>`;
}

function launchBuildShell() {
    const root = document.getElementById('launchRoot');
    if (!root) return;
    const r = launchRoute();
    const routeName = launchL(`${r.from} → ${r.to}`, `${r.fromEn || r.from} → ${r.toEn || r.to}`);
    const routeChips = launchMergedRoutes().length > 1
        ? `<div class="flex gap-2 overflow-x-auto pb-1">${launchMergedRoutes().map((x, i) => `<button type="button" onclick="launchSetRoute(${i})" class="news-cat-btn ${i === launchRouteIdx ? 'active' : ''} whitespace-nowrap">${esc(launchL(`${x.from} → ${x.to}`, `${x.fromEn || x.from} → ${x.toEn || x.to}`))}</button>`).join('')}</div>`
        : '';
    const filters = [['all', 'সব', 'All'], ['morning', 'সকাল', 'Morning'], ['afternoon', 'দুপুর-বিকাল', 'Afternoon'], ['night', 'সন্ধ্যা-রাত', 'Night']]
        .map(f => `<button type="button" data-lf="${f[0]}" onclick="launchSetFilter('${f[0]}')" class="news-cat-btn ${launchFilter === f[0] ? 'active' : ''} whitespace-nowrap">${esc(launchL(f[1], f[2]))}</button>`).join('');
    root.innerHTML = `
    <div class="space-y-4 pb-8">
        ${launchSceneSVG()}
        <div class="info-card p-4 space-y-3">
            <div class="flex items-center gap-2.5">
                <div class="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center border border-sky-500/30 shrink-0"><i data-lucide="ship" class="w-5 h-5"></i></div>
                <div class="min-w-0 flex-1">
                    <h3 class="text-sm sm:text-base font-bold text-slate-100">${esc(launchL('লঞ্চের সময়সূচী', 'Launch Schedule'))}</h3>
                    <p class="text-[11px] text-slate-400">${esc(routeName)} · ${esc(launchL(`হালনাগাদ: ${LAUNCH_UPDATED}`, 'Updated: ' + LAUNCH_UPDATED))}</p>
                </div>
            </div>
            ${routeChips}
            <div class="lc-search">
                <i data-lucide="search" class="w-4 h-4"></i>
                <input id="launchSearch" type="text" value="${esc(launchQuery)}" oninput="launchSetQuery(this.value)" placeholder="${esc(launchL('লঞ্চের নাম খুঁজুন...', 'Search launch name...'))}" autocomplete="off">
            </div>
            <div id="launchFilters" class="flex gap-2 overflow-x-auto pb-1">${filters}</div>
        </div>
        <div id="launchHero"></div>
        <div id="launchList" class="space-y-2.5"></div>
        <div class="lc-note">
            <i data-lucide="info" class="w-4 h-4 shrink-0"></i>
            <p>${esc(launchL('আবহাওয়া ও অন্যান্য কারণে লঞ্চের সময়সূচি পরিবর্তিত হতে পারে। যাত্রার আগে লঞ্চের কাউন্টার বা কাস্টমার কেয়ারে ফোন করে সময় নিশ্চিত করুন।', 'Schedules may change due to weather or other reasons. Please confirm the departure time with the launch counter or customer care before travelling.'))}</p>
        </div>
    </div>`;
    launchShellLang = currentLang;
    try { lucide.createIcons(); } catch (e) {}
}

function launchRenderDynamic() {
    const listEl = document.getElementById('launchList'), heroEl = document.getElementById('launchHero');
    if (!listEl || !heroEl) return;
    const r = launchRoute();
    const now = launchNowMin(), nowKey = launchKey(now);

    // পরবর্তী লঞ্চ (সবচেয়ে কাছের ছাড়ার সময়, রাত পেরিয়ে পরদিনও ধরে)
    let next = null, nextDiff = 1e9;
    r.list.forEach(it => {
        const diff = (launchMin(it.t) - now + 1440) % 1440;
        if (diff < nextDiff) { nextDiff = diff; next = it; }
    });
    if (next) {
        const p = launchTimeParts(next);
        const soon = nextDiff <= 30;
        heroEl.innerHTML = `<div class="lc-hero ${soon ? 'soon' : ''}">
            <div class="flex items-center justify-between gap-2">
                <span class="lc-pill">${esc(launchL('পরবর্তী লঞ্চ', 'Next launch'))}</span>
                <span class="lc-eta">${esc(launchEta(nextDiff))}</span>
            </div>
            <div class="lc-hero-time">${esc(p.period)} ${esc(p.time)}</div>
            <div class="lc-hero-name">${esc(next.n)}</div>
            ${next.p ? `<a href="tel:${esc(next.p)}" class="lc-hero-call"><i data-lucide="phone" class="w-4 h-4"></i> ${esc(launchL('কল করুন', 'Call'))}</a>` : ''}
        </div>`;
    }

    const q = launchQuery.trim().toLowerCase();
    const rows = r.list.filter(it => (launchFilter === 'all' || launchGroup(it) === launchFilter) && (!q || it.n.toLowerCase().includes(q)));
    if (!rows.length) {
        listEl.innerHTML = `<div class="info-card p-6 text-center text-xs text-slate-400">${esc(launchL('কোনো লঞ্চ পাওয়া যায়নি', 'No launches found'))}</div>`;
    } else {
        listEl.innerHTML = rows.map(it => {
            const p = launchTimeParts(it);
            const passed = launchKey(launchMin(it.t)) < nowKey;
            const isNext = it === next;
            return `<div class="lc-row ${passed ? 'passed' : ''} ${isNext ? 'is-next' : ''}">
                <div class="lc-time"><b>${esc(p.time)}</b><small>${esc(p.period)}</small></div>
                <div class="lc-info">
                    <h4>${esc(it.n)}</h4>
                    <p>${esc(launchL(`${r.from} থেকে ${r.to}`, `${r.fromEn || r.from} to ${r.toEn || r.to}`))}${isNext ? ' · <span class="lc-tag">' + esc(launchL('পরবর্তী', 'Next')) + '</span>' : (passed ? ' · ' + esc(launchL('ছেড়ে গেছে', 'Departed')) : '')}</p>
                </div>
                ${it.p ? `<a href="tel:${esc(it.p)}" class="lc-call" aria-label="Call"><i data-lucide="phone" class="w-4 h-4"></i></a>` : ''}
            </div>`;
        }).join('');
    }
    try { lucide.createIcons(); } catch (e) {}
}

window.launchSetQuery = (v) => { launchQuery = v || ''; launchRenderDynamic(); };
window.launchSetFilter = (f) => {
    launchFilter = f;
    document.querySelectorAll('#launchFilters [data-lf]').forEach(b => b.classList.toggle('active', b.getAttribute('data-lf') === f));
    launchRenderDynamic();
};
window.launchSetRoute = (i) => { launchRouteIdx = i; launchBuildShell(); launchRenderDynamic(); };
function launchOnOpen() {
    if (!document.getElementById('launchSearch') || launchShellLang !== currentLang) launchBuildShell();
    launchRenderDynamic();
}
// Firestore থেকে অ্যাডমিনের যোগ করা লঞ্চ এলে (রিয়েল-টাইম) তালিকা নতুন করে আঁকা হয়
window.aeSetLaunchAdmin = (list) => {
    launchAdminItems = Array.isArray(list) ? list : [];
    launchMergedCache = null;
    const v = document.getElementById('view-launch');
    if (v && !v.classList.contains('hidden')) {
        if (launchRouteIdx >= launchMergedRoutes().length) launchRouteIdx = 0;
        launchBuildShell();
        launchRenderDynamic();
    }
};
// খোলা থাকলে প্রতি ৩০ সেকেন্ডে "পরবর্তী লঞ্চ" আপডেট
setInterval(() => {
    const v = document.getElementById('view-launch');
    if (v && !v.classList.contains('hidden')) launchRenderDynamic();
}, 30000);

// ========== TRAIN SCHEDULE (ট্রেনের সময়সূচী) ==========
// সূত্র: বাংলাদেশ রেলওয়ে টাইম টেবিল নং-৫৪ (পশ্চিমাঞ্চল) ও ২০২৫–২০২৬ সালের হালনাগাদ প্রতিবেদন (PDF)।
// প্রতিটি লাইন: ট্রেন নং | নাম | সাপ্তাহিক বন্ধ | ছাড়ার স্টেশন | ছাড়ার সময় (HH:MM) | গন্তব্য | পৌঁছানোর সময় (HH:MM) | নোট
// সাপ্তাহিক বন্ধ: x = নেই, ০=রবি ১=সোম ২=মঙ্গল ৩=বুধ ৪=বৃহস্পতি ৫=শুক্র ৬=শনি (0–6)। নতুন ট্রেন যোগ করতে শুধু একটি লাইন যোগ করুন।
const TRAIN_UPDATED = '২৫ নভেম্বর ২০২৬';
const TRAIN_DAYS = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];
const TRAIN_DAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const TRAIN_NEW = ['807', '808', '821', '822', '823', '824', '825', '826', '827', '828'];
function trainParse(txt) {
    return txt.trim().split('\n').map(l => {
        const a = l.trim().split('|');
        return { no: a[0], n: a[1], off: a[2], from: a[3], t: a[4], to: a[5], at: a[6], note: a[7] || '' };
    });
}
// পশ্চিমাঞ্চল আন্তঃনগর (৩২ জোড়া = ৬৪টি)
const TRAIN_WIC = trainParse(`
705|একতা এক্সপ্রেস|x|ঢাকা|10:15|পঞ্চগড়|21:00
706|একতা এক্সপ্রেস|x|পঞ্চগড়|21:10|ঢাকা|07:20
713|করতোয়া এক্সপ্রেস|3|সান্তাহার|09:25|বুড়িমারী|16:00
714|করতোয়া এক্সপ্রেস|3|বুড়িমারী|16:20|সান্তাহার|22:40
715|কপোতাক্ষ এক্সপ্রেস|5|খুলনা|06:45|রাজশাহী|12:20
716|কপোতাক্ষ এক্সপ্রেস|5|রাজশাহী|14:30|খুলনা|20:25
725|সুন্দরবন এক্সপ্রেস|2|খুলনা|21:45|ঢাকা|05:10
726|সুন্দরবন এক্সপ্রেস|3|ঢাকা|08:00|খুলনা|15:40
727|রূপসা এক্সপ্রেস|4|খুলনা|07:15|চিলাহাটি|17:00
728|রূপসা এক্সপ্রেস|4|চিলাহাটি|08:30|খুলনা|18:25
731|বরেন্দ্র এক্সপ্রেস|0|রাজশাহী|15:00|চিলাহাটি|21:30
732|বরেন্দ্র এক্সপ্রেস|0|চিলাহাটি|05:00|রাজশাহী|11:10
733|তিতুমীর এক্সপ্রেস|3|রাজশাহী|06:20|চিলাহাটি|13:00
734|তিতুমীর এক্সপ্রেস|3|চিলাহাটি|15:00|রাজশাহী|21:30
747|সীমান্ত এক্সপ্রেস|1|খুলনা|21:15|চিলাহাটি|06:45
748|সীমান্ত এক্সপ্রেস|1|চিলাহাটি|18:30|খুলনা|04:10
751|লালমনি এক্সপ্রেস|5|ঢাকা|21:45|লালমনিরহাট|07:20
752|লালমনি এক্সপ্রেস|5|লালমনিরহাট|09:50|ঢাকা|19:45
753|সিল্কসিটি এক্সপ্রেস|0|ঢাকা|14:30|রাজশাহী|20:20
754|সিল্কসিটি এক্সপ্রেস|0|রাজশাহী|07:40|ঢাকা|13:10
755|মধুমতি এক্সপ্রেস|6|ঢাকা|15:00|রাজশাহী|22:30
756|মধুমতি এক্সপ্রেস|6|রাজশাহী|06:40|ঢাকা|14:00
757|দ্রুতযান এক্সপ্রেস|x|ঢাকা|20:45|পঞ্চগড়|07:10
758|দ্রুতযান এক্সপ্রেস|x|পঞ্চগড়|07:20|ঢাকা|18:55
759|পদ্মা এক্সপ্রেস|2|ঢাকা|22:45|রাজশাহী|04:00
760|পদ্মা এক্সপ্রেস|2|রাজশাহী|16:00|ঢাকা|21:15
761|সাগরদাঁড়ি এক্সপ্রেস|1|খুলনা|16:00|রাজশাহী|22:00
762|সাগরদাঁড়ি এক্সপ্রেস|1|রাজশাহী|06:00|খুলনা|12:10
763|চিত্রা এক্সপ্রেস|0|খুলনা|09:00|ঢাকা|18:05
764|চিত্রা এক্সপ্রেস|0|ঢাকা|19:30|খুলনা|04:40
765|নীলসাগর এক্সপ্রেস|3|ঢাকা|06:45|চিলাহাটি|16:00
766|নীলসাগর এক্সপ্রেস|2|চিলাহাটি|20:00|ঢাকা|05:25
767|দোলনচাঁপা এক্সপ্রেস|x|সান্তাহার|11:00|পঞ্চগড়|20:40
768|দোলনচাঁপা এক্সপ্রেস|x|পঞ্চগড়|06:00|সান্তাহার|16:15
769|ধূমকেতু এক্সপ্রেস|4|ঢাকা|06:00|রাজশাহী|11:40
770|ধূমকেতু এক্সপ্রেস|3|রাজশাহী|23:20|ঢাকা|04:40
771|রংপুর এক্সপ্রেস|1|ঢাকা|09:10|রংপুর|19:00
772|রংপুর এক্সপ্রেস|0|রংপুর|20:00|ঢাকা|06:00
775|সিরাজগঞ্জ এক্সপ্রেস|6|সিরাজগঞ্জ বাজার|06:00|ঢাকা|10:15
776|সিরাজগঞ্জ এক্সপ্রেস|6|ঢাকা|16:15|সিরাজগঞ্জ বাজার|20:10
779|ঢালারচর এক্সপ্রেস|4|ঢালারচর|06:30|রাজশাহী|10:25
780|ঢালারচর এক্সপ্রেস|3|রাজশাহী|17:20|ঢালারচর|21:15
783|টুঙ্গীপাড়া এক্সপ্রেস|2|গোবরা|06:30|রাজশাহী|13:15
784|টুঙ্গীপাড়া এক্সপ্রেস|1|রাজশাহী|15:30|গোবরা|22:10
791|বনলতা এক্সপ্রেস|5|ঢাকা|13:30|চাঁপাইনবাবগঞ্জ|19:15
792|বনলতা এক্সপ্রেস|5|চাঁপাইনবাবগঞ্জ|06:00|ঢাকা|11:35
793|পঞ্চগড় এক্সপ্রেস|x|ঢাকা|23:30|পঞ্চগড়|09:50
794|পঞ্চগড় এক্সপ্রেস|x|পঞ্চগড়|12:10|ঢাকা|22:10
795|বেনাপোল এক্সপ্রেস|3|বেনাপোল|12:25|ঢাকা|20:30
796|বেনাপোল এক্সপ্রেস|3|ঢাকা|23:30|বেনাপোল|07:00
797|কুড়িগ্রাম এক্সপ্রেস|2|ঢাকা|20:00|কুড়িগ্রাম|05:10
798|কুড়িগ্রাম এক্সপ্রেস|2|কুড়িগ্রাম|07:10|ঢাকা|17:05
803|বাংলাবান্ধা এক্সপ্রেস|5|রাজশাহী|21:00|পঞ্চগড়|04:40
804|বাংলাবান্ধা এক্সপ্রেস|6|পঞ্চগড়|09:00|রাজশাহী|17:15
805|চিলাহাটি এক্সপ্রেস|6|ঢাকা|17:00|চিলাহাটি|02:45
806|চিলাহাটি এক্সপ্রেস|6|চিলাহাটি|06:00|ঢাকা|14:55
807|পাবনা গোধূলী এক্সপ্রেস|1|ঢাকা|15:25|পাবনা|21:00|১৯–২০ নভেম্বর ২০২৬ থেকে চালু; প্রাথমিক সূচিতে বন্ধ ছিল বুধবার
808|পাবনা প্রভাতী এক্সপ্রেস|1|পাবনা|08:00|ঢাকা|14:10|১৯–২০ নভেম্বর ২০২৬ থেকে চালু; টাইমটেবিল-৫৪ এ ছাড়ার সময় ০৮:২৫ ছিল
809|বুড়িমারী এক্সপ্রেস|3|ঢাকা|08:30|বুড়িমারী|20:20
810|বুড়িমারী এক্সপ্রেস|2|বুড়িমারী|21:20|ঢাকা|08:50
825|জাহানাবাদ এক্সপ্রেস|1|খুলনা|06:00|ঢাকা|09:45|পদ্মা সেতু–নড়াইল রুট
826|জাহানাবাদ এক্সপ্রেস|1|ঢাকা|20:00|খুলনা|23:45|পদ্মা সেতু–নড়াইল রুট
827|রূপসী বাংলা এক্সপ্রেস|1|বেনাপোল|15:25|ঢাকা|19:00|পদ্মা সেতু হয়ে
828|রূপসী বাংলা এক্সপ্রেস|1|ঢাকা|10:45|বেনাপোল|14:25|পদ্মা সেতু হয়ে
`);
// পশ্চিমাঞ্চল মেইল, কমিউটার, শাটল ও ডেমু (৭০টি)। ডেমু ট্রেনের নম্বর নেই — ক্রমিক নম্বরের জায়গায় "ডেমু" দেখানো হয়।
const TRAIN_WML = trainParse(`
5|রাজশাহী কমিউটার|x|ঢাকা|12:15|চাঁপাইনবাবগঞ্জ|22:00
6|রাজশাহী কমিউটার|x|চাঁপাইনবাবগঞ্জ|08:30|ঈশ্বরদী|12:40
7|উত্তরবঙ্গ মেইল|x|সান্তাহার|09:45|পঞ্চগড়|22:05
8|উত্তরবঙ্গ মেইল|x|পঞ্চগড়|09:20|সান্তাহার|22:55
15|মহানন্দা মেইল|x|খুলনা|11:00|চাঁপাইনবাবগঞ্জ|21:00
16|মহানন্দা মেইল|x|রহনপুর|06:00|খুলনা|16:40
19|বগুড়া কমিউটার|x|সান্তাহার|12:50|লালমনিরহাট|20:00
20|বগুড়া কমিউটার|x|লালমনিরহাট|06:10|সান্তাহার|12:15
21|পদ্মরাগ কমিউটার|x|সান্তাহার|06:30|লালমনিরহাট|12:45
22|পদ্মরাগ কমিউটার|x|লালমনিরহাট|13:45|সান্তাহার|20:30
23|রকেট মেইল|x|খুলনা|09:30|পার্বতীপুর|21:10
24|রকেট মেইল|x|পার্বতীপুর|08:55|খুলনা|22:50
25|নকশিকাঁথা কমিউটার|x|খুলনা|23:00|ঢাকা|09:10|পদ্মা সেতু হয়ে
26|নকশিকাঁথা কমিউটার|x|ঢাকা|11:20|খুলনা|21:05|পদ্মা সেতু হয়ে
27|ঘাঘট মেইল|x|পার্বতীপুর|23:00|চিলাহাটি|00:40
28|ঘাঘট মেইল|x|চিলাহাটি|06:50|পার্বতীপুর|08:35
31|উত্তরা মেইল|x|রাজশাহী|11:45|পার্বতীপুর|20:00
32|উত্তরা মেইল|x|পার্বতীপুর|03:20|রাজশাহী|10:00
41|কাঞ্চন কমিউটার|x|পার্বতীপুর|07:40|পঞ্চগড়|12:00
42|কাঞ্চন কমিউটার|x|পঞ্চগড়|15:30|পার্বতীপুর|19:15
53|বেতনা কমিউটার|2|খুলনা|06:15|বেনাপোল|08:30
54|বেতনা কমিউটার|2|বেনাপোল|17:00|খুলনা|19:30
57|ঈশ্বরদী কমিউটার|3|ঈশ্বরদী|07:00|রহনপুর|11:10
58|ঈশ্বরদী কমিউটার|3|রহনপুর|17:10|ঈশ্বরদী|20:40
59|রামসাগর মেইল|x|বোনারপাড়া|07:00|পার্বতীপুর|11:50
60|রামসাগর মেইল|x|পার্বতীপুর|15:15|বোনারপাড়া|20:20
61|দিনাজপুর কমিউটার|x|লালমনিরহাট|06:30|বিরল|10:50
62|দিনাজপুর কমিউটার|x|বিরল|11:10|লালমনিরহাট|14:50
63|লালমনি কমিউটার-১|x|লালমনিরহাট|14:00|পার্বতীপুর|16:20
64|লালমনি কমিউটার-২|x|পার্বতীপুর|06:00|লালমনিরহাট|08:30
65|বুড়িমারী কমিউটার-১|x|লালমনিরহাট|08:40|বুড়িমারী|11:00
66|বুড়িমারী কমিউটার-২|x|বুড়িমারী|11:20|লালমনিরহাট|13:40
69|পার্বতীপুর কমিউটার|x|লালমনিরহাট|16:45|পার্বতীপুর|19:20
70|পার্বতীপুর কমিউটার|x|পার্বতীপুর|20:20|লালমনিরহাট|22:25
71|বুড়িমারী কমিউটার-৩|x|লালমনিরহাট|15:00|বুড়িমারী|17:40
72|বুড়িমারী কমিউটার-৪|x|বুড়িমারী|18:10|লালমনিরহাট|21:15
77|রহনপুর কমিউটার|3|রাজশাহী|15:00|রহনপুর|16:30
78|রহনপুর কমিউটার|3|রহনপুর|12:20|রাজশাহী|14:00
95|মোংলা কমিউটার|2|মোংলা|13:00|বেনাপোল|16:35
96|মোংলা কমিউটার|2|বেনাপোল|09:15|মোংলা|12:30
97|কুড়িগ্রাম শাটল|x|লালমনিরহাট|17:10|কুড়িগ্রাম|19:10
98|কুড়িগ্রাম শাটল|x|কুড়িগ্রাম|19:30|লালমনিরহাট|21:20
99|ঢাকা কমিউটার|x|ঈশ্বরদী|05:00|ঢাকা|11:05
100|লালমনি কমিউটার-৩|x|রংপুর|11:55|লালমনিরহাট|12:55
101|রাজবাড়ী মেইল-১|x|রাজবাড়ী|07:00|ভাঙ্গা|08:45
102|রাজবাড়ী মেইল-২|x|ভাঙ্গা|09:25|কাশিয়াখালী|11:45
103|ভাটিয়াপাড়া মেইল|x|কাশিয়াখালী|12:10|ভাটিয়াপাড়াঘাট|14:25
104|ভাটিয়াপাড়া মেইল|x|ভাটিয়াপাড়াঘাট|14:50|কাশিয়াখালী|17:00
105|রাজবাড়ী মেইল-৩|x|কাশিয়াখালী|17:30|ভাঙ্গা|19:50
106|রাজবাড়ী মেইল-৪|x|ভাঙ্গা|20:15|রাজবাড়ী|22:00
109|চাঁপাইনবাবগঞ্জ শাটল-১|4|রাজশাহী|10:35|চাঁপাইনবাবগঞ্জ|11:50
110|চাঁপাইনবাবগঞ্জ শাটল-২|4|চাঁপাইনবাবগঞ্জ|14:15|রাজশাহী|15:40
111|পাবনা শাটল-১|3|ঈশ্বরদী|06:30|পাবনা|07:30
112|পাবনা শাটল-২|3|পাবনা|22:00|ঈশ্বরদী|23:00
119|চিলমারী কমিউটার-১|x|কাউনিয়া|21:00|রমনাবাজার|23:30
120|চিলমারী কমিউটার-২|x|রমনাবাজার|08:30|রংপুর|11:25
121|চন্দনা কমিউটার|5|রাজবাড়ী|05:00|ভাঙ্গা|06:15|পদ্মা সেতু করিডোর
122|ভাঙ্গা কমিউটার|5|ভাঙ্গা|07:15|ঢাকা|09:15|পদ্মা সেতু করিডোর
123|ভাঙ্গা কমিউটার|5|ঢাকা|18:00|ভাঙ্গা|20:00|পদ্মা সেতু করিডোর
124|চন্দনা কমিউটার|5|ভাঙ্গা|20:10|রাজবাড়ী|21:30|পদ্মা সেতু করিডোর
125|পুনর্ভবা কমিউটার|x|রাজশাহী|06:10|রহনপুর|08:30
126|পুনর্ভবা কমিউটার|x|রহনপুর|19:30|রাজশাহী|21:50
127|মল্লিকা কমিউটার|x|রাজশাহী|13:00|চাঁপাইনবাবগঞ্জ|15:00
128|মল্লিকা কমিউটার|x|চাঁপাইনবাবগঞ্জ|10:15|রাজশাহী|12:00
129|অপরাজিতা কমিউটার|x|রহনপুর|08:50|চাঁপাইনবাবগঞ্জ|09:55
130|অপরাজিতা কমিউটার|x|চাঁপাইনবাবগঞ্জ|17:15|রহনপুর|18:40
ডেমু|ডেমু রংপুর কমিউটার-১|x|লালমনিরহাট|12:10|পার্বতীপুর|14:20
ডেমু|ডেমু রংপুর কমিউটার-২|x|পার্বতীপুর|09:45|লালমনিরহাট|11:35
ডেমু|ডেমু পঞ্চগড় কমিউটার-১|x|পার্বতীপুর|15:20|পঞ্চগড়|18:10
ডেমু|ডেমু পঞ্চগড় কমিউটার-২|x|পঞ্চগড়|18:20|পার্বতীপুর|21:40
`);
// পূর্বাঞ্চল আন্তঃনগর (২০২৫–২০২৬ সংবাদ/পোর্টাল থেকে যাচাইকৃত তথ্য)। ? = সাপ্তাহিক বন্ধ ই-টিকিটে যাচাইযোগ্য, x = নেই, ০–৬ = বন্ধের দিন।
// লাইন: ট্রেন নং | নাম | রুট | সাপ্তাহিক বন্ধ | যাচাইকৃত সময় / বিবরণ | অবস্থা (ফাঁকা/pending/inactive)
const TRAIN_EAST = `
701/702|সুবর্ণ এক্সপ্রেস|চট্টগ্রাম ↔ ঢাকা|1|৭০১: চট্টগ্রাম 07:30 → ঢাকা 12:25; ৭০২: সময় ই-টিকিটে যাচাই করুন|
703/704|মহানগর গোধূলী/প্রভাতী|চট্টগ্রাম ↔ ঢাকা|?|৭০৩ (গোধূলী): চট্টগ্রাম 15:00 → ঢাকা 20:55; ৭০৪ (প্রভাতী): সময় ই-টিকিটে যাচাই করুন|
707/708|তিস্তা এক্সপ্রেস|ঢাকা ↔ দেওয়ানগঞ্জ|1|৭০৭: ঢাকা 07:30 → দেওয়ানগঞ্জ বাজার 12:50; ৭০৮: দেওয়ানগঞ্জ 15:00 → ঢাকা 20:30|
709/710|পারাবত এক্সপ্রেস|ঢাকা ↔ সিলেট|?|সময়সূচি ই-টিকিটে যাচাই করুন|
711/712|উপকূল এক্সপ্রেস|নোয়াখালী ↔ ঢাকা|?|৭১১: নোয়াখালী 06:00 → ঢাকা; ৭১২: ঢাকা 15:10 → নোয়াখালী|
717/718|জয়ন্তিকা এক্সপ্রেস|ঢাকা ↔ সিলেট|2|সময়সূচি ই-টিকিটে যাচাই করুন|
719/720|পাহাড়িকা এক্সপ্রেস|চট্টগ্রাম ↔ সিলেট|?|দিনের বেলার আন্তঃনগর; সময় ই-টিকিটে যাচাই করুন|
721/722|মহানগর এক্সপ্রেস|চট্টগ্রাম ↔ ঢাকা|0|৭২১: চট্টগ্রাম 12:30 → ঢাকা 18:40; ৭২২: ঢাকা 21:20/21:30 → চট্টগ্রাম 03:30|
723/724|উদয়ন এক্সপ্রেস|চট্টগ্রাম ↔ সিলেট|?|রাতের আন্তঃনগর; সময় ই-টিকিটে যাচাই করুন|
729/730|মেঘনা এক্সপ্রেস|চট্টগ্রাম ↔ চাঁদপুর|?|সময়সূচি ই-টিকিটে যাচাই করুন|
735/736|অগ্নিবীণা এক্সপ্রেস|ঢাকা ↔ তারাকান্দি|?|সময়সূচি ই-টিকিটে যাচাই করুন|
737/738|এগারোসিন্ধুর প্রভাতী|ঢাকা ↔ কিশোরগঞ্জ|?|সকালের ট্রিপ; সময় ই-টিকিটে যাচাই করুন|
739/740|উপবন এক্সপ্রেস|ঢাকা ↔ সিলেট|?|রাতের ট্রিপ; সময় ই-টিকিটে যাচাই করুন|
741/742|তূর্ণা এক্সপ্রেস|চট্টগ্রাম ↔ ঢাকা|x|৭৪১: চট্টগ্রাম 23:30 → ঢাকা 05:15; ৭৪২: রাতের ট্রিপ, সময় ই-টিকিটে যাচাই করুন|
743/744|ব্রহ্মপুত্র এক্সপ্রেস|ঢাকা ↔ দেওয়ানগঞ্জ|?|সময়সূচি ই-টিকিটে যাচাই করুন|
745/746|যমুনা এক্সপ্রেস|ঢাকা ↔ তারাকান্দি|?|সময়সূচি ই-টিকিটে যাচাই করুন|
749/750|এগারোসিন্ধুর গোধূলী|ঢাকা ↔ কিশোরগঞ্জ|?|বিকেলের ট্রিপ; সময় ই-টিকিটে যাচাই করুন|
773/774|কালনী এক্সপ্রেস|ঢাকা ↔ সিলেট|?|সময়সূচি ই-টিকিটে যাচাই করুন|
777/778|হাওর এক্সপ্রেস|ঢাকা ↔ মোহনগঞ্জ|?|ময়মনসিংহ ও নেত্রকোনা হয়ে; সময় ই-টিকিটে যাচাই করুন|
781/782|কিশোরগঞ্জ এক্সপ্রেস|ঢাকা ↔ কিশোরগঞ্জ|?|সময়সূচি ই-টিকিটে যাচাই করুন|
785/786|বিজয় এক্সপ্রেস|চট্টগ্রাম ↔ জামালপুর|?|সময়সূচি ই-টিকিটে যাচাই করুন|
787/788|সোনার বাংলা এক্সপ্রেস|চট্টগ্রাম ↔ ঢাকা|1|৭৮৮: চট্টগ্রাম 16:45 → ঢাকা 21:40; ৭৮৭: ঢাকা → চট্টগ্রাম, সময় ই-টিকিটে যাচাই করুন|
789/790|মোহনগঞ্জ এক্সপ্রেস|ঢাকা ↔ মোহনগঞ্জ|?|সময়সূচি ই-টিকিটে যাচাই করুন|
799/800|জামালপুর এক্সপ্রেস|ঢাকা ↔ ভূঞাপুর (জামালপুর হয়ে)|?|সময়সূচি ই-টিকিটে যাচাই করুন|
801/802|চট্টলা এক্সপ্রেস|চট্টগ্রাম ↔ ঢাকা|2|৮০১: চট্টগ্রাম 06:00 → ঢাকা 12:40; ৮০২: ঢাকা → চট্টগ্রাম, সময় ই-টিকিটে যাচাই করুন|
813/814|কক্সবাজার এক্সপ্রেস|কক্সবাজার ↔ ঢাকা|2|বন্ধ: ৮১৩ মঙ্গলবার, ৮১৪ সোমবার; সময় ই-টিকিটে যাচাই করুন|
815/816|পর্যটক এক্সপ্রেস|কক্সবাজার ↔ ঢাকা|0|৮১৫: কক্সবাজার 20:00 (চট্টগ্রাম 23:15) → ঢাকা 04:30; ৮১৬: ঢাকা 06:15 → কক্সবাজার 15:00|
821/824|সৈকত এক্সপ্রেস|চট্টগ্রাম ↔ কক্সবাজার|1|৮২১: চট্টগ্রাম 05:50 → কক্সবাজার 09:25; ৮২৪: কক্সবাজার 20:00 → চট্টগ্রাম 23:50 (১৬ কোচ, ৭৪৩ আসন)|
822/823|প্রবাল এক্সপ্রেস|কক্সবাজার ↔ চট্টগ্রাম|1|৮২২: কক্সবাজার 10:35 → চট্টগ্রাম 14:25; ৮২৩: চট্টগ্রাম 15:10 → কক্সবাজার 19:00 (১৬ কোচ, ৭৪৩ আসন)|
817/818|সুবর্ণচর এক্সপ্রেস|ঢাকা ↔ নোয়াখালী|?|এখনো চলাচল শুরু হয়নি|inactive
819/820|টাঙ্গুয়ার এক্সপ্রেস|ঢাকা ↔ সিলেট|x|অনুমোদন/প্রক্রিয়াধীন; rail.bd-তে ৮১৯: সিলেট 09:30 → ঢাকা 15:00 (প্রতিদিন), তবে মূল তালিকায় এখনো চালু অপেক্ষায়|pending
`.trim().split('\n').map(l => {
    const a = l.split('|');
    return { no: a[0], n: a[1], route: a[2], off: a[3], d: a[4], st: a[5] || '' };
});
// পূর্বাঞ্চলের প্রধান মেইল, লোকাল ও কমিউটার (যাচাইকৃত কয়েকটি)
const TRAIN_EAST_LOCAL = [
    { no: '১/২', n: 'ঢাকা মেইল ও চট্টগ্রাম মেইল', route: 'চট্টগ্রাম ↔ ঢাকা', d: '১ ঢাকা মেইল: চট্টগ্রাম 23:45 → ঢাকা 07:00; ২ চট্টগ্রাম মেইল: বিপরীতমুখী রাতের ট্রেন (ই-টিকিট/স্টেশনে যাচাই করুন)' },
    { no: '৩/৪', n: 'কর্ণফুলী কমিউটার/লোকাল', route: 'চট্টগ্রাম ↔ ঢাকা', d: '৩ কর্ণফুলী: চট্টগ্রাম 10:00 → ঢাকা 19:45' },
    { no: '১১/১২', n: 'ঢাকা ও নোয়াখালী এক্সপ্রেস', route: 'ঢাকা ↔ নোয়াখালী', d: 'মেইল/এক্সপ্রেস সেবা (স্টেশনে যাচাই করুন)' },
    { no: '২৯/৩০', n: 'সাগরিকা কমিউটার', route: 'চট্টগ্রাম ↔ চাঁদপুর', d: 'নিয়মিত কমিউটার ট্রেন' },
    { no: '৩৩–৩৬', n: 'তিতাস কমিউটার', route: 'ঢাকা ↔ ব্রাহ্মণবাড়িয়া ↔ আখাউড়া', d: 'দিনে একাধিকবার চলাচল করে' },
    { no: '৪৩/৪৪', n: 'মহুয়া কমিউটার', route: 'ঢাকা ↔ ময়মনসিংহ ↔ নেত্রকোনা ↔ মোহনগঞ্জ', d: 'কমিউটার সেবা' },
    { no: '১০০১–১০১৬ / ১১০১–১১১৬', n: 'নারায়ণগঞ্জ কমিউটার', route: 'ঢাকা ↔ নারায়ণগঞ্জ', d: 'দিনে ১৬টি ট্রিপ; যেমন ১০০২: ঢাকা 05:00 → নারায়ণগঞ্জ 05:45, ১১০৮: 12:25 → 13:15' }
];
// আন্তঃদেশীয় (বাংলাদেশ–ভারত) — ২০২৪ সালের জুলাই থেকে স্থগিত
const TRAIN_INTL = [
    { n: 'মৈত্রী এক্সপ্রেস', no: '৩১০৭/৩১০৮, ৩১০৯/৩১১০', route: 'ঢাকা ক্যান্টনমেন্ট ↔ কলকাতা (চিতপুর)', sched: 'ঢাকা 08:15 (বিএসটি) → কলকাতা 16:00 (আইএসটি); কলকাতা 07:10 (আইএসটি) → ঢাকা 15:35/16:05 (বিএসটি)', days: 'বাংলাদেশ রেক: শুক্র, রবি, মঙ্গল (কলকাতা থেকে শনি, সোম, বুধ); ভারত রেক: শনি, বুধ (ঢাকা থেকে)', status: 'স্থগিত (১৮/১৯ জুলাই ২০২৪ থেকে); পদ্মা সেতু দিয়ে পুনরায় চালুর প্রস্তাব আলোচনায়' },
    { n: 'বন্ধন এক্সপ্রেস', no: '৩১২৯/৩১৩০', route: 'খুলনা ↔ কলকাতা', sched: 'খুলনা 13:30 (বিএসটি) → কলকাতা 18:10 (আইএসটি); কলকাতা 07:10 (আইএসটি) → খুলনা 12:30/12:35 (বিএসটি)', days: 'রবি ও বৃহস্পতিবার (ভারতীয় রেক)', status: 'স্থগিত (১৯ জুলাই ২০২৪ থেকে)' },
    { n: 'মিতালী এক্সপ্রেস', no: '৩১৩১/৩১৩২', route: 'ঢাকা ক্যান্টনমেন্ট ↔ নিউ জলপাইগুড়ি', sched: 'ঢাকা 21:50 (বিএসটি) → নিউ জলপাইগুড়ি 07:15/07:45 (আইএসটি); নিউ জলপাইগুড়ি 11:45 (আইএসটি) → ঢাকা 22:10/22:30 (বিএসটি)', days: 'ঢাকা থেকে সোম ও বৃহস্পতিবার; নিউ জলপাইগুড়ি থেকে রবি ও বুধবার', status: 'স্থগিত (১৯ জুলাই ২০২৪ থেকে)' }
];
const TRAIN_FARES = [
    ['ঢাকা ↔ চট্টগ্রাম', '৪০৫ – ৪৫০', '৭৭৭ – ৮৫৫', '১,৫৯১ পর্যন্ত'],
    ['ঢাকা ↔ কক্সবাজার', '৬৮৫ – ৭৫৪', '১,৪৪৩', '১,৫৯০ – ২,৬৫৬ পর্যন্ত'],
    ['চট্টগ্রাম ↔ কক্সবাজার', '২০০ – ২২০', '৪২৫', '—'],
    ['ঢাকা ↔ পাবনা (নভেম্বর ২০২৬ নতুন রুট)', '৩৫০ – ৪২৫', '৬৭০ – ৭১০', '৮০৫ – ৮৫০ (এসি সিট) / ১,২০৫ (বার্থ)'],
    ['ঢাকা ↔ খুলনা', '৪৪০ (সর্বনিম্ন প্রারম্ভিক)', 'দূরত্ব ও রুটভেদে নির্ধারিত', '২,২০১ পর্যন্ত'],
    ['ঢাকা ↔ পঞ্চগড়', '৫৯৫ (সর্বনিম্ন প্রারম্ভিক)', 'দূরত্ব ও রুটভেদে নির্ধারিত', '২,০৫৫ পর্যন্ত'],
    ['ঢাকা ↔ রাজশাহী', '৪৫০ (সর্বনিম্ন প্রারম্ভিক)', 'দূরত্ব ও রুটভেদে নির্ধারিত', '১,০৩৫+ (শ্রেণিভেদে)'],
    ['ঢাকা ↔ বেনাপোল', '৫২৫ (সর্বনিম্ন প্রারম্ভিক)', 'দূরত্ব ও রুটভেদে নির্ধারিত', '১,৮০৫ পর্যন্ত']
];
const TRAIN_CATS = [
    ['wic', 'পশ্চিমাঞ্চল আন্তঃনগর', 'West Intercity'],
    ['wml', 'মেইল/কমিউটার', 'Mail/Commuter'],
    ['east', 'পূর্বাঞ্চল', 'East Zone'],
    ['intl', 'আন্তঃদেশীয়', 'International'],
    ['fare', 'ভাড়া ও টিকিট', 'Fares & Tickets']
];

// ===== অ্যাডমিন প্যানেল থেকে যোগ করা ট্রেন (Firestore: trainSchedules) =====
// category: wic = পশ্চিমাঞ্চল আন্তঃনগর, wml = মেইল/কমিউটার, east = পূর্বাঞ্চল
let trainAdminItems = [];
function trainAdminMapped(cat) {
    const ok = v => /^\d{1,2}:\d{2}$/.test(String(v || '').trim());
    const pad = v => String(v).trim().padStart(5, '0');
    const out = [];
    trainAdminItems.forEach(x => {
        if ((x.category || 'wic') !== cat) return;
        const name = String(x.trainName || '').trim();
        const from = String(x.fromStation || '').trim(), to = String(x.toStation || '').trim();
        if (!name || !from || !to || !ok(x.departTime) || !ok(x.arriveTime)) return;
        const no = String(x.trainNumber || '').trim() || '—';
        const off = /^[0-6]$/.test(String(x.weeklyOffDay)) ? String(x.weeklyOffDay) : 'x';
        const note = String(x.note || '').trim();
        if (cat === 'east') {
            out.push({ no, n: name, route: `${from} ↔ ${to}`, off,
                d: `${from} ${pad(x.departTime)} → ${to} ${pad(x.arriveTime)}${note ? '; ' + note : ''}`, st: '' });
        } else {
            out.push({ no, n: name, off, from, t: pad(x.departTime), to, at: pad(x.arriveTime), note });
        }
    });
    return out;
}

let trainCat = 'wic', trainFilter = 'all', trainQuery = '', trainShellLang = '';

function trainL(bn, en) { return currentLang === 'en' ? en : bn; }
function trainDigits(v) { return currentLang === 'en' ? String(v) : String(v).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]); }
function trainMin(t) { const p = t.split(':'); return (+p[0]) * 60 + (+p[1]); }
// রাত ১২টার পরের ট্রেনগুলোকে আগের দিনের সার্ভিসের শেষে ধরা হয়
function trainKey(m) { return m < 240 ? m + 1440 : m; }
function trainNowMin() { const n = new Date(); return n.getHours() * 60 + n.getMinutes(); }
function trainDayName(i) { return currentLang === 'en' ? TRAIN_DAYS_EN[i] : TRAIN_DAYS[i]; }
function trainPeriodBn(m) {
    if (m < 240) return 'রাত';
    if (m < 360) return 'ভোর';
    if (m < 720) return 'সকাল';
    if (m < 900) return 'দুপুর';
    if (m < 1050) return 'বিকাল';
    if (m < 1140) return 'সন্ধ্যা';
    return 'রাত';
}
function trainTimeParts(t) {
    const m = trainMin(t), h = Math.floor(m / 60), mm = m % 60;
    const time = `${h % 12 || 12}:${String(mm).padStart(2, '0')}`;
    if (currentLang === 'en') return { time, period: h < 12 ? 'AM' : 'PM' };
    return { time: trainDigits(time), period: trainPeriodBn(m) };
}
function trainFmt(t) { const p = trainTimeParts(t); return `${p.period} ${p.time}`; }
function trainGroup(t) {
    const m = trainMin(t);
    if (m >= 240 && m < 720) return 'morning';
    if (m >= 720 && m < 1080) return 'afternoon';
    return 'night';
}
function trainEta(diff) {
    const h = Math.floor(diff / 60), m = diff % 60;
    if (diff <= 0) return trainL('এখনই', 'Now');
    if (h === 0) return trainL(`${trainDigits(m)} মিনিট পরে`, `in ${m} min`);
    if (m === 0) return trainL(`${trainDigits(h)} ঘণ্টা পরে`, `in ${h} hr`);
    return trainL(`${trainDigits(h)} ঘণ্টা ${trainDigits(m)} মিনিট পরে`, `in ${h} hr ${m} min`);
}
function trainOffVal(off) { return /^[0-6]$/.test(off) ? +off : -1; }
function trainOffText(off) {
    if (off === 'x') return trainL('সাপ্তাহিক বন্ধ নেই', 'No weekly off day');
    if (off === '?') return trainL('সাপ্তাহিক বন্ধ: ই-টিকিটে দেখুন', 'Weekly off: check e-ticket');
    return trainL(`সাপ্তাহিক বন্ধ: ${trainDayName(+off)}`, `Weekly off: ${trainDayName(+off)}`);
}
function trainList() {
    const cat = trainCat === 'wml' ? 'wml' : 'wic';
    const base = cat === 'wml' ? TRAIN_WML : TRAIN_WIC;
    const extra = trainAdminMapped(cat);
    return extra.length ? base.concat(extra) : base;
}
function trainMatches(it, q) {
    return !q || (it.n + ' ' + it.no + ' ' + it.from + ' ' + it.to).toLowerCase().includes(q);
}

// পুরোপুরি ভেক্টর (SVG) এনিমেশন — চলমান ট্রেন, রেললাইন ও পাহাড়। কোনো ছবি/স্টিকার ব্যবহার করা হয়নি।
function trainSceneSVG() {
    const coach = (x, c) => `<g><rect x="${x}" y="82" width="56" height="28" rx="4" fill="${c}"/>
        <rect x="${x + 6}" y="88" width="9" height="9" rx="2" fill="#bae6fd"/><rect x="${x + 19}" y="88" width="9" height="9" rx="2" fill="#bae6fd"/>
        <rect x="${x + 32}" y="88" width="9" height="9" rx="2" fill="#bae6fd"/><rect x="${x + 45}" y="88" width="7" height="9" rx="2" fill="#bae6fd"/>
        <rect x="${x}" y="102" width="56" height="3" fill="#0f172a" opacity=".35"/>
        <circle cx="${x + 12}" cy="112" r="4.5" fill="#0f172a"/><circle cx="${x + 44}" cy="112" r="4.5" fill="#0f172a"/></g>`;
    return `
    <div class="lc-scene tc-scene" aria-hidden="true">
        <svg viewBox="0 0 600 150" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="tcSky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="var(--lc-sky-1,#18052e)"/>
                    <stop offset="100%" stop-color="var(--lc-sky-2,#6d28d9)"/>
                </linearGradient>
            </defs>
            <rect x="0" y="0" width="600" height="150" fill="url(#tcSky)"/>
            <circle cx="520" cy="34" r="15" fill="var(--lc-sun,#fde68a)" opacity=".85"/>
            <g class="lc-cloud lc-cloud-a"><ellipse cx="110" cy="32" rx="26" ry="9" fill="#e2e8f0" opacity=".25"/><ellipse cx="132" cy="28" rx="18" ry="7" fill="#e2e8f0" opacity=".25"/></g>
            <g class="lc-cloud lc-cloud-b"><ellipse cx="330" cy="22" rx="20" ry="7" fill="#e2e8f0" opacity=".18"/><ellipse cx="348" cy="19" rx="14" ry="6" fill="#e2e8f0" opacity=".18"/></g>
            <path d="M0,100 C60,60 120,60 180,92 C240,120 300,56 380,70 C450,82 520,56 600,92 L600,150 L0,150 Z" fill="var(--tc-hill,#5b21b6)" opacity=".75"/>
            <rect x="0" y="116" width="600" height="34" fill="var(--tc-ground,#1e0c3c)"/>
            <line class="tc-sleepers" x1="0" y1="121" x2="600" y2="121" stroke="#94a3b8" stroke-width="6" stroke-dasharray="4 20" opacity=".7"/>
            <line x1="0" y1="117" x2="600" y2="117" stroke="#cbd5e1" stroke-width="2"/>
            <g class="tc-train">
                ${coach(130, '#7c3aed')}${coach(190, '#8b5cf6')}${coach(250, '#7c3aed')}
                <g><rect x="312" y="78" width="62" height="32" rx="5" fill="#6d28d9"/>
                    <path d="M374,86 L392,98 L392,110 L374,110 Z" fill="#6524b1"/>
                    <rect x="320" y="66" width="10" height="14" rx="2" fill="#334155"/>
                    <rect x="338" y="84" width="22" height="12" rx="2" fill="#bae6fd"/>
                    <circle cx="390" cy="104" r="3" fill="#fde047"/>
                    <circle cx="326" cy="112" r="4.5" fill="#0f172a"/><circle cx="350" cy="112" r="4.5" fill="#0f172a"/><circle cx="376" cy="112" r="4.5" fill="#0f172a"/></g>
            </g>
        </svg>
    </div>`;
}

function trainBuildShell() {
    const root = document.getElementById('trainRoot');
    if (!root) return;
    const cats = TRAIN_CATS.map(c => `<button type="button" data-tc="${c[0]}" onclick="trainSetCat('${c[0]}')" class="news-cat-btn ${trainCat === c[0] ? 'active' : ''} whitespace-nowrap">${esc(trainL(c[1], c[2]))}</button>`).join('');
    const hasSearch = ['wic', 'wml', 'east'].includes(trainCat);
    const hasFilter = ['wic', 'wml'].includes(trainCat);
    const filters = [['all', 'সব', 'All'], ['morning', 'সকাল', 'Morning'], ['afternoon', 'দুপুর-বিকাল', 'Afternoon'], ['night', 'সন্ধ্যা-রাত', 'Night'], ['today', 'আজ চলছে', 'Running today']]
        .map(f => `<button type="button" data-tf="${f[0]}" onclick="trainSetFilter('${f[0]}')" class="news-cat-btn ${trainFilter === f[0] ? 'active' : ''} whitespace-nowrap">${esc(trainL(f[1], f[2]))}</button>`).join('');
    const catObj = TRAIN_CATS.find(c => c[0] === trainCat) || TRAIN_CATS[0];
    root.innerHTML = `
    <div class="space-y-4 pb-8">
        ${trainSceneSVG()}
        <div class="info-card p-4 space-y-3">
            <div class="flex items-center gap-2.5">
                <div class="w-10 h-10 rounded-xl bg-violet-500/20 text-violet-400 flex items-center justify-center border border-violet-500/30 shrink-0"><i data-lucide="train-front" class="w-5 h-5"></i></div>
                <div class="min-w-0 flex-1">
                    <h3 class="text-sm sm:text-base font-bold text-slate-100">${esc(trainL('ট্রেনের সময়সূচী', 'Train Schedule'))}</h3>
                    <p class="text-[11px] text-slate-400">${esc(trainL(catObj[1], catObj[2]))} · ${esc(trainL(`হালনাগাদ: ${TRAIN_UPDATED}`, 'Updated: ' + TRAIN_UPDATED))}</p>
                </div>
            </div>
            <div id="trainCats" class="flex gap-2 overflow-x-auto pb-1">${cats}</div>
            ${hasSearch ? `<div class="lc-search">
                <i data-lucide="search" class="w-4 h-4"></i>
                <input id="trainSearch" type="text" value="${esc(trainQuery)}" oninput="trainSetQuery(this.value)" placeholder="${esc(trainL('ট্রেনের নাম, নম্বর বা স্টেশন খুঁজুন...', 'Search train name, number or station...'))}" autocomplete="off">
            </div>` : ''}
            ${hasFilter ? `<div id="trainFilters" class="flex gap-2 overflow-x-auto pb-1">${filters}</div>` : ''}
        </div>
        <div id="trainHero"></div>
        <div id="trainList" class="space-y-2.5"></div>
        <div class="lc-note">
            <i data-lucide="info" class="w-4 h-4 shrink-0"></i>
            <p>${esc(trainL('ট্রেনের সময়সূচি ও সাপ্তাহিক বন্ধের দিন পরিবর্তিত হতে পারে। যাত্রার আগে অফিশিয়াল ই-টিকিট পোর্টাল (eticket.railway.gov.bd), রেল সেবা অ্যাপ বা স্টেশন কাউন্টার থেকে নিশ্চিত হয়ে নিন। হটলাইন: ১৩১।', 'Train times and weekly off days may change. Please confirm with the official e-ticket portal (eticket.railway.gov.bd), the Rail Sheba app or the station counter before travelling. Hotline: 131.'))}</p>
        </div>
    </div>`;
    trainShellLang = currentLang;
    try { lucide.createIcons(); } catch (e) {}
}

function trainTagsHTML(it, today) {
    let h = '';
    if (TRAIN_NEW.includes(it.no)) h += ` <span class="tc-tag tc-new">${esc(trainL('নতুন', 'New'))}</span>`;
    const off = trainOffVal(it.off);
    if (off === today) h += ` <span class="tc-tag tc-off">${esc(trainL('আজ বন্ধ', 'Off today'))}</span>`;
    return h;
}

function trainRenderStatic(listEl) {
    if (trainCat === 'intl') {
        listEl.innerHTML = `<div class="lc-note"><i data-lucide="triangle-alert" class="w-4 h-4 shrink-0"></i><p>${esc(trainL('বাংলাদেশ–ভারতের তিনটি যাত্রীবাহী ট্রেন ২০২৪ সালের জুলাই থেকে অনির্দিষ্টকালের জন্য স্থগিত। ২০২৬ সালের সেপ্টেম্বর–অক্টোবরে ঢাকায় অনুষ্ঠিত আন্তঃসরকার রেলওয়ে বৈঠকে পুনরায় চালুর আলোচনা হলেও, অক্টোবর–নভেম্বর ২০২৬ পর্যন্ত দুই দেশের চূড়ান্ত অনুমোদন না মেলায় চলাচল ও টিকিট বিক্রি বন্ধ আছে।', 'The three Bangladesh–India passenger trains have been suspended indefinitely since July 2024. Talks on resuming them were held at the intergovernmental railway meeting in Dhaka (Sept–Oct 2026), but final approval was still pending through Oct–Nov 2026, so services and ticket sales remain closed.'))}</p></div>` +
            TRAIN_INTL.map(x => `<div class="tc-card">
                <div class="flex items-start justify-between gap-2"><h4>${esc(x.n)}</h4><span class="tc-tag tc-off">${esc(trainL('স্থগিত', 'Suspended'))}</span></div>
                <p class="tc-sub">${esc(x.no)} · ${esc(x.route)}</p>
                <p class="tc-line"><b>${esc(trainL('সময়সূচি (পূর্বনির্ধারিত)', 'Planned timing'))}:</b> ${esc(trainDigits(x.sched))}</p>
                <p class="tc-line"><b>${esc(trainL('চলাচলের দিন', 'Days'))}:</b> ${esc(x.days)}</p>
                <p class="tc-line"><b>${esc(trainL('বর্তমান অবস্থা', 'Status'))}:</b> ${esc(x.status)}</p>
            </div>`).join('');
        return;
    }
    // fare
    const head = ['রুট', 'শোভন / শোভন চেয়ার (টাকা)', 'স্নিগ্ধা / এসি চেয়ার (টাকা)', 'এসি সিট / সর্বোচ্চ এসি বার্থ (টাকা)'];
    const headEn = ['Route', 'Shovan / Shovan Chair (BDT)', 'Snigdha / AC Chair (BDT)', 'AC Seat / Max AC Berth (BDT)'];
    const links = [
        ['eticket.railway.gov.bd', 'https://eticket.railway.gov.bd/', trainL('অনলাইন টিকিট ও তাৎক্ষণিক সময়সূচি', 'Online tickets & live schedule')],
        ['railway.gov.bd', 'https://railway.gov.bd/pages/static-pages/691997d5933eb65569ddf8e2', trainL('পূর্বাঞ্চল ও পশ্চিমাঞ্চলের অফিশিয়াল সময়সূচি (PDF)', 'Official East/West timetables (PDF)')]
    ];
    listEl.innerHTML = `
        <div class="tc-card">
            <h4>${esc(trainL('টিকিট বুকিং নিয়মাবলী', 'Ticket booking rules'))}</h4>
            <ul class="tc-ul">
                <li>${esc(trainL('আন্তঃনগর ও অন্যান্য ট্রেনে ৯ ধরনের আসন ব্যবস্থা: শুলভ, শোভন, শোভন চেয়ার, ফার্স্ট সিট, ফার্স্ট চেয়ার, ফার্স্ট বার্থ, এসি চেয়ার, এসি সিট ও এসি বার্থ।', 'Nine seat classes: Shulov, Shovan, Shovan Chair, First Seat, First Chair, First Berth, AC Chair, AC Seat and AC Berth.'))}</li>
                <li>${esc(trainL('ভ্রমণের ১০ দিন আগে থেকে প্রতিদিন সকাল ৮:০০টায় ই-টিকিট পোর্টাল, ‘রেল সেবা’ অ্যাপ ও স্টেশন কাউন্টারে একযোগে টিকিট বিক্রি শুরু হয়।', 'Tickets go on sale every day at 8:00 AM, 10 days before travel, on the e-ticket portal, the Rail Sheba app and station counters.'))}</li>
                <li>${esc(trainL('ঈদ বা পূজার বিশেষ অগ্রিম বিক্রিতে পশ্চিমাঞ্চলের টিকিট সকাল ৮:০০টায় এবং পূর্বাঞ্চলের টিকিট দুপুর ২:০০টায় কেবল অনলাইনে ছাড়া হয়।', 'During Eid/Puja advance sales, West zone tickets open at 8:00 AM and East zone tickets at 2:00 PM, online only.'))}</li>
                <li>${esc(trainL('অনলাইনে টিকিট কিনলে মূল ভাড়ার সাথে ২০ টাকা সার্ভিস চার্জ এবং এসি বার্থ/ফার্স্ট ক্লাস বার্থ টিকিটে অতিরিক্ত ৫০ টাকা বেডিং চার্জ যুক্ত হয়।', 'Online tickets add a BDT 20 service charge; AC Berth / First Berth tickets add a BDT 50 bedding charge.'))}</li>
            </ul>
        </div>
        <div class="tc-card">
            <h4>${esc(trainL('প্রধান রুটের ভাড়া', 'Main route fares'))}</h4>
            <div class="tc-table-wrap"><table class="tc-table">
                <thead><tr>${head.map((h, i) => `<th>${esc(trainL(h, headEn[i]))}</th>`).join('')}</tr></thead>
                <tbody>${TRAIN_FARES.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
            </table></div>
            <p class="tc-sub" style="margin-top:8px">${esc(trainL('ঢাকা–পাবনা রুটের ভাড়ায় railseba.com ও প্রথম আলোর প্রতিবেদনে কিছুটা তারতম্য থাকায় দুটি সীমা দেওয়া হয়েছে। চূড়ান্ত ভাড়া টিকিট কাটার সময় অফিশিয়াল পোর্টালে প্রদর্শিত হারই প্রযোজ্য।', 'Dhaka–Pabna fares differ slightly between sources, so two limits are shown. The final fare is the one displayed on the official portal at purchase.'))}</p>
        </div>
        <div class="tc-card">
            <h4>${esc(trainL('জরুরি তথ্য ও লিংক', 'Useful info & links'))}</h4>
            <ul class="tc-ul">
                ${links.map(l => `<li><a href="${l[1]}" target="_blank" rel="noopener noreferrer" class="tc-link">${esc(l[0])}</a> — ${esc(l[2])}</li>`).join('')}
                <li>${esc(trainL('লাইভ ট্রেন ট্র্যাকিং: ট্রেন নম্বরসহ এসএমএস পাঠান ১৬৩১৮ নম্বরে', 'Live tracking by SMS: send the train number to 16318'))}</li>
                <li>${esc(trainL('বাংলাদেশ রেলওয়ে হটলাইন:', 'Bangladesh Railway hotline:'))} <a href="tel:131" class="tc-link">${esc(trainDigits('131'))}</a></li>
            </ul>
        </div>`;
}

function trainRenderDynamic() {
    const listEl = document.getElementById('trainList'), heroEl = document.getElementById('trainHero');
    if (!listEl || !heroEl) return;
    const now = trainNowMin(), nowKey = trainKey(now);
    const today = new Date().getDay(), tomorrow = (today + 1) % 7;
    const q = trainQuery.trim().toLowerCase();

    if (trainCat === 'intl' || trainCat === 'fare') {
        heroEl.innerHTML = '';
        trainRenderStatic(listEl);
        try { lucide.createIcons(); } catch (e) {}
        return;
    }

    if (trainCat === 'east') {
        heroEl.innerHTML = '';
        const rows = TRAIN_EAST.concat(trainAdminMapped('east')).filter(x => !q || (x.n + ' ' + x.no + ' ' + x.route).toLowerCase().includes(q));
        const loc = TRAIN_EAST_LOCAL.filter(x => !q || (x.n + ' ' + x.no + ' ' + x.route).toLowerCase().includes(q));
        const card = (x, isLocal) => {
            const off = isLocal ? null : trainOffVal(x.off);
            const tags = (isLocal ? '' : (TRAIN_NEW.some(n => x.no.split('/').includes(n)) ? ` <span class="tc-tag tc-new">${esc(trainL('নতুন', 'New'))}</span>` : '')
                + (x.st === 'inactive' ? ` <span class="tc-tag tc-off">${esc(trainL('চালু হয়নি', 'Not running'))}</span>` : '')
                + (x.st === 'pending' ? ` <span class="tc-tag tc-warn">${esc(trainL('অনুমোদন প্রক্রিয়াধীন', 'Pending approval'))}</span>` : '')
                + (off === today ? ` <span class="tc-tag tc-off">${esc(trainL('আজ বন্ধ', 'Off today'))}</span>` : ''));
            return `<div class="lc-row">
                <div class="lc-time tc-numbox"><b>${esc(trainDigits(x.no))}</b></div>
                <div class="lc-info">
                    <h4>${esc(x.n)}${tags}</h4>
                    <p>${esc(x.route)}</p>
                    ${isLocal ? '' : `<p>${esc(trainOffText(x.off))}</p>`}
                    <p class="tc-detail">${esc(trainDigits(x.d))}</p>
                </div>
            </div>`;
        };
        if (!rows.length && !loc.length) {
            listEl.innerHTML = `<div class="info-card p-6 text-center text-xs text-slate-400">${esc(trainL('কোনো ট্রেন পাওয়া যায়নি', 'No trains found'))}</div>`;
        } else {
            listEl.innerHTML =
                (rows.length ? `<h5 class="tc-sec">${esc(trainL('আন্তঃনগর ট্রেন', 'Intercity trains'))}</h5>` + rows.map(x => card(x, false)).join('') : '') +
                (loc.length ? `<h5 class="tc-sec">${esc(trainL('প্রধান মেইল, লোকাল ও কমিউটার', 'Main mail, local & commuter'))}</h5>` + loc.map(x => card(x, true)).join('') : '') +
                `<div class="lc-note"><i data-lucide="info" class="w-4 h-4 shrink-0"></i><p>${esc(trainL('পূর্বাঞ্চলের টাইমটেবিল-৫৪ এর মূল PDF অনলাইনে সরাসরি পাঠযোগ্য না হওয়ায় এখানে ২০২৫–২০২৬ সালের সংবাদমাধ্যম, রেলওয়ে পোর্টাল ও ট্র্যাকিং ডেটা থেকে যাচাইকৃত তথ্য দেওয়া হয়েছে। যেসব ট্রেনের নির্দিষ্ট সময় নেই, তা অনুমান করা হয়নি — অফিশিয়াল ই-টিকিট পোর্টালে যাচাই করুন।', 'The original East zone Timetable-54 PDF is not machine-readable, so verified data from 2025–2026 news, railway portals and tracking sources is shown. Times that could not be verified are not guessed — please check the official e-ticket portal.'))}</p></div>`;
        }
        try { lucide.createIcons(); } catch (e) {}
        return;
    }

    // wic / wml
    const all = trainList();
    // পরবর্তী ট্রেন: সবচেয়ে কাছের ছাড়ার সময় (আজ বা আগামীকাল সাপ্তাহিক বন্ধ বাদ দিয়ে)
    let next = null, nextDiff = 1e9;
    all.forEach(it => {
        const m = trainMin(it.t);
        const diff = (m - now + 1440) % 1440;
        const dayOfDep = m >= now ? today : tomorrow;
        if (trainOffVal(it.off) === dayOfDep) return;
        if (diff < nextDiff) { nextDiff = diff; next = it; }
    });
    if (next) {
        const p = trainTimeParts(next.t);
        const soon = nextDiff <= 30;
        heroEl.innerHTML = `<div class="lc-hero ${soon ? 'soon' : ''}">
            <div class="flex items-center justify-between gap-2">
                <span class="lc-pill">${esc(trainL('পরবর্তী ট্রেন', 'Next train'))}</span>
                <span class="lc-eta">${esc(trainEta(nextDiff))}</span>
            </div>
            <div class="lc-hero-time">${esc(p.period)} ${esc(p.time)}</div>
            <div class="lc-hero-name">${esc(next.n)} · ${esc(trainDigits(next.no))}</div>
            <div class="lc-hero-name" style="font-weight:500;font-size:12.5px">${esc(next.from)} → ${esc(next.to)}</div>
        </div>`;
    } else heroEl.innerHTML = '';

    const rows = all.filter(it => {
        if (!trainMatches(it, q)) return false;
        if (trainFilter === 'today') return trainOffVal(it.off) !== today;
        return trainFilter === 'all' || trainGroup(it.t) === trainFilter;
    }).sort((a, b) => trainKey(trainMin(a.t)) - trainKey(trainMin(b.t)));
    if (!rows.length) {
        listEl.innerHTML = `<div class="info-card p-6 text-center text-xs text-slate-400">${esc(trainL('কোনো ট্রেন পাওয়া যায়নি', 'No trains found'))}</div>`;
    } else {
        listEl.innerHTML = rows.map(it => {
            const p = trainTimeParts(it.t);
            const passed = trainKey(trainMin(it.t)) < nowKey;
            const isNext = it === next;
            const nextDay = trainMin(it.at) < trainMin(it.t);
            const offToday = trainOffVal(it.off) === today;
            return `<div class="lc-row ${passed ? 'passed' : ''} ${isNext ? 'is-next' : ''}">
                <div class="lc-time"><b>${esc(p.time)}</b><small>${esc(p.period)}</small></div>
                <div class="lc-info">
                    <h4>${esc(it.n)} <span class="tc-no">${esc(trainL('নং', 'No.'))} ${esc(trainDigits(it.no))}</span>${trainTagsHTML(it, today)}</h4>
                    <p>${esc(it.from)} → ${esc(it.to)}</p>
                    <p>${esc(trainL('পৌঁছাবে', 'Arrives'))} ${esc(trainFmt(it.at))}${nextDay ? ' ' + esc(trainL('(পরদিন)', '(next day)')) : ''}${isNext ? ' · <span class="lc-tag">' + esc(trainL('পরবর্তী', 'Next')) + '</span>' : (passed && !offToday ? ' · ' + esc(trainL('ছেড়ে গেছে', 'Departed')) : '')}</p>
                    <p>${esc(trainOffText(it.off))}</p>
                    ${it.note ? `<p class="tc-detail">${esc(it.note)}</p>` : ''}
                </div>
            </div>`;
        }).join('');
    }
    try { lucide.createIcons(); } catch (e) {}
}

window.trainSetQuery = (v) => { trainQuery = v || ''; trainRenderDynamic(); };
window.trainSetFilter = (f) => {
    trainFilter = f;
    document.querySelectorAll('#trainFilters [data-tf]').forEach(b => b.classList.toggle('active', b.getAttribute('data-tf') === f));
    trainRenderDynamic();
};
window.trainSetCat = (c) => { trainCat = c; trainFilter = 'all'; trainQuery = ''; trainBuildShell(); trainRenderDynamic(); };
function trainOnOpen() {
    if (!document.getElementById('trainCats') || trainShellLang !== currentLang) trainBuildShell();
    trainRenderDynamic();
}
// Firestore থেকে অ্যাডমিনের যোগ করা ট্রেন এলে (রিয়েল-টাইম) তালিকা নতুন করে আঁকা হয়
window.aeSetTrainAdmin = (list) => {
    trainAdminItems = Array.isArray(list) ? list : [];
    const v = document.getElementById('view-train');
    if (v && !v.classList.contains('hidden') && document.activeElement !== document.getElementById('trainSearch')) trainRenderDynamic();
};
// খোলা থাকলে প্রতি ৩০ সেকেন্ডে "পরবর্তী ট্রেন" আপডেট (সার্চ বক্স ফোকাসে থাকলে বাদ)
setInterval(() => {
    const v = document.getElementById('view-train');
    if (v && !v.classList.contains('hidden') && document.activeElement !== document.getElementById('trainSearch')) trainRenderDynamic();
}, 30000);

/* ============================================================
   লাইভ ম্যাপ (Live Map) — সেবাসমূহ > লাইভ ম্যাপ
   OpenStreetMap + Leaflet.js — সম্পূর্ণ ফ্রি, কোনো পেইড API বা key লাগে না।
   খোঁজা: Nominatim · কাছের জায়গা: Overpass · দিকনির্দেশ: openstreetmap.org
   Leaflet শুধু প্রথমবার ম্যাপ খুললে লোড হয়, তাই বাকি ওয়েবসাইট ধীর হয় না।
   ============================================================ */
const LM_JS_SRC = ['https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js', 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js'];
const LM_CSS_SRC = ['https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.css', 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css'];
const LM_OVERPASS = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter'];
const LM_BD_CENTER = [23.685, 90.356];
const LM_CATS = [
    { id: 'hospital', icon: 'hospital', bn: 'হাসপাতাল', en: 'Hospitals', color: '#e11d48', f: [[['amenity', 'hospital']], [['amenity', 'clinic']]] },
    { id: 'pharmacy', icon: 'pill', bn: 'ফার্মেসি', en: 'Pharmacies', color: '#7c3aed', f: [[['amenity', 'pharmacy']]] },
    { id: 'restaurant', icon: 'utensils', bn: 'রেস্টুরেন্ট', en: 'Restaurants', color: '#ea580c', f: [[['amenity', 'restaurant']], [['amenity', 'fast_food']], [['amenity', 'cafe']]] },
    { id: 'bank', icon: 'landmark', bn: 'ব্যাংক / ATM', en: 'Banks & ATMs', color: '#2563eb', f: [[['amenity', 'bank']], [['amenity', 'atm']]] },
    { id: 'mosque', icon: 'moon-star', bn: 'মসজিদ', en: 'Mosques', color: '#7c3aed', f: [[['amenity', 'place_of_worship'], ['religion', 'muslim']]] },
    { id: 'school', icon: 'graduation-cap', bn: 'স্কুল-কলেজ', en: 'Schools', color: '#7c3aed', f: [[['amenity', 'school']], [['amenity', 'college']], [['amenity', 'university']]] },
    { id: 'fuel', icon: 'fuel', bn: 'ফিলিং স্টেশন', en: 'Fuel', color: '#ca8a04', f: [[['amenity', 'fuel']]] }
];
const LM_TX = {
    loading: ['ম্যাপ লোড হচ্ছে…', 'Loading map…'],
    search: ['এখানে খুঁজুন', 'Search here'],
    back: ['ফিরে যান', 'Back'],
    clear: ['মুছুন', 'Clear'],
    searchBtn: ['খুঁজুন', 'Search'],
    layer: ['ম্যাপের ধরন বদলান', 'Change map type'],
    zin: ['জুম ইন', 'Zoom in'],
    zout: ['জুম আউট', 'Zoom out'],
    locate: ['আমার অবস্থান', 'My location'],
    dir: ['দিকনির্দেশ', 'Directions'],
    st_search: ['আপনার অবস্থান খোঁজা হচ্ছে… অনুমতি চাইলে “Allow” দিন', 'Finding your location… tap “Allow” if asked'],
    st_live: ['লাইভ লোকেশন চালু', 'Live location is on'],
    st_weak: ['জিপিএস সিগন্যাল দুর্বল — খোলা জায়গায় যান', 'Weak GPS signal — move to an open area'],
    st_off: ['লোকেশন বন্ধ আছে', 'Location is off'],
    acc: ['নির্ভুলতা', 'Accuracy'],
    spd: ['গতি', 'Speed'],
    pos: ['স্থানাঙ্ক (কপি)', 'Coordinates (copy)'],
    unitM: ['মি', 'm'],
    unitKm: ['কিমি', 'km'],
    unitKmh: ['কিমি/ঘ', 'km/h'],
    copied: ['স্থানাঙ্ক কপি হয়েছে', 'Coordinates copied'],
    searching: ['খোঁজা হচ্ছে…', 'Searching…'],
    res_none: ['কিছু পাওয়া যায়নি। অন্য নামে খুঁজুন।', 'Nothing found. Try another name.'],
    res_err: ['খোঁজা যায়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন।', 'Search failed. Check your connection and try again.'],
    poi_none: ['এই এলাকায় কিছু পাওয়া যায়নি। ম্যাপ সরিয়ে বা জুম করে আবার দেখুন।', 'Nothing found here. Move or zoom the map and try again.'],
    poi_err: ['তথ্য আনা যায়নি। একটু পরে আবার চেষ্টা করুন।', 'Could not load places. Try again shortly.'],
    pick_first: ['আগে ম্যাপে একটি জায়গা বেছে নিন', 'Pick a place on the map first'],
    layer_osm: ['সাধারণ ম্যাপ', 'Standard map'],
    layer_topo: ['ভূসংস্থান ম্যাপ', 'Terrain map'],
    unnamed: ['নামহীন জায়গা', 'Unnamed place'],
    found: ['টি পাওয়া গেছে', 'found'],
    retry: ['আবার চেষ্টা করুন', 'Try again'],
    mapOnly: ['শুধু ম্যাপ দেখুন', 'Just view the map']
};
const LM_GUIDE = {
    denied: {
        t: ['লোকেশনের অনুমতি দেওয়া নেই', 'Location permission is blocked'],
        p: ['লাইভ ম্যাপে আপনার অবস্থান দেখাতে ব্রাউজারে লোকেশনের অনুমতি দিতে হবে।', 'To show your position on the live map, allow location access in your browser.'],
        steps: [
            ['Android (Chrome): ঠিকানা বারের বামের আইকনে চাপুন → অনুমতি → লোকেশন → “অনুমতি দিন”।', 'Android (Chrome): tap the icon left of the address bar → Permissions → Location → Allow.'],
            ['iPhone (Safari): সেটিংস → প্রাইভেসি ও সিকিউরিটি → লোকেশন সার্ভিস → Safari Websites → “অ্যাপ ব্যবহারের সময়”।', 'iPhone (Safari): Settings → Privacy & Security → Location Services → Safari Websites → While Using.'],
            ['অ্যাপ (APK) ব্যবহার করলে: ফোনের সেটিংস → অ্যাপ → Amar Elaka → অনুমতি → লোকেশন।', 'In the app (APK): phone Settings → Apps → Amar Elaka → Permissions → Location.'],
            ['ফোনের লোকেশন (GPS) চালু আছে কিনা দেখে নিন, তারপর নিচের বোতামে চাপুন।', 'Make sure phone Location (GPS) is on, then tap the button below.']
        ]
    },
    unavailable: {
        t: ['জিপিএস সিগন্যাল পাওয়া যাচ্ছে না', 'No GPS signal'],
        p: ['আপনার অবস্থান নির্ধারণ করা যায়নি।', 'Your position could not be determined.'],
        steps: [
            ['ফোনের লোকেশন (GPS) চালু করুন এবং “উচ্চ নির্ভুলতা” মোড বেছে নিন।', 'Turn on phone Location (GPS) and choose the high-accuracy mode.'],
            ['খোলা আকাশের নিচে বা জানালার কাছে যান।', 'Go outdoors or near a window.'],
            ['ফ্লাইট মোড বন্ধ আছে কিনা দেখুন।', 'Check that airplane mode is off.']
        ]
    },
    insecure: {
        t: ['নিরাপদ সংযোগ (HTTPS) দরকার', 'Secure connection (HTTPS) required'],
        p: ['ব্রাউজার শুধু https:// লিংকে লোকেশন দেয়। ওয়েবসাইটটি https://www.amarelaka.shop ঠিকানায় খুলুন।', 'Browsers share location only on https:// pages. Open the site at https://www.amarelaka.shop.'],
        steps: []
    },
    unsupported: {
        t: ['এই ব্রাউজারে লোকেশন সাপোর্ট নেই', 'Location is not supported in this browser'],
        p: ['Chrome বা Safari-র নতুন সংস্করণে ওয়েবসাইটটি খুলুন।', 'Open the website in a recent version of Chrome or Safari.'],
        steps: []
    },
    loadfail: {
        t: ['ম্যাপ লোড হয়নি', 'Map failed to load'],
        p: ['ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।', 'Check your internet connection and try again.'],
        steps: []
    }
};

let lmMap = null, lmLayers = {}, lmLayerKey = 'osm';
let lmMeMarker = null, lmAccCircle = null, lmWatchId = null;
let lmFollow = true, lmHasFix = false, lmLast = null, lmPrev = null, lmStatus = 'searching';
let lmPoiLayer = null, lmPinMarker = null, lmSelected = null, lmCat = null;
let lmResultItems = [], lmSearchCtl = null, lmPoiCtl = null, lmSearching = false;
let lmLibPromise = null, lmPermBound = false, lmGuideKind = null, lmGlobalBound = false, lmResizeTimer = null;

const lmL = (bnText, enText) => (currentLang === 'en' ? enText : bnText);
const lmNum = (n) => { const s = String(n); return currentLang === 'en' ? s : s.replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]); };
const lmTx = (k) => { const v = LM_TX[k]; return v ? lmL(v[0], v[1]) : k; };
function lmDist(a, b) {
    const R = 6371000, rad = Math.PI / 180;
    const dLat = (b[0] - a[0]) * rad, dLng = (b[1] - a[1]) * rad;
    const x = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(x)));
}
function lmFmtDist(m) {
    return m < 1000 ? `${lmNum(Math.round(m))} ${lmTx('unitM')}` : `${lmNum((m / 1000).toFixed(1))} ${lmTx('unitKm')}`;
}

// ---------- Leaflet লাইব্রেরি (প্রথমবার খুললে লোড) ----------
function lmLoadCss(i = 0) {
    return new Promise(resolve => {
        if (document.querySelector('link[data-lm-css]')) return resolve();
        const l = document.createElement('link');
        l.rel = 'stylesheet'; l.href = LM_CSS_SRC[i]; l.setAttribute('data-lm-css', '1');
        l.onload = () => resolve();
        l.onerror = () => { l.remove(); if (i + 1 < LM_CSS_SRC.length) lmLoadCss(i + 1).then(resolve); else resolve(); };
        document.head.appendChild(l);
    });
}
function lmLoadScript(src) {
    return new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = src; s.async = true;
        s.onload = () => resolve();
        s.onerror = () => { s.remove(); reject(new Error('leaflet load failed')); };
        document.head.appendChild(s);
    });
}
function lmEnsureLeaflet() {
    if (window.L && window.L.map) return Promise.resolve();
    if (lmLibPromise) return lmLibPromise;
    const js = (async () => {
        for (const src of LM_JS_SRC) {
            try { await lmLoadScript(src); if (window.L && window.L.map) return; } catch (e) {}
        }
        throw new Error('leaflet unavailable');
    })();
    lmLibPromise = Promise.all([lmLoadCss(), js]).then(() => {}).catch(err => { lmLibPromise = null; throw err; });
    return lmLibPromise;
}

// ---------- ইন্টারফেস ----------
function lmBuildShell() {
    const root = document.getElementById('lmRoot');
    if (!root || root.getAttribute('data-built')) return;
    root.setAttribute('data-built', '1');
    root.innerHTML = `
    <div class="lm-stage" id="lmStage">
        <div class="lm-mapwrap">
            <div id="lmMap" class="lm-map"></div>
            <div id="lmLoading" class="lm-loading"><div class="lm-spinner"></div><p data-lm="loading"></p></div>

            <div class="lm-top">
                <form class="lm-search" id="lmSearchForm" autocomplete="off">
                    <button type="button" class="lm-ib" onclick="switchTab('services')" data-lm-aria="back"><i data-lucide="arrow-left"></i></button>
                    <input id="lmSearchInput" type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" data-lm-ph="search">
                    <button type="button" id="lmSearchClear" class="lm-ib hidden" onclick="lmClearSearch()" data-lm-aria="clear"><i data-lucide="x"></i></button>
                    <button type="submit" class="lm-ib lm-ib-go" data-lm-aria="searchBtn"><i data-lucide="search"></i></button>
                </form>
                <div id="lmResults" class="lm-results hidden"></div>
                <div id="lmChips" class="lm-chips hide-scrollbar"></div>
            </div>

            <div class="lm-side">
                <button type="button" class="lm-round" onclick="lmToggleLayer()" data-lm-aria="layer"><i data-lucide="layers"></i></button>
                <div class="lm-zoom">
                    <button type="button" onclick="lmZoom(1)" data-lm-aria="zin"><i data-lucide="plus"></i></button>
                    <button type="button" onclick="lmZoom(-1)" data-lm-aria="zout"><i data-lucide="minus"></i></button>
                </div>
            </div>

            <div class="lm-fabs">
                <button type="button" id="lmLocateBtn" class="lm-fab" onclick="lmLocate()" data-lm-aria="locate"><i data-lucide="locate-fixed"></i></button>
                <button type="button" class="lm-fab lm-fab-primary" onclick="lmDirections()" data-lm-aria="dir"><i data-lucide="corner-up-right"></i></button>
            </div>

            <div id="lmGuide" class="lm-guide hidden"></div>
        </div>
        <div class="lm-sheet" id="lmSheet">
            <div class="lm-grab"></div>
            <div id="lmSheetBody"></div>
        </div>
    </div>`;
    const form = document.getElementById('lmSearchForm');
    form.addEventListener('submit', (e) => { e.preventDefault(); lmSearchSubmit(); });
    const input = document.getElementById('lmSearchInput');
    input.addEventListener('input', () => document.getElementById('lmSearchClear').classList.toggle('hidden', !input.value));
    refreshIcons();
}
function lmApplyTexts() {
    document.querySelectorAll('#lmRoot [data-lm]').forEach(el => { el.textContent = lmTx(el.getAttribute('data-lm')); });
    document.querySelectorAll('#lmRoot [data-lm-ph]').forEach(el => { el.setAttribute('placeholder', lmTx(el.getAttribute('data-lm-ph'))); });
    document.querySelectorAll('#lmRoot [data-lm-aria]').forEach(el => {
        const v = lmTx(el.getAttribute('data-lm-aria'));
        el.setAttribute('aria-label', v); el.setAttribute('title', v);
    });
}
function lmRenderChips() {
    const box = document.getElementById('lmChips');
    if (!box) return;
    box.innerHTML = LM_CATS.map(c =>
        `<button type="button" class="lm-chip ${lmCat === c.id ? 'active' : ''}" onclick="lmPickCat('${c.id}')"><i data-lucide="${c.icon}"></i><span>${esc(lmL(c.bn, c.en))}</span></button>`
    ).join('');
    refreshIcons();
}
function lmRenderSheet() {
    const box = document.getElementById('lmSheetBody');
    if (!box) return;
    let html = '';
    if (lmSelected) {
        const s = lmSelected;
        html += `<div class="lm-place">
            <div class="lm-place-ic" style="--c:${esc(s.color || '#ea4335')}"><i data-lucide="map-pin"></i></div>
            <div class="lm-place-tx"><b>${esc(s.name)}</b><small>${esc(s.sub || '')}</small></div>
            <button type="button" class="lm-ib" onclick="lmClearSelected()" aria-label="${esc(lmTx('clear'))}"><i data-lucide="x"></i></button>
        </div>
        <div class="lm-actions"><button type="button" class="lm-btn lm-btn-primary" onclick="lmDirections()"><i data-lucide="corner-up-right"></i><span>${esc(lmTx('dir'))}</span></button></div>`;
    }
    const cls = lmStatus === 'live' ? 'live' : (lmStatus === 'off' ? 'off' : 'wait');
    const label = lmTx('st_' + (lmStatus === 'live' ? 'live' : lmStatus === 'weak' ? 'weak' : lmStatus === 'off' ? 'off' : 'search'));
    html += `<div class="lm-status"><span class="lm-dot ${cls}"></span><b>${esc(label)}</b></div>`;
    if (lmLast) {
        html += `<div class="lm-stats">
            <div><small>${esc(lmTx('acc'))}</small><b id="lmStatAcc">—</b></div>
            <div><small>${esc(lmTx('spd'))}</small><b id="lmStatSpd">—</b></div>
            <button type="button" onclick="lmCopyCoords()"><small>${esc(lmTx('pos'))}</small><b id="lmStatPos">—</b></button>
        </div>`;
    }
    box.innerHTML = html;
    refreshIcons();
    lmUpdateStats();
}
function lmUpdateStats() {
    if (!lmLast) return;
    const acc = document.getElementById('lmStatAcc'), spd = document.getElementById('lmStatSpd'), pos = document.getElementById('lmStatPos');
    if (acc) acc.textContent = `±${lmNum(Math.round(lmLast.acc || 0))} ${lmTx('unitM')}`;
    if (spd) spd.textContent = `${lmNum(Math.round((lmLast.speed || 0) * 3.6))} ${lmTx('unitKmh')}`;
    if (pos) pos.textContent = `${lmLast.lat.toFixed(5)}, ${lmLast.lng.toFixed(5)}`;
}
function lmSetStatus(s) {
    if (lmStatus === s) return;
    lmStatus = s;
    lmRenderSheet();
}
function lmUpdateLocateBtn() {
    const b = document.getElementById('lmLocateBtn');
    if (b) b.classList.toggle('is-follow', !!(lmFollow && lmHasFix));
}

// ---------- ম্যাপ ----------
async function lmInitMap() {
    if (lmMap) return true;
    const load = document.getElementById('lmLoading');
    if (load) load.classList.remove('hidden');
    try { await lmEnsureLeaflet(); }
    catch (e) { if (load) load.classList.add('hidden'); lmShowGuide('loadfail'); return false; }
    if (lmMap) return true;
    const el = document.getElementById('lmMap');
    if (!el) return false;
    lmMap = L.map(el, { zoomControl: false, attributionControl: false, minZoom: 3, maxZoom: 19, wheelPxPerZoomLevel: 80 });
    lmLayers.osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19, keepBuffer: 4,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>'
    });
    lmLayers.topo = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
        maxZoom: 17, subdomains: 'abc', keepBuffer: 4,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>, <a href="https://opentopomap.org" target="_blank" rel="noopener noreferrer">OpenTopoMap</a>'
    });
    lmLayers[lmLayerKey].addTo(lmMap);
    L.control.attribution({ position: 'bottomright', prefix: false }).addTo(lmMap);
    L.control.scale({ position: 'bottomleft', imperial: false, maxWidth: 110 }).addTo(lmMap);
    lmPoiLayer = L.layerGroup().addTo(lmMap);
    lmMap.setView(LM_BD_CENTER, 7);
    lmMap.on('dragstart', () => { if (lmFollow) { lmFollow = false; lmUpdateLocateBtn(); } });
    lmMap.on('click', () => { lmHideResults(); const i = document.getElementById('lmSearchInput'); if (i) i.blur(); });
    const hide = () => { const l = document.getElementById('lmLoading'); if (l) l.classList.add('hidden'); };
    lmLayers[lmLayerKey].once('load', hide);
    setTimeout(hide, 3500);
    if (lmLast) { lmUpdateMarker({ latitude: lmLast.lat, longitude: lmLast.lng, accuracy: lmLast.acc }); }
    return true;
}
function lmUpdateMarker(c) {
    if (!lmMap) return;
    const ll = [c.latitude, c.longitude];
    if (!lmMeMarker) {
        lmMeMarker = L.marker(ll, {
            icon: L.divIcon({ className: 'lm-me-wrap', html: '<div class="lm-me"><span class="lm-me-pulse"></span><span class="lm-me-arrow"></span><span class="lm-me-dot"></span></div>', iconSize: [22, 22], iconAnchor: [11, 11] }),
            interactive: false, keyboard: false, zIndexOffset: 1000
        }).addTo(lmMap);
        lmAccCircle = L.circle(ll, { radius: c.accuracy || 30, weight: 1, color: '#1a73e8', fillColor: '#1a73e8', fillOpacity: 0.12, interactive: false }).addTo(lmMap);
    } else {
        lmMeMarker.setLatLng(ll);
        lmAccCircle.setLatLng(ll);
        lmAccCircle.setRadius(c.accuracy || 30);
    }
    const root = lmMeMarker.getElement && lmMeMarker.getElement();
    const me = root && root.querySelector('.lm-me');
    if (me) {
        const moving = Number.isFinite(c.heading) && (c.speed || 0) > 0.8;
        me.classList.toggle('has-heading', moving);
        const arrow = me.querySelector('.lm-me-arrow');
        if (arrow && moving) arrow.style.transform = `rotate(${c.heading}deg)`;
    }
}

// ---------- লাইভ GPS ----------
function lmOnPos(pos) {
    if (currentTab !== 'map') { lmStopWatch(); return; }
    const c = pos.coords;
    let speed = Number.isFinite(c.speed) && c.speed >= 0 ? c.speed : null;
    if (speed === null && lmPrev) {
        const dt = (pos.timestamp - lmPrev.ts) / 1000;
        if (dt >= 0.5 && dt <= 30 && (c.accuracy || 0) < 60) speed = lmDist([lmPrev.lat, lmPrev.lng], [c.latitude, c.longitude]) / dt;
    }
    if (speed !== null && speed < 0.5) speed = 0;
    lmPrev = lmLast;
    lmLast = { lat: c.latitude, lng: c.longitude, acc: c.accuracy, speed: speed || 0, heading: c.heading, ts: pos.timestamp };
    lmHideGuide();
    const weak = (c.accuracy || 0) > 150;
    const wasStatus = lmStatus;
    lmStatus = weak ? 'weak' : 'live';
    if (wasStatus !== lmStatus || !document.getElementById('lmStatAcc')) lmRenderSheet(); else lmUpdateStats();
    if (!lmMap) return;
    lmUpdateMarker({ latitude: c.latitude, longitude: c.longitude, accuracy: c.accuracy, heading: c.heading, speed: speed || 0 });
    const ll = [c.latitude, c.longitude];
    if (!lmHasFix) {
        lmHasFix = true; lmFollow = true;
        lmMap.setView(ll, Math.max(lmMap.getZoom(), 16), { animate: true });
        lmUpdateLocateBtn();
    } else if (lmFollow) {
        lmMap.panTo(ll, { animate: true, duration: 0.8, easeLinearity: 0.5 });
    }
}
function lmOnPosErr(err) {
    if (currentTab !== 'map') return;
    if (err && err.code === 1) { lmStopWatch(); lmStatus = 'off'; lmRenderSheet(); lmShowGuide('denied'); return; }
    if (err && err.code === 2 && !lmHasFix) { lmStatus = 'weak'; lmRenderSheet(); lmShowGuide('unavailable'); return; }
    lmSetStatus(lmHasFix ? 'weak' : 'searching');
}
function lmStartWatch() {
    if (lmWatchId !== null) return;
    if (!lmLast) lmSetStatus('searching');
    try {
        lmWatchId = navigator.geolocation.watchPosition(lmOnPos, lmOnPosErr, { enableHighAccuracy: true, maximumAge: 1000, timeout: 20000 });
    } catch (e) { lmShowGuide('unsupported'); }
}
function lmStopWatch() {
    if (lmWatchId !== null) { try { navigator.geolocation.clearWatch(lmWatchId); } catch (e) {} lmWatchId = null; }
}
async function lmWatchPermission() {
    try {
        if (!navigator.permissions || !navigator.permissions.query) return null;
        const st = await navigator.permissions.query({ name: 'geolocation' });
        if (!lmPermBound) {
            lmPermBound = true;
            st.addEventListener('change', () => {
                if (currentTab !== 'map') return;
                if (st.state === 'granted') { lmHideGuide(); lmStopWatch(); lmStartWatch(); }
                else if (st.state === 'denied') { lmStopWatch(); lmStatus = 'off'; lmRenderSheet(); lmShowGuide('denied'); }
            });
        }
        return st.state;
    } catch (e) { return null; }
}
async function lmStartTracking() {
    if (!window.isSecureContext) { lmStatus = 'off'; lmRenderSheet(); lmShowGuide('insecure'); return; }
    if (!('geolocation' in navigator)) { lmStatus = 'off'; lmRenderSheet(); lmShowGuide('unsupported'); return; }
    const perm = await lmWatchPermission();
    if (currentTab !== 'map') return;
    if (perm === 'denied') { lmStatus = 'off'; lmRenderSheet(); lmShowGuide('denied'); return; }
    lmHideGuide();
    lmStartWatch();
}

// ---------- নির্দেশনা (পারমিশন না দিলে) ----------
function lmShowGuide(kind) {
    const g = document.getElementById('lmGuide');
    const d = LM_GUIDE[kind];
    if (!g || !d) return;
    lmGuideKind = kind;
    const icon = kind === 'loadfail' ? 'wifi-off' : (kind === 'unavailable' ? 'satellite' : 'map-pin-off');
    const steps = d.steps.length ? `<ol>${d.steps.map(s => `<li>${esc(lmL(s[0], s[1]))}</li>`).join('')}</ol>` : '';
    g.innerHTML = `<div class="lm-guide-card" role="alertdialog" aria-live="polite">
        <div class="lm-guide-ic"><i data-lucide="${icon}"></i></div>
        <h3>${esc(lmL(d.t[0], d.t[1]))}</h3>
        <p>${esc(lmL(d.p[0], d.p[1]))}</p>
        ${steps}
        <div class="lm-guide-actions">
            <button type="button" class="lm-btn lm-btn-primary" onclick="lmRetry()"><i data-lucide="refresh-cw"></i><span>${esc(lmTx('retry'))}</span></button>
            ${kind === 'loadfail' ? '' : `<button type="button" class="lm-btn" onclick="lmHideGuide()"><span>${esc(lmTx('mapOnly'))}</span></button>`}
        </div>
    </div>`;
    g.classList.remove('hidden');
    const load = document.getElementById('lmLoading'); if (load) load.classList.add('hidden');
    refreshIcons();
}
function lmHideGuide() {
    const g = document.getElementById('lmGuide');
    if (g) g.classList.add('hidden');
    lmGuideKind = null;
}

// ---------- খোঁজা (Nominatim) ----------
function lmHideResults() { const r = document.getElementById('lmResults'); if (r) r.classList.add('hidden'); }
function lmShowResults(items, heading) {
    const r = document.getElementById('lmResults');
    if (!r) return;
    lmResultItems = items;
    r.innerHTML = (heading ? `<div class="lm-res-head"><span>${esc(heading)}</span><button type="button" class="lm-ib" onclick="lmHideResults()" aria-label="${esc(lmTx('clear'))}"><i data-lucide="x"></i></button></div>` : '') +
        items.map((it, i) => `<button type="button" class="lm-res" onclick="lmPickResult(${i})">
            <span class="lm-res-ic" style="--c:${esc(it.color || '#64748b')}"><i data-lucide="${esc(it.icon || 'map-pin')}"></i></span>
            <span class="lm-res-tx"><b>${esc(it.name)}</b><small>${esc(it.sub || '')}</small></span>
            ${it.dist != null ? `<span class="lm-res-d">${esc(lmFmtDist(it.dist))}</span>` : ''}
        </button>`).join('');
    r.classList.remove('hidden');
    refreshIcons();
}
function lmShowMessage(text) {
    const r = document.getElementById('lmResults');
    if (!r) return;
    lmResultItems = [];
    r.innerHTML = `<div class="lm-res-msg">${esc(text)}</div>`;
    r.classList.remove('hidden');
}
async function lmSearchSubmit() {
    const input = document.getElementById('lmSearchInput');
    const q = (input && input.value || '').trim();
    if (!q || lmSearching || !lmMap) return;
    input.blur();
    lmSearching = true;
    lmShowMessage(lmTx('searching'));
    if (lmSearchCtl) lmSearchCtl.abort();
    lmSearchCtl = new AbortController();
    const signal = lmSearchCtl.signal;
    try {
        const base = 'https://nominatim.openstreetmap.org/search?format=jsonv2&limit=7&accept-language=' + encodeURIComponent(currentLang === 'en' ? 'en' : 'bn,en') + '&q=' + encodeURIComponent(q);
        const get = async (url) => { const r = await fetch(url, { signal }); if (!r.ok) throw new Error('http ' + r.status); return r.json(); };
        let data = await get(base + '&countrycodes=bd');
        if (!data.length) data = await get(base);
        if (!data.length) { lmShowMessage(lmTx('res_none')); return; }
        lmShowResults(data.map(r => ({
            kind: 'place', lat: +r.lat, lng: +r.lon,
            name: (r.name || String(r.display_name || '').split(',')[0] || lmTx('unnamed')).trim(),
            sub: r.display_name || '',
            bbox: Array.isArray(r.boundingbox) ? r.boundingbox.map(Number) : null,
            icon: 'map-pin', color: '#ea4335'
        })));
    } catch (e) {
        if (e && e.name === 'AbortError') return;
        lmShowMessage(lmTx('res_err'));
    } finally { lmSearching = false; }
}
function lmSelectPlace(p, opts = {}) {
    if (!lmMap) return;
    lmSelected = p;
    if (lmPinMarker) { lmMap.removeLayer(lmPinMarker); lmPinMarker = null; }
    lmPinMarker = L.marker([p.lat, p.lng], {
        icon: L.divIcon({ className: 'lm-pin-wrap', html: `<div class="lm-pin" style="--c:${esc(p.color || '#ea4335')}"></div>`, iconSize: [26, 26], iconAnchor: [13, 28] }),
        keyboard: false, zIndexOffset: 800
    }).addTo(lmMap);
    lmFollow = false; lmUpdateLocateBtn();
    const b = p.bbox;
    if (!opts.noFit && b && b.length === 4 && b.every(Number.isFinite) && (b[1] - b[0]) > 0.002) {
        lmMap.fitBounds([[b[0], b[2]], [b[1], b[3]]], { maxZoom: 17, padding: [40, 40] });
    } else if (opts.noFit) {
        lmMap.panTo([p.lat, p.lng], { animate: true });
    } else {
        lmMap.flyTo([p.lat, p.lng], Math.max(lmMap.getZoom(), 17), { duration: 0.8 });
    }
    lmHideResults();
    lmRenderSheet();
}
window.lmPickResult = (i) => { const it = lmResultItems[i]; if (it) lmSelectPlace(it, { noFit: it.kind === 'poi' }); };
window.lmHideResults = lmHideResults;
window.lmClearSearch = () => {
    const i = document.getElementById('lmSearchInput');
    if (i) { i.value = ''; i.focus(); }
    const c = document.getElementById('lmSearchClear'); if (c) c.classList.add('hidden');
    lmHideResults();
};
window.lmClearSelected = () => {
    lmSelected = null;
    if (lmPinMarker && lmMap) { lmMap.removeLayer(lmPinMarker); lmPinMarker = null; }
    lmRenderSheet();
};

// ---------- কাছের জায়গা (Overpass) ----------
window.lmPickCat = async (id) => {
    const cat = LM_CATS.find(c => c.id === id);
    if (!cat || !lmMap) return;
    if (lmCat === id) { lmCat = null; lmPoiLayer.clearLayers(); lmHideResults(); lmRenderChips(); return; }
    lmCat = id; lmRenderChips();
    lmPoiLayer.clearLayers();
    lmShowMessage(lmTx('searching'));
    if (lmPoiCtl) lmPoiCtl.abort();
    lmPoiCtl = new AbortController();
    const signal = lmPoiCtl.signal;
    const center = lmMap.getCenter(), z = lmMap.getZoom();
    const r = z >= 16 ? 1200 : z >= 15 ? 2200 : z >= 14 ? 3500 : 5000;
    const parts = cat.f.map(pairs => `nwr${pairs.map(([k, v]) => `["${k}"="${v}"]`).join('')}(around:${r},${center.lat.toFixed(5)},${center.lng.toFixed(5)});`).join('');
    const body = 'data=' + encodeURIComponent(`[out:json][timeout:20];(${parts});out center 80;`);
    let data = null;
    for (const ep of LM_OVERPASS) {
        try {
            const res = await fetch(ep, { method: 'POST', body, headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, signal });
            if (!res.ok) continue;
            data = await res.json();
            break;
        } catch (e) { if (e && e.name === 'AbortError') return; }
    }
    if (lmCat !== id) return;
    if (!data) { lmShowMessage(lmTx('poi_err')); return; }
    const ref = lmLast ? [lmLast.lat, lmLast.lng] : [center.lat, center.lng];
    const seen = new Set();
    const items = [];
    (data.elements || []).forEach(el => {
        const lat = el.lat != null ? el.lat : (el.center && el.center.lat), lng = el.lon != null ? el.lon : (el.center && el.center.lon);
        if (lat == null || lng == null) return;
        const key = el.type + el.id;
        if (seen.has(key)) return; seen.add(key);
        const tg = el.tags || {};
        const name = (currentLang === 'en' ? (tg['name:en'] || tg.name || tg['name:bn']) : (tg['name:bn'] || tg.name || tg['name:en'])) || lmL(cat.bn, cat.en);
        const sub = [tg['addr:street'], tg['addr:city'] || tg['addr:suburb']].filter(Boolean).join(', ') || tg.operator || '';
        items.push({ kind: 'poi', lat, lng, name, sub, color: cat.color, icon: cat.icon, dist: lmDist(ref, [lat, lng]) });
    });
    if (!items.length) { lmShowMessage(lmTx('poi_none')); return; }
    items.sort((a, b) => a.dist - b.dist);
    const top = items.slice(0, 60);
    top.forEach((it, i) => {
        const m = L.marker([it.lat, it.lng], {
            icon: L.divIcon({ className: 'lm-pin-wrap', html: `<div class="lm-pin" style="--c:${cat.color}"></div>`, iconSize: [26, 26], iconAnchor: [13, 28] }),
            title: it.name, keyboard: false
        });
        m.on('click', () => lmSelectPlace(it, { noFit: true }));
        lmPoiLayer.addLayer(m);
    });
    lmShowResults(top.slice(0, 10), `${lmL(cat.bn, cat.en)} · ${lmNum(top.length)} ${lmTx('found')}`);
};

// ---------- বাটন ----------
window.lmZoom = (d) => { if (lmMap) { d > 0 ? lmMap.zoomIn() : lmMap.zoomOut(); } };
window.lmToggleLayer = () => {
    if (!lmMap) return;
    lmMap.removeLayer(lmLayers[lmLayerKey]);
    lmLayerKey = lmLayerKey === 'osm' ? 'topo' : 'osm';
    lmLayers[lmLayerKey].addTo(lmMap);
    showToast(lmTx(lmLayerKey === 'osm' ? 'layer_osm' : 'layer_topo'), 'layers', 'text-violet-400');
};
window.lmLocate = () => {
    if (!lmMap) return;
    if (lmLast) {
        lmFollow = true;
        lmMap.flyTo([lmLast.lat, lmLast.lng], Math.max(lmMap.getZoom(), 16), { duration: 0.8 });
        lmUpdateLocateBtn();
    } else {
        window.lmRetry();
    }
};
window.lmRetry = () => {
    if (lmGuideKind === 'loadfail') { lmHideGuide(); mapOnOpen(); return; }
    lmHideGuide(); lmStopWatch(); lmStartTracking();
};
window.lmHideGuide = lmHideGuide;
window.lmDirections = () => {
    if (!lmSelected) { showToast(lmTx('pick_first'), 'map-pin', 'text-amber-400'); return; }
    const to = `${lmSelected.lat.toFixed(6)},${lmSelected.lng.toFixed(6)}`;
    const from = lmLast ? `${lmLast.lat.toFixed(6)},${lmLast.lng.toFixed(6)}` : '';
    window.open(`https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=${from};${to}`, '_blank', 'noopener');
};
window.lmCopyCoords = () => {
    if (!lmLast) return;
    const txt = `${lmLast.lat.toFixed(6)}, ${lmLast.lng.toFixed(6)}`;
    const done = () => showToast(lmTx('copied'), 'copy', 'text-violet-400');
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done).catch(() => {});
    else done();
};

// ---------- ট্যাব খোলা/বন্ধ ----------
function lmBindGlobal() {
    if (lmGlobalBound) return;
    lmGlobalBound = true;
    const fix = () => {
        clearTimeout(lmResizeTimer);
        lmResizeTimer = setTimeout(() => { if (lmMap && currentTab === 'map') lmMap.invalidateSize(); }, 150);
    };
    window.addEventListener('resize', fix);
    window.addEventListener('orientationchange', fix);
    // ব্যাটারি বাঁচাতে: অ্যাপ/ব্রাউজার ব্যাকগ্রাউন্ডে গেলে GPS বন্ধ, ফিরলে আবার চালু
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) lmStopWatch();
        else if (currentTab === 'map' && lmMap) lmStartTracking();
    });
}
async function mapOnOpen() {
    lmBuildShell();
    lmBindGlobal();
    lmApplyTexts();
    lmRenderChips();
    lmRenderSheet();
    lmUpdateLocateBtn();
    const ok = await lmInitMap();
    if (!ok || currentTab !== 'map') return;
    setTimeout(() => { try { lmMap.invalidateSize(); } catch (e) {} }, 60);
    setTimeout(() => { try { lmMap.invalidateSize(); } catch (e) {} }, 400);
    if (lmLast && lmFollow) lmMap.setView([lmLast.lat, lmLast.lng], Math.max(lmMap.getZoom(), 16), { animate: false });
    lmStartTracking();
}
function mapOnClose() { lmStopWatch(); }



// ========== REPORT SYSTEM (Update 2) – Long-press flip + Firebase ==========
(function aeReportSystem() {
    const HOLD_MS = 3000;
    const MOVE_TOL = 12; // px – if finger moves more than this, cancel
    let timer = null;
    let startX = 0, startY = 0;
    let activeCard = null;
    let didLongPress = false;
    let flippedCard = null; // currently flipped card (only one allowed)
    let pendingReportData = null;

    function clearTimer() {
        if (timer) { clearTimeout(timer); timer = null; }
    }

    function isReportBtn(el) {
        return el && (el.classList.contains('ae-report-btn') || (el.closest && el.closest('.ae-report-btn')));
    }

    function getCard(el) {
        return el && el.closest ? el.closest('.ae-flip-card') : null;
    }

    function unflipAll(except) {
        document.querySelectorAll('.ae-flip-card.is-flipped').forEach(c => {
            if (c !== except) c.classList.remove('is-flipped');
        });
        flippedCard = except || null;
        try { if (typeof refreshIcons === 'function') refreshIcons(); } catch (e) {}
    }

    function flipCard(card) {
        if (!card) return;
        if (card.classList.contains('is-flipped')) {
            card.classList.remove('is-flipped');
            if (flippedCard === card) flippedCard = null;
        } else {
            // Only one card may be flipped at a time
            unflipAll(card);
            card.classList.add('is-flipped');
            flippedCard = card;
        }
        try { if (typeof refreshIcons === 'function') refreshIcons(); } catch (e) {}
    }

    function onPointerDown(e) {
        // Only primary button / single touch
        if (e.type === 'mousedown' && e.button !== 0) return;
        if (e.type === 'touchstart' && e.touches.length !== 1) return;

        const card = getCard(e.target);
        if (!card) return;

        // Don't start hold if already on the report button itself
        if (isReportBtn(e.target)) return;

        // Cancel any previous
        clearTimer();
        activeCard = card;
        didLongPress = false;

        const pt = e.type === 'touchstart' ? e.touches[0] : e;
        startX = pt.clientX;
        startY = pt.clientY;

        timer = setTimeout(() => {
            timer = null;
            didLongPress = true;
            flipCard(activeCard);
            // Haptic feedback if available
            try { if (navigator.vibrate) navigator.vibrate(30); } catch (err) {}
        }, HOLD_MS);
    }

    function onPointerMove(e) {
        if (!timer || !activeCard) return;
        const pt = e.type.startsWith('touch') ? (e.touches[0] || e.changedTouches[0]) : e;
        if (!pt) return;
        const dx = Math.abs(pt.clientX - startX);
        const dy = Math.abs(pt.clientY - startY);
        if (dx > MOVE_TOL || dy > MOVE_TOL) {
            clearTimer();
            activeCard = null;
        }
    }

    function onPointerUp(e) {
        clearTimer();
        // If we just long-pressed, prevent the click from firing on the call link
        if (didLongPress) {
            e.preventDefault();
            e.stopPropagation();
            // Reset after a short delay so next normal tap works
            setTimeout(() => { didLongPress = false; }, 50);
        }
        activeCard = null;
    }

    function onPointerCancel() {
        clearTimer();
        activeCard = null;
        didLongPress = false;
    }

    // Use capture so we catch events before other handlers
    document.addEventListener('touchstart', onPointerDown, { passive: true, capture: true });
    document.addEventListener('mousedown', onPointerDown, true);
    document.addEventListener('touchmove', onPointerMove, { passive: true, capture: true });
    document.addEventListener('mousemove', onPointerMove, true);
    document.addEventListener('touchend', onPointerUp, { passive: false, capture: true });
    document.addEventListener('mouseup', onPointerUp, true);
    document.addEventListener('touchcancel', onPointerCancel, true);

    // Also cancel on scroll
    document.addEventListener('scroll', () => { clearTimer(); activeCard = null; }, true);

    // Prevent accidental click on call link right after a long-press,
    // and cancel flipped state when clicking anywhere outside the flipped card / report modal.
    document.addEventListener('click', (e) => {
        if (didLongPress) {
            e.preventDefault();
            e.stopPropagation();
            return;
        }
        if (!flippedCard) return;
        // Keep flipped if click is inside the flipped card or inside the report modal
        if (flippedCard.contains(e.target)) return;
        if (e.target.closest && e.target.closest('#aeReportModal')) return;
        unflipAll(null);
    }, true);

    // ---------- Open report modal (instead of immediate submit) ----------
    window.aeSubmitReport = function (btn) {
        if (!btn) return;
        const card = getCard(btn);
        if (!card) return;

        if (typeof currentUser === 'undefined' || !currentUser) {
            if (typeof showToast === 'function') showToast('রিপোর্ট করতে লগইন করুন', 'circle-x', 'text-rose-400');
            if (typeof showAuthScreen === 'function') { showAuthScreen(); if (typeof switchAuthTab === 'function') switchAuthTab('login'); }
            return;
        }

        const section = card.getAttribute('data-section') || '';
        const name = card.getAttribute('data-name') || '';
        const number = card.getAttribute('data-number') || '';
        const itemId = card.getAttribute('data-id') || '';

        if (!number) {
            if (typeof showToast === 'function') showToast('নম্বর পাওয়া যায়নি', 'alert-circle', 'text-rose-400');
            return;
        }

        pendingReportData = { section, name, number, itemId, card };

        const modal = document.getElementById('aeReportModal');
        const form = document.getElementById('aeReportForm');
        const problemEl = document.getElementById('aeReportProblem');
        const suggestionEl = document.getElementById('aeReportSuggestion');
        const metaEl = document.getElementById('aeReportMeta');
        if (!modal || !form) return;

        form.reset();
        if (problemEl) problemEl.value = '';
        if (suggestionEl) suggestionEl.value = '';
        if (metaEl) {
            const sectionLabel = section === 'blood' ? 'রক্ত' : (section === 'emergency' ? 'জরুরী' : section);
            metaEl.textContent = [name, sectionLabel].filter(Boolean).join(' · ');
        }

        modal.classList.remove('hidden');
        modal.classList.add('flex');
        // Lock background scroll + hide bottom navigation while report modal is open
        document.body.classList.add('overflow-hidden', 'ae-report-open');
        const bn = document.getElementById('bottomNav');
        if (bn) bn.classList.add('nav-hidden');
        try { if (typeof refreshIcons === 'function') refreshIcons(); } catch (e) {}
        setTimeout(() => { if (problemEl) problemEl.focus(); }, 80);
    };

    window.closeAeReportModal = function () {
        const modal = document.getElementById('aeReportModal');
        if (modal) {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }
        document.body.classList.remove('overflow-hidden', 'ae-report-open');
        // Restore bottom nav unless chat-thread or other mode still hides it
        const bn = document.getElementById('bottomNav');
        if (bn && !document.body.classList.contains('chat-thread') && !document.body.classList.contains('notif-page-open')) {
            bn.classList.remove('nav-hidden');
        }
        pendingReportData = null;
        // Unflip any remaining flipped card when modal closes without submit
        unflipAll(null);
    };

    // ---------- Submit report form to Firebase ----------
    window.handleAeReportSubmit = async function (e) {
        if (e) e.preventDefault();

        if (!pendingReportData) {
            if (typeof showToast === 'function') showToast('রিপোর্ট ডেটা পাওয়া যায়নি', 'alert-circle', 'text-rose-400');
            return;
        }

        if (typeof currentUser === 'undefined' || !currentUser) {
            if (typeof showToast === 'function') showToast('রিপোর্ট করতে লগইন করুন', 'circle-x', 'text-rose-400');
            if (typeof showAuthScreen === 'function') { showAuthScreen(); if (typeof switchAuthTab === 'function') switchAuthTab('login'); }
            return;
        }

        const problemEl = document.getElementById('aeReportProblem');
        const suggestionEl = document.getElementById('aeReportSuggestion');
        const problem = (problemEl && problemEl.value || '').trim();
        const suggestion = (suggestionEl && suggestionEl.value || '').trim();

        if (!problem) {
            if (typeof showToast === 'function') showToast('সমস্যাটি লিখুন', 'alert-circle', 'text-amber-400');
            if (problemEl) problemEl.focus();
            return;
        }
        if (!suggestion) {
            if (typeof showToast === 'function') showToast('সমাধানের পরামর্শ লিখুন', 'alert-circle', 'text-amber-400');
            if (suggestionEl) suggestionEl.focus();
            return;
        }

        const { section, name, number, itemId, card } = pendingReportData;
        const submitBtn = document.getElementById('aeReportSubmitBtn');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="animate-pulse">জমা হচ্ছে...</span>';
        }

        try {
            // Prevent duplicate report by same user for same number+section
            const q = query(
                collection(db, 'reports'),
                where('reporterUid', '==', currentUser.uid),
                where('number', '==', number),
                where('section', '==', section),
                limit(1)
            );
            const existing = await getDocs(q);
            if (!existing.empty) {
                if (typeof showToast === 'function') showToast('আপনি ইতিমধ্যে এই নম্বরটি রিপোর্ট করেছেন', 'info', 'text-amber-400');
                if (card) card.classList.remove('is-flipped');
                flippedCard = null;
                window.closeAeReportModal();
                return;
            }

            // ২৪ ঘণ্টায় ৮টার বেশি রিপোর্ট করলে একাউন্ট সাময়িকভাবে রেস্ট্রিক্টেড হবে।
            const reportAllowed = await rgGuardOrBlock('report');
            if (!reportAllowed) {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<i data-lucide="send" class="w-4 h-4"></i> রিপোর্ট জমা দিন';
                    try { if (typeof refreshIcons === 'function') refreshIcons(); } catch (e) {}
                }
                return;
            }
            const reportRef = doc(collection(db, 'reports'));
            const reportBatch = writeBatch(db);
            reportBatch.set(reportRef, {
                name: name,
                number: number,
                section: section,          // 'blood' | 'emergency'
                itemId: itemId,
                problem: problem,
                suggestion: suggestion,
                reporterUid: currentUser.uid,
                reporterName: (typeof userProfile !== 'undefined' && userProfile) ? (userProfile.fullName || '') : '',
                reporterPhone: (typeof userProfile !== 'undefined' && userProfile) ? (userProfile.phone || '') : '',
                createdAt: serverTimestamp(),
                status: 'pending'
            });
            rgApplyToBatch(reportBatch, currentUser.uid, 'report');
            await reportBatch.commit();

            if (typeof showToast === 'function') showToast('রিপোর্ট সফলভাবে জমা হয়েছে', 'circle-check', 'text-emerald-400');
            if (card) card.classList.remove('is-flipped');
            flippedCard = null;
            pendingReportData = null;
            window.closeAeReportModal();
        } catch (err) {
            console.error('Report error:', err);
            if (typeof showToast === 'function') showToast('রিপোর্ট জমা ব্যর্থ হয়েছে', 'circle-x', 'text-rose-400');
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i data-lucide="send" class="w-4 h-4"></i> রিপোর্ট জমা দিন';
                try { if (typeof refreshIcons === 'function') refreshIcons(); } catch (e) {}
            }
        }
    };
})();


// ========== GLASS SIDEBAR: selected (active) item sync ==========
// Highlights the sidebar option that matches the current section, and
// keeps it selected after the drawer is closed / reopened.
(function () {
    const SIDEBAR_ID = 'sidebarDrawer';
    function setSidebarActive(name) {
        const drawer = document.getElementById(SIDEBAR_ID);
        if (!drawer) return;
        drawer.querySelectorAll('.sidebar-item[data-nav]').forEach(btn => {
            const on = !!name && btn.getAttribute('data-nav') === name;
            btn.classList.toggle('is-active', on);
            if (on) btn.setAttribute('aria-current', 'page'); else btn.removeAttribute('aria-current');
        });
    }
    function syncSidebarActive() {
        try { setSidebarActive(currentTab); } catch (e) {}
    }

    // Update whenever the section changes (sidebar, bottom nav, back button, etc.)
    const prevSwitchTab = window.switchTab;
    if (typeof prevSwitchTab === 'function') {
        window.switchTab = function (...args) {
            const result = prevSwitchTab.apply(this, args);
            syncSidebarActive();
            return result;
        };
    }

    // Make sure the right item is highlighted every time the drawer opens
    const prevOpenSidebar = window.openSidebar;
    if (typeof prevOpenSidebar === 'function') {
        window.openSidebar = function (...args) {
            syncSidebarActive();
            return prevOpenSidebar.apply(this, args);
        };
    }

    // Instant feedback on tap for section items (modal items like provider/feedback/about/contact keep the current section selected)
    document.getElementById(SIDEBAR_ID)?.addEventListener('click', (e) => {
        const btn = e.target.closest('.sidebar-item[data-nav]');
        if (!btn) return;
        const nav = btn.getAttribute('data-nav');
        if (typeof currentUser !== 'undefined' && !currentUser && !['news', 'launch', 'train'].includes(nav)) return;
        if (['provider', 'feedback', 'about', 'contact', 'terms', 'result'].includes(nav)) return;
        if (nav === 'subscription' && typeof isPremiumSystemLive === 'function' && !isPremiumSystemLive()) return;
        setSidebarActive(nav);
    });

    syncSidebarActive();
})();

// ========== সোয়াইপ পেজ নেভিগেশন (মোবাইল) ==========
// নিচের নেভের অপশন: হোম → জরুরী → রক্ত → (+ পেজ) → মেসেজ → খবর → প্রোফাইল
// ডান থেকে বামে সোয়াইপ = পরের পেজ, বাম থেকে ডানে = আগের পেজ। শেষ পেজে ঘুরে প্রথমে যাবে না।
// আঙুল যতটা সরে ততটাই দুটো পেজ (বর্তমান + পরের) সাথে সাথে সরে (লাইভ ড্র্যাগ), আঙুল ছাড়লে
// বাকি পথটুকু মসৃণভাবে স্লাইড করে সম্পূর্ণ হয় — তাই পুরো জেসচারটা একটানা স্মুথ লাগে।
(function aeSwipeNavigation() {
    const ORDER = ['services', 'emergency', 'blood', 'create', 'chat', 'news', 'profile'];
    const MIN_DX = 60;        // কমপক্ষে এত px পাশে টানতে হবে (ছেড়ে দেওয়ার সময়)
    const RATIO = 1.6;        // পাশে টান উপর-নিচ টানের চেয়ে স্পষ্ট বেশি হতে হবে
    const MAX_MS = 900;       // সর্বোচ্চ সময়
    const EDGE = 20;          // স্ক্রিনের কিনারা (ব্রাউজার/সিস্টেম ব্যাক জেসচার) বাদ
    const LOCK_PX = 10;       // এতটুকু না সরা পর্যন্ত অক্ষ (হরাইজন্টাল/ভার্টিক্যাল) ঠিক করা হয় না
    const DUR_MS = 260;       // ছেড়ে দেওয়ার পর বাকি পথ শেষ করার সময়
    const EASING = 'cubic-bezier(.22,.8,.3,1)';
    const BLOCK_SELECTOR = 'input, textarea, select, [contenteditable="true"], #view-map, .leaflet-container, canvas, video, iframe, [data-no-swipe]';

    let sx = 0, sy = 0, st = 0, tracking = false;
    let axisLocked = null;    // null | 'x' | 'y'
    let dragActive = false;   // true হলে ভিউ দুটো সরানো/পজিশন করা আছে
    let rafId = null;
    let lastDx = 0;
    let drag = null;          // চলতি জেসচারের তথ্য { order, idx, key, direction, targetKey, curView, targetView, rect, edge }

    function isVisible(el) {
        if (!el || el.classList.contains('hidden')) return false;
        const cs = getComputedStyle(el);
        return cs.display !== 'none' && cs.visibility !== 'hidden';
    }
    function isMobileLayout() {
        const nav = document.getElementById('bottomNav');
        return !!nav && getComputedStyle(nav).display !== 'none' && window.matchMedia('(max-width: 767px)').matches;
    }
    function inHorizontalScroller(el) {
        while (el && el !== document.body && el !== document.documentElement) {
            if (el.nodeType === 1 && el.scrollWidth > el.clientWidth + 2) {
                const ox = getComputedStyle(el).overflowX;
                if (ox === 'auto' || ox === 'scroll') return true;
            }
            el = el.parentElement;
        }
        return false;
    }
    function overlayOpen() {
        const body = document.body;
        if (body.classList.contains('overflow-hidden') && !body.classList.contains('notif-page-open')) return true;
        const drawer = document.getElementById('sidebarDrawer');
        if (drawer && drawer.classList.contains('translate-x-0')) return true;
        if (isVisible(document.getElementById('authSection'))) return true;
        if (isVisible(document.getElementById('splashScreen'))) return true;
        let open = false;
        document.querySelectorAll('[id$="Modal"], .modal-sheet-parent').forEach(el => {
            if (open || !isVisible(el)) return;
            if (getComputedStyle(el).position === 'fixed') open = true;
        });
        return open;
    }
    function currentKey() {
        if (document.body.classList.contains('notif-page-open')) return 'notif';
        return (typeof currentTab !== 'undefined') ? currentTab : null;
    }
    function activeOrder() {
        const loggedIn = (typeof currentUser !== 'undefined') && !!currentUser;
        // লগইন ছাড়া "+" পেজ, মেসেজ ও প্রোফাইল পেজ খোলে না, তাই গেস্টের সোয়াইপে সেগুলো বাদ
        return ORDER.filter(k => (k !== 'create' && k !== 'chat' && k !== 'profile') || loggedIn);
    }
    function viewEl(key) {
        return key ? document.getElementById('view-' + key) : null;
    }
    function setTransform(el, x) {
        if (el) el.style.transform = 'translate3d(' + x + 'px,0,0)';
    }
    // ভিউটাকে সাময়িকভাবে fixed পজিশনে বসিয়ে আগের জায়গাতেই আটকে রাখা হয়, যাতে অন্য ভিউটার
    // সাথে পাশাপাশি (ওভারল্যাপ করে) টানা যায় — পেজের বাকি গঠন (index.html/CSS) অপরিবর্তিত থাকে।
    function pinFixed(el, rect, z) {
        el.style.position = 'fixed';
        el.style.top = rect.top + 'px';
        el.style.left = rect.left + 'px';
        el.style.width = rect.width + 'px';
        el.style.zIndex = String(z);
        el.style.transition = 'none';
        el.style.willChange = 'transform';
        el.style.pointerEvents = 'none';
    }
    function unpin(el) {
        if (!el) return;
        el.style.position = '';
        el.style.top = '';
        el.style.left = '';
        el.style.width = '';
        el.style.zIndex = '';
        el.style.transition = '';
        el.style.willChange = '';
        el.style.pointerEvents = '';
        el.style.transform = '';
    }
    function resetDragState() {
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        axisLocked = null;
        dragActive = false;
        lastDx = 0;
        drag = null;
    }

    function applyDragFrame() {
        rafId = null;
        if (!dragActive || !drag) return;
        const dx = drag.edge ? lastDx * 0.35 : lastDx; // টানার আর জায়গা না থাকলে হালকা রাবার-ব্যান্ড টান
        setTransform(drag.curView, dx);
        if (drag.targetView) {
            const base = drag.direction > 0 ? drag.rect.width : -drag.rect.width;
            setTransform(drag.targetView, base + lastDx);
        }
    }

    // জেসচার শেষে বাকি পথটুকু অ্যানিমেট করে শেষ করা হয়, তারপর আসল অবস্থায় (fixed পজিশন খুলে) ফিরিয়ে
    // switchTab()-কে স্বাভাবিক নিয়মে ট্যাব বদলাতে দেওয়া হয় — switchTab()-এ কোনো পরিবর্তন লাগে না।
    function finishDrag(commit) {
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        const d = drag;
        dragActive = false;
        if (!d) { resetDragState(); return; }
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const curFinal = commit ? (d.direction > 0 ? -d.rect.width : d.rect.width) : 0;
        const tgtFinal = d.direction > 0 ? d.rect.width : -d.rect.width;

        const settle = () => {
            unpin(d.curView);
            if (d.targetView) unpin(d.targetView);
            d.curView.parentElement.style.minHeight = '';
            document.body.classList.remove('ae-swiping');
            if (commit && d.targetKey) {
                window.scrollTo(0, 0);
                if (typeof window.switchTab === 'function') window.switchTab(d.targetKey);
            } else if (d.targetView) {
                d.targetView.classList.add('hidden');
            }
            drag = null;
        };

        if (reduceMotion) { settle(); return; }

        let settled = false;
        const onEnd = () => { if (settled) return; settled = true; d.curView.removeEventListener('transitionend', onEnd); settle(); };
        d.curView.style.transition = 'transform ' + DUR_MS + 'ms ' + EASING;
        d.curView.addEventListener('transitionend', onEnd, { once: true });
        if (d.targetView) d.targetView.style.transition = 'transform ' + DUR_MS + 'ms ' + EASING;
        requestAnimationFrame(() => {
            setTransform(d.curView, curFinal);
            if (d.targetView) setTransform(d.targetView, commit ? 0 : tgtFinal);
        });
        setTimeout(onEnd, DUR_MS + 160); // transitionend কোনো কারণে না এলে নিরাপত্তা হিসেবে
    }

    document.addEventListener('touchstart', (e) => {
        tracking = false;
        resetDragState();
        document.querySelectorAll('.tab-view.hidden.ae-noanim').forEach(v => v.classList.remove('ae-noanim'));
        if (e.touches.length !== 1) return;
        if (typeof isForcedProfileMode !== 'undefined' && isForcedProfileMode) return;
        if (!isMobileLayout()) return;
        if (document.body.classList.contains('chat-thread')) return; // চ্যাট থ্রেডের ভেতরে সোয়াইপ নয়
        const order = activeOrder();
        const key = currentKey();
        const idx = order.indexOf(key);
        if (idx === -1) return;
        const t = e.touches[0];
        if (t.clientX < EDGE || t.clientX > window.innerWidth - EDGE) return;
        const target = e.target;
        if (!target || !target.closest) return;
        if (target.closest(BLOCK_SELECTOR)) return;
        if (inHorizontalScroller(target)) return;
        if (overlayOpen()) return;
        sx = t.clientX; sy = t.clientY; st = Date.now();
        tracking = true;
        drag = { order, idx, key };
    }, { passive: true });

    document.addEventListener('touchmove', (e) => {
        if (!tracking || e.touches.length !== 1) return;
        const t = e.touches[0];
        const dx = t.clientX - sx;
        const dy = t.clientY - sy;

        if (axisLocked === null) {
            if (Math.abs(dx) < LOCK_PX && Math.abs(dy) < LOCK_PX) return; // এখনো বোঝা যাচ্ছে না কোন দিকে
            if (Math.abs(dx) > Math.abs(dy) * RATIO) {
                axisLocked = 'x';
            } else {
                axisLocked = 'y';
                tracking = false; // উপর-নিচ স্ক্রল, স্বাভাবিক স্ক্রল চলতে দেওয়া হলো
                return;
            }
        }
        if (axisLocked !== 'x') return;

        e.preventDefault(); // পেজ স্ক্রল/ব্রাউজার ব্যাক-জেসচার আটকে এই সোয়াইপটাই চলবে

        if (!dragActive) {
            const direction = dx < 0 ? 1 : -1; // বামে টান = পরের পেজ, ডানে টান = আগের পেজ
            const targetKey = drag.order[drag.idx + direction] || null;
            const curView = viewEl(drag.key);
            if (!curView) { tracking = false; resetDragState(); return; }
            const rect = curView.getBoundingClientRect();
            const targetView = viewEl(targetKey);
            drag.direction = direction;
            drag.targetKey = targetKey;
            drag.curView = curView;
            drag.targetView = targetView;
            drag.rect = rect;
            drag.edge = !targetKey; // তালিকার শেষ/প্রথম পেজে থাকলে যাওয়ার আর জায়গা নেই
            drag.scrollY = window.scrollY;
            curView.parentElement.style.minHeight = curView.parentElement.offsetHeight + 'px';
            document.body.classList.add('ae-swiping');
            curView.classList.add('ae-noanim');
            pinFixed(curView, rect, 21);
            if (targetView) {
                targetView.classList.add('ae-noanim');
                pinFixed(targetView, { top: rect.top + drag.scrollY, left: rect.left, width: rect.width }, 20);
                targetView.classList.remove('hidden');
                setTransform(targetView, direction > 0 ? rect.width : -rect.width);
            }
            dragActive = true;
        }

        lastDx = dx;
        if (rafId === null) rafId = requestAnimationFrame(applyDragFrame);
    }, { passive: false });

    document.addEventListener('touchend', (e) => {
        if (!tracking) { if (dragActive) finishDrag(false); return; }
        tracking = false;
        if (!dragActive) { resetDragState(); return; }
        const t = e.changedTouches && e.changedTouches[0];
        const dx = t ? t.clientX - sx : 0;
        const dy = t ? t.clientY - sy : 0;
        let commit = !!(drag && drag.targetKey) &&
            (Date.now() - st) <= MAX_MS &&
            Math.abs(dx) >= MIN_DX &&
            Math.abs(dx) >= Math.abs(dy) * RATIO;
        if (commit) {
            try {
                const sel = window.getSelection && window.getSelection();
                if (sel && sel.type === 'Range') commit = false; // টেক্সট সিলেক্ট করা থাকলে সোয়াইপ নয়
            } catch (err) {}
        }
        finishDrag(commit);
    }, { passive: true });

    document.addEventListener('touchcancel', () => {
        tracking = false;
        if (dragActive) finishDrag(false); else resetDragState();
    }, { passive: true });
})();

// ========== BLOOD GROUP CUSTOM DROPDOWN (light + dark) ==========
// The real <select id="bloodGroupFilter"> stays in the page (hidden) and remains the source of truth,
// so filterBloodDonors() keeps working unchanged.
(function aeBloodGroupDropdown() {
    const sel = document.getElementById('bloodGroupFilter');
    const btn = document.getElementById('bloodGroupDDBtn');
    const label = document.getElementById('bloodGroupDDLabel');
    if (!sel || !btn || !label) return;
    let panel = null, overlay = null;

    const DROP_SVG = '<svg class="ae-dd-ico" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/></svg>';
    const CHECK_SVG = '<svg class="ae-dd-check" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';

    function currentText() {
        const o = sel.options[sel.selectedIndex];
        return o ? o.text.trim() : '';
    }
    function syncLabel() {
        const t = currentText();
        if (t && label.textContent !== t) label.textContent = t;
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    function onScroll(e) {
        if (panel && e.target && e.target.nodeType === 1 && panel.contains(e.target)) return;
        close();
    }
    function close() {
        if (panel) { panel.remove(); panel = null; }
        if (overlay) { overlay.remove(); overlay = null; }
        btn.setAttribute('aria-expanded', 'false');
        document.removeEventListener('keydown', onKey, true);
        window.removeEventListener('resize', close);
        window.removeEventListener('scroll', onScroll, true);
    }
    function choose(val) {
        sel.value = val;
        sel.dispatchEvent(new Event('change', { bubbles: true }));
        syncLabel();
        close();
    }
    function open() {
        syncLabel();
        overlay = document.createElement('div');
        overlay.className = 'ae-dd-overlay';
        overlay.addEventListener('click', close);
        overlay.addEventListener('touchstart', close, { passive: true });

        panel = document.createElement('div');
        panel.className = 'ae-dd-panel';
        panel.setAttribute('role', 'listbox');
        Array.from(sel.options).forEach(o => {
            const b = document.createElement('button');
            b.type = 'button';
            const on = o.value === sel.value;
            b.className = 'ae-dd-item' + (on ? ' is-selected' : '');
            b.setAttribute('role', 'option');
            b.setAttribute('aria-selected', on ? 'true' : 'false');
            b.innerHTML = DROP_SVG + '<span class="ae-dd-text"></span>' + CHECK_SVG;
            b.querySelector('.ae-dd-text').textContent = o.text.trim();
            b.addEventListener('click', (e) => { e.stopPropagation(); choose(o.value); });
            panel.appendChild(b);
        });

        const r = btn.getBoundingClientRect();
        const vw = window.innerWidth, vh = window.innerHeight;
        const w = Math.max(r.width, 180);
        let left = r.left;
        if (left + w > vw - 8) left = Math.max(8, vw - 8 - w);
        panel.style.width = w + 'px';
        panel.style.left = left + 'px';
        panel.style.visibility = 'hidden';
        document.body.appendChild(overlay);
        document.body.appendChild(panel);

        const natural = panel.scrollHeight + 2;
        const below = vh - r.bottom - 96; // keep clear of the bottom navigation
        const above = r.top - 70;
        let top, maxH;
        if (natural <= below || below >= above) {
            maxH = Math.max(160, Math.min(380, below));
            top = r.bottom + 6;
        } else {
            maxH = Math.max(160, Math.min(380, above));
            top = Math.max(8, r.top - 6 - Math.min(natural, maxH));
        }
        panel.style.maxHeight = maxH + 'px';
        panel.style.top = top + 'px';
        panel.style.visibility = '';

        btn.setAttribute('aria-expanded', 'true');
        document.addEventListener('keydown', onKey, true);
        window.addEventListener('resize', close);
        window.addEventListener('scroll', onScroll, true);
        const selected = panel.querySelector('.is-selected');
        if (selected && selected.scrollIntoView) { try { selected.scrollIntoView({ block: 'nearest' }); } catch (e) {} }
    }

    window.aeToggleBloodGroupDD = function (e) {
        if (e && e.stopPropagation) e.stopPropagation();
        if (panel) close(); else open();
    };

    // keep the label in sync (e.g. when the site language changes the option text)
    if (typeof MutationObserver !== 'undefined') {
        new MutationObserver(syncLabel).observe(sel, { childList: true, subtree: true, characterData: true, attributes: true });
        const view = document.getElementById('view-blood');
        if (view) {
            let wasHidden = view.classList.contains('hidden');
            new MutationObserver(() => {
                const hidden = view.classList.contains('hidden');
                if (hidden && !wasHidden) close();
                wasHidden = hidden;
            }).observe(view, { attributes: true, attributeFilter: ['class'] });
        }
    }
    syncLabel();
})();
/* ========== প্রিমিয়াম সিভি মেকার ========== */
(() => {
const $ = id => document.getElementById(id);
const L = (b, e) => currentLang === 'en' ? e : b;
const toast = (m, bad) => showToast(m, bad ? 'alert-circle' : 'check-circle', bad ? 'text-rose-400' : 'text-violet-400');
const F = { // [key, bnLabel, enLabel, bnExample, enExample]
  base: [['name','পূর্ণ নাম','Full name','যেমন: রহিম উদ্দিন','e.g. Rahim Uddin'],['title','পদবি','Job title','যেমন: গ্রাফিক ডিজাইনার','e.g. Graphic Designer'],['phone','ফোন নম্বর','Phone','যেমন: ০১৭১২-৩৪৫৬৭৮','e.g. 01712-345678'],['email','ইমেইল','Email','যেমন: rahim@gmail.com','e.g. rahim@gmail.com'],['web','ওয়েবসাইট','Website','যেমন: www.rahim.com','e.g. www.rahim.com'],['address','ঠিকানা','Address','যেমন: সদর, বরিশাল','e.g. Sadar, Barishal'],['about','আমার সম্পর্কে','About me','যেমন: আমি একজন পরিশ্রমী ও দক্ষ ডিজাইনার...','e.g. I am a hardworking designer...'],['fb','Facebook','Facebook','আপনার Facebook লিংক বা আইডি (ঐচ্ছিক)','Your Facebook link or ID (optional)'],['ig','Instagram','Instagram','আপনার Instagram লিংক বা আইডি (ঐচ্ছিক)','Your Instagram link or ID (optional)'],['tw','Twitter','Twitter','আপনার Twitter লিংক বা আইডি (ঐচ্ছিক)','Your Twitter link or ID (optional)'],['yt','YouTube','YouTube','আপনার YouTube লিংক বা আইডি (ঐচ্ছিক)','Your YouTube link or ID (optional)'],['li','LinkedIn','LinkedIn','আপনার LinkedIn লিংক বা আইডি (ঐচ্ছিক)','Your LinkedIn link or ID (optional)'],['pin','Pinterest','Pinterest','আপনার Pinterest লিংক বা আইডি (ঐচ্ছিক)','Your Pinterest link or ID (optional)'],['wa','WhatsApp','WhatsApp','যেমন: ০১৭১২-৩৪৫৬৭৮','e.g. 01712-345678']],
  exp: [['role','পদ','Position','যেমন: সিনিয়র ডিজাইনার','e.g. Senior Designer'],['org','প্রতিষ্ঠান','Company','যেমন: এবিসি আইটি, ঢাকা','e.g. ABC IT, Dhaka'],['time','সময়কাল','Period','যেমন: ২০২২ - বর্তমান','e.g. 2022 - Present'],['about','বিবরণ','Details','যেমন: লোগো ও ওয়েব ডিজাইন করেছি','e.g. Designed logos and websites']],
  edu: [['role','ডিগ্রি','Degree','যেমন: বিএসসি ইন সিএসই','e.g. BSc in CSE'],['org','প্রতিষ্ঠান','Institute','যেমন: বরিশাল বিশ্ববিদ্যালয়','e.g. University of Barishal'],['time','সময়কাল','Period','যেমন: ২০১৮ - ২০২২','e.g. 2018 - 2022']],
  skill: [['name','দক্ষতা','Skill','যেমন: ফটোশপ','e.g. Photoshop'],['pct','শতাংশ (০-১০০)','Percent (0-100)','যেমন: ৮৫','e.g. 85']],
  lang: [['name','ভাষা','Language','যেমন: বাংলা','e.g. Bangla'],['pct','দক্ষতা (০-১০০)','Level (0-100)','যেমন: ৯০','e.g. 90']],
  award: [['name','পুরস্কারের নাম','Award','যেমন: সেরা কর্মী','e.g. Best Employee'],['time','সাল','Year','যেমন: ২০২৪','e.g. 2024'],['about','বিবরণ','Details','যেমন: ভালো কাজের জন্য','e.g. For great work']],
  ref: [['name','নাম','Name','যেমন: করিম আহমেদ','e.g. Karim Ahmed'],['address','ঠিকানা','Address','যেমন: ঢাকা','e.g. Dhaka'],['phone','ফোন','Phone','যেমন: ০১৮১২-৩৪৫৬৭৮','e.g. 01812-345678'],['email','ইমেইল','Email','যেমন: karim@gmail.com','e.g. karim@gmail.com']]
};
const SEC = { exp:['কর্ম অভিজ্ঞতা','Job Experience'], edu:['শিক্ষাগত যোগ্যতা','Education'], skill:['দক্ষতা','Skills'], ref:['রেফারেন্স','References'], lang:['ভাষা','Languages'], award:['পুরস্কার','Awards'] };
const blank = () => ({ tpl:7, name:'',title:'',phone:'',email:'',web:'',address:'',about:'',fb:'',ig:'',tw:'',yt:'',li:'',pin:'',wa:'',color:'green',photo:'',exp:[{}],edu:[{}],skill:[{}],ref:[{}],lang:[{}],award:[{}] });
let d = blank(), id = null, step = 0, mode = 'list', list = [], pages = [], uploading = false, busy = false;

const col = () => collection(db, 'users', currentUser.uid, 'cvs');
const field = (f, val, sec, i) => {
  const attr = `data-k="${f[0]}"${sec ? ` data-s="${sec}" data-i="${i}"` : ''} placeholder="${esc(L(f[3], f[4]))}"`;
  return `<label class="aecv-f"><span>${L(f[1], f[2])}</span>${f[0] === 'about' ? `<textarea rows="3" maxlength="600" ${attr}>${esc(val || '')}</textarea>` : `<input ${f[0] === 'pct' ? 'inputmode="numeric" maxlength="3"' : 'maxlength="90"'} ${attr} value="${esc(val || '')}">`}</label>`;
};
/* ---------- SVG আইকন ---------- */
const svg = p => `<svg class="aecv-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ICO = {
  plus: svg('<path d="M12 5v14M5 12h14"/>'),
  edit: svg('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>'),
  trash: svg('<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v5M14 11v5"/>'),
  camera: svg('<path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="4"/>'),
  palette: svg('<path d="M12 3a9 9 0 0 0 0 18c1.5 0 2-1 1.500-2-.6-1.300.2-2.500 1.700-2.500H18a3 3 0 0 0 3-3c0-6-4-10.500-9-10.500Z"/><circle cx="7.500" cy="11" r="1"/><circle cx="10" cy="7.500" r="1"/><circle cx="14.500" cy="7.500" r="1"/>'),
  close: svg('<path d="M18 6 6 18M6 6l12 12"/>'),
  play: svg('<path d="M7 4v16l13-8Z"/>')
};

/* ---------- মুছে ফেলার নিশ্চিতকরণ (লগআউট বক্সের মতো) ---------- */
function confirmDelete() {
  return new Promise(resolve => {
    const ov = document.createElement('div');
    ov.className = 'ae-logout-overlay';
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-labelledby', 'aeCvDelTitle');
    // শেষের অদৃশ্য \u200B: অটো-অনুবাদ যেন লেখা আবার না বদলায়
    ov.innerHTML = `<div class="ae-logout-box"><h2 id="aeCvDelTitle" class="ae-logout-title">${L('এই সিভিটি মুছে ফেলবেন?', 'Delete this CV?')}\u200B</h2><div class="ae-logout-actions"><button type="button" class="ae-logout-btn ae-logout-cancel">${L('বাতিল', 'CANCEL')}\u200B</button><button type="button" class="ae-logout-btn ae-logout-ok">${L('হ্যাঁ, মুছুন', 'YES, DELETE')}\u200B</button></div></div>`;
    document.body.appendChild(ov);
    const onKey = e => { if (e.key === 'Escape') finish(false); };
    let done = false;
    const finish = val => {
      if (done) return; done = true;
      document.removeEventListener('keydown', onKey);
      ov.classList.remove('is-visible');
      setTimeout(() => ov.remove(), 180);
      resolve(val);
    };
    ov.querySelector('.ae-logout-cancel').onclick = () => finish(false);
    ov.querySelector('.ae-logout-ok').onclick = () => finish(true);
    ov.onclick = e => { if (e.target === ov) finish(false); };
    document.addEventListener('keydown', onKey);
    ov.classList.add('is-open');
    void ov.offsetWidth;
    ov.classList.add('is-visible');
  });
}
const repeat = s => `<h4>${L(...SEC[s])}</h4>${d[s].map((row, i) => `<div class="aecv-card"><button class="aecv-x" data-act="rm" data-s="${s}" data-i="${i}" aria-label="${L('বাদ দিন','Remove')}">${ICO.close}</button>${F[s].map(f => field(f, row[f[0]], s, i)).join('')}</div>`).join('')}<button class="aecv-add" data-act="add" data-s="${s}">${ICO.plus} ${L('আরও যোগ করুন','Add more')}</button>`;

let fromList = false; // প্রিভিউ কি CV তালিকা থেকে খোলা হয়েছে
function render() {
  const nav = $('aeCvNavLabel'); if (nav) nav.textContent = L('সিভি মেকার','CV Maker');
  const box = $('aeCvRoot'); if (!box) return;
  if (mode === 'list') {
    box.innerHTML = `<div class="aecv-head"><h3>${L('আমার সিভি','My CVs')}</h3><button class="aecv-btn" data-act="new">${ICO.plus} ${L('নতুন সিভি','New CV')}</button></div>` +
      (list.length ? list.map((c, i) => `<div class="aecv-item" data-act="view" data-i="${i}" role="button" tabindex="0" style="cursor:pointer"><img src="${esc(c.data.photo)}" alt=""><div><b>${esc(c.data.name)}</b><small>${esc(c.data.title || '')}</small></div><button data-act="edit" data-i="${i}" aria-label="Edit">${ICO.edit}</button><button data-act="del" data-i="${i}" aria-label="Delete">${ICO.trash}</button></div>`).join('') : `<p class="aecv-empty">${L('এখনো কোনো সিভি নেই','No CV yet')}</p>`);
    return;
  }
  if (mode === 'pick') {
    box.innerHTML = `<div class="aecv-head"><h3>${L('ডিজাইন বাছুন','Choose a design')}</h3><button class="aecv-add" data-act="back">${L('ফিরে যান','Back')}</button></div><div class="aecv-grid">` +
      Object.keys(TPL).map(t => `<button class="aecv-tpl" data-act="pick" data-t="${t}"><div data-thumb="${t}"></div><b>${L(...TPL[t].name)}</b></button>`).join('') + '</div>';
    showThumbs().catch(e => console.warn(e));
    return;
  }
  if (mode === 'preview') {
    box.innerHTML = `<div class="aecv-head"><button class="aecv-add" data-act="${fromList ? 'list' : 'form'}">← ${L('ব্যাক','Back')}</button><h3>${L('প্রিভিউ','Preview')}</h3>${fromList ? `<button class="aecv-add" data-act="form" aria-label="${L('এডিট','Edit')}">${ICO.edit}</button>` : ''}</div><div id="aeCvLive" class="aecv-empty">${L('প্রিভিউ তৈরি হচ্ছে...','Preparing preview...')}</div><div id="aeCvDlRow" class="aecv-row hidden"><button class="aecv-btn" data-act="dlpdf">${L('PDF ডাউনলোড করুন','Download PDF')}</button><button class="aecv-btn" data-act="dljpg">${L('JPEG ডাউনলোড করুন','Download JPEG')}</button></div>`;
    showPreview().catch(e => { console.warn(e); toast(L('প্রিভিউ দেখানো যায়নি','Could not show preview'), true); });
    return;
  }
  const steps = stepList(); step = Math.min(step, steps.length - 1);
  const colors = d.tpl === 6 ? `<div class="aecv-row">${[['green', 'সবুজ', 'Green'], ['orange', 'কমলা', 'Orange']].map(([v, b, e]) => `<button class="${d.color === v ? 'aecv-btn' : 'aecv-add'}" data-act="color" data-c="${v}">${L(b, e)}</button>`).join('')}</div>` : '';
  const body = step === 0
    ? colors + `<label class="aecv-photo">${d.photo ? `<img src="${esc(d.photo)}" alt="">` : ICO.camera}<span>${uploading ? L('আপলোড হচ্ছে...','Uploading...') : L('ছবি আপলোড করুন (আবশ্যক)','Upload photo (required)')}</span><input type="file" accept="image/*" id="aeCvFile" hidden></label>` + (d.photo ? F.base.filter(f => tpl().base.includes(f[0])).map(f => field(f, d[f[0]])).join('') : '')
    : steps[step].map(repeat).join('');
  const last = step === steps.length - 1;
  box.innerHTML = `<div class="aecv-head"><button class="aecv-add" data-act="list">← ${L('ব্যাক','Back')}</button><h3>${L('ধাপ','Step')} ${step + 1}/${steps.length}</h3><button class="aecv-add" data-act="preview">${L('প্রিভিউ','Preview')}</button></div><button class="aecv-add" data-act="change">${ICO.palette} ${L('ডিজাইন','Design')}: ${L(...tpl().name)} (${L('বদলান','change')})</button>${body}<div class="aecv-row">${step ? `<button class="aecv-add" data-act="prev">${L('পূর্ববর্তী','Previous')}</button>` : ''}<button class="aecv-btn" data-act="${last ? 'gen' : 'next'}">${last ? L('জেনারেট','Generate') : L('পরবর্তী','Next')}</button></div>`;
}

async function load() {
  render();
  if (!currentUser) return;
  try {
    const s = await getDocs(query(col(), orderBy('updatedAt', 'desc'), limit(30)));
    list = s.docs.map(x => ({ id: x.id, data: x.data() }));
  } catch (e) { console.warn(e); toast(L('সিভি লোড করা যায়নি','Could not load CVs'), true); }
  if (mode === 'list') render();
}

/* ---------- ক্যানভাসে সিভি আঁকা (A4) ---------- */
const W = 1240, H = 1754;
const font = (size, wt = 400) => `${wt} ${size}px "Hind Siliguri", sans-serif`;
const meter = document.createElement('canvas').getContext('2d');
function wrap(text, fnt, max) {
  meter.font = fnt;
  const out = [];
  String(text || '').split('\n').forEach(par => {
    let line = '';
    par.split(/\s+/).filter(Boolean).forEach(word => {
      const t2 = line ? line + ' ' + word : word;
      if (meter.measureText(t2).width <= max) { line = t2; return; }
      if (line) out.push(line);
      line = '';
      const parts = window.Intl?.Segmenter ? [...new Intl.Segmenter().segment(word)].map(s => s.segment) : [...word];
      parts.forEach(ch => { if (line && meter.measureText(line + ch).width > max) { out.push(line); line = ''; } line += ch; });
    });
    if (line) out.push(line);
  });
  return out;
}
/* একটা কলাম: লেখা ব্লক আকারে জমা হয়, পরে পাতায় ভাগ হয় */
function column(x, width, color, headStyle) {
  const blocks = [];
  const add = (h, draw, keep) => blocks.push({ h, draw, keep });
  const text = (str, size, wt, fill = color, keep, dx = 0) => wrap(str, font(size, wt), width - dx).forEach(line => add(size * 1.5, (c, y) => { c.font = font(size, wt); c.fillStyle = fill; c.fillText(line, x + dx, y + size * 1.1); }, keep));
  const head = str => add(72, (c, y) => headStyle(c, y, str, x, width), true);
  const gap = h => add(h, () => {});
  return { blocks, add, text, head, gap };
}
function paginate(blocks, top) {
  const out = [[]]; let y = top;
  blocks.forEach((b, i) => {
    let need = b.h;
    for (let j = i; blocks[j]?.keep && blocks[j + 1]; j++) need += blocks[j + 1].h;
    if (y + need > H - 80 && out[out.length - 1].length) { out.push([]); y = 80; }
    out[out.length - 1].push({ b, y }); y += b.h;
  });
  return out;
}
const filled = (cv, s) => cv[s].filter(r => Object.values(r).some(v => String(v).trim()));
const percent = v => Math.min(100, Math.max(0, parseInt(String(v || '').replace(/[০-৯]/g, ch => '০১২৩৪৫৬৭৮৯'.indexOf(ch)), 10) || 0));
const poly = (c, fill, pts) => { c.fillStyle = fill; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); c.fill(); };
const dot = (c, x, y, r, fill) => { c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
/* ছবি বিকৃত না করে বর্গাকার কেটে বসানো */
const photo = (c, img, x, y, size) => { const m = Math.min(img.width, img.height); c.drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, x, y, size, size); };
/* ওয়াটারমার্কের গোল রঙিন লোগো */
const AE_LOGO_PATHS = ['M 887,580 L 846,588 L 811,603 L 779,625 L 755,649 L 738,673 L 722,710 L 715,742 L 714,778 L 718,803 L 724,823 L 743,862 L 892,1069 L 897,1073 L 904,1074 L 909,1072 L 914,1067 L 1047,884 L 1065,856 L 1076,833 L 1085,805 L 1089,781 L 1089,746 L 1082,711 L 1066,673 L 1046,644 L 1020,619 L 994,602 L 975,593 L 954,586 L 920,580 Z M 890,682 L 907,681 L 921,683 L 937,688 L 951,696 L 965,708 L 976,722 L 985,741 L 988,753 L 988,777 L 986,787 L 977,808 L 970,818 L 956,832 L 946,839 L 936,844 L 913,850 L 893,850 L 878,847 L 860,839 L 851,833 L 839,822 L 829,808 L 822,793 L 818,777 L 818,755 L 823,736 L 835,715 L 846,703 L 855,696 L 872,687 Z', 'M 925,540 L 911,526 L 630,327 L 265,584 L 256,594 L 251,609 L 251,952 L 257,969 L 267,980 L 283,987 L 424,987 L 423,750 L 424,708 L 427,702 L 436,693 L 444,690 L 586,690 L 595,694 L 603,702 L 606,709 L 606,988 L 793,989 L 791,984 L 714,882 L 701,860 L 690,835 L 682,809 L 677,774 L 678,743 L 686,705 L 697,676 L 718,641 L 748,609 L 774,589 L 817,566 L 852,554 L 895,548 L 930,550 Z', 'M 1111,525 L 1106,510 L 1093,494 L 955,395 L 955,244 L 951,232 L 944,224 L 929,218 L 850,218 L 838,222 L 828,232 L 825,240 L 825,292 L 823,298 L 667,187 L 649,179 L 626,176 L 606,180 L 585,191 L 162,493 L 151,505 L 146,514 L 142,527 L 142,546 L 147,561 L 151,567 L 159,575 L 168,580 L 188,583 L 203,580 L 214,575 L 621,290 L 630,287 L 641,290 L 1028,567 L 1044,577 L 1057,581 L 1072,581 L 1083,578 L 1094,571 L 1103,561 L 1108,552 L 1111,541 Z'];
function drawAeLogo(c, cx, cy, r) {
  c.save();
  c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2);
  c.fillStyle = '#fff'; c.fill(); c.lineWidth = 1; c.strokeStyle = '#ddd'; c.stroke();
  const k = r * 1.5 / 989;
  c.translate(cx, cy); c.scale(k, k); c.translate(-626.5, -625);
  const g = c.createLinearGradient(221, 1011, 1032, 249);
  [[0, '#FFB900'], [.23, '#FF4B20'], [.48, '#F00083'], [.72, '#A000D8'], [1, '#4B00FF']].forEach(([o, col]) => g.addColorStop(o, col));
  c.fillStyle = g;
  AE_LOGO_PATHS.forEach(p => c.fill(new Path2D(p), 'evenodd'));
  c.restore();
}
function sheets(main, side, top1, top2, scale, background) {
  const a = paginate(main.blocks, top1), b = paginate(side.blocks, top2);
  return Array.from({ length: Math.max(a.length, b.length) }, (_, p) => {
    const cv = document.createElement('canvas'); cv.width = W * scale; cv.height = H * scale;
    const c = cv.getContext('2d'); c.scale(scale, scale); c.imageSmoothingQuality = 'high';
    background(c, p);
    [...(a[p] || []), ...(b[p] || [])].forEach(o => o.b.draw(c, o.y));
    c.imageSmoothingQuality = 'high'; c.font = font(18, 600); c.fillStyle = '#777'; c.textAlign = 'center'; c.fillText('Generated by amarelaka.shop', 760, H - 24);
    drawAeLogo(c, 760 - c.measureText('Generated by amarelaka.shop').width / 2 - 30, H - 30, 22); c.textAlign = 'left';
    return cv;
  });
}

/* ডিজাইন ৭: হলুদ-কালো টাইমলাইন */
function paint7(cv, labels, img, scale) {
  const YEL = '#f4ab00', DARK = '#2f2f31';
  const head = lineX => (c, y, str, x, width) => {
    c.fillStyle = YEL; c.fillRect(lineX - 6, y + 16, 12, 40);
    c.font = font(29, 700); c.fillStyle = x < 360 ? '#fff' : DARK; c.fillText(str.toUpperCase(), x, y + 46, width);
  };
  const side = column(78, 258, '#e8e8e8', head(48)), main = column(465, 710, '#222', head(420));
  const mark = (col, x) => col.add(0, (c, y) => dot(c, x, y + 18, 7, YEL), true);

  side.head(labels.contact);
  [cv.phone, cv.email, cv.web, cv.address].filter(v => v.trim()).forEach(v => { mark(side, 48); side.text(v, 20); side.gap(12); });
  const refs = filled(cv, 'ref');
  if (refs.length) {
    side.gap(18); side.head(labels.ref);
    refs.forEach(r => { mark(side, 48); side.text(r.name, 21, 700, '#fff', true); [r.address, r.phone, r.email].forEach(v => side.text(v, 18)); side.gap(18); });
  }
  const edu = filled(cv, 'edu');
  if (edu.length) {
    side.gap(18); side.head(labels.edu);
    edu.forEach(r => { mark(side, 48); side.text(r.org || r.role, 21, 700, '#fff', true); if (r.org) side.text(r.role, 18, 600, '#ddd', true); side.text(r.time, 18); side.gap(18); });
  }
  if (cv.about.trim()) { main.head(labels.about); main.text(cv.about, 21, 400, '#666'); main.gap(30); }
  const exp = filled(cv, 'exp');
  if (exp.length) {
    main.head(labels.exp);
    exp.forEach(r => {
      mark(main, 420); main.text(r.role, 23, 700, '#222', true); main.text(r.org, 20, 400, '#555', true);
      main.text(r.time, 19, 600, '#b87b00', !!r.about); main.text(r.about, 19, 400, '#777'); main.gap(28);
    });
  }
  const skills = filled(cv, 'skill').filter(r => r.name);
  if (skills.length) {
    main.head(labels.skill);
    skills.forEach(r => main.add(46, (c, y) => {
      c.font = font(20, 600); c.fillStyle = '#333'; c.fillText(r.name, 465, y + 28, 300);
      c.fillStyle = '#d5d5d5'; c.fillRect(800, y + 18, 340, 7); c.fillStyle = YEL; c.fillRect(800, y + 18, 3.4 * percent(r.pct), 7);
    }));
  }
  const last = String(cv.name).trim().split(/\s+/);
  const nameLines = wrap(cv.name, font(56, 700), 700), titleLines = wrap(String(cv.title).toUpperCase(), font(23, 400), 700);
  const bandH = Math.max(220, 60 + nameLines.length * 70 + titleLines.length * 36), top = 105 + bandH + 45;
  return sheets(main, side, top, 390, scale, (c, p) => {
    c.fillStyle = '#fff'; c.fillRect(0, 0, W, H);
    c.fillStyle = DARK; c.fillRect(0, 0, 360, H);
    c.fillStyle = '#777'; c.fillRect(47, p ? 80 : 380, 2, H); c.fillRect(419, 0, 2, H);
    poly(c, YEL, [[W, H - 170], [W, H], [W - 170, H]]);
    if (p) return;
    poly(c, YEL, [[0, 0], [360, 0], [0, 360]]);
    const shape = r => { c.beginPath(); c.moveTo(195 - r, 340); c.lineTo(195 - r, 235); c.arc(195, 235, r, Math.PI, 0); c.arc(195, 340 - r, r, 0, Math.PI / 2); c.closePath(); };
    c.fillStyle = '#fff'; shape(116); c.fill();
    c.save(); shape(106); c.clip(); photo(c, img, 89, 125, 220); c.restore();
    c.fillStyle = '#efefef'; c.fillRect(360, 105, W - 360, bandH);
    c.fillStyle = YEL; c.fillRect(414, 135, 12, bandH - 60);
    let y = 105 + (bandH - nameLines.length * 70 - titleLines.length * 36) / 2;
    c.font = font(56, 700);
    nameLines.forEach((line, i) => {
      c.fillStyle = DARK; c.fillText(line, 465, y + 52);
      const end = last[last.length - 1];
      if (i === nameLines.length - 1 && last.length > 1 && line.endsWith(end)) { c.fillStyle = YEL; c.fillText(end, 465 + c.measureText(line.slice(0, -end.length)).width, y + 52); }
      y += 70;
    });
    c.font = font(23); c.fillStyle = '#777'; titleLines.forEach(line => { c.fillText(line, 465, y + 28); y += 36; });
  });
}

/* ডিজাইন ২: কমলা-কালো তেরছা */
function paint2(cv, labels, img, scale) {
  const ORG = '#e7a25f', INK = '#151515';
  const head = (c, y, str, x, width) => { c.font = font(28, 700); c.fillStyle = INK; c.fillText(str.toUpperCase(), x, y + 44, width); };
  const left = column(105, 370, '#333', head), right = column(548, 627, '#333', head);
  const rule = col => col.add(34, (c, y) => { c.fillStyle = INK; c.fillRect(col === left ? 105 : 548, y + 8, col === left ? 370 : 627, 2); });

  const skills = filled(cv, 'skill').filter(r => r.name);
  if (skills.length) {
    left.head(labels.skill);
    skills.forEach(r => {
      left.text(r.name, 20, 600, INK, true, 26);
      left.add(30, (c, y) => { const x = 105 + 3.7 * percent(r.pct); c.fillStyle = INK; c.fillRect(105, y + 9, 370, 2); dot(c, x, y + 10, 10, INK); dot(c, x, y + 10, 7, ORG); });
    });
    rule(left);
  }
  const refs = filled(cv, 'ref');
  if (refs.length) {
    left.head(labels.ref);
    refs.forEach(r => {
      left.add(0, (c, y) => { [[152, y + 14, INK], [121, y + 50, ORG]].forEach(([x, py], i) => { dot(c, x + 8, py, 11, i ? INK : INK); c.fillStyle = ORG; c.beginPath(); c.arc(x + 8, py + 34, 20, Math.PI, 0); c.fill(); }); }, true);
      left.text(r.name, 22, 700, INK, true, 100);
      [r.address, r.phone, r.email].forEach(v => left.text(v, 18, 400, '#555', true, 100));
      left.gap(36);
    });
  }
  const edu = filled(cv, 'edu');
  if (edu.length) {
    right.head(labels.edu);
    edu.forEach(r => {
      right.text(r.role, 23, 700, INK, true);
      right.text(r.org, 21, 400, '#444', true);
      right.text(r.time, 19, 600, '#a5662a');
      right.gap(20);
    });
    rule(right);
  }
  const exp = filled(cv, 'exp');
  if (exp.length) {
    right.head(labels.exp);
    exp.forEach(r => {
      const lines = [...wrap(r.role, font(22, 700), 530).map(t => [t, 22, 700, INK]), ...wrap(r.org, font(20), 530).map(t => [t, 20, 400, '#333']), ...wrap(r.about, font(19), 505).map((t, i) => [t, 19, 400, '#555', 25, !i])];
      const h = Math.max(r.time ? 165 : 60, lines.reduce((n, l) => n + l[1] * 1.55, 0) + 10);
      right.add(h + 30, (c, y) => {
        let ly = y;
        lines.forEach(([t, size, wt, fill, dx = 0, bullet]) => { c.font = font(size, wt); c.fillStyle = fill; if (bullet) dot(c, 655, ly + size * .75, 3, INK); c.fillText(t, 645 + dx, ly + size * 1.1); ly += size * 1.55; });
        if (!r.time) return;
        c.fillStyle = INK; c.beginPath(); c.arc(571, y + 23, 23, Math.PI, 0); c.arc(571, y + h - 23, 23, 0, Math.PI); c.fill();
        c.save(); c.translate(571, y + h / 2); c.rotate(Math.PI / 2); c.textAlign = 'center'; c.font = font(19, 600); c.fillStyle = ORG; c.fillText(r.time, 0, 7, h - 28); c.restore();
      });
    });
  }

  const nameLines = wrap(cv.name, font(58, 700), 640), titleLines = wrap(cv.title, font(26), 560);
  const extra = Math.max(0, (nameLines.length - 1) * 70 + (titleLines.length - 1) * 38);
  const aboutLines = wrap(cv.about, font(21), 627);
  const barY = Math.max(600 + extra, 375 + extra + aboutLines.length * 32 + 35);
  const contacts = [cv.phone, cv.email, cv.address].filter(v => v.trim());
  meter.font = font(20);
  const oneRow = contacts.reduce((n, v) => n + meter.measureText(v).width + 70, 0) <= 1050;
  const rows = oneRow ? [contacts] : contacts.map(v => wrap(v, font(20), 1000).join(' ')).map(v => [v]);
  const barH = contacts.length ? Math.max(56, rows.length * 36 + 20) : 0;
  const top = barY + barH + 25;
  return sheets(right, left, top, top, scale, (c, p) => {
    c.fillStyle = '#fafafa'; c.fillRect(0, 0, W, H);
    c.fillStyle = INK; c.fillRect(511, p ? 80 : top + 15, 2, H - (p ? 80 : top + 15) - 100);
    if (p) return;
    poly(c, ORG, [[0, 0], [856, 0], [0, 664]]);
    poly(c, INK, [[835, 16], [856, 0], [W, 0], [W, 375]]);
    let y = 100;
    c.font = font(58, 700); c.fillStyle = INK; nameLines.forEach(l => { c.fillText(l, 105, y + 58); y += 70; });
    c.font = font(26); titleLines.forEach(l => { c.fillText(l, 105, y + 34); y += 38; });
    const py = 410 + extra;
    dot(c, 291, py, 132, INK);
    c.save(); c.beginPath(); c.arc(291, py, 119, 0, Math.PI * 2); c.clip(); photo(c, img, 172, py - 119, 238); c.restore();
    if (aboutLines.length) {
      c.fillStyle = INK; [508, 514, 520].forEach(x => c.fillRect(x, 310 + extra, 2, 210));
      c.font = font(28, 700); c.fillText(labels.about.toUpperCase(), 548, 340 + extra);
      c.font = font(21); c.fillStyle = '#555'; aboutLines.forEach((l, i) => c.fillText(l, 548, 390 + extra + i * 32));
    }
    if (!barH) return;
    c.fillStyle = INK; c.fillRect(105, barY, 1070, barH);
    c.font = font(20); c.fillStyle = ORG;
    rows.forEach((row, i) => { let x = 130; row.forEach(v => { const cy = barY + (barH - rows.length * 36) / 2 + i * 36 + 18; dot(c, x, cy, 6, ORG); c.fillText(v, x + 18, cy + 7, 1010); x += c.measureText(v).width + 70; }); });
  });
}

/* গোল কোণার বাক্স */
const box = (c, x, y, w, h, r, fill) => { c.fillStyle = fill; c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); c.fill(); };
const circlePhoto = (c, img, x, y, r) => { c.save(); c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.clip(); photo(c, img, x - r, y - r, r * 2); c.restore(); };
/* আয়তাকার জায়গায় ছবি কেটে বসানো */
const coverPhoto = (c, img, x, y, w, h) => { const k = Math.max(w / img.width, h / img.height), sw = w / k, sh = h / k; c.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, x, y, w, h); };
const lines = (c, list, x, y, size, wt, fill, lh = 1.3) => { c.font = font(size, wt); c.fillStyle = fill; list.forEach((t, i) => c.fillText(t, x, y + size + i * size * lh)); return y + list.length * size * lh; };
const contactsOf = cv => [cv.phone, cv.email, cv.web, cv.address].filter(v => v.trim());
const socialsOf = (cv, keys) => keys.filter(k => cv[k].trim()).map(k => [k, cv[k]]);
const SOCIAL = { fb: 'Facebook', ig: 'Instagram', tw: 'Twitter', wa: 'WhatsApp', yt: 'YouTube', li: 'LinkedIn', pin: 'Pinterest' };
const skillRows = (cv, s) => filled(cv, s).filter(r => r.name);

/* ডিজাইন ১: মিন্ট-কালো ঢেউ */
function paint1(cv, labels, img, scale) {
  const MINT = '#aed0cc', INK = '#2d292a';
  const pill = (bg, fg) => (c, y, str, x, width) => { box(c, x - 16, y + 12, width + 16, 44, 22, bg); dot(c, x + 6, y + 34, 9, fg); c.font = font(27, 700); c.fillStyle = fg; c.fillText(str.toUpperCase(), x + 28, y + 44, width - 40); };
  const side = column(60, 290, INK, pill('#fff', INK)), main = column(480, 690, INK, pill(INK, '#fff'));
  if (cv.web.trim() && window.qrcode) {
    const q = window.qrcode(0, 'M'); q.addData(unescape(encodeURIComponent(cv.web.trim()))); q.make();
    const n = q.getModuleCount(), s = Math.floor(150 / n);
    side.add(n * s + 44, (c, y) => { const x = 195 - n * s / 2; c.fillStyle = '#fff'; c.fillRect(x - 10, y, n * s + 20, n * s + 20); c.fillStyle = INK; for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) c.fillRect(x + k * s, y + 10 + r * s, s, s); });
  }
  const contacts = contactsOf(cv);
  if (contacts.length) { side.head(labels.contact); contacts.forEach(v => { side.add(0, (c, y) => dot(c, 62, y + 17, 9, INK), true); side.text(v, 20, 400, INK, false, 26); side.gap(16); }); }
  const socials = socialsOf(cv, ['fb', 'tw', 'yt', 'li', 'pin']);
  if (socials.length) { side.gap(10); side.head(labels.social); socials.forEach(([k, v]) => { side.text(SOCIAL[k], 17, 700, INK, true); side.text(v, 19); side.gap(8); }); }
  if (cv.about.trim()) { main.head(labels.profile); main.text(cv.about, 21, 400, '#555'); main.gap(24); }
  ['edu', 'exp'].forEach(s => {
    const rows = filled(cv, s); if (!rows.length) return;
    main.head(labels[s]);
    rows.forEach(r => {
      const items = [...wrap(r.role, font(23, 700), 530).map(t => [t, 23, 700, INK]), ...wrap(r.org, font(20), 530).map(t => [t, 20, 400, '#333']), ...wrap(r.about, font(19), 530).map(t => [t, 19, 400, '#666'])];
      const h = items.reduce((n, l) => n + l[1] * 1.5, 0) + 34;
      main.add(h, (c, y) => {
        c.fillStyle = INK; c.fillRect(619, y, 2, h - 12); dot(c, 620, y + 18, 9, INK);
        if (r.time) { box(c, 468, y + 3, 132, 32, 16, MINT); c.font = font(17, 700); c.fillStyle = INK; c.textAlign = 'center'; c.fillText(r.time, 534, y + 25, 118); c.textAlign = 'left'; }
        let ly = y; items.forEach(([t, size, wt, fill]) => { lines(c, [t], 645, ly, size, wt, fill); ly += size * 1.5; });
      });
    });
    main.gap(10);
  });
  const nameLines = wrap(String(cv.name).toUpperCase(), font(54, 700), 690), titleLines = wrap(String(cv.title).toUpperCase(), font(25), 690);
  const top = Math.max(300, 120 + nameLines.length * 66 + titleLines.length * 36 + 40);
  return sheets(main, side, top, 320, scale, (c, p) => {
    c.fillStyle = '#fbfbfb'; c.fillRect(0, 0, W, H);
    c.fillStyle = MINT; c.beginPath(); c.moveTo(0, 0); c.lineTo(390, 0); c.bezierCurveTo(360, 500, 450, 900, 390, H); c.lineTo(0, H); c.fill();
    c.fillStyle = INK; c.beginPath(); c.moveTo(0, H - 90); c.bezierCurveTo(120, H - 150, 260, H - 20, 420, H); c.lineTo(0, H); c.fill();
    if (p) return;
    c.beginPath(); c.moveTo(0, 0); c.lineTo(440, 0); c.bezierCurveTo(330, 40, 420, 210, 250, 270); c.bezierCurveTo(140, 310, 60, 250, 0, 300); c.fill();
    dot(c, 190, 165, 130, '#fff'); circlePhoto(c, img, 190, 165, 118);
    const y = lines(c, nameLines, 480, 110, 54, 700, INK, 1.22);
    lines(c, titleLines, 480, y + 6, 25, 400, '#444', 1.4);
    c.fillStyle = '#888'; c.fillRect(480, top - 22, 690, 2);
  });
}

/* ডিজাইন ৩: হলুদ-কালো, বড় ছবি */
function paint3(cv, labels, img, scale) {
  const YEL = '#fbb016', INK = '#232226';
  const head = fg => (c, y, str, x, width) => { c.font = font(31, 700); c.fillStyle = fg; c.fillText(str.toUpperCase(), x, y + 42, width); c.fillStyle = YEL; c.fillRect(x, y + 56, 60, 4); };
  const side = column(55, 320, '#eee', head('#fff')), main = column(500, 670, '#222', head(INK));
  if (cv.about.trim()) { side.head(labels.about); side.text(cv.about, 19); side.gap(28); }
  const awards = filled(cv, 'award');
  if (awards.length) { side.head(labels.award); awards.forEach(r => { side.text(r.name, 21, 700, '#fff', true); side.text(r.time, 18, 400, YEL, true); side.text(r.about, 18, 400, '#ccc'); side.gap(20); }); }
  const contacts = contactsOf(cv);
  if (contacts.length) { side.head(labels.contact); contacts.forEach(v => { side.add(0, (c, y) => dot(c, 62, y + 16, 7, YEL), true); side.text(v, 19, 400, '#eee', false, 28); side.gap(14); }); }
  ['exp', 'edu'].forEach(s => {
    const rows = filled(cv, s); if (!rows.length) return;
    main.head(labels[s]);
    rows.forEach(r => {
      main.add(0, (c, y) => dot(c, 508, y + 17, 8, YEL), true);
      main.text(r.role + (r.time ? `  (${r.time})` : ''), 22, 700, INK, true, 34);
      main.text(r.org, 19, 600, '#555', true, 34); main.text(r.about, 19, 400, '#777', false, 34); main.gap(20);
    });
    main.gap(10);
  });
  const skills = skillRows(cv, 'skill');
  if (skills.length) {
    main.head(labels.skill);
    skills.forEach(r => main.add(40, (c, y) => {
      c.font = font(20, 600); c.fillStyle = '#444'; c.fillText(r.name, 500, y + 26, 330);
      const n = Math.round(percent(r.pct) / 20); for (let i = 0; i < 5; i++) dot(c, 900 + i * 36, y + 19, 10, i < n ? YEL : INK);
    }));
  }
  const nameLines = wrap(String(cv.name).toUpperCase(), font(52, 700), 660), titleLines = wrap(String(cv.title).toUpperCase(), font(27), 660);
  const top = Math.max(330, 90 + nameLines.length * 66 + titleLines.length * 38 + 60);
  return sheets(main, side, top, 560, scale, (c, p) => {
    c.fillStyle = '#fff'; c.fillRect(0, 0, W, H);
    c.fillStyle = INK; c.fillRect(0, 0, 430, H);
    if (p) return;
    c.fillStyle = YEL; c.fillRect(0, 0, 430, 520); coverPhoto(c, img, 0, 0, 430, 520);
    c.fillStyle = YEL; c.fillRect(960, 0, 280, 110); c.fillRect(640, top - 30, 390, 6);
    c.textAlign = 'center';
    const y = lines(c, nameLines, 835, 75, 52, 700, INK, 1.25);
    lines(c, titleLines, 835, y + 8, 27, 400, '#555', 1.4);
    c.textAlign = 'left';
  });
}

/* ডিজাইন ৪: কমলা ব্যানার */
function paint4(cv, labels, img, scale) {
  const ORG = '#fc9d03', INK = '#2b2a2c';
  const bar = (c, y, str, x, width) => { c.fillStyle = ORG; c.fillRect(0, y + 10, x + width, 46); c.font = font(27, 700); c.fillStyle = INK; c.textAlign = 'right'; c.fillText(str.toUpperCase(), x + width - 40, y + 43, width - 60); c.textAlign = 'left'; };
  const boxed = (c, y, str, x, width) => { c.strokeStyle = ORG; c.lineWidth = 3; c.strokeRect(x, y + 8, width, 52); c.font = font(27, 700); c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText(str.toUpperCase(), x + width / 2, y + 44, width - 20); c.textAlign = 'left'; };
  const main = column(0, 780, INK, bar), side = column(875, 320, '#eee', boxed);
  ['edu', 'exp'].forEach(s => {
    const rows = filled(cv, s); if (!rows.length) return;
    main.head(labels[s]); main.gap(14);
    rows.forEach(r => {
      const a = [...wrap(r.time, font(20), 230).map(t => [t, 400]), ...wrap(r.role, font(20, 700), 230).map(t => [t, 700])];
      const b = [...wrap(r.org, font(20, 600), 400).map(t => [t, 600]), ...wrap(r.about, font(20), 400).map(t => [t, 400])];
      main.add(Math.max(a.length, b.length, 1) * 30 + 24, (c, y) => {
        c.fillStyle = ORG; c.fillRect(60, y + 8, 22, 22);
        [[a, 105], [b, 375]].forEach(([list, x]) => list.forEach(([t, wt], i) => { c.font = font(20, wt); c.fillStyle = x > 300 ? '#555' : INK; c.fillText(t, x, y + 25 + i * 30); }));
      });
    });
    main.gap(16);
  });
  const contacts = contactsOf(cv);
  if (contacts.length) { side.head(labels.contact); side.gap(10); contacts.forEach(v => { side.add(0, (c, y) => dot(c, 884, y + 16, 8, ORG), true); side.text(v, 20, 400, '#eee', false, 34); side.gap(16); }); side.gap(14); }
  const skills = skillRows(cv, 'skill');
  if (skills.length) {
    side.head(labels.skill); side.gap(10);
    skills.forEach(r => side.add(62, (c, y) => { c.font = font(19, 600); c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText(r.name, 1035, y + 22, 320); c.textAlign = 'left'; c.strokeStyle = ORG; c.lineWidth = 2; c.strokeRect(875, y + 34, 320, 14); c.fillStyle = ORG; c.fillRect(875, y + 34, 3.2 * percent(r.pct), 14); }));
  }
  const socials = socialsOf(cv, ['ig', 'tw', 'wa']);
  if (socials.length) { side.gap(20); side.add(24, (c, y) => { c.fillStyle = '#fff'; c.fillRect(875, y, 320, 3); }, true); socials.forEach(([k, v]) => { side.text(SOCIAL[k], 17, 700, ORG, true); side.text(v, 19); side.gap(8); }); }
  const nameLines = wrap(String(cv.name).toUpperCase(), font(48, 700), 640), titleLines = wrap(String(cv.title).toUpperCase(), font(27), 640);
  const banH = Math.max(165, 40 + nameLines.length * 60 + titleLines.length * 36), top = Math.max(445, 170 + banH + 60);
  return sheets(main, side, top, top, scale, (c, p) => {
    c.fillStyle = '#fff'; c.fillRect(0, 0, W, H);
    c.fillStyle = INK; c.fillRect(830, 0, W - 830, H);
    c.fillStyle = ORG; c.fillRect(0, H - 14, 830, 14);
    if (p) return;
    c.fillRect(290, 170, W - 290, banH);
    dot(c, 270, 250, 180, INK); dot(c, 270, 250, 155, ORG); circlePhoto(c, img, 270, 250, 150);
    const y = lines(c, nameLines, 500, 170 + (banH - nameLines.length * 60 - titleLines.length * 36) / 2, 48, 700, '#fff', 1.25);
    lines(c, titleLines, 500, y, 27, 400, '#fff', 1.33);
  });
}

/* ডিজাইন ৫: সবুজ-সোনালি */
function paint5(cv, labels, img, scale) {
  const GRN = '#04594b', GOLD = '#ffc845', INK = '#0b1530';
  const gold = (c, x, w) => { const g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, '#ffd34d'); g.addColorStop(1, '#ff9f43'); return g; };
  const plain = (c, y, str, x, width) => { dot(c, x + 14, y + 34, 13, GOLD); c.font = font(29, 700); c.fillStyle = GOLD; c.fillText(str, x + 40, y + 44, width - 40); };
  const pill = (c, y, str, x, width) => { box(c, x - 40, y + 6, Math.min(width + 40, 580), 58, 29, gold(c, x - 40, 580)); c.font = font(29, 700); c.fillStyle = INK; c.fillText(str, x, y + 45, 500); };
  const side = column(75, 340, '#fff', plain), main = column(580, 610, INK, pill);
  const contacts = contactsOf(cv);
  if (contacts.length) { side.head(labels.contact); side.gap(10); contacts.forEach(v => { side.add(0, (c, y) => dot(c, 87, y + 16, 8, GOLD), true); side.text(v, 20, 400, '#fff', false, 44); side.gap(22); }); side.gap(30); }
  const skills = skillRows(cv, 'skill');
  if (skills.length) {
    side.head(labels.skill); side.gap(10);
    skills.forEach(r => { side.text(r.name, 21, 600, '#fff', true); side.add(40, (c, y) => { c.strokeStyle = '#fff'; c.lineWidth = 2; c.strokeRect(75, y + 6, 340, 12); c.fillStyle = GOLD; c.fillRect(78, y + 9, 3.34 * percent(r.pct), 6); }); });
  }
  ['edu', 'exp'].forEach(s => {
    const rows = filled(cv, s); if (!rows.length) return;
    main.head(labels[s]); main.gap(14);
    rows.forEach(r => {
      main.add(0, (c, y) => dot(c, 555, y + 18, 9, GOLD), true);
      main.text(r.role, 23, 700, INK, true); main.text(r.time, 19, 600, '#555', true);
      wrap(r.org, font(17, 700), 560).forEach(t => main.add(38, (c, y) => { c.font = font(17, 700); box(c, 580, y + 3, c.measureText(t).width + 28, 30, 15, GOLD); c.fillStyle = INK; c.fillText(t, 594, y + 24); }, true));
      main.text(r.about, 19, 400, '#555'); main.gap(26);
    });
  });
  const nameLines = wrap(cv.name, font(66, 700), 620), titleLines = wrap(cv.title, font(31), 620);
  const top = Math.max(390, 90 + nameLines.length * 78 + titleLines.length * 42 + 50);
  return sheets(main, side, top, 470, scale, (c, p) => {
    c.fillStyle = '#fff'; c.fillRect(0, 0, W, H);
    c.fillStyle = GRN; c.fillRect(0, 0, 490, H);
    box(c, W - 24, H - 200, 14, 170, 7, '#ff9f7a'); box(c, 30, 100, 14, 90, 7, GOLD);
    if (p) return;
    dot(c, 250, 250, 165, GOLD); circlePhoto(c, img, 250, 250, 152);
    const y = lines(c, nameLines, 580, 90, 66, 700, INK, 1.18);
    lines(c, titleLines, 580, y + 8, 31, 400, '#222', 1.35);
  });
}

/* ডিজাইন ৬: হীরা-আকৃতির ছবি (সবুজ / কমলা) */
function paint6(cv, labels, img, scale) {
  const ACC = cv.color === 'orange' ? '#eda61f' : '#9ac41f', DARK = '#242906';
  const head = (c, y, str, x) => { c.fillStyle = ACC; c.fillRect(x, y + 14, 290, 42); c.font = font(25, 700); c.fillStyle = DARK; c.fillText(str, x + 22, y + 44, 256); };
  const side = column(60, 350, '#fff', head), main = column(510, 670, '#222', head);
  const contacts = [cv.email, cv.web, cv.phone].filter(v => v.trim());
  if (contacts.length) { side.head(labels.contact); contacts.forEach(v => { side.add(0, (c, y) => dot(c, 68, y + 15, 8, ACC), true); side.text(v, 19, 400, '#eee', false, 28); side.gap(8); }); side.gap(16); }
  ['skill', 'lang'].forEach(s => {
    const rows = skillRows(cv, s); if (!rows.length) return;
    side.head(labels[s]);
    rows.forEach(r => side.add(40, (c, y) => { c.font = font(19, 600); c.fillStyle = '#fff'; c.fillText(r.name, 60, y + 26, 165); c.strokeStyle = ACC; c.lineWidth = 2; c.strokeRect(240, y + 12, 170, 15); c.fillStyle = ACC; c.fillRect(240, y + 12, 1.7 * percent(r.pct), 15); }));
    side.gap(18);
  });
  const refs = filled(cv, 'ref');
  if (refs.length) { side.head(labels.ref); refs.forEach(r => { side.text(r.name, 25, 700, '#fff', true); [r.address, r.email, r.phone].forEach(v => side.text(v, 18, 400, '#ddd')); side.gap(16); }); }
  if (cv.about.trim()) { main.head(labels.about); main.text(cv.about, 20, 400, '#666'); main.gap(22); }
  ['edu', 'exp'].forEach(s => {
    const rows = filled(cv, s); if (!rows.length) return;
    main.head(labels[s]);
    rows.forEach(r => { main.text(s === 'edu' ? r.org || r.role : r.role, 22, 700, '#222', true); main.text(s === 'edu' ? (r.org ? r.role : '') : r.org, 19, 600, '#444', true); main.text(r.time, 19, 400, '#444', !!r.about); main.text(r.about, 19, 400, '#777'); main.gap(20); });
  });
  const nameLines = wrap(String(cv.name).toUpperCase(), font(48, 700), 580), titleLines = wrap(cv.title, font(28), 580);
  const banH = Math.max(160, 40 + nameLines.length * 58 + titleLines.length * 38), top = Math.max(480, 160 + banH + 60);
  return sheets(main, side, top, 520, scale, (c, p) => {
    c.fillStyle = '#fff'; c.fillRect(0, 0, W, H);
    c.fillStyle = DARK; c.fillRect(0, 0, 450, H);
    if (p) return;
    poly(c, ACC, [[0, 0], [320, 0], [0, 390]]);
    const mid = 160 + banH / 2;
    poly(c, ACC, [[405, 160], [1130, 160], [1190, mid], [1130, 160 + banH], [405, 160 + banH], [465, mid]]);
    const diamond = (cx, r, fill) => { c.save(); c.translate(cx, 270); c.rotate(Math.PI / 4); box(c, -r, -r, r * 2, r * 2, 26, fill); c.restore(); };
    diamond(290, 140, ACC); diamond(225, 152, '#fff'); diamond(225, 138, '#eee');
    c.save(); c.beginPath(); c.moveTo(225, 83); c.lineTo(412, 270); c.lineTo(225, 457); c.lineTo(38, 270); c.clip(); photo(c, img, 55, 100, 340); c.restore();
    const y = lines(c, nameLines, 510, 160 + (banH - nameLines.length * 58 - titleLines.length * 38) / 2, 48, 700, '#fff', 1.2);
    lines(c, titleLines, 510, y, 28, 400, '#fff', 1.35);
  });
}

/* প্রতিটি ডিজাইন: কোন কোন ঘর ফর্মে আসবে ও কীভাবে আঁকা হবে */
const CONTACT = ['name', 'title', 'phone', 'email', 'web', 'address'];
const TPL = {
  1: { name: ['মিন্ট ঢেউ', 'Mint wave'], base: [...CONTACT, 'about', 'fb', 'tw', 'yt', 'li', 'pin'], secs: ['edu', 'exp'], paint: paint1 },
  2: { name: ['কমলা তেরছা', 'Orange diagonal'], base: ['name', 'title', 'phone', 'email', 'address', 'about'], secs: ['exp', 'edu', 'skill', 'ref'], paint: paint2 },
  3: { name: ['হলুদ বড় ছবি', 'Big photo'], base: [...CONTACT, 'about'], secs: ['exp', 'edu', 'skill', 'award'], paint: paint3 },
  4: { name: ['কমলা ব্যানার', 'Orange banner'], base: [...CONTACT, 'ig', 'tw', 'wa'], secs: ['exp', 'edu', 'skill'], paint: paint4 },
  5: { name: ['সবুজ-সোনালি', 'Green gold'], base: CONTACT, secs: ['exp', 'edu', 'skill'], paint: paint5 },
  6: { name: ['হীরা আকৃতি', 'Diamond'], base: ['name', 'title', 'phone', 'email', 'web', 'about'], secs: ['exp', 'edu', 'skill', 'lang', 'ref'], paint: paint6 },
  7: { name: ['হলুদ টাইমলাইন', 'Yellow timeline'], base: [...CONTACT, 'about'], secs: ['exp', 'edu', 'skill', 'ref'], paint: paint7 }
};
/* ফর্মের ধাপ: যে ডিজাইনে যে অংশ নেই, সেই ধাপ বাদ যায় */
const stepList = () => [['base'], ['exp', 'edu'], ['skill', 'lang', 'award', 'ref']].map(g => g.filter(s => s === 'base' || tpl().secs.includes(s))).filter(g => g.length);
const tpl = () => TPL[d.tpl] || TPL[7];
const makeLabels = () => ({ about: L('আমার সম্পর্কে','About Me'), contact: L('যোগাযোগ','Contact'), exp: L(...SEC.exp), edu: L(...SEC.edu), skill: L(...SEC.skill), ref: L(...SEC.ref), lang: L(...SEC.lang), award: L(...SEC.award), profile: L('প্রোফাইল','Profile'), social: L('সোশ্যাল মিডিয়া','Find me online') });
async function draw(cv, labels, scale = 2.5, sample = null) {
  const all = JSON.stringify(cv) + JSON.stringify(labels);
  await Promise.all([400, 600, 700].map(w => document.fonts.load(`${w} 30px "Hind Siliguri"`, all)));
  const img = sample || await new Promise((ok, no) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => ok(i); i.onerror = no; i.src = cv.photo; });
  if (cv.tpl === 1 && cv.web.trim() && !window.qrcode) await new Promise(ok => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js'; s.onload = ok; s.onerror = () => { s.remove(); ok(); }; document.head.appendChild(s); });
  return (TPL[cv.tpl] || TPL[7]).paint(cv, labels, img, scale);
}

/* ---------- ডিজাইন বাছাইয়ের প্রিভিউ (নমুনা তথ্য দিয়ে) ---------- */
function sampleData(t) {
  return { ...blank(), tpl: t, name: L('রহিম উদ্দিন','Rahim Uddin'), title: L('গ্রাফিক ডিজাইনার','Graphic Designer'), phone: L('০১৭১২-৩৪৫৬৭৮','01712-345678'), email: 'rahim@gmail.com', web: 'www.rahim.com', address: L('সদর, বরিশাল','Sadar, Barishal'), fb: 'rahim.uddin', ig: 'rahim.uddin', tw: '@rahim', li: 'in/rahim',
    lang: [{ name: L('বাংলা','Bangla'), pct: '100' }, { name: L('ইংরেজি','English'), pct: '70' }], award: [{ name: L('সেরা কর্মী','Best Employee'), time: L('২০২৪','2024'), about: L('ভালো কাজের জন্য','For great work') }],
    about: L('আমি একজন পরিশ্রমী ও দক্ষ ডিজাইনার। নতুন কিছু শিখতে এবং দলের সাথে কাজ করতে ভালোবাসি।','I am a hardworking designer who loves learning new things and working in a team.'),
    exp: [1, 2].map(() => ({ role: L('সিনিয়র ডিজাইনার','Senior Designer'), org: L('এবিসি আইটি, ঢাকা','ABC IT, Dhaka'), time: L('২০২২ - ২০২৫','2022 - 2025'), about: L('লোগো ও ওয়েব ডিজাইন করেছি','Designed logos and websites') })),
    edu: [1, 2].map(() => ({ role: L('বিএসসি ইন সিএসই','BSc in CSE'), org: L('বরিশাল বিশ্ববিদ্যালয়','University of Barishal'), time: L('২০১৮ - ২০২২','2018 - 2022') })),
    skill: ['Photoshop', 'Illustrator', 'MS Word'].map((name, i) => ({ name, pct: String(90 - i * 15) })),
    ref: [{ name: L('করিম আহমেদ','Karim Ahmed'), address: L('ঢাকা','Dhaka'), phone: L('০১৮১২-৩৪৫৬৭৮','01812-345678'), email: 'karim@gmail.com' }] };
}
function samplePhoto() {
  const cv = document.createElement('canvas'); cv.width = cv.height = 300;
  const c = cv.getContext('2d');
  c.fillStyle = '#d7dbe0'; c.fillRect(0, 0, 300, 300);
  dot(c, 150, 115, 58, '#8b929c'); dot(c, 150, 310, 115, '#8b929c');
  return cv;
}
const thumbs = {};
async function showThumbs() {
  for (const t of Object.keys(TPL)) {
    const key = t + currentLang;
    if (!thumbs[key]) thumbs[key] = (await draw(sampleData(+t), makeLabels(), .3, samplePhoto()))[0];
    const slot = $('aeCvRoot').querySelector(`[data-thumb="${t}"]`);
    if (slot) slot.replaceChildren(thumbs[key]);
  }
}

/* ---------- এখন পর্যন্ত পূরণ করা তথ্যের লাইভ প্রিভিউ (সেভ হয় না) ---------- */
/* ---------- দুই আঙুলে জুম ---------- */
function zoomable(cv) {
  const box = document.createElement('div'); box.className = 'aecv-zoom'; box.appendChild(cv);
  let s = 1, x = 0, y = 0, start = null, lastTap = 0, moved = false;
  const apply = () => {
    x = Math.min(0, Math.max(box.clientWidth * (1 - s), x));
    y = Math.min(0, Math.max(box.clientHeight * (1 - s), y));
    cv.style.transform = s > 1 ? `translate(${x}px, ${y}px) scale(${s})` : '';
    box.classList.toggle('is-zoomed', s > 1);
  };
  const point = t => { const r = box.getBoundingClientRect(); return { x: t.clientX - r.left, y: t.clientY - r.top }; };
  const read = e => {
    const a = point(e.touches[0]), b = e.touches[1] ? point(e.touches[1]) : a;
    return { n: Math.min(2, e.touches.length), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2, dist: Math.hypot(a.x - b.x, a.y - b.y) || 1 };
  };
  const begin = e => { start = e.touches.length ? { ...read(e), s, x, y } : null; };
  box.addEventListener('touchstart', e => { if (e.touches.length === 1) moved = false; else moved = true; begin(e); if (s > 1 || e.touches.length > 1) e.stopPropagation(); }, { passive: true });
  box.addEventListener('touchmove', e => {
    if (!start) return;
    const p = read(e);
    if (Math.hypot(p.mx - start.mx, p.my - start.my) > 8) moved = true;
    if (p.n < 2 && s === 1) return; // জুম না থাকলে এক আঙুলে পেজ স্ক্রল হবে
    if (e.cancelable) e.preventDefault();
    e.stopPropagation();
    if (p.n !== start.n) return begin(e);
    s = p.n === 2 ? Math.min(4, Math.max(1, start.s * p.dist / start.dist)) : start.s;
    x = p.mx - (start.mx - start.x) * s / start.s;
    y = p.my - (start.my - start.y) * s / start.s;
    apply();
  }, { passive: false });
  box.addEventListener('touchend', e => {
    begin(e);
    if (s < 1.05) { s = 1; apply(); }
    if (e.touches.length || moved) return;
    const now = Date.now();
    if (now - lastTap < 300) { // দুইবার ট্যাপ: জুম / আগের অবস্থা
      const p = point(e.changedTouches[0]);
      if (s > 1) s = 1; else { s = 2.5; x = -p.x * 1.5; y = -p.y * 1.5; }
      apply(); lastTap = 0;
    } else lastTap = now;
  }, { passive: true });
  box.addEventListener('touchcancel', () => { start = null; }, { passive: true });
  return box;
}
/* সিভিতে দেওয়া নামেই ফাইল ডাউনলোড হবে */
const cvFileName = () => String(d?.name || '').replace(/[\\/:*?"<>|\x00-\x1f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80) || 'CV';
async function showPreview() {
  const slot = $('aeCvLive'); // পুরোনো রেন্ডার হলে এই slot আর পেজে থাকবে না
  const sheetsList = await draw(d, makeLabels(), 2.5, d.photo ? null : samplePhoto());
  if (!slot.isConnected) return;
  sheetsList.forEach(c => { c.style.cssText = 'display:block;width:100%;height:auto;margin-bottom:12px;border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.35)'; });
  slot.className = '';
  slot.replaceChildren(...sheetsList.map(zoomable));
  pages = sheetsList;
  const row = $('aeCvDlRow'); if (row) row.classList.remove('hidden');
}

/* ---------- জেনারেট → প্রসেসিং → ভিডিও → প্রিভিউ ---------- */
const overlay = () => $('aeCvOverlay');
const show = part => ['aeCvProg', 'aeCvVideoBox', 'aeCvResult'].forEach(x => $(x).classList.toggle('hidden', x !== part));
const closeOverlay = () => { const v = $('aeCvVideo'); v.pause(); overlay().classList.add('hidden'); };
const quotaKey = () => `ae-cv-gen-${currentUser.uid}`;
async function generate() {
  if (busy) return;
  const used = JSON.parse(lsGet(quotaKey(), '[]')).filter(t0 => new Date(t0).toDateString() === new Date().toDateString()); // প্রতিদিন রাত ১২টায় নতুন হিসাব
  if (used.length >= 20) return toast(L('দিনে সর্বোচ্চ ২০টি সিভি তৈরি করা যায়','Limit: 20 CVs per day'), true);
  busy = true;
  overlay().classList.remove('hidden'); show('aeCvProg');
  $('aeCvProgText').textContent = L('আপনার সিভি তৈরি হচ্ছে...','Creating your CV...');
  const labels = makeLabels();
  const work = (async () => {
    const cvs = await draw(d, labels);
    const ref = id ? doc(col(), id) : doc(col());
    await setDoc(ref, { ...d, updatedAt: serverTimestamp() });
    id = ref.id;
    return cvs;
  })();
  work.catch(() => {});
  const start = Date.now();
  const alive = await new Promise(done => {
    const timer = setInterval(() => {
      if (overlay().classList.contains('hidden')) { clearInterval(timer); return done(false); }
      const p = Math.min(100, Math.floor((Date.now() - start) / 300));
      $('aeCvBar').style.width = p + '%'; $('aeCvPct').textContent = p + '%';
      if (p === 100) { clearInterval(timer); done(true); }
    }, 200);
  });
  try {
    if (!alive) return;
    pages = await work;
    lsSet(quotaKey(), JSON.stringify([...used, Date.now()]));
    $('aeCvPreview').replaceChildren(...pages.map(zoomable));
    playVideo();
  } catch (e) {
    console.warn(e); closeOverlay(); toast(L('সিভি তৈরি বা সেভ করা যায়নি, আবার চেষ্টা করুন','Could not create or save the CV'), true);
  } finally { busy = false; }
}
function result() {
  $('aeCvVideo').pause(); show('aeCvResult');
  $('aeCvPdf').textContent = L('PDF ডাউনলোড করুন','Download PDF');
  $('aeCvJpg').textContent = L('JPEG ডাউনলোড করুন','Download JPEG');
  $('aeCvClose').textContent = L('বন্ধ করুন','Close');
}
function playVideo() {
  const v = $('aeCvVideo'), play = $('aeCvPlay');
  show('aeCvVideoBox'); play.classList.add('hidden');
  play.innerHTML = `${ICO.play} ${L('ভিডিও চালু করুন','Play video')}`; $('aeCvSkip').textContent = L('স্কিপ করুন','Skip');
  v.onended = result; v.onerror = result;
  v.src = 'videos/cv-video.mp4';
  v.play().catch(e => { if (e.name === 'NotAllowedError') play.classList.remove('hidden'); else result(); });
}
function save(href, name) { const a = document.createElement('a'); a.href = href; a.download = name; document.body.appendChild(a); a.click(); a.remove(); }
function downloadJpg() {
  pages.forEach((cv, i) => setTimeout(() => cv.toBlob(blob => { const u = URL.createObjectURL(blob); save(u, `${cvFileName()}${pages.length > 1 ? '-' + (i + 1) : ''}.jpg`); setTimeout(() => URL.revokeObjectURL(u), 30000); }, 'image/jpeg', 1), i * 700));
}
async function downloadPdf() {
  try {
    if (!window.jspdf) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/jspdf@4.2.1/dist/jspdf.umd.min.js'; s.onload = ok; s.onerror = () => { s.remove(); no(); }; document.head.appendChild(s); });
    const pdf = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4' });
    pages.forEach((cv, i) => { if (i) pdf.addPage(); pdf.addImage(cv.toDataURL('image/jpeg', 0.98), 'JPEG', 0, 0, 210, 297); });
    pdf.save(`${cvFileName()}.pdf`);
  } catch (e) { console.warn(e); toast(L('PDF তৈরি করা যায়নি','Could not create PDF'), true); }
}

/* ---------- ইভেন্ট ---------- */
$('aeCvRoot')?.addEventListener('input', e => {
  const { k, s, i } = e.target.dataset; if (!k) return;
  if (s) d[s][i][k] = e.target.value; else d[k] = e.target.value;
});
$('aeCvRoot')?.addEventListener('change', async e => {
  if (e.target.id !== 'aeCvFile' || !e.target.files[0]) return;
  const file = e.target.files[0], target = d;
  uploading = true; render();
  try { target.photo = await uploadToCloudinary(file); }
  catch (err) { toast(L('ছবি আপলোড ব্যর্থ','Photo upload failed'), true); }
  uploading = false; if (mode === 'form') render();
});
$('aeCvRoot')?.addEventListener('click', async e => {
  const btn = e.target.closest('[data-act]'); if (!btn) return;
  const { act, s, i } = btn.dataset;
  if (act === 'new') { d = blank(); id = null; step = 0; mode = 'pick'; }
  else if (act === 'change') mode = 'pick';
  else if (act === 'pick') { d.tpl = +btn.dataset.t; mode = 'form'; }
  else if (act === 'color') d.color = btn.dataset.c;
  else if (act === 'back') { if (d.photo || d.name) mode = 'form'; else { mode = 'list'; return load(); } }
  else if (act === 'edit' || act === 'view') { const { updatedAt, ...data } = list[i].data; d = { ...blank(), ...JSON.parse(JSON.stringify(data)) }; id = list[i].id; step = 0; fromList = act === 'view'; mode = fromList ? 'preview' : 'form'; }
  else if (act === 'del') {
    const item = list[i];
    if (!item || !await confirmDelete()) return;
    try { await deleteDoc(doc(col(), item.id)); list = list.filter(c => c.id !== item.id); } catch (err) { toast(L('মোছা যায়নি','Delete failed'), true); }
  }
  else if (act === 'list') { mode = 'list'; return load(); }
  else if (act === 'preview') { fromList = false; mode = 'preview'; }
  else if (act === 'form') mode = 'form';
  else if (act === 'add') { if (d[s].length >= 8) return; d[s].push({}); }
  else if (act === 'rm') d[s].splice(i, 1);
  else if (act === 'prev') step--;
  else if (act === 'dlpdf') return downloadPdf();
  else if (act === 'dljpg') return downloadJpg();
  else {
    if (uploading || !d.photo) return toast(L('আগে ছবি আপলোড করুন','Upload a photo first'), true);
    if (!d.name.trim()) return toast(L('আপনার নাম লিখুন','Enter your name'), true);
    if (act === 'gen') return generate();
    step++;
  }
  render();
  if (['next', 'prev', 'new', 'change', 'pick', 'preview', 'view', 'form'].includes(act)) window.scrollTo(0, 0);
});
$('aeCvRoot')?.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.aecv-item')) { e.preventDefault(); e.target.click(); }
});
$('aeCvSkip')?.addEventListener('click', result);
$('aeCvPlay')?.addEventListener('click', () => { $('aeCvPlay').classList.add('hidden'); $('aeCvVideo').play().catch(result); });
$('aeCvPdf')?.addEventListener('click', downloadPdf);
$('aeCvJpg')?.addEventListener('click', downloadJpg);
$('aeCvClose')?.addEventListener('click', () => { closeOverlay(); mode = 'list'; load(); });

const prevSwitch = window.switchTab;
window.switchTab = (tab, ...rest) => { const r = prevSwitch(tab, ...rest); if (tab === 'cv' && currentTab === 'cv') load(); return r; };
if (auth) onAuthStateChanged(auth, user => { d = blank(); id = null; list = []; pages = []; mode = 'list'; if (user && currentTab === 'cv') load(); });
new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
render();
})();