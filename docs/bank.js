// Question bank. Rows are append-only: a call keeps its id in saved progress.
// Each call links to the official page that states its answer and quotes that sentence.
const callProof=[
["get-started/the-stack","Elastic Agent: A lightweight data shipper that collects and forwards data to Elasticsearch."],
["get-started/the-stack","Elasticsearch: The distributed data store and search engine that handles indexing, querying, and analytics."],
["get-started/the-stack","Assemble your visualizations into interactive dashboards to get a comprehensive overview of your information."],
["reference/fleet/fleet-server","Elastic Agent checks in with Fleet Server for updates, maintaining an open connection."],
["manage-data/ingest/ingest-reference-architectures/ls-networkbridge","Data path: Elastic Agent to Logstash as bridge to Elasticsearch on Elastic Stack network"],
["explore-analyze/query-filter/filtering#time-filter","In most cases, the time filter applies to the time field in the data view, but some apps allow you to use a different time field."],
["troubleshoot/elasticsearch/red-yellow-cluster-status#diagnose-your-cluster-status","A yellow status means only replicas are unassigned."],
["troubleshoot/elasticsearch/red-yellow-cluster-status#single-node-cluster","Elasticsearch will never assign a replica to the same node as the primary shard."],
["deploy-manage/production-guidance/optimize-performance/indexing-speed#unset-or-increase-the-refresh-interval","The operation that consists of making changes visible to search - called a refresh - is costly, and calling it often while there is ongoing indexing activity can hurt indexing speed."],
["reference/elasticsearch/mapping-reference/field-data-types","However, text field values are analyzed for full-text search while keyword strings are left as-is for filtering and sorting."],
["reference/elasticsearch/mapping-reference/text","The analysis process allows Elasticsearch to search for individual words within each full text field."],
["reference/elasticsearch/mapping-reference/date","Queries on dates are internally converted to range queries on this long representation"],
["reference/ingest-processor/dissect-processor","Dissect matches a single text field against a defined pattern."],
["reference/ingest-processor/convert-processor","Converts a field in the currently ingested document to a different type, such as converting a string to an integer."],
["reference/ingest-processor/lowercase-processor","Converts a string to its lowercase equivalent."],
["reference/query-languages/esql/functions-operators/operators","Check if one field is greater than or equal to another."],
["explore-analyze/discover/try-esql","In STATS count = COUNT(*) BY geo.dest, COUNT(*) counts the results in each group, and BY geo.dest makes one group per destination."],
["reference/query-languages/esql/commands/sort","Use ASC or DESC to specify an explicit sort order."],
["reference/query-languages/query-dsl/query-dsl-term-query","You can use the term query to find documents based on a precise value such as a price, a product ID, or a username."],
["reference/query-languages/query-dsl/query-dsl-match-query","The match query analyzes any provided text before performing a search."],
["reference/elasticsearch/mapping-reference/text#before-enabling-fielddata","Use the my_field.keyword field for aggregations, sorting, or in scripts."],
["reference/fleet/fleet-server","When a policy is updated, Fleet Server retrieves the updated policy from Elasticsearch and sends it to the connected Elastic Agents."],
["manage-data/ingest/ingest-reference-architectures/ls-networkbridge","Data path: Elastic Agent to Logstash as bridge to Elasticsearch on Elastic Stack network"],
["reference/fleet/elasticsearch-output","The Elasticsearch output sends events directly to Elasticsearch by using the Elasticsearch HTTP API."],
["explore-analyze/discover/try-esql","Because commands run in order, SORT followed by LIMIT 10 returns the top 10."],
["reference/query-languages/esql/commands/stats-by","Compare this to filtering with WHERE before STATS, where rows are excluded before grouping"],
["troubleshoot/elasticsearch/red-yellow-cluster-status#diagnose-your-cluster-status","A red status means one or more primary shards are unassigned."],
["get-started/the-stack","Elastic Agent is a single, unified way to add monitoring for logs, metrics, and other types of data to a host."],
["get-started/the-stack","Elasticsearch: The distributed data store and search engine that handles indexing, querying, and analytics."],
["get-started/the-stack","Build custom visualizations like charts, graphs, and metrics with tools like Lens, which offers a drag-and-drop experience."],
["reference/fleet/fleet-server","When a policy is updated, Fleet Server retrieves the updated policy from Elasticsearch and sends it to the connected Elastic Agents."],
["get-started/the-stack","Logstash: The data ingestion and transformation engine, often used for more complex ETL (extract, transform, load) pipelines."],
["explore-analyze/query-filter/filtering#set-time-filter","The default time range is 15 minutes, but you can customize it in Advanced Settings."],
["troubleshoot/elasticsearch/red-yellow-cluster-status#diagnose-your-cluster-status","A healthy cluster has a green status and zero unassigned_shards."],
["troubleshoot/elasticsearch/red-yellow-cluster-status#single-node-cluster","Elasticsearch will never assign a replica to the same node as the primary shard."],
["deploy-manage/production-guidance/optimize-performance/indexing-speed#unset-or-increase-the-refresh-interval","If you can afford to increase the amount of time between when a document gets indexed and when it becomes visible, increasing the index.refresh_interval to a larger value, e.g. 30s, might help improve indexing speed."],
["reference/elasticsearch/mapping-reference/keyword","Identifiers, such as an ISBN or a product ID, are rarely used in range queries. However, they are often retrieved using term-level queries."],
["reference/elasticsearch/mapping-reference/text","A field to index full-text values, such as the body of an email or the description of a product."],
["reference/elasticsearch/mapping-reference/date","Queries on dates are internally converted to range queries on this long representation"],
["reference/ingest-processor/dissect-processor","Dissect matches a single text field against a defined pattern."],
["reference/ingest-processor/convert-processor","Converts a field in the currently ingested document to a different type, such as converting a string to an integer."],
["reference/ingest-processor/lowercase-processor","Converts a string to its lowercase equivalent."],
["reference/query-languages/esql/functions-operators/operators","Check if one field is greater than another."],
["explore-analyze/discover/try-esql","In STATS count = COUNT(*) BY geo.dest, COUNT(*) counts the results in each group, and BY geo.dest makes one group per destination."],
["reference/query-languages/esql/commands/sort","Use ASC or DESC to specify an explicit sort order."],
["reference/query-languages/query-dsl/query-dsl-term-query","You can use the term query to find documents based on a precise value such as a price, a product ID, or a username."],
["reference/query-languages/query-dsl/query-dsl-match-query","The match query analyzes any provided text before performing a search."],
["reference/elasticsearch/mapping-reference/text#before-enabling-fielddata","Use the my_field.keyword field for aggregations, sorting, or in scripts."],
["reference/fleet/fleet-server","Elastic Agent checks in with Fleet Server for updates, maintaining an open connection."],
["manage-data/ingest/ingest-reference-architectures/ls-networkbridge","You can send data from multiple Elastic Agents through your demilitarized zone (DMZ) to Logstash, and then use Logstash as a proxy through your firewall to Elastic Cloud."],
["reference/fleet/elasticsearch-output","The Elasticsearch output sends events directly to Elasticsearch by using the Elasticsearch HTTP API."],
["explore-analyze/discover/try-esql","Because commands run in order, SORT followed by LIMIT 10 returns the top 10."],
["reference/query-languages/esql/commands/where","The WHERE processing command produces a table that contains all the rows from the input table for which the provided condition evaluates to true."],
["troubleshoot/elasticsearch/red-yellow-cluster-status#diagnose-your-cluster-status","A yellow status means only replicas are unassigned."],
["get-started/the-stack","Elastic Agent is a single, unified way to add monitoring for logs, metrics, and other types of data to a host."],
["get-started/the-stack","It also includes multiple query languages, aggregations, and robust features for querying and filtering your data."],
["get-started/the-stack","Use Discover to interactively search and filter your raw data."],
["reference/fleet/fleet-server","When a policy is updated, Fleet Server retrieves the updated policy from Elasticsearch and sends it to the connected Elastic Agents."],
["reference/fleet/elasticsearch-output","The Elasticsearch output sends events directly to Elasticsearch by using the Elasticsearch HTTP API."],
["explore-analyze/query-filter/filtering#set-time-filter","Display data within a specified time range when your index contains time-based events, and a time-field is configured for the selected data view."],
["troubleshoot/elasticsearch/red-yellow-cluster-status#diagnose-your-cluster-status","A red status means one or more primary shards are unassigned."],
["troubleshoot/elasticsearch/red-yellow-cluster-status#allocate-or-reduce-replicas","If no other data nodes are available to host the replica, it remains unassigned."],
["deploy-manage/production-guidance/optimize-performance/indexing-speed#unset-or-increase-the-refresh-interval","The operation that consists of making changes visible to search - called a refresh - is costly, and calling it often while there is ongoing indexing activity can hurt indexing speed."],
["reference/elasticsearch/mapping-reference/number#which-type-should-i-use","As far as integer types (byte, short, integer and long) are concerned, you should pick the smallest type which is enough for your use-case."],
["reference/elasticsearch/mapping-reference/boolean","Boolean fields accept JSON true and false values, but can also accept strings which are interpreted as either true or false:"],
["reference/elasticsearch/mapping-reference/keyword","keyword, which is used for structured content such as IDs, email addresses, hostnames, status codes, zip codes, or tags."],
["reference/ingest-processor/dissect-processor","Dissect matches a single text field against a defined pattern."],
["reference/ingest-processor/convert-processor","The supported types are: integer, long, float, double, string, boolean, ip, and auto (all case-insensitive)."],
["reference/ingest-processor/lowercase-processor","Converts a string to its lowercase equivalent."],
["reference/query-languages/esql/functions-operators/operators","Check if one field is less than or equal to another."],
["explore-analyze/discover/try-esql","In STATS count = COUNT(*) BY geo.dest, COUNT(*) counts the results in each group, and BY geo.dest makes one group per destination."],
["reference/query-languages/esql/commands/sort","Use ASC or DESC to specify an explicit sort order."],
["reference/query-languages/query-dsl/query-dsl-exists-query","Returns documents that contain an indexed value for a field."],
["reference/query-languages/query-dsl/query-dsl-match-all-query","The most simple query, which matches all documents, giving them all a _score of 1.0."],
["reference/elasticsearch/mapping-reference/text","A field to index full-text values, such as the body of an email or the description of a product."],
["manage-data/ingest/ingest-reference-architectures/agent-installed","Control path: Elastic Agent to Fleet to Elasticsearch Data path: Elastic Agent to Elasticsearch"],
["manage-data/ingest/ingest-reference-architectures/ls-networkbridge","You can send data from multiple Elastic Agents through your demilitarized zone (DMZ) to Logstash, and then use Logstash as a proxy through your firewall to Elastic Cloud."],
["manage-data/ingest/ingest-reference-architectures/ls-networkbridge","Data path: Elastic Agent to Logstash as bridge to Elasticsearch on Elastic Stack network"],
["explore-analyze/discover/try-esql","Because commands run in order, SORT followed by LIMIT 10 returns the top 10."],
["reference/query-languages/esql/commands/stats-by","The STATS processing command groups rows according to a common value and calculates one or more aggregated values over the grouped rows."],
["troubleshoot/elasticsearch/red-yellow-cluster-status#diagnose-your-cluster-status","A healthy cluster has a green status and zero unassigned_shards."]
]
const sideProof={"quizzes":[["manage-data/ingest/ingest-reference-architectures/agent-installed","Control path: Elastic Agent to Fleet to Elasticsearch Data path: Elastic Agent to Elasticsearch"],["reference/fleet/fleet-server","When a new agent policy is created, the Fleet UI saves the policy to a Fleet index in Elasticsearch."],["reference/fleet/elasticsearch-output","The Elasticsearch output sends events directly to Elasticsearch by using the Elasticsearch HTTP API."],["explore-analyze/query-filter/filtering#time-filter","In most cases, the time filter applies to the time field in the data view, but some apps allow you to use a different time field."],["explore-analyze/discover/try-esql","Without SORT, LIMIT 10 returns any 10 results."],["troubleshoot/elasticsearch/red-yellow-cluster-status","Yellow health status: The cluster has no unassigned primary shards but some unassigned replica shards."],["deploy-manage/production-guidance/optimize-performance/size-shards#create-a-sharding-strategy","A strategy that works in one environment may not scale in another."],["deploy-manage/production-guidance/optimize-performance/indexing-speed#unset-or-increase-the-refresh-interval","The operation that consists of making changes visible to search - called a refresh - is costly, and calling it often while there is ongoing indexing activity can hurt indexing speed."],["deploy-manage/production-guidance/optimize-performance/indexing-speed#unset-or-increase-the-refresh-interval","If you can afford to increase the amount of time between when a document gets indexed and when it becomes visible, increasing the index.refresh_interval to a larger value, e.g. 30s, might help improve indexing speed."]],"island":[["reference/fleet","When you add an integration, you configure inputs for logs and metrics, such as the path to your Nginx access logs."],["manage-data/ingest/transform-enrich/ingest-pipelines","Each processor runs sequentially, making specific changes to incoming documents."],["reference/elasticsearch/mapping-reference/keyword","Keyword fields are often used in sorting, aggregations, and term-level queries, such as term."],["explore-analyze/query-filter/filtering#time-filter","The global time filter limits the time range of data displayed."],["reference/fleet/fleet-server","Elastic Agent always initiates the connection to Fleet Server using an HTTP long polling request to retrieve its configuration."]],"faults":[["reference/fleet/elastic-agent-simplified-input-configuration","There is a simplified option for ingesting log files with Elastic Agent."],["reference/fleet/elastic-agent-simplified-input-configuration","An array containing all log file paths."],["reference/ingest-processor/dissect-processor","Dissect matches a single text field against a defined pattern."],["reference/ingest-processor/lowercase-processor","Converts a string to its lowercase equivalent."],["reference/elasticsearch/mapping-reference/date","Queries on dates are internally converted to range queries on this long representation"],["reference/elasticsearch/mapping-reference/number#which-type-should-i-use","Elasticsearch optimizes numeric fields, such as integer or long, for range queries."],["reference/query-languages/esql/functions-operators/operators","Check if one field is greater than or equal to another."],["explore-analyze/discover/try-esql","In STATS count = COUNT(*) BY geo.dest, COUNT(*) counts the results in each group, and BY geo.dest makes one group per destination."],["reference/fleet/fleet-server","Elastic Agent checks in with Fleet Server for updates, maintaining an open connection."],["reference/fleet/elasticsearch-output","The Elasticsearch output sends events directly to Elasticsearch by using the Elasticsearch HTTP API."]]}
const bankCalls=[
{"key":"dataview","block":0,"topic":"stack","q":"Kibana needs to know which indices to explore. What do we create?","ko":"Kibana에서 어떤 인덱스를 조회할지 정하려면 무엇을 만들까요?","answer":"Data view","wrong":["Ingest pipeline","Snapshot","Index template"],"answerKo":"data view","wrongKo":["ingest pipeline","snapshot","index template"],"why":"A data view tells Kibana which indices, data streams or aliases to query.","whyKo":"data view는 Kibana가 어떤 인덱스, data stream, alias를 조회할지 알려 줘요.","spoken":"Which indices should Kibana explore? What do we create?","doc":"explore-analyze/find-and-organize/data-views","quote":"A data view (formerly Kibana index pattern) tells Kibana which Elasticsearch indices, data streams, or index aliases to query."},
{"key":"integration","block":0,"topic":"fleet","q":"We want nginx logs through Elastic Agent. What do we add to the agent policy?","ko":"Elastic Agent로 nginx 로그를 수집하려면 agent policy에 무엇을 추가할까요?","answer":"An integration","wrong":["A data view","A dashboard","A snapshot"],"answerKo":"integration","wrongKo":["data view","대시보드","snapshot"],"why":"Add an integration to the agent policy. The agents enrolled in that policy start collecting its data.","whyKo":"agent policy에 integration을 추가하면 그 정책에 등록된 Agent가 데이터를 수집하기 시작해요.","spoken":"We need nginx logs. What goes into the agent policy?","doc":"reference/fleet/add-integration-to-policy","quote":"Add an integration to one or more Elastic Agent policies so that the Elastic Agents enrolled in those policies start collecting the integration's data."},
{"key":"dashboard","block":0,"topic":"stack","q":"The chief wants several charts on one screen. What do we build in Kibana?","ko":"여러 차트를 한 화면에 모아 보려면 Kibana에서 무엇을 만들까요?","answer":"A dashboard","wrong":["An ingest pipeline","A data stream","An agent policy"],"answerKo":"대시보드","wrongKo":["ingest pipeline","data stream","agent policy"],"why":"A dashboard is made of panels, such as charts and tables, arranged on one page.","whyKo":"대시보드는 차트나 표 같은 패널 여러 개를 한 화면에 배치해서 만들어요.","spoken":"Put all the charts on one screen. What do we build?","doc":"explore-analyze/dashboards","quote":"A dashboard is composed of one or more panels that you arrange to tell your data story."},
{"key":"policy","block":1,"topic":"fleet","q":"Forty agents need the same inputs and settings. What do we assign?","ko":"Agent 40대에 같은 입력과 설정을 적용하려면 무엇을 할당할까요?","answer":"One agent policy","wrong":["Forty data views","One snapshot","Forty dashboards"],"answerKo":"agent policy 하나","wrongKo":["data view 40개","snapshot 하나","대시보드 40개"],"why":"An agent policy is a set of inputs and settings that defines what an agent collects.","whyKo":"agent policy는 Agent가 무엇을 수집할지 정하는 입력과 설정의 묶음이에요.","spoken":"Forty agents, same settings. What do we assign?","doc":"reference/fleet/agent-policy","quote":"A policy is a collection of inputs and settings that defines the data to be collected by an Elastic Agent."},
{"key":"onepolicy","block":1,"topic":"fleet","hard":true,"q":"Can one Elastic Agent be enrolled in two agent policies at the same time?","ko":"Elastic Agent 하나를 agent policy 두 개에 동시에 등록할 수 있을까요?","answer":"No, only one","wrong":["Yes, any number","Yes, up to two"],"answerKo":"아니요, 하나만","wrongKo":["네, 개수 제한 없음","네, 두 개까지"],"why":"Each Elastic Agent can be enrolled in only one policy.","whyKo":"Elastic Agent 하나는 정책 하나에만 등록할 수 있어요.","spoken":"Can one agent join two policies at once?","doc":"reference/fleet/agent-policy","quote":"Each Elastic Agent can only be enrolled in a single policy."},
{"key":"lsfilter","block":1,"topic":"ingest","q":"Which stage of a Logstash pipeline parses and changes events?","ko":"Logstash 파이프라인에서 이벤트를 파싱하고 가공하는 단계는?","answer":"filter","wrong":["input","output"],"why":"Inputs generate events, filters modify them and outputs ship them elsewhere.","whyKo":"input이 이벤트를 만들고 filter가 가공한 뒤 output이 다른 곳으로 보내요.","spoken":"Which Logstash stage changes the events?","doc":"reference/logstash/how-logstash-works","quote":"Inputs generate events, filters modify them, and outputs ship them elsewhere."},
{"key":"lsoptional","block":1,"topic":"ingest","hard":true,"q":"Which Logstash pipeline stage is optional?","ko":"Logstash 파이프라인에서 생략할 수 있는 단계는?","answer":"filter","wrong":["input","output"],"why":"A pipeline needs an input and an output. The filter stage is optional.","whyKo":"파이프라인에는 input과 output이 꼭 있어야 하고 filter는 선택이에요.","spoken":"Which Logstash stage can we leave out?","doc":"reference/logstash/first-event","quote":"A Logstash pipeline has two required elements, input and output, and one optional element, filter."},
{"key":"replicasetting","block":2,"topic":"cluster","hard":true,"q":"The index is already in use. Which setting can we still change?","ko":"이미 사용 중인 인덱스에서도 바꿀 수 있는 설정은?","answer":"number_of_replicas","wrong":["number_of_shards","routing_partition_size"],"why":"number_of_replicas is a dynamic setting. number_of_shards can only be set when the index is created.","whyKo":"number_of_replicas는 dynamic 설정이라 운영 중에도 바꿀 수 있어요. number_of_shards는 인덱스를 만들 때만 정할 수 있어요.","spoken":"The index is live. Which setting can we still change?","doc":"reference/elasticsearch/index-settings/index-modules#dynamic-index-settings","quote":"Below is a list of all dynamic index settings that are not associated with any specific index module:"},
{"key":"shardsat","block":2,"topic":"cluster","q":"When do we set the number of primary shards for an index?","ko":"인덱스의 기본 샤드 수는 언제 정하나요?","answer":"At index creation","wrong":["On every refresh","When a node joins","At each snapshot"],"answerKo":"인덱스를 만들 때","wrongKo":["refresh할 때마다","노드가 추가될 때","snapshot을 만들 때"],"why":"index.number_of_shards can only be set when the index is created.","whyKo":"index.number_of_shards는 인덱스를 만들 때만 지정할 수 있어요.","spoken":"When do we set the primary shard count?","doc":"reference/elasticsearch/index-settings/index-modules#static-index-settings","quote":"This setting can only be set at index creation time. It cannot be changed on a closed index."},
{"key":"snapshot","block":2,"topic":"lifecycle","q":"We need a backup of the running cluster. What do we take?","ko":"운영 중인 클러스터를 백업하려면 무엇을 만들까요?","answer":"A snapshot","wrong":["A replica","A refresh","A rollover"],"answerKo":"snapshot","wrongKo":["replica","refresh","rollover"],"why":"A snapshot is a backup of a running Elasticsearch cluster.","whyKo":"snapshot은 운영 중인 Elasticsearch 클러스터의 백업이에요.","spoken":"Back up the running cluster. What do we take?","doc":"deploy-manage/tools/snapshot-and-restore","quote":"A snapshot is a backup of a running Elasticsearch cluster."},
{"key":"repo","block":2,"topic":"lifecycle","q":"Where are snapshots stored?","ko":"snapshot은 어디에 저장되나요?","answer":"A snapshot repository","wrong":["A replica shard","The Kibana server","The ingest pipeline"],"answerKo":"snapshot repository","wrongKo":["replica 샤드","Kibana 서버","ingest pipeline"],"why":"Snapshots go to an off-cluster storage location called a snapshot repository.","whyKo":"snapshot은 클러스터 밖의 저장소인 snapshot repository에 저장돼요.","spoken":"Where do the snapshots go?","doc":"deploy-manage/tools/snapshot-and-restore#snapshot-workflow","quote":"Elasticsearch stores snapshots in an off-cluster storage location called a snapshot repository."},
{"key":"datanode","block":2,"topic":"cluster","q":"Which node role holds shards and runs searches on them?","ko":"샤드를 보관하고 검색을 처리하는 노드 역할은?","answer":"data","wrong":["master","ingest","ml"],"why":"Data nodes hold the shards and handle CRUD, search and aggregations.","whyKo":"data 노드가 샤드를 보관하고 CRUD, 검색, 집계를 처리해요.","spoken":"Which node role holds the shards?","doc":"deploy-manage/distributed-architecture/clusters-nodes-shards/node-roles#data-nodes","quote":"Data nodes hold the shards that contain the documents you have indexed. Data nodes handle data related operations like CRUD, search, and aggregations."},
{"key":"geopoint","block":3,"topic":"mapping","q":"Ship positions arrive as latitude and longitude. Which field type fits?","ko":"선박 위치가 위도와 경도로 들어와요. 어떤 필드 타입이 맞을까요?","answer":"geo_point","wrong":["keyword","text","date"],"why":"A geo_point field accepts latitude and longitude pairs.","whyKo":"geo_point 필드는 위도와 경도 쌍을 저장해요.","spoken":"Latitude and longitude. Which field type?","doc":"reference/elasticsearch/mapping-reference/geo-point","quote":"Fields of type geo_point accept latitude-longitude pairs"},
{"key":"dynamic","block":3,"topic":"mapping","q":"A document arrives with a field that has no mapping yet. What happens by default?","ko":"매핑에 없는 필드가 들어오면 기본적으로 어떻게 되나요?","answer":"The field is added","wrong":["The document is rejected","The field is dropped"],"answerKo":"필드가 자동으로 추가됨","wrongKo":["문서가 거부됨","필드가 버려짐"],"why":"By default, Elasticsearch adds a new field to the mapping when it finds one in a document.","whyKo":"Elasticsearch는 문서에서 새 필드를 찾으면 기본적으로 매핑에 추가해요.","spoken":"A new field shows up. What happens?","doc":"manage-data/data-store/mapping/dynamic-field-mapping","quote":"When Elasticsearch detects a new field in a document, it dynamically adds the field to the type mapping by default."},
{"key":"multifield","block":3,"topic":"mapping","hard":true,"q":"Dynamic mapping sees the string \"Busan\". What mapping does it create?","ko":"dynamic mapping이 문자열 \"Busan\"을 받으면 어떤 매핑을 만들까요?","answer":"text + keyword sub-field","wrong":["keyword only","integer","date"],"answerKo":"text + keyword 하위 필드","wrongKo":["keyword만","integer","date"],"why":"A string that isn't detected as a date or number becomes a text field with a .keyword sub-field.","whyKo":"날짜나 숫자로 인식되지 않는 문자열은 text 필드와 .keyword 하위 필드로 매핑돼요.","spoken":"A new string arrives. What mapping do we get?","doc":"manage-data/data-store/mapping/dynamic-field-mapping","quote":"text with a .keyword sub-field"},
{"key":"grok","block":4,"topic":"ingest","q":"Which processor extracts fields using regular expressions?","ko":"정규식 기반 패턴으로 필드를 추출하는 프로세서는?","answer":"grok","wrong":["dissect","lowercase","convert"],"why":"A grok pattern works like a regular expression. Dissect doesn't use regular expressions.","whyKo":"grok 패턴은 정규식처럼 동작해요. dissect는 정규식을 쓰지 않아요.","spoken":"We need regular expressions. Which processor?","doc":"reference/ingest-processor/grok-processor","quote":"A grok pattern is like a regular expression that supports aliased expressions that can be reused."},
{"key":"date","block":4,"topic":"ingest","q":"Which processor parses a date string and sets @timestamp?","ko":"날짜 문자열을 파싱해서 @timestamp에 넣는 프로세서는?","answer":"date","wrong":["convert","dissect","lowercase"],"why":"By default, the date processor writes the parsed date to @timestamp.","whyKo":"date 프로세서는 파싱한 날짜를 기본적으로 @timestamp 필드에 넣어요.","spoken":"Parse the time into the timestamp field.","doc":"reference/ingest-processor/date-processor","quote":"By default, the date processor adds the parsed date as a new field called @timestamp."},
{"key":"rename","block":4,"topic":"ingest","q":"Change the field name host_name to host.name. Which processor?","ko":"host_name 필드 이름을 host.name으로 바꾸려면?","answer":"rename","wrong":["set","remove","convert"],"why":"Rename changes the name of an existing field.","whyKo":"rename은 기존 필드의 이름을 바꿔요.","spoken":"Change the field name. Which processor?","doc":"reference/ingest-processor/rename-processor","quote":"Renames an existing field."},
{"key":"remove","block":4,"topic":"ingest","q":"Drop the temporary debug field before indexing. Which processor?","ko":"색인하기 전에 임시 debug 필드를 지우려면?","answer":"remove","wrong":["rename","set","dissect"],"why":"Remove deletes existing fields.","whyKo":"remove는 기존 필드를 삭제해요.","spoken":"Drop the debug field before indexing.","doc":"reference/ingest-processor/remove-processor","quote":"Removes existing fields."},
{"key":"set","block":4,"topic":"ingest","q":"Add env: prod to every document. Which processor?","ko":"모든 문서에 env: prod 필드를 넣으려면?","answer":"set","wrong":["remove","rename","dissect"],"why":"Set adds a field with a value. If the field exists, it replaces the value.","whyKo":"set은 필드에 값을 넣고, 필드가 이미 있으면 값을 바꿔요.","spoken":"Tag every document with env prod.","doc":"reference/ingest-processor/set-processor","quote":"Sets one field and associates it with the specified value. If the field already exists, its value will be replaced with the provided one."},
{"key":"ingestnode","block":4,"topic":"cluster","q":"Which node role runs ingest pipelines?","ko":"ingest pipeline을 실행하는 노드 역할은?","answer":"ingest","wrong":["master","ml","transform"],"why":"Ingest nodes run ingest pipelines made of one or more processors.","whyKo":"ingest 노드가 프로세서로 구성된 ingest pipeline을 실행해요.","spoken":"Which node role runs the pipelines?","doc":"deploy-manage/distributed-architecture/clusters-nodes-shards/node-roles#ingest-node","quote":"Ingest nodes can run ingest pipelines, which consist of one or more ingest processors."},
{"key":"eval","block":5,"topic":"esql","q":"Which ES|QL command adds a column with a calculated value?","ko":"계산한 값을 새 열로 추가하는 ES|QL 명령은?","answer":"EVAL","wrong":["KEEP","WHERE","LIMIT"],"why":"EVAL appends new columns with calculated values.","whyKo":"EVAL은 계산한 값을 새 열로 추가해요.","spoken":"Add a calculated column. Which command?","doc":"reference/query-languages/esql/commands/eval","quote":"The EVAL processing command enables you to append new columns with calculated values."},
{"key":"keep","block":5,"topic":"esql","q":"Show only the port and n columns. Which ES|QL command?","ko":"port와 n 열만 보려면 어떤 ES|QL 명령을 쓸까요?","answer":"KEEP","wrong":["LIMIT","WHERE","EVAL"],"why":"KEEP sets which columns are returned and in what order.","whyKo":"KEEP은 결과에 남길 열과 그 순서를 정해요.","spoken":"Show only the port and the count.","doc":"reference/query-languages/esql/commands/keep","quote":"The KEEP processing command enables you to specify what columns are returned and the order in which they are returned."},
{"key":"from","block":5,"topic":"esql","q":"Which command starts an ES|QL query that reads the logs index?","ko":"logs 인덱스를 읽는 ES|QL 쿼리는 어떤 명령으로 시작할까요?","answer":"FROM","wrong":["KEEP","STATS","SORT"],"why":"FROM is a source command. It returns data from an index, data stream or alias.","whyKo":"FROM은 source 명령이에요. 인덱스, data stream, alias에서 데이터를 가져와요.","spoken":"How does the query start?","doc":"reference/query-languages/esql/commands/from","quote":"The FROM source command returns a table with data from an index, data stream, alias, view or subquery."},
{"key":"drop","block":5,"topic":"esql","q":"Remove the debug column from the results. Which ES|QL command?","ko":"결과에서 debug 열을 빼려면 어떤 ES|QL 명령을 쓸까요?","answer":"DROP","wrong":["LIMIT","SORT","EVAL"],"why":"DROP removes one or more columns.","whyKo":"DROP은 열을 하나 이상 제거해요.","spoken":"Remove the debug column.","doc":"reference/query-languages/esql/commands/drop","quote":"The DROP processing command removes one or more columns."},
{"key":"boolfilter","block":6,"topic":"dsl","hard":true,"q":"Match status: open without changing the relevance score. Which bool clause?","ko":"relevance score에 영향 없이 status: open 조건만 걸려면 bool의 어떤 절을 쓸까요?","answer":"filter","wrong":["must","should"],"why":"A filter clause must match, but its score is ignored.","whyKo":"filter 절은 반드시 일치해야 하지만 점수 계산에는 반영되지 않아요.","spoken":"Filter without touching the score.","doc":"reference/query-languages/query-dsl/query-dsl-bool-query","quote":"The clause (query) must appear in matching documents. However unlike must the score of the query will be ignored."},
{"key":"mustnot","block":6,"topic":"dsl","q":"Leave out reports whose status is closed. Which bool clause?","ko":"status가 closed인 보고서를 빼려면 bool의 어떤 절을 쓸까요?","answer":"must_not","wrong":["filter","should","must"],"why":"Documents that match a must_not clause are left out.","whyKo":"must_not 절에 맞는 문서는 결과에서 빠져요.","spoken":"Leave out the closed reports.","doc":"reference/query-languages/query-dsl/query-dsl-bool-query","quote":"The clause (query) must not appear in the matching documents."},
{"key":"range","block":6,"topic":"dsl","q":"Find depths from 10 to 20 meters. Which query?","ko":"수심이 10~20미터인 기록을 찾을 쿼리는?","answer":"range","wrong":["term","match","exists"],"why":"A range query returns documents with values inside the given range.","whyKo":"range 쿼리는 지정한 범위 안의 값을 가진 문서를 찾아요.","spoken":"Depths from ten to twenty. Which query?","doc":"reference/query-languages/query-dsl/query-dsl-range-query","quote":"Returns documents that contain terms within a provided range."},
{"key":"datastream","block":7,"topic":"lifecycle","q":"Logs are append-only time series. What gives us one name over many backing indices?","ko":"계속 쌓이기만 하는 시계열 로그를 여러 인덱스에 나눠 저장하면서 이름 하나로 쓰려면?","answer":"A data stream","wrong":["A snapshot","A data view","An ingest pipeline"],"answerKo":"data stream","wrongKo":["snapshot","data view","ingest pipeline"],"why":"A data stream stores data across backing indices and gives you one name for requests.","whyKo":"data stream은 데이터를 여러 backing index에 나눠 저장하면서 요청할 때는 이름 하나로 쓰게 해 줘요.","spoken":"One name for all the log indices. What is it?","doc":"manage-data/data-store/data-streams","quote":"It stores data across multiple backing indices while giving you a single named resource to use for requests."},
{"key":"rollover","block":7,"topic":"lifecycle","hard":true,"q":"What happens when a data stream rolls over?","ko":"data stream을 rollover하면 어떤 일이 생기나요?","answer":"A new write index","wrong":["Old data is deleted","A snapshot is taken","Replicas are removed"],"answerKo":"새 write index 생성","wrongKo":["예전 데이터 삭제","snapshot 생성","replica 제거"],"why":"Rollover creates a new backing index that becomes the write index.","whyKo":"rollover를 하면 새 backing index가 만들어지고 그 인덱스가 write index가 돼요.","spoken":"The stream rolled over. What changed?","doc":"manage-data/data-store/data-streams#rollover","quote":"A rollover creates a new backing index that becomes the stream's new write index."},
{"key":"ilmdelete","block":7,"topic":"lifecycle","q":"Which ILM phase removes indices we no longer need?","ko":"더 이상 필요 없는 인덱스를 지우는 ILM 단계는?","answer":"delete","wrong":["hot","warm","cold"],"why":"In the delete phase, the index is no longer needed and can be removed.","whyKo":"delete 단계는 더 이상 필요 없는 인덱스를 지우는 단계예요.","spoken":"Which phase removes old indices?","doc":"manage-data/lifecycle/index-lifecycle-management/index-lifecycle","quote":"Delete: The index is no longer needed and can safely be removed."},
{"key":"ilmhot","block":7,"topic":"lifecycle","q":"Which ILM phase holds indices that are still written and queried?","ko":"계속 쓰고 조회하는 인덱스는 ILM의 어느 단계에 있을까요?","answer":"hot","wrong":["delete","cold","frozen"],"why":"In the hot phase, the index is still being updated and queried.","whyKo":"hot 단계의 인덱스는 계속 업데이트되고 조회돼요.","spoken":"Still writing and searching. Which phase?","doc":"manage-data/lifecycle/index-lifecycle-management/index-lifecycle","quote":"Hot: The index is actively being updated and queried."},
{"key":"terms","block":8,"topic":"dsl","q":"Count reports per port with Query DSL. Which aggregation?","ko":"Query DSL로 항구별 보고서 수를 세려면 어떤 집계를 쓸까요?","answer":"terms","wrong":["avg","max","date_histogram"],"why":"A terms aggregation builds one bucket per unique value.","whyKo":"terms 집계는 고유한 값마다 버킷을 하나씩 만들어요.","spoken":"Count the reports for each port.","doc":"reference/aggregations/search-aggregations-bucket-terms-aggregation","quote":"A multi-bucket value source based aggregation where buckets are dynamically built - one per unique value."},
{"key":"datehisto","block":8,"topic":"dsl","q":"Show reports in hourly buckets. Which aggregation?","ko":"보고서를 1시간 단위로 묶어 보려면 어떤 집계를 쓸까요?","answer":"date_histogram","wrong":["terms","avg","sum"],"why":"date_histogram puts date values into time buckets, such as one bucket per hour.","whyKo":"date_histogram은 날짜 값을 1시간 같은 시간 단위 버킷으로 묶어요.","spoken":"Group the reports by hour.","doc":"reference/aggregations/search-aggregations-bucket-datehistogram-aggregation","quote":"This multi-bucket aggregation is similar to the normal histogram, but it can only be used with date or date range values."},
{"key":"avg","block":8,"topic":"dsl","q":"We need the average wind speed of all reports. Which aggregation?","ko":"전체 보고서의 평균 풍속을 구하려면 어떤 집계를 쓸까요?","answer":"avg","wrong":["terms","max","date_histogram"],"why":"avg computes the average of numeric values.","whyKo":"avg는 숫자 값의 평균을 계산해요.","spoken":"What's the average wind speed?","doc":"reference/aggregations/search-aggregations-metrics-avg-aggregation","quote":"A single-value metrics aggregation that computes the average of numeric values that are extracted from the aggregated documents."},
{"key": "ilmwarm", "block": 7, "topic": "lifecycle", "q": "Writes have mostly stopped, but people still search the index. Which ILM phase fits?", "ko": "쓰기는 거의 끝났지만 아직 자주 조회하는 인덱스는 ILM의 어느 단계가 맞을까요?", "answer": "warm", "wrong": ["hot", "delete", "frozen"], "why": "In the warm phase, the index is updated rarely or not at all but is still queried.", "whyKo": "warm 단계의 인덱스는 거의 업데이트되지 않지만 계속 조회돼요.", "spoken": "Few writes, still searched. Which phase?", "doc": "manage-data/lifecycle/index-lifecycle-management/index-lifecycle#warm-phase", "quote": "Warm: The index is updated infrequently or not at all, but is still being queried."},
{"key": "shrink", "block": 7, "topic": "lifecycle", "hard": true, "q": "An old index needs fewer primary shards. Which ILM action does that?", "ko": "오래된 인덱스의 기본 샤드 수를 줄이려면 ILM의 어떤 action을 쓸까요?", "answer": "shrink", "wrong": ["force merge", "rollover", "allocate"], "why": "Shrink blocks writes on the index and shrinks it into a new index with fewer primary shards.", "whyKo": "shrink는 인덱스 쓰기를 막고 기본 샤드 수가 더 적은 새 인덱스로 줄여요.", "spoken": "Fewer primary shards on the old index.", "doc": "manage-data/lifecycle/index-lifecycle-management/index-lifecycle#warm-phase", "quote": "Blocks writes on a source index and shrinks it into a new index with fewer primary shards."},
{"key": "forcemerge", "block": 2, "topic": "lifecycle", "q": "Reduce the number of segments in each shard. Which ILM action?", "ko": "샤드마다 segment 수를 줄이려면 ILM의 어떤 action을 쓸까요?", "answer": "force merge", "wrong": ["shrink", "rollover", "migrate"], "why": "Force merge reduces the number of segments in each shard by merging some of them.", "whyKo": "force merge는 segment 일부를 합쳐서 샤드마다 segment 수를 줄여요.", "spoken": "Fewer segments in each shard. Which action?", "doc": "manage-data/lifecycle/index-lifecycle-management/index-lifecycle#hot-phase", "quote": "Reduces the number of segments in each shard by merging some of them together."}
]
// end of bankCalls
const callTopics=[
 ['stack','Elastic Stack','Stack 기본'],['fleet','Fleet & Agent','Fleet·Agent'],['ingest','Ingest','수집 파이프라인'],['mapping','Mappings','매핑'],
 ['esql','ES|QL','ES|QL'],['dsl','Query DSL','Query DSL'],['cluster','Cluster','클러스터'],['lifecycle','Data lifecycle','데이터 관리']
]
// Topic and difficulty of the 27 original skills. Ids 27-80 repeat them with new situations.
const skillTopic=['stack','stack','stack','fleet','ingest','stack','cluster','cluster','cluster','mapping','mapping','mapping','ingest','ingest','ingest','esql','esql','esql','dsl','dsl','mapping','fleet','ingest','fleet','esql','esql','cluster']
const hardCalls=new Set([34,61,72,73,75])
const callMeta=[]
const bankStart=calls.length
for(let id=0;id<bankStart;id++){
 const [path,quote]=callProof[id]
 calls[id][5]=refs.includes(path)?refs.indexOf(path):refs.push(path)-1
 callMeta[id]={family:'s'+id%27,block:Math.floor((id%27)/3),topic:skillTopic[id%27],hard:hardCalls.has(id),quote}
}
for(const row of bankCalls){
 const id=calls.length,pick=(en,kr)=>ko&&kr?kr:en
 const ref=refs.includes(row.doc)?refs.indexOf(row.doc):refs.push(row.doc)-1
 calls.push([pick(row.q,row.ko),pick(row.answer,row.answerKo),...pick(row.wrong,row.wrongKo).slice(0,2),pick(row.why,row.whyKo),ref])
 callMeta[id]={family:row.key,block:row.block,topic:row.topic,hard:!!row.hard,quote:row.quote,wrong:pick(row.wrong,row.wrongKo)}
 if(ko&&radioLines['q'+id])radioLines['q'+id][1]=row.ko
}
const callCount=calls.length
const docUrl=id=>'https://www.elastic.co/docs/'+refs[calls[id][5]]
const escText=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c])
// The official sentence behind an answer, quoted in English with a link to the page.
function proofBox(quote,url){
 return '<blockquote class="proof"><small>'+T('Elastic Docs says','공식 문서 원문')+'</small><span>“'+escText(quote)+'”</span><a href="'+url+'" target="_blank" rel="noopener noreferrer">'+escText(url.replace('https://www.elastic.co/docs/','elastic.co/docs/'))+'</a></blockquote>'
}
const callProofBox=id=>proofBox(callMeta[id].quote,docUrl(id))

