@echo off
title Pushing files to GitHub
cls
setlocal EnableDelayedExpansion

if not exist ".git" (
    echo   ____ ___ _____   ____  _   _ ____  _     ___ ____  _   _ 
    echo  / ___^|_ _^|_   _^| ^|  _ \^| ^| ^| ^| __ ^)^| ^|   ^|_ _/ ___^|^| ^| ^| ^|
    echo ^| ^|  _ ^| ^|  ^| ^|   ^| ^|_^) ^| ^| ^| ^|  _ \^| ^|    ^| ^|\___ \^| ^|_^| ^|
    echo ^| ^|_^| ^|^| ^|  ^| ^|   ^|  __/^| ^|_^| ^| ^|_^) ^| ^|___ ^| ^| ___^) ^|  _  ^|
    echo  \____^|___^| ^|_^|   ^|_^|    \___/^|____/^|_____^|___^|____/^|_^| ^|_^|
    echo.

    rem Initializing to git
    echo ---------------------------
    echo    Initializing to Git...
    echo ---------------------------
    echo.
    git init
    echo.

    rem Showing the files that need to be staged
    echo --------------------------------------
    echo    Showing The Repository Status...
    echo --------------------------------------
    git status -s
    echo.

    rem Staging files to github
    echo -----------------------------------------
    echo    Adding All Files To Staging Area...
    echo -----------------------------------------
    git add .
    echo.

    rem Commit Changes
    echo ----------------------------
    echo    Committing Changes...
    echo ----------------------------
    set "commitMsg="
    set /p "commitMsg=Enter Your Commit Message or press Enter for default: "
    if not defined commitMsg set "commitMsg=Initial Commit"
    git commit -m "!commitMsg!"
    if errorlevel 1 (
        echo Failed to commit changes.
        pause
        exit /b 1
    )
    echo.

    rem Give the repo a branch name
    echo --------------------------------------
    echo    Adding Main Branch...
    echo --------------------------------------
    git branch -M main
    echo.

    rem Add the remote repository
    echo ----------------------------
    echo    Adding Remote...
    echo ----------------------------
    set "remoteUrl="
    set /p "remoteUrl=Paste Your remote origin url: "
    if defined remoteUrl set "remoteUrl=!remoteUrl: =!"

    if not defined remoteUrl (
        echo The remote url cannot be empty.
        pause
        exit /b 1
    )

    git remote add origin "!remoteUrl!"
    if errorlevel 1 (
        echo Failed to add the remote repository.
        pause
        exit /b 1
    )
    echo.

    rem Push changes to repository
    echo --------------------------------------
    echo    Pushing Changes To Repository...
    echo --------------------------------------
    git push -u origin main
    if errorlevel 1 (
        echo Failed to push to GitHub. Check your URL or internet connection.
        pause
        exit /b 1
    )
    echo.

) else (
    echo   ____ ___ _____   _   _ ____  ____    _  _____ _____ 
    echo  / ___^|_ _^|_   _^| ^| ^| ^| ^|  _ \^|  _ \  / \^|_   _^| ____^|
    echo ^| ^|  _ ^| ^|  ^| ^|   ^| ^| ^| ^| ^|_^) ^| ^| ^| ^|/ _ \ ^| ^| ^|  _^|  
    echo ^| ^|_^| ^|^| ^|  ^| ^|   ^| ^|_^| ^|  __/^| ^|_^| / ___ \^| ^| ^| ^|___ 
    echo  \____^|___^| ^|_^|    \___/^|_^|   ^|____/_/   \_\_^| ^|_____^|
    echo.

    rem Check if there are actually any changes to push
    set "hasChanges="
    for /f "delims=" %%i in ('git status --porcelain') do set "hasChanges=1"
    if not defined hasChanges (
        echo Nothing to commit. Working tree is clean.
        pause
        exit /b 0
    )

    rem Showing the files that need to be staged
    echo --------------------------------------
    echo    Showing The Repository Status...
    echo --------------------------------------
    git status -s
    echo.

    rem Staging files to github
    echo -----------------------------------------
    echo    Adding All Files To Staging Area...
    echo -----------------------------------------
    git add .
    echo.

    rem Commit Changes
    echo ----------------------------
    echo    Committing Changes...
    echo ----------------------------
    set "commitMsg="
    set /p "commitMsg=Enter Your Commit Message or press Enter for default: "
    if not defined commitMsg set "commitMsg=Update Files"
    git commit -m "!commitMsg!"
    if errorlevel 1 (
        echo Failed to commit changes.
        pause
        exit /b 1
    )
    echo.

    rem Push changes to repository
    echo --------------------------------------
    echo    Pushing Changes To Repository...
    echo --------------------------------------
    git push
    if errorlevel 1 (
        echo Failed to push changes to GitHub.
        pause
        exit /b 1
    )
    echo.
)

rem Check the status of the repository
echo --------------------------------------
echo    Checking The Repository Status...
echo --------------------------------------
git status
echo.

echo ============================================
echo    All Operations Completed Successfully.
echo ============================================
echo.
endlocal
pause
