Step 0: Download format, file name settings, locations, actions after summarize, remove download files?  
Step 1: Extract subtitle, if fail, download mp3 then speech to text  
Step 2: Fabric, customs pattern, tickers, timestamp when it is mentioned  
Step 3: Media storage, ready for podcast access
 
Sudo apt install python3-pip
 
Yt-dlp  
Ubuntu  
sudo add-apt-repository ppa:tomtomtom/yt-dlp # Add ppa repo to apt  
sudo apt update # Update package list  
sudo apt install yt-dlp # Install yt-dlp
   

Yt --transcript
 
whisper  
[GitHub - openai/whisper: Robust Speech Recognition via Large-Scale Weak Supervision](https://github.com/openai/whisper?tab=readme-ov-file)
 
[How to install and use Whisper offline (no internet required) · openai/whisper · Discussion #1463 · GitHub](https://github.com/openai/whisper/discussions/1463)
 
See what models had been downloaded  
Go to .cache/whisper under home directory by default
 
|   |   |   |   |   |   |
|---|---|---|---|---|---|
|**Size**|**Parameters**|**English-only model**|**Multilingual model**|**Required VRAM**|**Relative speed**|
|tiny|39 M|tiny.en|tiny|~1 GB|~32x|
|base|74 M|base.en|base|~1 GB|~16x|
|small|244 M|small.en|small|~2 GB|~6x|
|medium|769 M|medium.en|medium|~5 GB|~2x|
|large|1550 M|N/A|large|~10 GB|1x|
 
**Command-line usage**
 
==The following command will transcribe speech in audio files, using the== ==medium== ==model:==  
whisper audio.flac audio.mp3 audio.wav --model medium￼  
==The default setting (which selects the== ==small== ==model) works well for transcribing English. To transcribe an audio file containing non-English speech, you can specify the language using the== ==--language== ==option:==  
whisper japanese.wav --language Japanese￼  
==Adding== ==--task translate== ==will translate the speech into English:==  
whisper japanese.wav --language Japanese --task translate
 \> From \<[https://github.com/openai/whisper?tab=readme-ov-file#command-line-usage](https://github.com/openai/whisper?tab=readme-ov-file#command-line-usage)\>     

**Python usage**  
==Transcription can also be performed within Python:==  
import whisper￼  
model = whisper.load_model("base")￼result = model.transcribe("audio.mp3")￼print(result["text"])
 \> From \<[https://github.com/openai/whisper?tab=readme-ov-file#command-line-usage](https://github.com/openai/whisper?tab=readme-ov-file#command-line-usage)\>      
Fabric  
Google cloud api for fabric to get transcript, under jsscchan19  
[https://console.cloud.google.com/welcome?hl=en&authuser=2&project=fabric-youtubeapi](https://console.cloud.google.com/welcome?hl=en&authuser=2&project=fabric-youtubeapi)  
Click API & Service, go to Credential  
API: YOUR_GOOGLE_AI_STUDIO_API_KEY

![Exported image](04-Personal-Development/Power/assets/Power%20Class/Exported%20image%2020251117215751-0.png)  

Custom pattern
 
Model location
 
Token limitation
    
Docker
 
Docker exec -it ytdlp sh  
Docker cp con:/path /local-path
 
Scp pi@ip_address:/home/…/filename.webm f:\