// Progress for every call: when it was last asked, how often it was right or wrong.
const bookKey='signalHarbor:callBook'
let bookCache=null
function book(){
 if(bookCache)return bookCache
 let data=null
 try{data=JSON.parse(localStorage.getItem(bookKey))}catch{}
 bookCache=Object.assign({seen:{},right:{},wrong:{},last:{},streak:0,best:0,daily:{}},data||{})
 return bookCache
}
function storeBook(){try{localStorage.setItem(bookKey,JSON.stringify(book()))}catch{}}
function callIsNew(id){return !book().seen[id]}
function noteAnswer(id,correct,now=Date.now()){
 const b=book(),fresh=!b.seen[id],firstSolve=correct&&!b.right[id]
 const tierBefore=firstSolve?captainTier():0
 b.seen[id]=now
 b[correct?'right':'wrong'][id]=(b[correct?'right':'wrong'][id]||0)+1
 b.last[id]=correct?1:0
 b.streak=correct?b.streak+1:0;b.best=Math.max(b.best,b.streak)
 storeBook()
 // Moments worth a fanfare: a topic fully solved, a new captain rank, a long answer streak.
 if(firstSolve){
  const topic=callMeta[id].topic,t=bookStats().topics.find(t=>t.key===topic)
  if(t.solved===t.total)celebrate(T('Topic complete · ','주제 완성 · ')+topicName(topic)+' '+t.total+' / '+t.total)
  const tier=captainTier()
  if(tier>tierBefore&&career().won)celebrate(T('New rank · ','등급 상승 · ')+T(captainTiers[tier][0],captainTiers[tier][1]))
 }
 if([3,5,10,20,30].includes(b.streak))celebrate(T(b.streak+' correct in a row','연속 정답 '+b.streak+'개'),'streak')
 return fresh
}
const toastQueue=[]
let toastBusy=false
function celebrate(text,kind='gold'){
 if(typeof document==='undefined')return
 toastQueue.push([text,kind]);if(!toastBusy)nextToast()
}
function nextToast(){
 const item=toastQueue.shift()
 if(!item){toastBusy=false;return}
 toastBusy=true
 const el=document.createElement('div');el.className='toast '+item[1];el.setAttribute('role','status');el.textContent=({gold:'★ ',streak:'🔥 ',wave:'🌊 '}[item[1]]||'')+item[0]
 // A dialog sits in the top layer, so the toast goes inside it while one is open.
 ;($('modal').open?$('modal'):document.body).append(el)
 if(typeof chime==='function')chime(item[1]==='gold'?'won':item[1]==='wave'?'launch':'cell')
 setTimeout(()=>{el.classList.add('out');setTimeout(()=>{el.remove();nextToast()},380)},2600)
}
function bookStats(){
 const b=book(),ids=[...Array(callCount).keys()]
 const found=ids.filter(i=>b.seen[i]).length,solved=ids.filter(i=>b.right[i]).length
 const right=ids.reduce((s,i)=>s+(b.right[i]||0),0),wrong=ids.reduce((s,i)=>s+(b.wrong[i]||0),0)
 const topics=callTopics.map(([key])=>{
  const list=ids.filter(i=>callMeta[i].topic===key)
  return {key,total:list.length,found:list.filter(i=>b.seen[i]).length,solved:list.filter(i=>b.right[i]).length}
 })
 return {found,solved,total:callCount,answered:right+wrong,accuracy:right+wrong?Math.round(right*100/(right+wrong)):0,best:b.best,topics}
}

