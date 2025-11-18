# Family-Feasts
Fit home meal/grocery app

# Local Environment Setup
Core (web) : Start with installing the Ionic CLI (npm i -g @ionic/cli). Followed By Capacitor for web ---> Native mobile development features.

# Mobile SDK Environment Add-ons Setup
IOS Developmnet : You are highly recommended to have a Mac machine, and OS to properly test your Capacitor application.

In order to develop iOS applications using Capacitor, you will need four additional dependencies:
    Xcode- (Apple App Store).

    Xcode Command Line Tools - The Xcode command line tools are additional tools not included with the core of Xcode that are required for building and testing your application. Once Xcode has been installed, you can install the Xcode Command Line Tools by running the following command in your terminal: (xcode-select --install).

    After inputting your password and waiting for a few minutes for the packages to install, you can verify that the tools are installed by running the following command: (xcode-select -p).

    Homebrew - Homebrew is a package manager for macOS packages. You need to install it in order to install CocoaPods for both Intel and Apple Silicon Macs.
    
    To install Homebrew, run the following bash command:( /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)" ).

    Cocoapods - Cocoapods is an iOS dependency manager that Capacitor uses to install and manage native dependencies for your iOS project. You can install CocoaPods by running the following command in your terminal: (brew install cocoapods).

    You can verify that CocoaPods has installed correctly by running the following command: (pod --version).

    IMPORTANT!!!! Cocoapods is critical to the succes of your local IOS development, the "pod" commands should be installed globally using Homebrew, and also accesible in the app project directory. If this is not installed properly , your Capacitor app will not properly intergrate your source code when syncing data to the native app directories in the main app folder.
