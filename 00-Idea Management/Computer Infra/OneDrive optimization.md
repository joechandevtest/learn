PS C:\Users\joech\OneDrive> gci -Directory | % {
>>   $size = (gci $_ -Recurse | measure Length -Sum).Sum / 1GB
>>   "{0,-20} {1,10:N2} GB" -f $_.Name, $size
>> }
Attachments                0.00 GB
Audacity                   0.54 GB
Caligraph Video            8.26 GB
Caligraph Video-DESKTOP-1ELJ70U       0.15 GB
Claude                     0.00 GB
Custom Office Templates       0.05 GB
Documents                266.31 GB
from ahqb                  4.92 GB
gemini                     0.00 GB
Image-Line                 1.48 GB
iPhoto                    64.72 GB
Microsoft Copilot Chat Files       0.00 GB
Microsoft Edge Drop Files       0.00 GB
Microsoft Teams Chat Files       0.00 GB
measure : The property "Length" cannot be found in the input for any objects.
At line:2 char:30
+   $size = (gci $_ -Recurse | measure Length -Sum).Sum / 1GB
+                              ~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidArgument: (:) [Measure-Object], PSArgumentException
    + FullyQualifiedErrorId : GenericMeasurePropertyNotFound,Microsoft.PowerShell.Commands.MeasureObjectCommand
MuseScore4                 0.00 GB
My Data Sources            0.00 GB
My Digital Editions        0.01 GB
NVIDIA Nsight Compute       0.00 GB
obsidian                   0.77 GB
OfficeMobile               0.07 GB
OneDrive - Jardine OneSolution (HK) Ltd       3.07 GB
OneNote Notebooks          0.00 GB
OneNote Uploads            0.00 GB
pending for edit           3.20 GB
Pictures                 182.07 GB
sd_card                  160.66 GB
Share from Jasper_share with Joe     137.15 GB
shareTo                    0.04 GB
Share_master              52.19 GB
Sound recordings           0.01 GB
Transcribed Files          0.07 GB
measure : The property "Length" cannot be found in the input for any objects.
At line:2 char:30
+   $size = (gci $_ -Recurse | measure Length -Sum).Sum / 1GB
+                              ~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidArgument: (:) [Measure-Object], PSArgumentException
    + FullyQualifiedErrorId : GenericMeasurePropertyNotFound,Microsoft.PowerShell.Commands.MeasureObjectCommand
Visual Studio 2022         0.00 GB
Work - Blackball           1.51 GB
Work - CTF                 0.09 GB
Work - Freshlink           0.00 GB
Work - INN                 0.00 GB
xmind-portable-3.0.3.200904291819       0.12 GB
Zoom                       0.44 GB
應用程式                       0.00 GB
成語動畫廊                     17.01 GB
成語動畫廊-DESKTOP-1ELJ70U      14.76 GB
桌面                        93.08 GB