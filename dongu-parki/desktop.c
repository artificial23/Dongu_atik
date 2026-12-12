#include <windows.h>
#include <shlobj.h>
#include <shellapi.h>
#include <shlwapi.h>
#include "game.h"

int WINAPI WinMain(HINSTANCE instance,HINSTANCE prev,LPSTR args,int show){
    WCHAR path[MAX_PATH], url[2048], param[2100], edge[MAX_PATH];
    DWORD len=2048, written=0;
    if(FAILED(SHGetFolderPathW(NULL,CSIDL_LOCAL_APPDATA|CSIDL_FLAG_CREATE,NULL,0,path))
       || !PathAppendW(path,L"DonguParki")) goto fail;
    CreateDirectoryW(path,NULL);
    if(!PathAppendW(path,L"oyun.html")) goto fail;
    HANDLE f=CreateFileW(path,GENERIC_WRITE,0,NULL,CREATE_ALWAYS,FILE_ATTRIBUTE_NORMAL,NULL);
    if(f==INVALID_HANDLE_VALUE) goto fail;
    BOOL ok=WriteFile(f,game,sizeof(game),&written,NULL);
    CloseHandle(f);
    if(!ok || written!=sizeof(game) || FAILED(UrlCreateFromPathW(path,url,&len,0))) goto fail;
    wsprintfW(param,L"--app=\"%s\"",url);
    int dirs[]={CSIDL_PROGRAM_FILESX86,CSIDL_PROGRAM_FILES,CSIDL_LOCAL_APPDATA};
    for(int i=0;i<3;i++){
        if(SUCCEEDED(SHGetFolderPathW(NULL,dirs[i],NULL,0,edge))
          && PathAppendW(edge,L"Microsoft\\Edge\\Application\\msedge.exe")
          && PathFileExistsW(edge) && (INT_PTR)ShellExecuteW(NULL,L"open",edge,param,NULL,SW_SHOWMAXIMIZED)>32) return 0;
    }
    if((INT_PTR)ShellExecuteW(NULL,L"open",path,NULL,NULL,SW_SHOW)>32) return 0;
fail:
    MessageBoxW(NULL,L"Oyun açılamadı. index.html dosyasını tarayıcıda açabilirsiniz.",L"Döngü Parkı",MB_ICONERROR);
    return 1;
}
