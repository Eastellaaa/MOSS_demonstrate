/* MOSS i18n · 中英切换（无需构建）
   用法：在页面底部引入 i18n.js（外部文件，勿内联）
   切换：MOSS_I18N.setLang('en' | 'zh')
   说明：以“中文原文 → 英文”词典原地替换文本节点，切回时还原原始中文。 */
(function () {
  'use strict';

  var DICT = {
    /* ===== 角色 / 说话人 ===== */
    '旁白': 'Narrator',
    '马库斯': 'Marcus',
    '主控': 'You',
    '内心': 'Inner voice',
    '患者A': 'Patient A',
    '患者B': 'Patient B',
    '顾客': 'Customer',
    '客人': 'Client',
    '搬运人员': 'Mover',
    '负责人': 'Organizer',

    /* ===== 首页 / 通用 UI ===== */
    'MOSS · 后台通行系统': 'MOSS · Backstage OS',
    '世上没有标准，只有合适。': 'No standard fits everyone. Only what fits you.',
    '开始游戏': 'Start',
    '模拟记录': 'Records',
    '3D 虚拟试衣间': '3D Fitting Room',
    '开始之前': 'Before we start',
    '写下你的名字，故事从这里开始。': 'Write your name. The story starts here.',
    '最多 12 个字': 'Up to 12 characters',
    '确认，走进故事 →': 'Confirm and step in →',
    '请输入你的名字': 'Please enter your name',
    '要返回首页吗？': 'Back to the title screen?',
    '本章进度会保留，可以从「模拟记录」继续。': 'Your progress is kept — you can resume from Records.',
    '再待一会儿': 'Stay a bit longer',
    '返回首页': 'Back to title',
    '← 返回首页': '← Back to title',
    '本 章 回 顾': 'CHAPTER REVIEW',
    '历史回顾': 'History',
    '跳过本章 → 笔记': 'Skip chapter → Notes',
    '看完了，继续 →': 'Done, continue →',
    '看完了，进入下一章 →': 'Done, next chapter →',
    '看完了，开始换装委托 →': 'Done, start the styling request →',
    '马库斯的档案': "Marcus's archive",
    '对话中获得的认识，会记录在这里。': 'What you learn in conversation gets recorded here.',
    '马库斯档案': "Marcus's Archive",
    '我的档案': 'My profile',
    '主控信息会显示在剧情里。': 'Your info shows up in the dialogue.',
    '主控姓名': 'Your name',
    '保存': 'Save',
    '已保存': 'Saved',
    '退出': 'Quit',
    '关闭': 'Close',
    '保存图片': 'Save image',
    '游戏进度与历史。': 'Progress and history.',
    '在新窗口打开完整的 3D 试衣间。': 'Open the full 3D fitting room in a new window.',
    '打开 3D 试衣间 →': 'Open 3D fitting room →',
    '设置': 'Settings',
    '语言': 'Language',
    '中文': '中文',
    '英文': 'English',
    '背景音量': 'Music volume',

    /* ===== 四章标题 ===== */
    '第一章 · 牙科诊所——看起来不好接近？': 'Chapter 1 · Dental Clinic — "Looks hard to approach?"',
    '第二章 · 艺术市集——医生就该有医生的样子？': 'Chapter 2 · Art Market — "A doctor should look like a doctor?"',
    '第三章 · 纹身工作室——他真的需要别人照顾吗？': 'Chapter 3 · Tattoo Studio — "Does he really need looking after?"',
    '第四章 · 一份服装委托——你想穿成什么样？': 'Chapter 4 · A Styling Request — "How do you want to dress?"',
    '第一章 · 牙科诊所': 'Chapter 1 · Dental Clinic',
    '第二章 · 艺术市集': 'Chapter 2 · Art Market',
    '第三章 · 纹身工作室': 'Chapter 3 · Tattoo Studio',
    '第四章 · 一份服装委托': 'Chapter 4 · A Styling Request',

    /* ===== 第一章 ===== */
    '智齿发炎，疼了好几天，你终于来挂号。\n诊室里器械碰撞的声音很轻，你还是紧张地盯着天花板。':
      'A wisdom tooth has been aching for days, so you finally booked an appointment.\nThe instruments clink softly. You stare at the ceiling anyway.',
    '智齿发炎，疼了好几天，你终于来挂号。': 'A wisdom tooth has been aching for days, so you finally booked an appointment.',
    '诊室里器械碰撞的声音很轻，你还是紧张地盯着天花板。': 'The instruments clink softly. You stare at the ceiling anyway.',
    '你好，今天是右边下面这颗智齿不舒服，对吗？': "Hi. It's the lower right wisdom tooth bothering you today, right?",
    '嗯，已经疼好几天了。': "Yeah. It's been aching for days.",
    '先别紧张，我看看情况。等会儿如果觉得不舒服，就举一下左手，我会停下来。':
      "Don't be nervous. Let me take a look. If anything feels uncomfortable, raise your left hand and I'll stop.",
    '真的会停吗？': 'You really would stop?',
    '当然，不然你举手是为了跟我打招呼吗？': 'Of course. Otherwise, would a raised hand just be you saying hi?',
    '你忍不住笑了。': 'You can\'t help laughing.',
    '治疗结束后，他起身整理器械，走到柜子旁拿病历。你注意到他的义肢。':
      'After the treatment he stands, tidies the instruments and walks to the cabinet for your chart. You notice his prosthetic leg.',
    '医生，你的腿……': 'Doctor, your leg…',
    '哦，义肢。没事，已经习惯了。': 'Oh, the prosthetic. It\'s fine — I\'m used to it.',
    '平时工作会不会不方便？': 'Does it get in the way at work?',
    '有时候会有点麻烦，不过工作还是照常做。倒是你，今天表现不错，没哭啊。':
      "Sometimes it's a bit of trouble, but the work goes on. Anyway — you did well today. Didn't cry.",
    '我才没有要哭！': "I wasn't going to cry!",
    '好好好，没哭没哭。': 'Okay, okay. No crying.',
    '你离开诊室时，听见候诊区两位患者在低声说话。':
      'As you leave, two patients in the waiting area are talking quietly.',
    '刚刚那个医生是黑人吧？个子好高，看起来还有点凶。':
      'That doctor was Black, right? So tall. Looked a little intimidating, too.',
    '我刚开始也吓了一跳，不过看诊好像还挺细心的。':
      'He startled me at first too, but he was actually pretty careful.',
    '是吗？我还以为他是那种不太好接近的人。':
      'Really? I assumed he\'d be the hard-to-approach type.',
    '马库斯刚好从诊室出来，听见了最后一句。他没有明显不悦，只是笑着问。':
      'Marcus steps out just then and catches the last line. He doesn\'t look upset — he just smiles and asks.',
    '需要帮忙预约下一次复查吗？': 'Would you like me to book your follow-up?',
    '啊，不用了，谢谢医生。': 'Ah, no need. Thank you, doctor.',
    '原来别人也会因为他的外表，对他产生这样的印象吗？\n可是刚才给我看牙的时候，他明明那么温柔。':
      'So other people read him that way from his looks too?\nBut he was so gentle when he treated me.',
    '原来别人也会因为他的外表，对他产生这样的印象吗？': 'So other people read him that way from his looks too?',
    '可是刚才给我看牙的时候，他明明那么温柔。': 'But he was so gentle when he treated me.',

    /* ===== 第二章 ===== */
    '周末，你在艺术市集闲逛，被一个摊位上的手绘图案吸引。摊主正低头整理作品，越看越眼熟。':
      'On the weekend you wander an art market and stop at a stall of hand-drawn designs. The vendor is tidying up, head down — and looks more familiar the longer you look.',
    '……医生？': '…Doctor?',
    '噢！是你啊。智齿最近怎么样？': 'Oh! It\'s you. How\'s the wisdom tooth?',
    '已经好了！没想到会在这里遇到你。': "All better! Didn't expect to run into you here.",
    '哈哈，今天不用叫我医生，叫我名字就行。': "Ha — no need for 'doctor' today. Just my name.",
    '这些都是你画的吗？好特别。': 'Did you draw all of these? They\'re unusual.',
    '嗯，有些是纹身设计，有些是平时随手画的。': 'Some are tattoo designs, some are just doodles.',
    '等等，你还是纹身师？': 'Wait — you\'re also a tattoo artist?',
    '对啊，怎么，很意外吗？': 'Yeah. Why, surprising?',
    '有一点！我还以为你平时只在诊所工作。': "A little! I thought you only worked at the clinic.",
    '那我可太无聊了。': 'That would be far too boring.',
    '这时，一位来逛市集的顾客拿起他的作品册。': 'A customer browsing the market picks up his portfolio.',
    '这些图案挺酷的。你是专业纹身师？': 'These are cool. You a professional tattoo artist?',
    '对，自己有个小工作室。': 'Yes. I have a small studio.',
    '那你平时应该挺叛逆的吧？感觉纹身师都挺有个性的。':
      'You must be pretty rebellious, then? Tattoo artists all seem like characters.',
    '哈哈，可能吧。不过我也得按时上班，明天还得去医院呢。':
      "Ha, maybe. But I also clock in on time — I'm at the hospital tomorrow.",
    '啊？你还有正经工作？': "Huh? You have a real job too?",
    '等一下，纹身师就不算正经工作了吗？': "Hold on — tattoo artist isn't a real job?",
    '顾客有点尴尬地笑了笑。': 'The customer laughs, a little embarrassed.',
    '不是不是，我就是没想到你还是医生。': 'No, no — I just didn\'t expect you to be a doctor as well.',
    '牙医。放心，我不会拿纹身针给你拔牙的。': 'A dentist. Don\'t worry, I won\'t pull teeth with a tattoo needle.',
    '你笑出声。这时你注意到他的唇钉。': 'You laugh out loud — and then notice his lip ring.',
    '哥，你的唇钉是……': 'Hey — your lip ring is…',
    '他几乎是条件反射地抬手捂住嘴。': 'He covers his mouth almost reflexively.',
    '假的！假的！': "It's fake! Fake!",
    '我还没问完呢！': 'I hadn\'t finished asking!',
    '你那个表情已经问完了。': 'That face of yours finished the question.',
    '之前我只知道他是一位牙医，却没想到他还经营着自己的纹身工作室。\n好像很多时候，我们都会习惯性地把一个人放进某种固定的身份里。':
      'I only knew him as a dentist — not that he runs his own tattoo studio.\nWe do that a lot: filing a person under one fixed identity.',

    /* ===== 第三章 ===== */
    '后来你偶尔会来工作室找他聊天。这天刚进门，就看见他正和一位客人讨论设计稿。':
      'You drop by the studio now and then to chat. Today you walk in to find him discussing a design with a client.',
    '我还是觉得这个位置不太好，能不能再调整一下？': "I still don't like where this sits. Could we adjust it?",
    '可以。你是觉得视觉上太挤，还是担心以后活动时不方便？':
      "Sure. Is it too crowded visually, or are you worried it'll be awkward when you move?",
    '主要是太挤了。': 'Mostly too crowded.',
    '那我们把线条稍微放开一点，你看看。': 'Then let\'s open the lines up a bit. Have a look.',
    '他低头认真修改，反复确认细节。等客人离开，他才注意到你。':
      'He works through the revision, checking every detail. Only when the client leaves does he notice you.',
    '来啦？今天怎么有空？': 'You came! What brings you here today?',
    '路过，进来看看。刚才那个客人要求还挺多的。': 'Passing by. That client had a lot of requests.',
    '哈哈，纹身嘛，毕竟要留在身上的，当然得让人满意。':
      "Ha — it's a tattoo. It stays on the body. Of course it has to be right.",
    '门外，一位搬运人员正要把一箱物料搬进来。': 'At the door, a mover is about to carry in a box of supplies.',
    '哎，你不用过来搬了吧？你这个情况还是坐着指挥就行，别弄伤自己。':
      "Hey, you don't need to carry that. In your condition just sit and direct — don't hurt yourself.",
    '没事，我可以自己来。': "It's fine. I can do it.",
    '还是小心点吧。你们这种情况，做事最好还是让别人帮忙。':
      'Better be careful. With your situation, it\'s best to let others help.',
    '谢谢提醒，不过我知道自己的情况。需要帮忙的时候我会说的。':
      "Thanks, but I know my own limits. I'll ask when I need help.",
    '他笑着接过一小箱物料，转身放到工作台旁。': 'He takes a small box with a smile and sets it by the workbench.',
    '整理物料时，他从柜子里拿出一件旧外套。': 'Sorting supplies, he pulls an old jacket out of the cabinet.',
    '这件衣服还留着啊？': 'You kept this one?',
    '嗯，我哥以前帮我买的。': 'Yeah. My brother bought it for me.',
    '他眼光不错嘛。': 'He has good taste.',
    '那当然。当时我刚开始适应义肢，他非拉着我去买衣服，逛了好几家店才买到这件。':
      'Of course. I was just getting used to the prosthetic and he dragged me shopping — took several stores to find this one.',
    '你们关系很好啊。': 'You two are close.',
    '是啊。不过……可惜他现在离开了。': "We are. But… it's a shame he's gone now.",
    '啊……对不起。': 'Oh… I\'m sorry.',
    '嗯？怎么了？': 'Hm? What for?',
    '我还以为他已经……': 'I thought he had…',
    '他愣了一秒，随后笑出了声。': 'He freezes for a second, then bursts out laughing.',
    '哈哈哈哈！你想哪儿去了？他好着呢——前年结的婚，有了自己的小家庭，搬出去住了，现在忙着陪老婆孩子。':
      "Hahaha! Where did your mind go? He's fine — got married the year before last, has his own little family, moved out. Busy with his wife and kid now.",
    '放心吧，下次见面我还得让他帮我参谋穿搭呢。':
      "Relax — next time I see him I'm still making him help me pick outfits.",
    '以前天天嫌他管得多，现在没人催我穿秋裤了，反而还有点不习惯。':
      'I used to complain he nagged too much. Now nobody tells me to wear long johns, and I kind of miss it.',
    '他似乎早就习惯了别人主动替他判断什么能做、什么不能做。\n可接受别人的好意，和被别人安排生活，是两回事。':
      'He seems long used to people deciding what he can and cannot do.\nAccepting kindness and having your life arranged for you are two different things.',

    /* ===== 第四章 ===== */
    '一段时间后，他要参加一场纹身艺术交流活动，需要展示作品，也会和其他纹身师交流。\n这次他想认真准备一套完整的造型。':
      'Some time later he\'s invited to a tattoo arts event — showing work, talking with other artists.\nThis time he wants to prepare a proper full look.',
    '你来到工作室时，他正在和活动负责人通电话。': 'You arrive at the studio while he\'s on the phone with the organizer.',
    '马库斯，这次活动会有媒体拍摄，服装最好稍微正式一些。':
      'Marcus, there will be press at this event — the outfit should be a bit more formal.',
    '正式一点没问题，不过我还是想保留自己的风格。':
      "Formal is fine, but I'd like to keep my own style.",
    '你平时那些印花和饰品可能有点太抢眼了。还有，你的义肢……如果可以的话，建议穿长裤遮一下，整体看起来会更统一。':
      'Your prints and accessories might be a bit loud. And your prosthetic… if possible, long trousers to cover it would look more put-together.',
    '为什么要遮起来？': 'Why should I cover it?',
    '没有别的意思，只是觉得正式活动还是整洁、低调一点比较好。':
      "No offense meant — I just think a formal event calls for something neat and understated.",
    '我明白你的意思。不过我不觉得它影响整体造型。':
      "I see your point. But I don't think it hurts the look.",
    '好吧，那你自己考虑一下。': "All right. Think it over yourself.",
    '电话挂断。': 'The call ends.',
    '他是不是对你的穿着要求挺多的？': 'Does he make a lot of demands about how you dress?',
    '也不算吧。不过好像很多人都觉得，参加正式活动就得穿成某种样子。':
      "Not really. But a lot of people seem to think formal means dressing one particular way.",
    '那你自己想穿什么？': 'So what do you want to wear?',
    '我想要有点个性，但也不能只是把自己喜欢的图案印在衣服上。我希望图案能和衣服的结构结合起来。':
      "Something with character — but not just printing my favorite patterns onto a shirt. I want the pattern to work with the garment's structure.",
    '他翻出几张自己的图案稿。': 'He pulls out a few of his design sheets.',
    '比如这里，可以做成拼接或者刺绣。还有裤腿，我希望穿脱方便，活动起来也不要磨到。':
      'Here, for instance — patchwork or embroidery. And the trouser legs: easy to put on, and nothing rubbing when I move.',
    '那我们可以从你喜欢的设计出发，再考虑版型和结构。':
      "Then let's start from the designs you like, and work out the cut and structure.",
    '对了，你之前不是说在做一个关于不同身体条件穿衣体验的项目吗？':
      'By the way — weren\'t you working on a project about how different bodies experience clothing?',
    '嗯。': 'Mm.',
    '那正好。我平时买衣服也会考虑义肢穿戴的问题，但我不想因为这个，就只能穿某几种固定版型。':
      "Perfect timing. I think about my prosthetic when I shop, but I don't want that to lock me into a few fixed cuts.",
    '衣服应该适应穿衣的人，而不是让人去迁就衣服。':
      'Clothes should adapt to the person — not the other way round.',
    '这句话我喜欢。': 'I like that line.',
    '那你可得好好配合我。': 'Then you\'d better work with me properly.',
    '没问题。不过我审美要求很高。': "No problem. But I'm picky.",
    '看出来了，唇钉都要假的。': "I noticed — even the lip ring is fake.",
    '……你怎么还记着这个！': '…You still remember that!',
    '我以前总觉得，只要考虑到他的身体条件，就能为他设计出合适的衣服。\n现在我发现，真正重要的不只是方便穿脱——他也有喜欢的颜色、图案和风格，不需要为了身体条件放弃自己喜欢的样子。':
      'I used to think that as long as I accounted for his body, I could design the right clothes.\nNow I see it isn\'t only about ease of wearing — he has colors, patterns and styles he loves, and he shouldn\'t have to give them up for his body.',

    /* ===== 笔记 / 标签 ===== */
    '别人贴的标签': 'Labels others stuck on',
    '我认识到的他': 'What I came to see',
    '本幕新增': 'New this chapter:',
    '条认识，已写入档案。': 'notes written to the archive.',
    '真实感受': 'Genuine impression',
    '重新认识': 'Re-learned',
    '深入了解': 'Learned deeper',
    '委托需求': 'Request',
    '个人经历': 'Life',
    '真实感受 ': 'Genuine impression ',
    '温柔': 'Gentle',
    '诊疗过程一直注意我的感受': 'He kept checking how I felt during treatment',
    '有耐心': 'Patient',
    '把每一步都解释清楚，不舒服就停下来': 'Explains every step, stops when you\'re uncomfortable',
    '纹身师': 'Tattoo artist',
    '原来他还有另一份工作': 'Turns out he has a second job',
    '喜欢艺术': 'Loves art',
    '摊位上全是他自己画的图': 'Every design on the stall is his own',
    '有自己的审美': 'Has his own eye',
    '图案讲究结构，不只是随手涂': 'The patterns are structured, not just scribbles',
    '认真负责': 'Careful and responsible',
    '为了一个位置反复改稿': 'Redrafted again and again over one placement',
    '珍惜亲情': 'Treasures family',
    '那件旧外套他一直留着': 'He still keeps that old jacket',
    '重视穿着便利': 'Values ease of wearing',
    '裤腿要方便穿脱，活动不磨': 'Trouser legs that slip on and don\'t rub',
    '希望表达自我': 'Wants to express himself',
    '不想因为身体条件放弃喜欢的样子': "Won't give up his look because of his body",
    '喜欢个性化设计': 'Likes personal design',
    '图案要和衣服的结构结合': 'The pattern should work with the garment',
    '有明确的穿衣喜好': 'Knows what he likes to wear',
    '幽默风趣': 'Witty',
    '幽默': 'Witty',
    '穿着有个性': 'Dresses with character',
    '喜欢饰品': 'Loves accessories',
    '喜欢绘画': 'Likes drawing',
    '有自己的艺术风格': 'Has his own style',
    '热爱艺术': 'Loves art',
    '热爱自己的工作': 'Loves his work',
    '重视他人的故事': 'Values other people\'s stories',
    '重视回忆': 'Values memories',
    '有自己的生活动力': 'Has his own drive',
    '专业可靠': 'Professional and reliable',
    '身体经历不易': 'A body that\'s been through a lot',
    '哥哥曾给予重要支持': 'His brother gave him crucial support',
    '不愿被单一版型限制': "Won't be limited to one cut",
    '沉稳': 'Steady',
    '温暖': 'Warm',
    '活力': 'Vitality',
    '细致': 'Meticulous',

    /* ===== 七条标签 + 划掉时的说明 ===== */
    '看起来不好接近': 'Looks hard to approach',
    '纹身师应该叛逆': 'Tattoo artists should be rebellious',
    '不像传统医生': "Doesn't look like a traditional doctor",
    '身体不方便': 'Must be physically inconvenienced',
    '需要别人照顾': 'Needs others to look after him',
    '正式场合应该低调': 'Should keep a low profile at formal events',
    '义肢应该遮起来': 'The prosthetic should be covered',
    '松垮的素色，一点也不凶。': 'Loose and plain — not the least bit fierce.',
    '工装配素色，看着像个普通手艺人。': 'Workwear in plain tones — looks like any craftsman.',
    '干净合身，就是标准医生的样子。': 'Clean and well-fitted — exactly what a doctor looks like.',
    '宽松配运动鞋，走路和上下楼都利落。': 'Loose with sneakers — steady on stairs and steps.',
    '无袖宽松，自己就能穿好。': 'Sleeveless and roomy — he can put it on himself.',
    '外面加一件、颜色素净，正式场合也稳。': 'A plain layer on top — steady enough for a formal room.',
    '无袖利落，腿和义肢都不用藏。': 'Sleeveless and clean — no need to hide the leg.',
    '被穿反': 'worn inside out',

    /* ===== 换装页 ===== */
    '为他设计一套造型': 'Style a look for him',
    '结合档案里的认识，为他挑选衣服。完成后按条件划掉已满足的标签。':
      'Use what you learned in the archive to dress him. Finished outfits cross out the labels they disprove.',
    '完成搭配，查看结果 →': 'Finish the look →',
    '换装': 'Styling',
    '全部': 'All',
    '上衣': 'Tops',
    '下装': 'Bottoms',
    '鞋子': 'Shoes',
    '帽子': 'Hats',
    '项链': 'Necklaces',
    '背景': 'Scenes',
    '就这身': 'This one',
    '已穿戴': 'Wearing',
    '还没挑 — 先来一件': 'Nothing picked yet',
    '撤销': 'Undo',
    '重做': 'Redo',

    /* ===== 结算 / 奖状 ===== */
    '委托完成': 'Request complete',
    '委托完成 · 档案核对': 'Request complete · Archive check',
    '对照档案，看看这身衣服替他划掉了哪些刻板标签。':
      'Against the archive — see which stereotypes this outfit crossed out.',
    '划线 = 这身衣服已经让这条标签不成立；没划的仍贴在他身上。':
      'Struck through = this outfit disproves the label. The rest still stick to him.',
    '脱标签进度': 'Labels removed',
    '这一身让他身上': 'This look retired',
    '/ 7 条刻板标签不再成立': '/ 7 labels',
    '查看结算 →': 'See the result →',
    '返回档案查看 →': 'Back to the archive →',
    '返回调整造型': 'Back to styling',
    '再玩一次': 'Play again',
    '这一身其实有几条可以撕——回档案，把标红的那些拖掉，进度才算数。':
      'Some of these can be torn off — go back to the archive and drag the red ones out. Only then does it count.',
    '“这身……好像还什么都没说。”他笑了笑。': '"This one… doesn\'t say much yet." He smiles.',
    '“先这样，”他把外套拉好，“剩下的下次再拆。”': '"This will do for now," he says, settling the jacket. "The rest comes off next time."',
    '“还行吧，”他对着镜子侧了侧身，“至少今天他们猜错了一半。”':
      '"Not bad," he says, turning to the mirror. "At least today they got half of it wrong."',
    '他把那一身穿上，说：“这样就没人能替我写简历了。”':
      'He puts it on and says: "Now nobody gets to write my résumé for me."',
    'MOSS-奖状': 'MOSS Certificate',
    '恭喜你走完全程——': 'You made it all the way —',
    '衣服穿在自己身上，标签留在了地上。': 'The clothes are on his body. The labels are on the floor.',

    /* ===== 其它 UI ===== */
    '点击继续 ▾': 'Tap to continue ▾',
    '本 章 回 顾': 'CHAPTER REVIEW',
    '还没有记录': 'No records yet',
    '本章还没有对话': 'No dialogue in this chapter yet',
    '未设置': 'Not set',
    '未开始': 'Not started',
    '当前进度：': 'Progress: ',
    '已收集认识：': 'Notes collected: ',
    '最近评分：': 'Last score: ',
    '条': '',
    '分': '',
    '第': 'Act ',
    '幕 / 共 5 幕': ' / 5',
    '复古': 'Retro',
    '图案': 'Pattern',
    '个性': 'Character',
    '印花': 'Print',
    '拼接': 'Patchwork',
    '便捷': 'Easy',
    '艺术': 'Art',
    '亮色': 'Bright',
    '层次': 'Layered',
    '设计': 'Design',
    '开合': 'Fastening',
    '宽松': 'Loose',
    '舒适': 'Comfortable',
    '简洁': 'Clean',
    '利落': 'Crisp',
    '有趣': 'Playful',
    '夸张': 'Bold',
    '配饰': 'Accessories',
    '怀旧': 'Nostalgic',
    '刺绣': 'Embroidery',
    '改造': 'Reworked',
    '直筒': 'Straight',
    '廓形': 'Structured',
    '大码': 'Plus',
    '柔和': 'Soft',
    '浅色': 'Light',
    '素雅': 'Understated',
    '简约': 'Minimal',
    '义肢': 'Prosthetic',
    '暗色': 'Dark',
    '皮革': 'Leather',
    '金属': 'Metal',
    '手绘': 'Hand-drawn',
    '牙医兼纹身师': 'Dentist & tattoo artist',
    '牙医 · 纹身师': 'Dentist · Tattoo artist'
  };

  var KEYS = Object.keys(DICT).filter(function (k) { return DICT[k] && DICT[k] !== k; })
    .sort(function (a, b) { return b.length - a.length; });

  var originals = new Map();
  var lang = 'zh';
  var observer = null;
  var scheduled = false;

  function shouldSkip(node) {
    var p = node.parentNode;
    if (!p) return true;
    var tag = (p.nodeName || '').toLowerCase();
    if (tag === 'script' || tag === 'style' || tag === 'noscript') return true;
    return false;
  }

  function translateText(txt) {
    var out = txt.trim();
    if (!out) return txt;
    for (var i = 0; i < KEYS.length; i++) {
      var k = KEYS[i];
      if (out.indexOf(k) !== -1) out = out.split(k).join(DICT[k]);
    }
    // 英文排版：换行压成空格，句号后补空格，折叠多余空格
    out = out.replace(/\s*\n\s*/g, ' ').replace(/\.(?=[A-Z])/g, '. ').replace(/ {2,}/g, ' ');
    return out;
  }

  function walk(root) {
    var nodes = [];
    var it = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = it.nextNode())) {
      if (shouldSkip(n)) continue;
      if (/[\u4e00-\u9fff]/.test(n.nodeValue)) nodes.push(n);
    }
    return nodes;
  }

  function apply(root) {
    root = root || document.body;
    if (!root) return;
    walk(root).forEach(function (node) {
      if (!originals.has(node)) originals.set(node, node.nodeValue);
      var zh = originals.get(node);
      node.nodeValue = lang === 'en' ? translateText(zh) : zh;
    });
    // placeholder / title
    var els = root.querySelectorAll ? root.querySelectorAll('[placeholder],[data-i18n-title]') : [];
    Array.prototype.forEach.call(els, function (el) {
      if (el.hasAttribute('placeholder')) {
        if (!el.dataset.zhPh) el.dataset.zhPh = el.getAttribute('placeholder');
        el.setAttribute('placeholder', lang === 'en' ? translateText(el.dataset.zhPh) : el.dataset.zhPh);
      }
    });
  }

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () { scheduled = false; apply(); });
  }

  function setLang(next) {
    lang = next === 'en' ? 'en' : 'zh';
    try { localStorage.setItem('mossLang', lang); } catch (e) {}
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    apply();
    schedule();
    try {
      window.dispatchEvent(new CustomEvent('moss-lang', { detail: lang }));
    } catch (e) {}
  }

  function init() {
    try { lang = localStorage.getItem('mossLang') === 'en' ? 'en' : 'zh'; } catch (e) {}
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    if (lang === 'en') apply();
    // 动态渲染后自动补翻译
    observer = new MutationObserver(function (muts) {
      if (lang !== 'en') return;
      for (var i = 0; i < muts.length; i++) {
        if (muts[i].addedNodes && muts[i].addedNodes.length) { schedule(); return; }
        if (muts[i].type === 'characterData') { schedule(); return; }
      }
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    window.addEventListener('moss-lang', function () { if (lang === 'en') schedule(); });
  }

  window.MOSS_I18N = { setLang: setLang, apply: apply, getLang: function () { return lang; }, dict: DICT };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
