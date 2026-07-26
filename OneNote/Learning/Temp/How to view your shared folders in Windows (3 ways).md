Clipped from: [https://www.digitalcitizen.life/how-view-list-all-shared-network-folders/](https://www.digitalcitizen.life/how-view-list-all-shared-network-folders/)

![How to view your shared folders in Windows 3 ways](04-Personal-Development/Power/assets/Power%20Class/Exported%20image%2020251117220354-0.png)

Are you looking for an answer to the question: _“Where can I see all the folders shared on my Windows computer or device?”_. We thought it was a really good question, and we decided to answer it. There are three different alternatives to view your Windows shared folders: one using _File Explorer_, one using _Computer Management_, and one using the command line (_Terminal, Command Prompt,_ or _PowerShell_). Furthermore, all of the following methods work both in Windows 11 and Windows 10. So, if you want to learn how to find the shared folders on your Windows computer, how to find their path, or how to access a shared folder, read on:  
**NOTE:** As all the methods to list shared folders work the same way and everything looks similar in Windows 11 and Windows 10, I used screenshots mainly from Windows 11.

## 1. How to see your shared folders using File Explorer

The simplest method to view and access your shared folders in Windows is offered by _File Explorer_. Regardless of whether you’re using Windows 10 or Windows 11, [open](https://www.digitalcitizen.life/open-file-explorer-windows) _File Explorer_, expand the _Network_ section from its left navigation pane, and click or tap on the name of your Windows PC. This shows you the list of folders shared on the network. Here’s what it looks like in Windows 11:

![The list of folders shared with the network in Win...](04-Personal-Development/Power/assets/Power%20Class/Exported%20image%2020251117220355-1.png)

The list of folders shared with the network in Windows 11  
If you’re using Windows 10, this is what you should see when accessing your shared folders in _File Explorer_:

![The list of folders shared with the network in Win...](04-Personal-Development/Power/assets/Power%20Class/Exported%20image%2020251117220357-2.png)

The list of folders shared with the network in Windows 10  
**TIP:** To access any of your shared folders, you only need to double-click or double-tap on its name. Just like you would open a regular folder on your PC or any folder shared on another computer or device in your network.  
Unfortunately, the problem with this view is that it doesn’t show hidden shares or give too much information about how each folder is shared. However, you can right-click or press and hold on any folder and then click/tap _Properties_ or hit _Alt + Enter_ on your keyboard.

![The Properties option from the contextual menu of ...](04-Personal-Development/Power/assets/Power%20Class/Exported%20image%2020251117220358-3.png)

The Properties option from the contextual menu of a shared folder  
This opens the _Properties_ window of the selected shared folder. You can use it to access more information about [how the folder is shared](https://www.digitalcitizen.life/share-libraries-or-folders-using-advanced-sharing/), the security settings it has, and so on.

![Sharing settings and permissions for a folder](04-Personal-Development/Power/assets/Power%20Class/Exported%20image%2020251117220400-4.png)

Sharing settings and permissions for a folder  
Although this method works, it’s not exactly an elegant way to see or manage your shared folders. There are better alternatives, as you’ll find out in the next chapters of this tutorial. Also, for unknown reasons, sometimes Windows doesn’t display your PC in the _Network_ section.

## 2. How to view your Windows shared folders using Computer Management

In my opinion, _Computer Management_ _is the best Windows tool for getting the complete list of shared folders on your PC._ _Open_ _Computer Management_ and, on its left side panel, navigate to _System Tools \> Shared Folders \> Shares._ Then, in its central panel, _Computer Management_ lists all the shared folders on your Windows computer or device.  
You can see both the folders you shared and the default Windows shares (such as _C$_, which is the main partition on your PC), as well as the default remote administrative shares created by Windows (like _ADMIN$_).

![The shared folders can be seen in the Shares secti...](04-Personal-Development/Power/assets/Power%20Class/Exported%20image%2020251117220400-5.png)

The shared folders can be seen in the Shares section of the Computer Management  
For each shared folder or partition, _Computer Management_ shows the official share name (as seen by others on the network, if not hidden), the exact folder path, the type of share, the [number of connections made from the network](https://www.digitalcitizen.life/easily-monitor-who-accessing-your-shared-network-files-folders/) to that folder, and a short description (if available).

![Shared folders are listed with their share name fo...](04-Personal-Development/Power/assets/Power%20Class/Exported%20image%2020251117220401-6.png)

Shared folders are listed with their share name, folder path, type, etc.  
**TIP:** If you want to access a shared folder, you can do that quickly by right-clicking (or pressing and holding) on its name and then selecting _Open_ in the contextual menu.

![How to access a shared folder from Windows Compute...](04-Personal-Development/Power/assets/Power%20Class/Exported%20image%2020251117220405-7.png)

How to access a shared folder from Windows' Computer Management  
Double-clicking or double-tapping on a shared folder opens its _Properties_ window. There, you can manage the different sharing parameters, such as the share name, description, and the maximum number of users allowed to simultaneously access that shared folder.

![The Properties of a shared folder](04-Personal-Development/Power/assets/Power%20Class/Exported%20image%2020251117220407-8.png)

The Properties of a shared folder  
If you go to the _Share Permissions_ tab from the _Properties_ window, you can view and set which users and user groups have access to the shared folder and the type of access each of them has.

![The Share Permissions of a Windows shared folder](04-Personal-Development/Power/assets/Power%20Class/Exported%20image%2020251117220408-9.png)

The Share Permissions of a Windows shared folder  
Going back to the _Computer Management_ window, if you click or tap _Sessions_ on the left navigation pane, you can see the list of users who are currently connected to your network shares. For each user, you get to see the device where the connection is made, how many files are currently open by the user, the time since the connection was initiated, and so on.

![Sessions lists the users currently accessing your ...](04-Personal-Development/Power/assets/Power%20Class/Exported%20image%2020251117220409-10.png)

Sessions lists the users currently accessing your shared folders  
Select _Open Files_ in the same navigation pane on the left, and _Computer Management_ shows you all the files and folders accessed by the users who are connected to your network shares.

![Open Files lists the shared files currently opened...](04-Personal-Development/Power/assets/Power%20Class/Exported%20image%2020251117220410-11.png)

Open Files lists the shared files currently opened by users  
All this is really useful information, isn’t it?

## 3. How to list your shared folders in the command line (with Terminal, Command Prompt, or PowerShell)

You can also get the complete list of the folders you share with the network from the command line. It doesn’t matter which tool you use, it can be _Terminal__,_ _Command Prompt,_ or _PowerShell_. Just [open the command-line environment](https://www.digitalcitizen.life/open-cmd/) you prefer and run this command to list your shared folders:  
net share  
Press _Enter_ on your keyboard and the list of Windows shared folders is instantly generated and displayed.

![The net share command displays the list of shared ...](04-Personal-Development/Power/assets/Power%20Class/Exported%20image%2020251117220411-12.png)

The net share command displays the list of shared folders  
Furthermore, if you want to find the path of a shared folder, it’s easy because the _net share_ command also outputs this information in the _Resource_ column.

![The net share command tells you the path of each s...](04-Personal-Development/Power/assets/Power%20Class/Exported%20image%2020251117220412-13.png)

The net share command tells you the path of each shared folder  
Neat, right?  
**TIP:** To access a shared folder on your computer, you can use the simple _cd_ command followed by that shared folder’s path, which you can find in the list under _Resource_. For other useful commands, check this article: [CMD: 11 basic commands you should know (cd, dir, mkdir, etc.)](https://www.digitalcitizen.life/command-prompt-how-use-basic-commands/).

## How do you make Windows show your shared folders?

As always with Windows operating systems, there is more than one way of doing something. Try the methods we’ve shown in this guide, and then tell us which one works best for you. Or, if you know other easy ways to show and access shared folders in Windows, don’t hesitate to let us know in the comments below, and we’ll update this guide as soon as possible.