// Pick three calls for a patrol. Missed calls come back first, then calls never asked,
// then the ones asked longest ago. Calls from different skills are preferred.
function blockOf(i){return Math.floor(cardIds(i)[0]/3)}
function poolFor(i,open){
 const block=blockOf(i)
 return [...Array(callCount).keys()].filter(id=>open||callMeta[id].block===block)
}
function rankCalls(ids,rng){
 const b=book(),latest={}
 for(const id of ids){const f=callMeta[id].family;if(b.seen[id]&&!(b.seen[latest[f]]>=b.seen[id]))latest[f]=id}
 // A skill whose latest answer was wrong comes back first, as another version of the call when one exists.
 // An older miss is asked again as soon as unseen calls would be.
 const missed=new Set(Object.values(latest).filter(id=>b.last[id]===0).map(id=>callMeta[id].family))
 return ids.map(id=>({id,group:missed.has(callMeta[id].family)?(b.last[id]===0?1:0):!b.seen[id]||b.last[id]===0?2:3,age:b.seen[id]||0,salt:rng()}))
  .sort((x,y)=>x.group-y.group||x.age-y.age||x.salt-y.salt)
}
function pickCalls(i,n,rng=Math.random){
 const base=cardIds(i)
 // The first trip teaches the stage's three skills. Each can appear in any of its three versions.
 if(!n)return base.map(id=>rankCalls([id,id+27,id+54],rng)[0].id)
 const ranked=rankCalls(poolFor(i,career().won&&rng()<.5),rng),keys=[]
 // Fresh calls beat topic spread: a second version of a skill is fine if every other choice was already asked.
 const take=(fresh,spread)=>{for(const {id,group} of ranked){
  if(keys.length===3)return
  if(keys.includes(id)||(fresh&&group>2)||(spread&&keys.some(k=>callMeta[k].family===callMeta[id].family)))continue
  keys.push(id)
 }}
 take(true,true);take(true,false);take(false,true);take(false,false)
 return keys
}
const rotationPlan=incidentPlan
incidentPlan=function(i,n,missed=0,rng=Math.random){
 const plan=rotationPlan(i,n,missed,rng)
 plan.keys=pickCalls(i,n,rng)
 return plan
}
// Wrong options rotate between trips when a call has more than two.
function dealOptions(id,rng){
 const spare=callMeta[id].wrong
 if(!spare||spare.length<3)return
 const deck=spare.slice()
 for(let k=deck.length-1;k>0;k--){const j=Math.floor(rng()*(k+1));[deck[k],deck[j]]=[deck[j],deck[k]]}
 calls[id][2]=deck[0];calls[id][3]=deck[1]
}
const plannedVoyage=prepareVoyage
prepareVoyage=function(i,easy,plan,rng=Math.random){
 plan.keys.forEach(id=>dealOptions(id,rng))
 const g=plannedVoyage(i,easy,plan,rng)
 g.events.filter(e=>e.type==='gate').forEach((gate,j)=>{
  const id=plan.keys[j]
  Object.assign(gate,{question:id,answers:gate.ids.map(k=>calls[id][k]),hard:callMeta[id].hard})
 })
 g.newCalls=0
 return g
}
const countMistake=accountForCall
accountForCall=function(g,h){
 if(!g.endless&&h.id<bankStart&&cardIds(g.index).includes(h.id%27))countMistake(g,h)
 if(noteAnswer(h.id,h.correct))g.newCalls=(g.newCalls||0)+1
}

