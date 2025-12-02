{ pkgs }: {
  deps = [
    pkgs.ffmpeg-full
    pkgs.python311
    pkgs.python311Packages.pip
  ];
}
