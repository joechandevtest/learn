## Init Variables

{{ ($json.message?.text || $json.body?.youtube_url || "https://www.youtube.com/watch?v=EWSeOQ5_TVY&t=200s").match(/https?:\/\/[^\s]+/)?.[0] || ($json.message?.text || $json.body?.youtube_url || "https://www.youtube.com/watch?v=EWSeOQ5_TVY&t=200s") }}



## Extract Subtitles

wget -qO- "http://192.168.2.118:3050/transcript?v=$(echo '{{ $node["Init Variables"].json.youtube_url }}' | grep -o -E '[a-zA-Z0-9_-]{11}' | head -n 1)" | node -e "console.log(JSON.parse(require('fs').readFileSync(0, 'utf-8')).transcript || JSON.parse(require('fs').readFileSync(0, 'utf-8')).error)"

#check how to get non-English subtitle, or ask to choose subtitle language preferred

curl -s "http://192.168.2.118:3050/transcript?v=$(echo '{{ $node["Init Variables"].json.youtube_url }}' | grep -o -E '[a-zA-Z0-9_-]{11}' | head -n 1)&lang={{ /[\u4e00-\u9fa5]/.test($node["Get YouTube Details"].json.title) ? 'zh-TW,zh-HK,zh-Hant,zh-Hans,zh,yue-HK,yue,en' : 'en,zh,zh-TW,zh-HK,zh-Hans,zh-Hant,yue-HK,yue' }}" | node -e "const res = JSON.parse(require('fs').readFileSync(0, 'utf-8')); if (res.error) { console.error(res.error); process.exit(1); } else { console.log(res.transcript); }"

/* node -e "fetch('http://192.168.2.118:3050/transcript?v={{ $node['Init Variables'].json.youtube_url.match(/[a-zA-Z0-9_-]{11}/)[0] }}&lang={{ /[\u4e00-\u9fa5]/.test($node['Get YouTube Details'].json.title) ? 'zh-TW,zh-HK,zh-Hant,zh-Hans,zh,yue-HK,yue,en' : 'en,zh,zh-TW,zh-HK,zh-Hans,zh-Hant,yue-HK,yue' }}').then(r => r.json()).then(res => { if (res.error) { console.error(res.error); process.exit(1); } else { console.log(res.transcript); } }).catch(err => { console.error(err.message); process.exit(1); })"
*/

/*
OK for Combination B - Corrected wget Shell Command (With Error Checking)
*/


## Ollama AI Generator

{"model": "granite4.1:3b", "prompt": "Write a summary, insights, step-by-step tutorial, and action plan for this transcript:\n\n{{ $json.stdout.replace(/"/g, '\\"').replace(/\n/g, '\\n') }}", "stream": false}

#Why not using AI agent