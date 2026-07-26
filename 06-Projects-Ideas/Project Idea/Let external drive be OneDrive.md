Cloud Storage on Proxmox — Phased Approach

  Simpler Option: RaiDrive + Disable Files On-Demand

  Trade-off: Files On-Demand (cloud-only placeholders) won't work. All synced files will be fully downloaded to the Proxmox disk. Fine if the goal is just to free up local PC space.

  Setup (Windows side only):
  1. Install RaiDrive (free): https://www.raidrive.com/download
  2. Add drive → Type: NAS → SMB → enter Proxmox LXC IP + share name → assign letter P:
  3. OneDrive Settings → Account → Change location → P:\OneDrive
  4. Google Drive Settings → Change folder location → P:\GoogleDrive
  5. OneDrive Settings → Office → uncheck "Files On-Demand"

  ---
  Current Phase: Do Nothing

  Keep using OneDrive and Google Drive on local disk as normal. Monitor disk usage — when nearly full, run the migration below.

  ---
  Migration: Local Disk → Proxmox (when ready)

  Step 1: Pause sync

  - OneDrive tray → Pause syncing
  - Google Drive tray → Pause syncing

  Step 2: Create destination folders on P:

  mkdir P:\OneDrive
  mkdir P:\GoogleDrive

  Step 3: Move existing files (preserves timestamps)

  robocopy "C:\Users\<you>\OneDrive" "P:\OneDrive" /E /COPYALL /MOVE
  robocopy "C:\Users\<you>\Google Drive" "P:\GoogleDrive" /E /COPYALL /MOVE

  Step 4: Update sync folder location

  - OneDrive: Settings → Account → Change location → P:\OneDrive (won't re-download — detects existing files)
  - Google Drive: Settings → Change folder → P:\GoogleDrive

  Step 5: Resume sync

  ---
  Full Option: iSCSI (supports Files On-Demand)

  Only needed if you want cloud-only placeholder files to work properly.

  On Proxmox host:
  apt install -y targetcli-fb
  truncate -s 900G /mnt/storage/iscsi-windows.img
  targetcli
  Inside targetcli shell:
  cd backstores/fileio
  create windows-storage /mnt/storage/iscsi-windows.img 900G
  cd /iscsi
  create iqn.2024-01.local.proxmox:windows-storage
  cd iqn.2024-01.local.proxmox:windows-storage/tpg1/luns
  create /backstores/fileio/windows-storage
  cd ../acls
  create iqn.1991-05.com.microsoft:windows-client
  cd /
  saveconfig
  exit
  systemctl enable rtslib-fb-targetctl
  systemctl start rtslib-fb-targetctl

  On Windows:
  1. Open iSCSI Initiator → Discovery → Discover Portal → enter Proxmox IP
  2. Targets tab → Connect → check "Add to Favorite Targets"
  3. Disk Management → Initialize (GPT) → New Simple Volume → NTFS → assign P:
  4. Set iSCSI Initiator service to Automatic startup
  5. Then follow migration steps above

  ---
  Recommendation:
  - Now: Do nothing
  - When disk fills: Use RaiDrive (15 min setup, disable Files On-Demand)
  - If Files On-Demand matters: Use iSCSI instead