// ---- Call log: every call in the bank, grouped by topic ----
function stageOfBlock(block){return courses.findIndex((_,i)=>blockOf(i)===block)}
function topicName(key){const t=callTopics.find(t=>t[0]===key);return ko?t[2]:t[1]}
function meter(n,total){return '<i class="meterBar"><b style="width:'+(total?n*100/total:0)+'%"></b></i>'}
function callLog(open){
 const b=book(),s=bookStats(),day=dailyRecord()
 const tiles=s.topics.map(t=>'<button class="topicTile" onclick="document.getElementById(\'topic-'+t.key+'\').open=true;document.getElementById(\'topic-'+t.key+'\').scrollIntoView({block:\'start\'})"><b>'+(t.solved===t.total?'🏅 ':'')+topicName(t.key)+'</b>'+meter(t.solved,t.total)+'<small>'+(t.solved===t.total?T('Complete','완성'):t.solved+' / '+t.total)+'</small></button>').join('')
 const groups=callTopics.map(([key])=>{
  const ids=[...Array(callCount).keys()].filter(id=>callMeta[id].topic===key)
  const rows=ids.map(id=>{
   const c=calls[id],seen=!!b.seen[id],solved=!!b.right[id],stage=stageOfBlock(callMeta[id].block)+1
   if(!seen)return '<li class="callRow locked"><i>?</i><span>'+T('Not received yet · Replay stage '+stage+' to get it','아직 받지 못한 무전 · '+stage+'단계에 다시 출동하면 받을 수 있어요')+'</span></li>'
   return '<li class="callRow"><details><summary><i class="'+(solved?'good':'missed')+'">'+(solved?'✓':'!')+'</i><span>'+escText(c[0])+(callMeta[id].hard?' <em>★</em>':'')+'</span></summary><div class="callBody"><p><b>'+T('Answer','정답')+' · '+escText(c[1])+'</b></p><p>'+escText(c[4])+'</p>'+callProofBox(id)+'</div></details></li>'
  }).join('')
  const t=s.topics.find(t=>t.key===key)
  return '<details class="topicGroup" id="topic-'+key+'"'+(open===key?' open':'')+'><summary><b>'+topicName(key)+'</b><span>'+t.found+' / '+t.total+T(' found',' 발견')+'</span></summary><ul>'+rows+'</ul></details>'
 }).join('')
 sheet(T('Call log','무전 도감'),'<div class="callLog"><div class="logHead"><div><b>'+s.solved+'</b><small>/ '+s.total+T(' solved',' 해결')+'</small></div><div><b>'+s.found+'</b><small>'+T('found','발견')+'</small></div><div><b>'+(s.answered?s.accuracy+'%':'–')+'</b><small>'+T('accuracy','정답률')+'</small></div><div><b>'+s.best+'</b><small>'+T('best streak','최고 연속 정답')+'</small></div></div>'+
 '<button class="primary dailyCta" onclick="dailyWatch()">'+(day.today?T('Today’s watch · done · ','오늘의 당직 · 완료 · ')+day.today+T(' pts','점'):T('Start today’s watch · 5 calls','오늘의 당직 시작 · 5문제'))+(day.streak?' · 🔥'+day.streak:'')+'</button>'+
 nextGoal(s)+'<p class="minor">'+T('Replays pull calls you missed or haven’t seen yet. Every answer links to the Elastic Docs page that states it.','재출동하면 틀렸거나 아직 안 본 무전이 먼저 나와요. 모든 정답에는 근거가 되는 공식 문서 문장을 함께 붙였어요.')+'</p><div class="topicTiles">'+tiles+'</div>'+groups+'</div>')
}

