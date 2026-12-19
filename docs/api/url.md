# 播放地址接口

## 话说前头

欢迎大佬对接口进行贡献，谢谢啦 (¬_¬ )

?> contentId 和 copyrightId 是歌曲的唯一标识，可以二选一。都传 > contentId > copyrightId

?> 可传入参数302，有值则返回重定向，适用范围：v1、v2、h5v2.4、db。即：302 !== undefined \
npm包版本 >= 2.28.3 listen接口不支持音质转换，仅返回传入的音质。请使用 ~/utils

## 播放地址 dlv1

**接口地址**: `/url/dlv1`  
**导出函数**: `getDLUrlV1`

### 参数说明

| 参数名 | 类型 | 必填 | 说明 | 示例 |
| ------- | ------ | ------ | ------ | ------ |
| songId | string | 是 | 歌曲 ID | 3853 (恭喜发财) |
| toneFlag | string | 否 | 音质标识（默认 PQ） | PQ |

?> 建议使用listen接口，dl接口限制较多

---

## 播放地址 do

**接口地址**: `/url/do`  
**导出函数**: `getListenDoUrl`

### 参数说明

| 参数名 | 类型 | 必填 | 说明 | 示例 |
| ------- | ------ | ------ | ------ | ------ |
| contentId | string | 是 | Content ID | 600929000003297424 |
| toneFlag | string | 否 | 音质标识（默认 PQ） | PQ |
| resourceType | string | 否 | 资源类型，默认值为 2（歌曲），可选值：2（歌曲）、0（彩铃）、1（振铃） | 2 |
| copyrightId | string | 否 | Copyright ID | 6005974GS6W |
| requestResType | string | 否 | 使用此资源类型请求，并且进行url转换，默认值为 2（歌曲），可选值：2（歌曲）、0（彩铃）、1（振铃） | 0 |

### 请求示例

```
/url/do?contentId=600929000001520011&resourceType=2&copyrightId=6005974GS6W&toneFlag=HQ&requestResType=0
```

---

## 播放地址 v1

**接口地址**: `/url/v1`  
**导出函数**: `getUrlV1`

### 参数说明

| 参数名 | 类型 | 必填 | 说明 | 示例 |
| ------- | ------ | ------ | ------ | ------ |
| contentId | string | 是 | Content ID | 600929000003297424 |
| copyrightId | string | 是 | Copyright ID | 6005974GS6W |
| resourceType | string | 否 | 资源类型，默认值为 2（歌曲），可选值：2（歌曲）、0（彩铃）、1（振铃） | 2 |
| resourceName | string | 否 | 资源名称 song(默认)/rbt (version>=2.28.2) | song |
| toneFlag | string | 否 | 音质标识（默认 PQ） | PQ |

### 请求示例

```
/url/v1?contentId=600929000003297424&copyrightId=6005974GS6W&resourceType=2
```

---

## 播放地址 v2

**接口地址**: `/url/v2`  
**导出函数**: `getUrlV2`

### 参数说明

| 参数名 | 类型 | 必填 | 说明 | 示例 |
| ------- | ------ | ------ | ------ | ------ |
| contentId | string | 是 | Content ID | 600929000000900351 |
| copyrightId | string | 是 | Copyright ID | 6005753G176 |
| toneFlag | string | 否 | 音质标识（默认 PQ） | PQ |

?> 在有cookie:pacmtoken(是VIP用户)的情况下，可以播放 VIP 歌曲。使用范围：c.migu.cn微信歌曲分享，music.migu.cn PC版网页播放歌曲

?> 此接口未配置音质转换，老老实实登录吧 [狗头]

### 请求示例

```
/url/v2?contentId=600929000000900351&copyrightId=6005753G176&toneFlag=PQ
```

---

## 播放地址 h5v2.4

**接口地址**: `/url/h5v2.4`  
**导出函数**: `getUrlH5V24`

### 参数说明

| 参数名 | 类型 | 必填 | 说明 | 示例 |
| ------- | ------ | ------ | ------ | ------ |
| contentId | string | 是 | Content ID | 600929000001520013 |
| copyrightId | string | 是 | Copyright ID | 6005753GBKS |
| toneFlag | string | 否 | 音质标识（默认 PQ） | PQ |

### 请求示例

```
/url/h5v2.4?contentId=600929000001520013&copyrightId=6005753GBKS&toneFlag=PQ
```
---

## 数据库url接口

**接口地址**: `/url/db`  
**请求方法**: `GET`
**导出函数**: 无

### 参数说明

| 参数名 | 类型 | 必填 | 说明 | 示例 |
| ------- | ------ | ------ | ------ | ------ |
| contentId | string | 是 | Content ID | 600929000000900351 |

### 请求示例

```
/url/db?contentId=600929000000900351
```

### 响应示例

```json
{
  "success": true,
  "url": "https://.mp3"
}
```

---

## 咪咕云盘播放地址

**接口地址**: `/user/cloud/url`  
**导出函数**: `getCloudUrl`

### 参数说明

| 参数名 | 类型 | 必填 | 说明 | 示例 |
| ------- | ------ | ------ | ------ | ------ |
| pacmtoken | string | 是 | 登录凭证 |  |
| contentId | string | 是 | 内容 ID | - |
| toneFlag | string | 否 | 音质标识（默认 PQ） | PQ |

---

## 咪咕云盘下载地址

**接口地址**: `/user/cloud/dl`  
**导出函数**: `getCloudDLUrl`

### 参数说明

| 参数名 | 类型 | 必填 | 说明 | 示例 |
| ------- | ------ | ------ | ------ | ------ |
| pacmtoken | string | 是 | 登录凭证 |  |
| contentId | string | 是 | 云盘音乐 contentId | - |
| toneFlag | string | 否 | 音质标识（默认 PQ） | PQ |

---

