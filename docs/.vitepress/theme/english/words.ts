// 内置词表：技术、AI、产品与职场中的高频词。
export interface Word {
  word: string
  ipa: string
  meaning: string
  sentence: string
  sentenceZh?: string
  tag: string
  // 音节：[拼写, 读音, 1 = 重读]；自己添加的词可能没有
  sy?: Syllable[]
  // 中文近似读音，按音节用 | 分开，与 sy 一一对应
  zh?: string
  custom?: boolean
}

export type Syllable = [text: string, ipa: string, stressed?: 1]

export const TAGS = ['AI', '工程', '产品', '职场'] as const

export const builtinWords: Word[] = [
  // AI
  { word: 'prompt', ipa: '/prɑːmpt/', meaning: '提示词；促使', sentence: 'A clear prompt usually gets a better answer from the model.', tag: 'AI', sy: [['prompt', 'prɑːmpt', 1]], zh: '普拉姆普特', sentenceZh: '提示词写得清楚，模型通常就答得更好。' },
  { word: 'token', ipa: '/ˈtoʊkən/', meaning: '词元（模型处理文本的最小单位）', sentence: 'The API charges by the number of input and output tokens.', tag: 'AI', sy: [['to', 'toʊ', 1], ['ken', 'kən']], zh: '偷|肯', sentenceZh: '接口按输入和输出的词元数量收费。' },
  { word: 'inference', ipa: '/ˈɪnfərəns/', meaning: '推理（模型生成结果的过程）', sentence: 'Inference costs drop as models get more efficient.', tag: 'AI', sy: [['in', 'ɪn', 1], ['fer', 'fər'], ['ence', 'əns']], zh: '因|佛儿|恩斯', sentenceZh: '模型越来越高效，推理成本也在下降。' },
  { word: 'embedding', ipa: '/ɪmˈbedɪŋ/', meaning: '向量表示；嵌入', sentence: 'We store an embedding for every document to support semantic search.', tag: 'AI', sy: [['em', 'ɪm'], ['bed', 'be', 1], ['ding', 'dɪŋ']], zh: '因姆|贝|丁', sentenceZh: '我们给每篇文档存一份向量表示，用来做语义搜索。' },
  { word: 'retrieval', ipa: '/rɪˈtriːvl/', meaning: '检索', sentence: 'Retrieval quality matters more than the size of the model.', tag: 'AI', sy: [['re', 'rɪ'], ['triev', 'triː', 1], ['al', 'vl']], zh: '瑞|特瑞|沃', sentenceZh: '检索的质量比模型的大小更重要。' },
  { word: 'hallucination', ipa: '/həˌluːsɪˈneɪʃn/', meaning: '幻觉（模型编造不存在的内容）', sentence: 'Grounding answers in real documents reduces hallucinations.', tag: 'AI', sy: [['hal', 'hə'], ['lu', 'luː'], ['ci', 'sɪ'], ['na', 'neɪ', 1], ['tion', 'ʃn']], zh: '喝|路|斯|内|身', sentenceZh: '让回答基于真实文档，可以减少幻觉。' },
  { word: 'fine-tune', ipa: '/ˌfaɪn ˈtuːn/', meaning: '微调', sentence: 'We decided to fine-tune a smaller model for this task.', tag: 'AI', sy: [['fine', 'faɪn'], ['tune', 'tuːn', 1]], zh: '发因|图恩', sentenceZh: '我们决定针对这个任务微调一个小一点的模型。' },
  { word: 'benchmark', ipa: '/ˈbentʃmɑːrk/', meaning: '基准测试；标杆', sentence: 'The new model tops most coding benchmarks.', tag: 'AI', sy: [['bench', 'bentʃ', 1], ['mark', 'mɑːrk']], zh: '本吃|马儿克', sentenceZh: '新模型在大多数编程基准测试上排第一。' },
  { word: 'evaluate', ipa: '/ɪˈvæljueɪt/', meaning: '评估', sentence: 'We evaluate every prompt change against a fixed test set.', tag: 'AI', sy: [['e', 'ɪ'], ['val', 'væl', 1], ['u', 'ju'], ['ate', 'eɪt']], zh: '伊|外欧|优|诶特', sentenceZh: '每次改提示词，我们都用一套固定的测试集来评估。' },
  { word: 'autonomous', ipa: '/ɔːˈtɑːnəməs/', meaning: '自主的', sentence: 'An autonomous agent can plan and run several steps on its own.', tag: 'AI', sy: [['au', 'ɔː'], ['ton', 'tɑː', 1], ['o', 'nə'], ['mous', 'məs']], zh: '奥|他|呢|么斯', sentenceZh: '自主代理能自己规划并执行好几步操作。' },
  { word: 'orchestrate', ipa: '/ˈɔːrkɪstreɪt/', meaning: '编排；协调', sentence: 'A main agent orchestrates several sub-agents in parallel.', tag: 'AI', sy: [['or', 'ɔːr', 1], ['ches', 'kɪ'], ['trate', 'streɪt']], zh: '奥儿|克|斯特雷特', sentenceZh: '一个主代理同时编排好几个子代理并行干活。' },

  // 工程
  { word: 'deploy', ipa: '/dɪˈplɔɪ/', meaning: '部署', sentence: 'We deploy to production every Thursday afternoon.', tag: '工程', sy: [['de', 'dɪ'], ['ploy', 'plɔɪ', 1]], zh: '迪|普洛伊', sentenceZh: '我们每周四下午部署到生产环境。' },
  { word: 'latency', ipa: '/ˈleɪtənsi/', meaning: '延迟', sentence: 'Users notice when latency goes above two seconds.', tag: '工程', sy: [['la', 'leɪ', 1], ['ten', 'tən'], ['cy', 'si']], zh: '雷|吞|西', sentenceZh: '延迟超过两秒，用户就会有感觉。' },
  { word: 'throughput', ipa: '/ˈθruːpʊt/', meaning: '吞吐量', sentence: 'Batching requests doubled our throughput.', tag: '工程', sy: [['through', 'θruː', 1], ['put', 'pʊt']], zh: '斯如|扑特', sentenceZh: '把请求合并成批处理，吞吐量翻了一倍。' },
  { word: 'deprecate', ipa: '/ˈdeprəkeɪt/', meaning: '弃用（标记为不再推荐）', sentence: 'This endpoint is deprecated and will be removed next year.', tag: '工程', sy: [['dep', 'dep', 1], ['re', 'rə'], ['cate', 'keɪt']], zh: '戴普|若|凯特', sentenceZh: '这个接口已弃用，明年会删除。' },
  { word: 'idempotent', ipa: '/ˌaɪdəmˈpoʊtənt/', meaning: '幂等的（重复执行结果不变）', sentence: 'Make the payment API idempotent so retries are safe.', tag: '工程', sy: [['i', 'aɪ'], ['dem', 'dəm'], ['po', 'poʊ', 1], ['tent', 'tənt']], zh: '爱|德姆|剖|吞特', sentenceZh: '把支付接口做成幂等的，重试才安全。' },
  { word: 'fallback', ipa: '/ˈfɔːlbæk/', meaning: '兜底方案；回退', sentence: 'If the main service is down, we show a cached fallback.', tag: '工程', sy: [['fall', 'fɔːl', 1], ['back', 'bæk']], zh: '佛欧|拜克', sentenceZh: '主服务挂了的时候，我们展示一份缓存的兜底内容。' },
  { word: 'concurrency', ipa: '/kənˈkɜːrənsi/', meaning: '并发', sentence: 'Row locks protect the stock count under high concurrency.', tag: '工程', sy: [['con', 'kən'], ['cur', 'kɜːr', 1], ['ren', 'ən'], ['cy', 'si']], zh: '肯|克儿|恩|西', sentenceZh: '高并发下靠行锁保护库存数量。' },
  { word: 'rollback', ipa: '/ˈroʊlbæk/', meaning: '回滚', sentence: 'The release broke checkout, so we did a rollback.', tag: '工程', sy: [['roll', 'roʊl', 1], ['back', 'bæk']], zh: '肉欧|拜克', sentenceZh: '这次发布把结账弄坏了，所以我们做了回滚。' },
  { word: 'bottleneck', ipa: '/ˈbɑːtlnek/', meaning: '瓶颈', sentence: 'The database turned out to be the real bottleneck.', tag: '工程', sy: [['bot', 'bɑː', 1], ['tle', 'tl'], ['neck', 'nek']], zh: '巴|特欧|耐克', sentenceZh: '结果发现数据库才是真正的瓶颈。' },
  { word: 'scalable', ipa: '/ˈskeɪləbl/', meaning: '可扩展的', sentence: 'We need a scalable design before traffic grows tenfold.', tag: '工程', sy: [['scal', 'skeɪ', 1], ['a', 'lə'], ['ble', 'bl']], zh: '斯给|了|波', sentenceZh: '流量涨十倍之前，我们需要一套可扩展的设计。' },
  { word: 'robust', ipa: '/roʊˈbʌst/', meaning: '健壮的；稳定可靠的', sentence: 'The parser is robust enough to handle messy input.', tag: '工程', sy: [['ro', 'roʊ'], ['bust', 'bʌst', 1]], zh: '肉|巴斯特', sentenceZh: '这个解析器够健壮，能处理乱七八糟的输入。' },
  { word: 'cache', ipa: '/kæʃ/', meaning: '缓存', sentence: 'Clear the cache if the page still shows old data.', tag: '工程', sy: [['cache', 'kæʃ', 1]], zh: '凯什', sentenceZh: '页面还显示旧数据的话，就清一下缓存。' },
  { word: 'query', ipa: '/ˈkwɪri/', meaning: '查询', sentence: 'This query scans the whole table, so add an index.', tag: '工程', sy: [['que', 'kwɪ', 1], ['ry', 'ri']], zh: '奎|瑞', sentenceZh: '这条查询扫了整张表，加个索引吧。' },
  { word: 'artifact', ipa: '/ˈɑːrtɪfækt/', meaning: '产物（构建出的文件等）', sentence: 'The build artifact is uploaded to the release page.', tag: '工程', sy: [['ar', 'ɑːr', 1], ['ti', 'tɪ'], ['fact', 'fækt']], zh: '阿儿|提|法克特', sentenceZh: '构建产物会上传到发布页。' },
  { word: 'constraint', ipa: '/kənˈstreɪnt/', meaning: '约束；限制条件', sentence: 'A unique constraint stops duplicate orders.', tag: '工程', sy: [['con', 'kən'], ['straint', 'streɪnt', 1]], zh: '肯|斯特雷恩特', sentenceZh: '唯一约束能防止重复下单。' },

  // 产品
  { word: 'premium', ipa: '/ˈpriːmiəm/', meaning: '高级的；付费档的', sentence: 'Upgrade to the premium plan for higher limits.', tag: '产品', sy: [['pre', 'priː', 1], ['mi', 'mi'], ['um', 'əm']], zh: '普瑞|米|呃姆', sentenceZh: '升级到高级版，可以获得更高的额度。' },
  { word: 'roadmap', ipa: '/ˈroʊdmæp/', meaning: '路线图；规划', sentence: 'Offline mode is on the roadmap for next quarter.', tag: '产品', sy: [['road', 'roʊd', 1], ['map', 'mæp']], zh: '肉得|麦普', sentenceZh: '离线模式排在下个季度的路线图里。' },
  { word: 'prioritize', ipa: '/praɪˈɔːrətaɪz/', meaning: '排优先级', sentence: 'We prioritize bugs that block customers from paying.', tag: '产品', sy: [['pri', 'praɪ'], ['or', 'ɔːr', 1], ['i', 'ə'], ['tize', 'taɪz']], zh: '普莱|奥儿|呃|太兹', sentenceZh: '我们优先处理那些让客户没法付款的缺陷。' },
  { word: 'feasibility', ipa: '/ˌfiːzəˈbɪləti/', meaning: '可行性', sentence: 'Engineering will check the feasibility before we commit.', tag: '产品', sy: [['fea', 'fiː'], ['si', 'zə'], ['bil', 'bɪl', 1], ['i', 'ə'], ['ty', 'ti']], zh: '菲|泽|比|乐|蒂', sentenceZh: '我们答应之前，研发会先评估可行性。' },
  { word: 'metric', ipa: '/ˈmetrɪk/', meaning: '指标', sentence: 'Pick one metric that tells you whether the feature works.', tag: '产品', sy: [['met', 'met', 1], ['ric', 'rɪk']], zh: '麦特|瑞克', sentenceZh: '挑一个指标，用它判断这个功能有没有用。' },
  { word: 'retention', ipa: '/rɪˈtenʃn/', meaning: '留存', sentence: 'Day-30 retention went up after the new onboarding flow.', tag: '产品', sy: [['re', 'rɪ'], ['ten', 'ten', 1], ['tion', 'ʃn']], zh: '瑞|田|身', sentenceZh: '上了新的引导流程后，30 日留存提高了。' },
  { word: 'churn', ipa: '/tʃɜːrn/', meaning: '流失（用户不再使用）', sentence: 'Most churn happens in the first week.', tag: '产品', sy: [['churn', 'tʃɜːrn', 1]], zh: '车儿恩', sentenceZh: '大部分流失发生在第一周。' },
  { word: 'conversion', ipa: '/kənˈvɜːrʒn/', meaning: '转化', sentence: 'A shorter checkout improved conversion by 8%.', tag: '产品', sy: [['con', 'kən'], ['ver', 'vɜːr', 1], ['sion', 'ʒn']], zh: '肯|沃儿|日恩', sentenceZh: '结账流程缩短后，转化率提高了 8%。' },
  { word: 'onboarding', ipa: '/ˈɑːnbɔːrdɪŋ/', meaning: '新用户引导；入职培训', sentence: 'Good onboarding shows the value in the first minute.', tag: '产品', sy: [['on', 'ɑːn', 1], ['board', 'bɔːrd'], ['ing', 'ɪŋ']], zh: '安|播儿得|英', sentenceZh: '好的新手引导要在第一分钟就让人看到价值。' },
  { word: 'insight', ipa: '/ˈɪnsaɪt/', meaning: '洞察', sentence: 'The interviews gave us a key insight about pricing.', tag: '产品', sy: [['in', 'ɪn', 1], ['sight', 'saɪt']], zh: '因|赛特', sentenceZh: '这些访谈让我们在定价上得到了一个关键洞察。' },
  { word: 'iterate', ipa: '/ˈɪtəreɪt/', meaning: '迭代', sentence: 'Ship a simple version first, then iterate.', tag: '产品', sy: [['it', 'ɪt', 1], ['er', 'ə'], ['ate', 'reɪt']], zh: '伊特|呃|瑞特', sentenceZh: '先上线一个简单版本，再迭代。' },
  { word: 'trade-off', ipa: '/ˈtreɪd ɔːf/', meaning: '权衡；取舍', sentence: 'Speed versus accuracy is the main trade-off here.', tag: '产品', sy: [['trade', 'treɪd', 1], ['off', 'ɔːf']], zh: '特雷得|奥夫', sentenceZh: '这里主要的取舍是速度和准确度。' },

  // 职场
  { word: 'stakeholder', ipa: '/ˈsteɪkhoʊldər/', meaning: '利益相关方', sentence: 'Share the plan with every stakeholder before the kickoff.', tag: '职场', sy: [['stake', 'steɪk', 1], ['hold', 'hoʊld'], ['er', 'ər']], zh: '斯戴克|厚欧得|呃儿', sentenceZh: '启动会之前，把计划发给每一位利益相关方。' },
  { word: 'alignment', ipa: '/əˈlaɪnmənt/', meaning: '对齐；一致', sentence: 'We need alignment on the scope before we start.', tag: '职场', sy: [['a', 'ə'], ['lign', 'laɪn', 1], ['ment', 'mənt']], zh: '呃|赖恩|门特', sentenceZh: '开工之前，我们需要先对齐范围。' },
  { word: 'deliverable', ipa: '/dɪˈlɪvərəbl/', meaning: '交付物', sentence: 'The main deliverable this week is a working prototype.', tag: '职场', sy: [['de', 'dɪ'], ['liv', 'lɪv', 1], ['er', 'ər'], ['a', 'ə'], ['ble', 'bl']], zh: '迪|利夫|呃儿|呃|波', sentenceZh: '这周主要的交付物是一个能跑的原型。' },
  { word: 'milestone', ipa: '/ˈmaɪlstoʊn/', meaning: '里程碑', sentence: 'The first milestone is a private beta in March.', tag: '职场', sy: [['mile', 'maɪl', 1], ['stone', 'stoʊn']], zh: '买欧|斯多恩', sentenceZh: '第一个里程碑是三月的内部测试版。' },
  { word: 'leverage', ipa: '/ˈlevərɪdʒ/', meaning: '利用；借力', sentence: 'We can leverage the existing login system.', tag: '职场', sy: [['lev', 'lev', 1], ['er', 'ər'], ['age', 'ɪdʒ']], zh: '来夫|呃儿|伊之', sentenceZh: '我们可以借用现有的登录系统。' },
  { word: 'granular', ipa: '/ˈɡrænjələr/', meaning: '细粒度的', sentence: 'Managers want more granular permissions.', tag: '职场', sy: [['gran', 'ɡræn', 1], ['u', 'jə'], ['lar', 'lər']], zh: '格兰|耶|乐儿', sentenceZh: '经理们想要更细粒度的权限。' },
  { word: 'compliance', ipa: '/kəmˈplaɪəns/', meaning: '合规', sentence: 'Tax compliance is required before we launch in Malaysia.', tag: '职场', sy: [['com', 'kəm'], ['pli', 'plaɪ', 1], ['ance', 'əns']], zh: '肯姆|普莱|恩斯', sentenceZh: '在马来西亚上线之前，必须先做到税务合规。' },

  // 第二批：agent 开发、工程、产品、职场
  { word: 'agent', ipa: '/ˈeɪdʒənt/', meaning: '代理；智能体', sentence: 'The agent keeps calling tools until the task is done.', tag: 'AI', sy: [['a', 'eɪ', 1], ['gent', 'dʒənt']], zh: '诶|珍特', sentenceZh: '代理会不断调用工具，直到任务完成。' },
  { word: 'context', ipa: '/ˈkɑːntekst/', meaning: '上下文', sentence: 'Long documents can fill up the model\'s context window.', tag: 'AI', sy: [['con', 'kɑːn', 1], ['text', 'tekst']], zh: '侃|泰克斯特', sentenceZh: '长文档会把模型的上下文窗口占满。' },
  { word: 'workflow', ipa: '/ˈwɜːrkfloʊ/', meaning: '工作流', sentence: 'We turned the weekly report into an automated workflow.', tag: 'AI', sy: [['work', 'wɜːrk', 1], ['flow', 'floʊ']], zh: '沃儿克|弗楼', sentenceZh: '我们把周报做成了自动化工作流。' },
  { word: 'reasoning', ipa: '/ˈriːzənɪŋ/', meaning: '推理（思考过程）', sentence: 'Turn on extended reasoning for harder math problems.', tag: 'AI', sy: [['rea', 'riː', 1], ['son', 'zən'], ['ing', 'ɪŋ']], zh: '瑞|怎|英', sentenceZh: '难一点的数学题，打开深度推理。' },
  { word: 'parameter', ipa: '/pəˈræmɪtər/', meaning: '参数', sentence: 'Lower the temperature parameter to get more stable output.', tag: 'AI', sy: [['pa', 'pə'], ['ram', 'ræm', 1], ['e', 'ɪ'], ['ter', 'tər']], zh: '珀|拉姆|伊|特儿', sentenceZh: '把 temperature 参数调低，输出会更稳定。' },
  { word: 'dataset', ipa: '/ˈdeɪtəset/', meaning: '数据集', sentence: 'The test dataset has two thousand real customer questions.', tag: 'AI', sy: [['da', 'deɪ', 1], ['ta', 'tə'], ['set', 'set']], zh: '代|特|塞特', sentenceZh: '测试数据集里有两千个真实的客户问题。' },
  { word: 'pipeline', ipa: '/ˈpaɪplaɪn/', meaning: '流水线；管道', sentence: 'Every commit runs through the CI pipeline.', tag: 'AI', sy: [['pipe', 'paɪp', 1], ['line', 'laɪn']], zh: '派普|赖恩', sentenceZh: '每次提交都会跑一遍 CI 流水线。' },
  { word: 'vector', ipa: '/ˈvektər/', meaning: '向量', sentence: 'Each sentence is turned into a vector of 1,024 numbers.', tag: 'AI', sy: [['vec', 'vek', 1], ['tor', 'tər']], zh: '外克|特儿', sentenceZh: '每个句子被转换成一个由 1024 个数字组成的向量。' },
  { word: 'semantic', ipa: '/sɪˈmæntɪk/', meaning: '语义的', sentence: 'Semantic search finds results even when the words don\'t match.', tag: 'AI', sy: [['se', 'sɪ'], ['man', 'mæn', 1], ['tic', 'tɪk']], zh: '斯|曼|提克', sentenceZh: '语义搜索即使字面对不上，也能找到结果。' },
  { word: 'threshold', ipa: '/ˈθreʃhoʊld/', meaning: '阈值；门槛', sentence: 'Only answers above the confidence threshold are shown.', tag: 'AI', sy: [['thresh', 'θreʃ', 1], ['old', 'hoʊld']], zh: '斯瑞什|厚欧得', sentenceZh: '只展示置信度超过阈值的回答。' },
  { word: 'accuracy', ipa: '/ˈækjərəsi/', meaning: '准确率', sentence: 'Accuracy went from 82% to 91% after we added examples.', tag: 'AI', sy: [['ac', 'æk', 1], ['cu', 'jə'], ['ra', 'rə'], ['cy', 'si']], zh: '艾克|耶|若|西', sentenceZh: '加了示例之后，准确率从 82% 升到了 91%。' },
  { word: 'generate', ipa: '/ˈdʒenəreɪt/', meaning: '生成', sentence: 'The model can generate a first draft in seconds.', tag: 'AI', sy: [['gen', 'dʒen', 1], ['er', 'ə'], ['ate', 'reɪt']], zh: '珍|呃|瑞特', sentenceZh: '模型几秒钟就能生成初稿。' },
  { word: 'multimodal', ipa: '/ˌmʌltiˈmoʊdl/', meaning: '多模态的', sentence: 'A multimodal model can read both text and images.', tag: 'AI', sy: [['mul', 'mʌl'], ['ti', 'ti'], ['mo', 'moʊ', 1], ['dal', 'dl']], zh: '马欧|提|某|得欧', sentenceZh: '多模态模型既能读文字，也能看图片。' },
  { word: 'guardrail', ipa: '/ˈɡɑːrdreɪl/', meaning: '护栏（安全限制）', sentence: 'Add guardrails so the agent can\'t delete production data.', tag: 'AI', sy: [['guard', 'ɡɑːrd', 1], ['rail', 'reɪl']], zh: '嘎儿得|瑞欧', sentenceZh: '加上护栏，让代理删不了生产数据。' },
  { word: 'sandbox', ipa: '/ˈsændbɑːks/', meaning: '沙箱', sentence: 'Scripts run in a sandbox with no network access.', tag: 'AI', sy: [['sand', 'sænd', 1], ['box', 'bɑːks']], zh: '散得|巴克斯', sentenceZh: '脚本在没有网络的沙箱里运行。' },
  { word: 'repository', ipa: '/rɪˈpɑːzətɔːri/', meaning: '代码仓库', sentence: 'Clone the repository and run the setup script.', tag: '工程', sy: [['re', 'rɪ'], ['pos', 'pɑː', 1], ['i', 'zə'], ['to', 'tɔː'], ['ry', 'ri']], zh: '瑞|帕|泽|托|瑞', sentenceZh: '把仓库克隆下来，跑一下初始化脚本。' },
  { word: 'branch', ipa: '/bræntʃ/', meaning: '分支', sentence: 'Create a new branch for each ticket.', tag: '工程', sy: [['branch', 'bræntʃ', 1]], zh: '布兰吃', sentenceZh: '每张票开一个新分支。' },
  { word: 'merge', ipa: '/mɜːrdʒ/', meaning: '合并', sentence: 'Don\'t merge until all the checks are green.', tag: '工程', sy: [['merge', 'mɜːrdʒ', 1]], zh: '么儿之', sentenceZh: '检查全绿之前别合并。' },
  { word: 'commit', ipa: '/kəˈmɪt/', meaning: '提交', sentence: 'Commit small changes with clear messages.', tag: '工程', sy: [['com', 'kə'], ['mit', 'mɪt', 1]], zh: '克|米特', sentenceZh: '小步提交，说明写清楚。' },
  { word: 'refactor', ipa: '/riːˈfæktər/', meaning: '重构', sentence: 'We refactored the module without changing its behavior.', tag: '工程', sy: [['re', 'riː'], ['fac', 'fæk', 1], ['tor', 'tər']], zh: '瑞|法克|特儿', sentenceZh: '我们重构了这个模块，行为没有变。' },
  { word: 'debug', ipa: '/diːˈbʌɡ/', meaning: '调试', sentence: 'It took two hours to debug a missing comma.', tag: '工程', sy: [['de', 'diː'], ['bug', 'bʌɡ', 1]], zh: '迪|巴格', sentenceZh: '调一个漏掉的逗号花了两个小时。' },
  { word: 'compile', ipa: '/kəmˈpaɪl/', meaning: '编译', sentence: 'The code doesn\'t compile after the merge.', tag: '工程', sy: [['com', 'kəm'], ['pile', 'paɪl', 1]], zh: '肯姆|派欧', sentenceZh: '合并后代码编译不过。' },
  { word: 'dependency', ipa: '/dɪˈpendənsi/', meaning: '依赖', sentence: 'Remove any dependency you don\'t actually use.', tag: '工程', sy: [['de', 'dɪ'], ['pen', 'pen', 1], ['den', 'dən'], ['cy', 'si']], zh: '迪|喷|得恩|西', sentenceZh: '用不到的依赖都删掉。' },
  { word: 'configuration', ipa: '/kənˌfɪɡjəˈreɪʃn/', meaning: '配置', sentence: 'Keep the configuration in one file per environment.', tag: '工程', sy: [['con', 'kən'], ['fig', 'fɪɡ'], ['u', 'jə'], ['ra', 'reɪ', 1], ['tion', 'ʃn']], zh: '肯|菲格|耶|瑞|身', sentenceZh: '每个环境的配置放在一个文件里。' },
  { word: 'authentication', ipa: '/ɔːˌθentɪˈkeɪʃn/', meaning: '身份验证', sentence: 'The request failed authentication because the token expired.', tag: '工程', sy: [['au', 'ɔː'], ['then', 'θen'], ['ti', 'tɪ'], ['ca', 'keɪ', 1], ['tion', 'ʃn']], zh: '奥|森|提|凯|身', sentenceZh: '令牌过期了，请求没通过身份验证。' },
  { word: 'permission', ipa: '/pərˈmɪʃn/', meaning: '权限', sentence: 'You don\'t have permission to edit this page.', tag: '工程', sy: [['per', 'pər'], ['mis', 'mɪ', 1], ['sion', 'ʃn']], zh: '珀儿|米|身', sentenceZh: '你没有编辑这个页面的权限。' },
  { word: 'asynchronous', ipa: '/eɪˈsɪŋkrənəs/', meaning: '异步的', sentence: 'Sending email is asynchronous, so the page doesn\'t wait.', tag: '工程', sy: [['a', 'eɪ'], ['syn', 'sɪŋ', 1], ['chro', 'krə'], ['nous', 'nəs']], zh: '诶|兴|克若|呢斯', sentenceZh: '发邮件是异步的，页面不用等。' },
  { word: 'timeout', ipa: '/ˈtaɪmaʊt/', meaning: '超时', sentence: 'Set a 30-second timeout on every external call.', tag: '工程', sy: [['time', 'taɪm', 1], ['out', 'aʊt']], zh: '太姆|傲特', sentenceZh: '每个外部调用都设 30 秒超时。' },
  { word: 'retry', ipa: '/ˌriːˈtraɪ/', meaning: '重试', sentence: 'The client will retry three times before giving up.', tag: '工程', sy: [['re', 'riː'], ['try', 'traɪ', 1]], zh: '瑞|特赖', sentenceZh: '客户端会重试三次再放弃。' },
  { word: 'schema', ipa: '/ˈskiːmə/', meaning: '表结构；模式', sentence: 'Update the schema before you add the new column.', tag: '工程', sy: [['sche', 'skiː', 1], ['ma', 'mə']], zh: '斯基|么', sentenceZh: '加新列之前先改表结构。' },
  { word: 'migration', ipa: '/maɪˈɡreɪʃn/', meaning: '迁移', sentence: 'Run the database migration before you deploy.', tag: '工程', sy: [['mi', 'maɪ'], ['gra', 'ɡreɪ', 1], ['tion', 'ʃn']], zh: '麦|格瑞|身', sentenceZh: '部署前先跑数据库迁移。' },
  { word: 'endpoint', ipa: '/ˈendpɔɪnt/', meaning: '接口地址；端点', sentence: 'This endpoint returns the order list.', tag: '工程', sy: [['end', 'end', 1], ['point', 'pɔɪnt']], zh: '恩得|破因特', sentenceZh: '这个接口返回订单列表。' },
  { word: 'payload', ipa: '/ˈpeɪloʊd/', meaning: '请求体；载荷', sentence: 'Keep the payload under one megabyte.', tag: '工程', sy: [['pay', 'peɪ', 1], ['load', 'loʊd']], zh: '佩|楼得', sentenceZh: '请求体控制在 1MB 以内。' },
  { word: 'middleware', ipa: '/ˈmɪdlwer/', meaning: '中间件', sentence: 'Logging is handled in a middleware.', tag: '工程', sy: [['mid', 'mɪ', 1], ['dle', 'dl'], ['ware', 'wer']], zh: '米|得欧|位儿', sentenceZh: '日志在一个中间件里统一处理。' },
  { word: 'environment', ipa: '/ɪnˈvaɪrənmənt/', meaning: '环境', sentence: 'This bug only shows up in the test environment.', tag: '工程', sy: [['en', 'ɪn'], ['vi', 'vaɪ', 1], ['ron', 'rən'], ['ment', 'mənt']], zh: '因|外|若恩|门特', sentenceZh: '这个 bug 只在测试环境出现。' },
  { word: 'requirement', ipa: '/rɪˈkwaɪərmənt/', meaning: '需求', sentence: 'Write each requirement as something you can test.', tag: '产品', sy: [['re', 'rɪ'], ['quire', 'kwaɪər', 1], ['ment', 'mənt']], zh: '瑞|快呃|门特', sentenceZh: '每条需求都写成能验证的样子。' },
  { word: 'prototype', ipa: '/ˈproʊtətaɪp/', meaning: '原型', sentence: 'Build a clickable prototype before writing real code.', tag: '产品', sy: [['pro', 'proʊ', 1], ['to', 'tə'], ['type', 'taɪp']], zh: '普肉|特|太普', sentenceZh: '写正式代码之前，先做一个能点的原型。' },
  { word: 'feature', ipa: '/ˈfiːtʃər/', meaning: '功能；特性', sentence: 'Which feature do users ask for most?', tag: '产品', sy: [['fea', 'fiː', 1], ['ture', 'tʃər']], zh: '菲|车儿', sentenceZh: '用户最常要的是哪个功能？' },
  { word: 'feedback', ipa: '/ˈfiːdbæk/', meaning: '反馈', sentence: 'We collect feedback after every release.', tag: '产品', sy: [['feed', 'fiːd', 1], ['back', 'bæk']], zh: '菲得|拜克', sentenceZh: '每次发布后我们都收集反馈。' },
  { word: 'scenario', ipa: '/səˈnærioʊ/', meaning: '场景', sentence: 'Walk through the refund scenario step by step.', tag: '产品', sy: [['sce', 'sə'], ['nar', 'nær', 1], ['i', 'i'], ['o', 'oʊ']], zh: '瑟|奈儿|伊|欧', sentenceZh: '把退款这个场景一步一步走一遍。' },
  { word: 'persona', ipa: '/pərˈsoʊnə/', meaning: '用户画像', sentence: 'Our main persona is a restaurant owner with no IT staff.', tag: '产品', sy: [['per', 'pər'], ['so', 'soʊ', 1], ['na', 'nə']], zh: '珀儿|搜|呢', sentenceZh: '我们的主要用户画像是没有 IT 人员的餐厅老板。' },
  { word: 'engagement', ipa: '/ɪnˈɡeɪdʒmənt/', meaning: '参与度；活跃度', sentence: 'Engagement dropped after we removed notifications.', tag: '产品', sy: [['en', 'ɪn'], ['gage', 'ɡeɪdʒ', 1], ['ment', 'mənt']], zh: '因|给之|门特', sentenceZh: '去掉通知后，活跃度下降了。' },
  { word: 'launch', ipa: '/lɔːntʃ/', meaning: '上线；发布', sentence: 'We plan to launch the app in March.', tag: '产品', sy: [['launch', 'lɔːntʃ', 1]], zh: '劳恩吃', sentenceZh: '我们计划三月上线这个应用。' },
  { word: 'analytics', ipa: '/ˌænəˈlɪtɪks/', meaning: '数据分析', sentence: 'Check the analytics before you decide.', tag: '产品', sy: [['an', 'æn'], ['a', 'ə'], ['lyt', 'lɪt', 1], ['ics', 'ɪks']], zh: '安|呃|利特|伊克斯', sentenceZh: '做决定之前先看数据分析。' },
  { word: 'competitor', ipa: '/kəmˈpetɪtər/', meaning: '竞争对手', sentence: 'Our main competitor just cut prices.', tag: '产品', sy: [['com', 'kəm'], ['pet', 'pet', 1], ['i', 'ɪ'], ['tor', 'tər']], zh: '肯姆|佩特|伊|特儿', sentenceZh: '我们的主要竞争对手刚降价了。' },
  { word: 'revenue', ipa: '/ˈrevənuː/', meaning: '收入；营收', sentence: 'Revenue grew 20% this quarter.', tag: '产品', sy: [['rev', 'rev', 1], ['e', 'ə'], ['nue', 'nuː']], zh: '瑞夫|呃|怒', sentenceZh: '这个季度营收增长了 20%。' },
  { word: 'subscription', ipa: '/səbˈskrɪpʃn/', meaning: '订阅', sentence: 'Most users pay for a yearly subscription.', tag: '产品', sy: [['sub', 'səb'], ['scrip', 'skrɪp', 1], ['tion', 'ʃn']], zh: '瑟布|斯克瑞普|身', sentenceZh: '大部分用户付的是年度订阅。' },
  { word: 'deadline', ipa: '/ˈdedlaɪn/', meaning: '截止日期', sentence: 'The deadline for this feature is Friday.', tag: '职场', sy: [['dead', 'ded', 1], ['line', 'laɪn']], zh: '戴得|赖恩', sentenceZh: '这个功能的截止日期是周五。' },
  { word: 'schedule', ipa: '/ˈskedʒuːl/', meaning: '日程；排期', sentence: 'Let\'s check everyone\'s schedule first.', tag: '职场', sy: [['sched', 'skedʒ', 1], ['ule', 'uːl']], zh: '斯盖之|乌欧', sentenceZh: '先看看大家的日程。' },
  { word: 'priority', ipa: '/praɪˈɔːrəti/', meaning: '优先级', sentence: 'Security bugs are always top priority.', tag: '职场', sy: [['pri', 'praɪ'], ['or', 'ɔː', 1], ['i', 'rə'], ['ty', 'ti']], zh: '普莱|奥|若|蒂', sentenceZh: '安全缺陷永远是最高优先级。' },
  { word: 'resource', ipa: '/ˈriːsɔːrs/', meaning: '资源', sentence: 'We don\'t have the resources to build both.', tag: '职场', sy: [['re', 'riː', 1], ['source', 'sɔːrs']], zh: '瑞|搜儿斯', sentenceZh: '两个都做，我们没有那么多资源。' },
  { word: 'estimate', ipa: '/ˈestɪmeɪt/', meaning: '估算', sentence: 'Can you estimate how long this will take?', tag: '职场', sy: [['es', 'es', 1], ['ti', 'tɪ'], ['mate', 'meɪt']], zh: '艾斯|提|梅特', sentenceZh: '你能估一下这要做多久吗？' },
  { word: 'clarify', ipa: '/ˈklærəfaɪ/', meaning: '澄清；说清楚', sentence: 'Could you clarify what "done" means here?', tag: '职场', sy: [['clar', 'klær', 1], ['i', 'ə'], ['fy', 'faɪ']], zh: '克莱儿|呃|法伊', sentenceZh: '你能说清楚这里的「完成」指什么吗？' },
  { word: 'collaborate', ipa: '/kəˈlæbəreɪt/', meaning: '协作', sentence: 'Design and engineering collaborate on every screen.', tag: '职场', sy: [['col', 'kə'], ['lab', 'læb', 1], ['o', 'ə'], ['rate', 'reɪt']], zh: '克|莱布|呃|瑞特', sentenceZh: '每个页面都由设计和研发一起完成。' },
  { word: 'escalate', ipa: '/ˈeskəleɪt/', meaning: '上报；升级处理', sentence: 'If the customer is still unhappy, escalate it to the manager.', tag: '职场', sy: [['es', 'es', 1], ['ca', 'kə'], ['late', 'leɪt']], zh: '艾斯|克|雷特', sentenceZh: '客户还是不满意的话，就上报给经理。' },
]
