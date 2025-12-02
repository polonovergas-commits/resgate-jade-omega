{ pkgs }: {
  deps = [
    pkgs.zip
    pkgs.yt-dlp
    pkgs.mailutils
    pkgs.python311
    pkgs.ffmpeg
    pkgs.unzip
  ];
}