function nextGoal(s){
 const open=s.topics.filter(t=>t.solved<t.total).sort((a,b)=>(a.total-a.solved)-(b.total-b.solved))[0]
 if(!open)return '<p class="nextGoal">'+T('Every topic is complete. You hold every medal in the log.','모든 주제를 완성했어요. 도감의 메달을 전부 모았어요.')+'</p>'
 const left=open.total-open.solved
 return '<p class="nextGoal">'+T('Closest medal · '+topicName(open.key)+', '+left+' more to solve','가장 가까운 메달 · '+topicName(open.key)+', '+left+'문제 남음')+'</p>'
}
// ---- Today's watch: five calls picked from the date, the same for every player that day ----
function seeded(text){
 let h=2166136261
 for(const ch of text)h=Math.imul(h^ch.charCodeAt(0),16777619)
 return ()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
}
function dayKey(d=new Date()){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function shuffled(list,rng){const a=list.slice();for(let k=a.length-1;k>0;k--){const j=Math.floor(rng()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a}
function dailySet(day){
 const rng=seeded('signal-harbor:'+day)
 return shuffled(callTopics.map(t=>t[0]),rng).slice(0,5).map(topic=>{
  const ids=[...Array(callCount).keys()].filter(id=>callMeta[id].topic===topic)
  const id=ids[Math.floor(rng()*ids.length)]
  const wrong=callMeta[id].wrong?shuffled(callMeta[id].wrong,rng).slice(0,2):[calls[id][2],calls[id][3]]
  const options=shuffled([calls[id][1],...wrong],rng)
  return {id,options,answer:options.indexOf(calls[id][1])}
 })
}
function dailyRecord(){
 const d=book().daily,today=dayKey(),y=new Date();y.setDate(y.getDate()-1)
 const alive=d.last===today||d.last===dayKey(y)
 return {today:d.scores?.[today]??null,streak:alive?d.streak||0:0,longest:d.longest||0}
}
const dailyTime=15
let daily=null
function dailyWatch(practice){
 const day=dayKey()
 if(daily?.timer)clearInterval(daily.timer)
 daily={day,set:dailySet(day),n:0,points:0,right:0,combo:0,practice:practice||dailyRecord().today!=null,log:[]}
 dailyAsk()
}
function dailyAsk(){
 const q=daily.set[daily.n],c=calls[q.id]
 daily.left=dailyTime;daily.locked=false;daily.tick=0
 sheet(T('Today’s watch','오늘의 당직')+' · '+daily.day,'<div class="dailyCall"><div class="dailySteps">'+daily.set.map((_,k)=>'<i class="'+(k<daily.n?(daily.log[k]?'good':'missed'):k===daily.n?'now':'')+'"></i>').join('')+'</div>'+
 '<div class="bar mono"><span>'+topicName(callMeta[q.id].topic)+(callMeta[q.id].hard?' · ★ '+T('hard','고난도'):'')+'</span><span id="dailyClock">'+dailyTime+'s</span></div><i class="dailyFuse"><b id="dailyFuse"></b></i>'+
 '<h2>'+escText(c[0])+'</h2><div class="dailyOptions">'+q.options.map((o,k)=>'<button onclick="dailyAnswer('+k+')"><kbd>'+(k+1)+'</kbd>'+escText(o)+'</button>').join('')+'</div><div id="dailyResult"></div></div>')
 const dlg=$('modal')
 dlg.addEventListener('close',()=>{if(daily?.timer){clearInterval(daily.timer);daily.timer=null}},{once:true})
 daily.timer=setInterval(()=>{
  daily.left=Math.max(0,daily.left-.1)
  const fuse=$('dailyFuse');if(!fuse){clearInterval(daily.timer);return}
  const sec=Math.ceil(daily.left)
  if(daily.left<=5&&sec!==daily.tick){daily.tick=sec;fuse.parentNode.classList.add('low');if(typeof chime==='function')chime('move')}
  fuse.style.width=daily.left*100/dailyTime+'%';$('dailyClock').textContent=sec+'s'
  if(!daily.left)dailyAnswer(-1)
 },100)
}
function dailyAnswer(k){
 if(!daily||daily.locked)return
 daily.locked=true;clearInterval(daily.timer);daily.timer=null
 const q=daily.set[daily.n],c=calls[q.id],ok=k===q.answer
 daily.combo=ok?daily.combo+1:0
 // Back-to-back correct answers multiply the points: x1.2 from the second, x1.5 from the third, x2 from the fourth.
 const mult=[1,1,1.2,1.5,2][Math.min(daily.combo,4)]
 const gain=ok?Math.round((100+daily.left/dailyTime*50)*mult)+(callMeta[q.id].hard?50:0):0
 daily.points+=gain;daily.right+=ok;daily.log.push(ok)
 noteAnswer(q.id,ok)
 if(typeof chime==='function')chime(ok?'gate':'hit')
 document.querySelectorAll('.dailyOptions button').forEach((b,j)=>{b.disabled=true;b.classList.toggle('hit',j===q.answer);b.classList.toggle('miss',j===k&&!ok)})
 $('dailyResult').innerHTML='<p class="'+(ok?'pass':'issue')+'"><b>'+(ok?T('Correct · +','정답 · +')+gain+(mult>1?T(' · combo ×',' · 콤보 ×')+mult:''):(k<0?T('Time’s up · ','시간 초과 · '):T('Not quite · ','아쉬워요 · '))+T('Answer: ','정답은 ')+escText(c[1]))+'</b><br>'+escText(c[4])+'</p>'+callProofBox(q.id)+
 '<button class="primary" onclick="'+(daily.n<4?'daily.n++;dailyAsk()':'dailyDone()')+'">'+(daily.n<4?T('Next call','다음 무전'):T('See result','결과 보기'))+'</button>'
}
function dailyDone(){
 const b=book(),d=b.daily,y=new Date();y.setDate(y.getDate()-1)
 let first=false,record=false
 const perfect=daily.right===5
 if(perfect)daily.points+=200
 if(!daily.practice){
  first=true
  d.scores=Object.assign({},d.scores);d.scores[daily.day]=daily.points
  // Keep two months of scores. The streak only needs the last day played.
  for(const k of Object.keys(d.scores).sort().slice(0,-60))delete d.scores[k]
  d.streak=d.last===dayKey(y)?(d.streak||0)+1:d.last===daily.day?d.streak||1:1
  d.last=daily.day;d.longest=Math.max(d.longest||0,d.streak)
  record=daily.points>(d.best||0);d.best=Math.max(d.best||0,daily.points)
  storeBook()
 }
 const rec=dailyRecord()
 if(perfect&&typeof chime==='function')chime('won')
 const share=T('Signal Harbor · Today’s watch ','Signal Harbor · 오늘의 당직 ')+daily.day+'\n'+daily.log.map(x=>x?'🟩':'🟥').join('')+' '+daily.right+'/5 · '+daily.points+T(' pts','점')+(rec.streak>1?' · 🔥'+rec.streak:'')
 sheet(T('Watch complete','당직 완료'),'<div class="dailyCall">'+(perfect?'<div class="dailyBanner">'+T('Perfect watch! +200','완벽한 당직! +200')+'</div>':'')+(record?'<div class="dailyBanner record">'+T('New best score','최고 기록 경신')+'</div>':'')+'<div class="dailyScore"><b>'+daily.points+'</b><small>'+T('points','점')+(d.best?T(' · best ',' · 최고 ')+d.best:'')+'</small></div><p class="dailyGrid">'+daily.log.map(x=>'<i class="'+(x?'good':'missed')+'"></i>').join('')+'</p>'+
 '<p>'+(first?T('Today’s score is saved. ','오늘 기록이 저장됐어요. '):T('Practice round. Today’s record stays as it was. ','연습 기록이라 오늘 점수는 바뀌지 않아요. '))+(rec.streak?T('Watch streak · ','연속 당직 · ')+rec.streak+T(rec.streak>1?' days':' day','일'):'')+'</p>'+
 '<p class="minor">'+T('A new set of five calls opens at midnight.','자정이 지나면 새 문제 5개가 열려요.')+'</p>'+
 '<button class="primary" onclick="copyText(this,'+escText(JSON.stringify(share+'\n'+shareUrl()))+')">'+T('Copy result','결과 복사')+'</button><button onclick="dailyWatch(true)">'+T('Practice again','다시 풀어 보기')+'</button><button class="flat" onclick="callLog()">'+T('Open call log','무전 도감 보기')+'</button></div>')
}
function shareUrl(){return /^https?:/.test(location.protocol)?location.origin+location.pathname+(ko?'?lang=ko':'?lang=en'):''}
function copyText(button,text){
 const done=()=>{button.textContent=T('Copied','복사했어요')}
 if(navigator.clipboard?.writeText)navigator.clipboard.writeText(text).then(done,()=>fallbackCopy(text,done))
 else fallbackCopy(text,done)
}
function fallbackCopy(text,done){
 const area=document.createElement('textarea');area.value=text;area.setAttribute('readonly','');area.style.position='fixed';area.style.opacity='0'
 $('modal').append(area);area.select()
 try{if(document.execCommand('copy'))done()}catch{}
 area.remove()
}
// Replace the open dialog's content in place so a sequence of screens doesn't reopen it.
function sheet(title,body){
 if(!$('modal').open)return modal(title,body)
 $('heading').textContent=title;$('content').innerHTML=body;$('modal').scrollTop=0
}
addEventListener('keydown',e=>{
 if(!daily||daily.locked||!$('modal').open||!document.querySelector('.dailyOptions'))return
 const k='123'.indexOf(gameKey(e))
 if(k>=0){e.preventDefault();e.stopImmediatePropagation();dailyAnswer(k)}
},true)

// ---- Captain certificate ----
const captainTiers=[['Harbor Captain','선장'],['Commodore','함대장'],['Admiral','제독']]
function captainTier(s=bookStats()){return s.solved>=s.total?2:s.solved>=Math.ceil(s.total*.6)?1:0}
function tierNote(s=bookStats()){
 const tier=captainTier(s),goal=[Math.ceil(s.total*.6),s.total][tier]
 if(tier===2)return T('Every call in the bank is solved. This is the top rank.','모든 무전을 해결했어요. 가장 높은 등급이에요.')
 const left=goal-s.solved,next=captainTiers[tier+1]
 return T('Solve '+left+' more '+(left===1?'call':'calls')+' to become '+next[0]+'.','무전 '+left+'개를 더 해결하면 '+next[1]+' 등급이 돼요.')
}
function captainSummary(){
 const s=bookStats(),tier=captainTiers[captainTier(s)]
 return '<div class="captainTier"><span class="mono">'+T('Rank','등급')+'</span><b>'+T(tier[0],tier[1])+'</b><p>'+T('Calls solved','해결한 무전')+' '+s.solved+' / '+s.total+meter(s.solved,s.total)+'</p><small>'+tierNote(s)+'</small><button class="flat" onclick="callLog()">'+T('Open call log','무전 도감 보기')+'</button></div>'
}
function certificateNo(name,s){
 let h=7;for(const ch of name+'|'+s.solved+'|'+s.accuracy+'|'+career().exp)h=(h*31+ch.charCodeAt(0))>>>0
 return 'SH-'+dayKey().replaceAll('-','')+'-'+h.toString(36).toUpperCase().slice(-5).padStart(5,'0')
}
function badgeSave(){
 const p=career();if(!p.won)return
 let name='';try{name=localStorage.getItem('signalHarbor:captainName')||''}catch{}
 sheet(T('Captain certificate','선장 인증서'),'<div class="certForm"><label for="captainName">'+T('Name on the certificate','인증서에 넣을 이름')+'</label><input id="captainName" maxlength="24" autocomplete="nickname" value="'+escText(name)+'" placeholder="'+escText(specialties[pilotId()][0])+'"><p class="minor">'+T('Saved only in this browser. Leave it empty to use your call sign.','이 브라우저에만 저장돼요. 비워 두면 콜사인이 들어가요.')+'</p><button class="primary" onclick="drawCertificate()">'+T('Make certificate','인증서 만들기')+'</button></div>')
}
function drawCertificate(){
 const input=$('captainName'),name=(input?.value||'').trim().slice(0,24)
 try{localStorage.setItem('signalHarbor:captainName',name)}catch{}
 const s=bookStats(),p=career(),tier=captainTier(s),who=name||specialties[pilotId()][0]
 const W=1400,H=900,sheetCanvas=document.createElement('canvas');sheetCanvas.width=W;sheetCanvas.height=H
 const pen=sheetCanvas.getContext('2d'),metal=['#d7a35b','#c9dcef','#ffd36e'][tier]
 const bg=pen.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#183a60');bg.addColorStop(1,'#06111f')
 pen.fillStyle=bg;pen.fillRect(0,0,W,H)
 pen.strokeStyle=metal;pen.lineWidth=5;pen.strokeRect(24,24,W-48,H-48);pen.lineWidth=1.5;pen.strokeRect(38,38,W-76,H-76)
 const text=(s,x,y,size,color,align='center',weight='bold')=>{pen.textAlign=align;pen.fillStyle=color;pen.font=weight+' '+size+'px "Trebuchet MS",Arial,sans-serif';pen.fillText(s,x,y)}
 text('S I G N A L   H A R B O R   ·   R E S C U E   A C A D E M Y',W/2,96,22,'#75efdb')
 const prev=c;c=pen;pen.save();pen.translate(W/2,190);pen.scale(1.7,1.7);cutter(0,0,1.45,{gilded:true,pilot:pilotId(),rank:5});pen.restore();c=prev
 text(T(captainTiers[tier][0],captainTiers[tier][1]+' · '+captainTiers[tier][0]).toUpperCase(),W/2,282,30,metal)
 text(who,W/2,372,78,'#fff5db')
 text(T('Rescued the whole coast across 5 islands, 9 sea routes and the Blackout finale.','섬 5곳, 바다 항로 9개, 마지막 정전 복구까지 해안 전체를 구했습니다.'),W/2,428,24,'#c9dcee','center','normal')
 const cells=[[s.solved+' / '+s.total,T('calls solved','해결한 무전')],[(s.answered?s.accuracy:0)+'%',T('accuracy','정답률')],[String(s.best),T('best answer streak','최고 연속 정답')],[p.medals+' / 14',T('bonus stars','보너스 별')],[p.exp+' XP',T('experience','경험치')]]
 cells.forEach(([v,l],k)=>{const x=W/2+(k-2)*236;pen.fillStyle='#0d2238';pen.fillRect(x-104,462,208,104);text(v,x,516,34,'#ffe39d');text(l,x,548,17,'#a9c4de','center','normal')})
 s.topics.forEach((t,k)=>{
  const col=k%4,row=Math.floor(k/4),x=170+col*280,y=622+row*66
  text(topicName(t.key),x,y,18,'#e6f0fb','left')
  pen.fillStyle='#22395a';pen.fillRect(x,y+12,230,10);pen.fillStyle=t.solved===t.total?metal:'#55e2c3';pen.fillRect(x,y+12,230*t.solved/t.total,10)
  text(t.solved+'/'+t.total,x+230,y,16,'#a9c4de','right','normal')
 })
 text(certificateNo(who,s)+'   ·   '+dayKey()+'   ·   '+T('Call sign ','콜사인 ')+specialties[pilotId()][0],W/2,800,18,'#8fb2d3','center','normal')
 text(T('Unofficial learning game record · Elastic Stack 9.x','비공식 학습 게임 기록 · Elastic Stack 9.x'),W/2,834,16,'#6f8fb0','center','normal')
 const img=new Image();img.className='souvenir';img.alt=T('Captain certificate for ','선장 인증서 · ')+who;img.src=sheetCanvas.toDataURL('image/png')
 const s2=bookStats(),share=T('Signal Harbor · ','Signal Harbor · ')+T(captainTiers[tier][0],captainTiers[tier][1])+'\n'+T('Calls solved ','해결한 무전 ')+s2.solved+'/'+s2.total+' · '+T('accuracy ','정답률 ')+s2.accuracy+'%'
 sheet(T('Captain certificate','선장 인증서'),'')
 const a=document.createElement('a');a.download='Signal-Harbor-'+captainTiers[tier][0].replace(' ','-')+'.png';a.href=img.src;a.className='primary downloadBadge';a.textContent=T('Download PNG','PNG로 저장')
 const copy=document.createElement('button');copy.textContent=T('Copy result','결과 복사');copy.onclick=()=>copyText(copy,share+'\n'+shareUrl())
 const note=document.createElement('p');note.className='minor';note.textContent=tierNote(s2)+' '+T('On mobile, touch and hold the image to save it.','휴대폰에서는 이미지를 길게 눌러 저장할 수도 있어요.')
 const edit=document.createElement('button');edit.className='flat';edit.textContent=T('Change name','이름 바꾸기');edit.onclick=badgeSave
 $('content').replaceChildren(img,note,a,copy,edit)
 sheetCanvas.toBlob(blob=>{if(!blob||!a.isConnected)return;const href=URL.createObjectURL(blob);a.href=href;$('modal').addEventListener('close',()=>URL.revokeObjectURL(href),{once:true})},'image/png')
}

// ---- Radio review and results ----
reviewCall=function(id){
 const card=calls[id],h=ride.history.find(h=>h.id===id)
 modal(T('Radio log','무전 기록'),'<p>'+escText(card[0])+'</p><div class="log">'+T('Your answer','내 답')+' · '+escText(h.answer)+'<br>'+T('Correct answer','정답')+' · '+escText(card[1])+'</div><p>'+escText(card[4])+'</p>'+callProofBox(id)+'<button class="primary" onclick="this.closest(&quot;dialog&quot;).close()">'+(['sailing','paused'].includes(ride.state)?T('Resume rescue','구조 계속하기'):T('Back','돌아가기'))+'</button>')
}
primer=function(i){
 const ids=ride.index===i&&ride.watch?ride.watch.keys:cardIds(i)
 const rows=ids.map((id,j)=>'<section><b>0'+(j+1)+' · '+escText(calls[id][1])+'</b><p>'+escText(calls[id][4])+'</p>'+callProofBox(id)+'</section>').join('')
 modal(stageName(i)+' · '+topics[i],'<div class="primer">'+rows+'</div><button class="primary" onclick="this.closest(&quot;dialog&quot;).close()">'+T('Back to the boat','구조선으로 돌아가기')+'</button>')
}
const harborReport=portReport
portReport=function(){
 harborReport()
 const g=ride,s=bookStats(),box=$('radio').querySelector('.results')
 if(!box)return
 const note=document.createElement('button');note.className='flat logNote'
 note.textContent=(g.newCalls?T(g.newCalls+' new '+(g.newCalls===1?'call':'calls')+' in your log · ','도감에 새 무전 '+g.newCalls+'개 · '):'')+T('Call log ','무전 도감 ')+s.solved+' / '+s.total
 note.onclick=()=>callLog()
 box.after(note)
}
const stageBrief=briefStage
briefStage=function(i){
 stageBrief(i)
 const host=$('radio').querySelector('.readyActions')
 if(!host)return
 const s=bookStats(),day=dailyRecord(),row=document.createElement('div')
 row.className='bankRow'
 row.innerHTML='<button class="flat" onclick="dailyWatch()">'+(day.today!=null?T('Today’s watch ✓','오늘의 당직 ✓'):T('Today’s watch','오늘의 당직'))+(day.streak?' · 🔥'+day.streak:'')+'</button><button class="flat" onclick="callLog()">'+T('Call log ','무전 도감 ')+s.solved+' / '+s.total+'</button>'
 host.append(row)
}
