// 全150問のデータソース
const allCardData = [
    // --- 1. 基礎・物理・データリンク・無線 (Layer 1-2) ---
    { id: "layer12", category: "Layer 1-2", question: "CSMA/CD 方式のアクセス制御手順は？", answer: "キャリア検知(CS)し、空いていれば送信。衝突したら(CD)ランダム時間待って再送", explanation: "有線LAN（半二重）の基本原理です。全二重では使いません。" },
    { id: "layer12", category: "Layer 1-2", question: "CSMA/CA 方式の特徴は？", answer: "送信前にランダム時間待機して衝突を「回避(CA)」する", explanation: "無線LANで使用。衝突検知が難しいため、ACKで到達確認を行います。" },
    { id: "layer12", category: "Layer 1-2", question: "オートネゴシエーションで決定されるパラメータは？", answer: "通信速度（100M/1G等）と通信モード（全二重/半二重）", explanation: "FLPバースト信号を使って能力を交換します。" },
    { id: "layer12", category: "Layer 1-2", question: "IEEE 802.1Q における「タグVLAN」の識別子は？", answer: "VID (VLAN ID) 12ビット", explanation: "最大4094個のVLANを識別可能です。イーサネットフレームに4バイト挿入されます。" },
    { id: "layer12", category: "Layer 1-2", question: "リンクアグリゲーション (LACP) のメリットは？", answer: "帯域幅の拡大と冗長化（耐障害性向上）", explanation: "複数の物理回線を論理的に1本に見せます。IEEE 802.3ad。" },
    { id: "layer12", category: "Layer 1-2", question: "スパニングツリープロトコル (STP) の目的は？", answer: "L2ネットワークでのループ防止（ブロードキャストストーム防止）", explanation: "BPDUを交換してルートブリッジを決め、冗長経路をブロックします。" },
    { id: "layer12", category: "Layer 1-2", question: "RSTP (Rapid STP) の特徴は？", answer: "STPの収束時間を数秒～サブ秒単位に短縮したもの", explanation: "ポートの役割（Alternate/Backup）を追加し、高速に切り替えます。" },
    { id: "layer12", category: "Layer 1-2", question: "ARP (Address Resolution Protocol) の役割は？", answer: "IPアドレスからMACアドレスを求める", explanation: "ブロードキャストで「このIP誰？」と聞き、ユニキャストで応答をもらいます。" },
    { id: "layer12", category: "Layer 1-2", question: "Gratuitous ARP (GARP) の主な用途は？", answer: "IPアドレス重複検知や、MACアドレス変更の通知（VRRP切替時など）", explanation: "自分自身のIPアドレスを問い合わせるARPです。" },
    { id: "layer12", category: "Layer 1-2", question: "プロキシARP の役割は？", answer: "ルータが代理でARP応答し、異なるセグメント間の通信を成立させる", explanation: "サブネットマスクの設定ミス時や、リモートアクセスVPN等で使われます。" },
    { id: "layer12", category: "Layer 1-2", question: "IEEE 802.11ax (Wi-Fi 6) の主要技術 OFDMA とは？", answer: "チャネルをサブキャリアに分割し、複数ユーザと同時通信する技術", explanation: "混雑環境下での通信効率が大幅に向上します。" },
    { id: "layer12", category: "Layer 1-2", question: "無線LANの「隠れ端末問題」とは？", answer: "端末同士が互いの電波を検知できず、同時に送信して衝突すること", explanation: "RTS/CTS制御で解決を図ります。" },
    { id: "layer12", category: "Layer 1-2", question: "PoE (Power over Ethernet) の給電クラスを決める仕組みは？", answer: "給電側(PSE)が電圧をかけ、受電側(PD)の抵抗値を測定して判断する", explanation: "Cat5e以上のケーブルで電力とデータを送ります。" },
    { id: "layer12", category: "Layer 1-2", question: "MTU (Maximum Transmission Unit) の標準的なサイズは？", answer: "イーサネットでは通常 1500 バイト", explanation: "これを超えるとIPフラグメンテーション（断片化）が発生します。" },
    { id: "layer12", category: "Layer 1-2", question: "ジャンボフレーム (Jumbo Frame) の効果は？", answer: "1フレームのデータ量を増やし、ヘッダ処理負荷（CPU負荷）を下げる", explanation: "経路上の全機器が対応している必要があります。" },
    { id: "layer12", category: "Layer 1-2", question: "PPPoE のオーバーヘッドによるパケットサイズへの影響は？", answer: "MTUが小さくなる（通常1454や1492バイト）", explanation: "PPPoEヘッダとPPPヘッダの分だけ、ペイロードが減ります。" },
    { id: "layer12", category: "Layer 1-2", question: "光ファイバの「シングルモード」の特徴は？", answer: "コア径が細く、長距離・高速通信に向く", explanation: "マルチモードはコア径が太く、短距離（構内LAN）向けです。" },
    { id: "layer12", category: "Layer 1-2", question: "10GBASE-T の伝送媒体と最大距離は？", answer: "Cat6A (UTP) で最大 100m", explanation: "Cat6だと最大55mに制限されます。" },
    { id: "layer12", category: "Layer 1-2", question: "ダイナミックVLAN の認証方式は？", answer: "IEEE 802.1X 認証", explanation: "認証結果に基づいて、ポートに割り当てるVLAN IDを動的に変更します。" },
    { id: "layer12", category: "Layer 1-2", question: "無線LANローミング時の「PMKキャッシュ」の効果は？", answer: "再認証時の鍵交換プロセスを省略し、高速に切り替える", explanation: "AP間を移動しても通信が途切れにくくなります。" },
    { id: "layer12", category: "Layer 1-2", question: "チャネルボンディングとは？", answer: "隣接するチャネルを束ねて帯域幅を広げ、高速化する技術", explanation: "20MHz幅を40MHz, 80MHz, 160MHzへと拡張します。" },
    { id: "layer12", category: "Layer 1-2", question: "MIMO (Multiple Input Multiple Output) とは？", answer: "複数のアンテナを使って、複数のデータストリームを同時に送受信する技術", explanation: "マルチパスフェージングを逆利用して通信品質と速度を上げます。" },
    { id: "layer12", category: "Layer 1-2", question: "WPA3-Personal で使われる SAE とは？", answer: "Simultaneous Authentication of Equals (対等な者同士の同時認証)", explanation: "パスワードを知っていても通信の解読ができない前方秘匿性を提供します。" },
    { id: "layer12", category: "Layer 1-2", question: "ブロードキャストストームの対策機能は？", answer: "ループ検知機能、ストーム制御（閾値を超えたら破棄）", explanation: "L2スイッチで設定します。" },
    { id: "layer12", category: "Layer 1-2", question: "IGMPスヌーピング の機能は？", answer: "L2スイッチがIGMPメッセージを監視し、必要なポートのみにマルチキャストを流す", explanation: "不要なマルチキャストトラフィックによる負荷を防ぎます。" },
    { id: "layer12", category: "Layer 1-2", question: "MACアドレスラーニングの仕組みは？", answer: "受信フレームの送信元MACアドレスとポートをアドレステーブルに登録する", explanation: "宛先MACが未登録の場合はフラッディングします。" },
    { id: "layer12", category: "Layer 1-2", question: "LLDP (Link Layer Discovery Protocol) とは？", answer: "隣接機器と自身の情報を交換し合う標準プロトコル", explanation: "ネットワーク構成の把握やPoEの電力交渉に使います。" },
    { id: "layer12", category: "Layer 1-2", question: "VXLAN における VTEP の役割は？", answer: "L2フレームをUDPパケットにカプセル化/非カプセル化する", explanation: "L3ネットワーク上に論理的なL2ネットワークを構築します。" },
    { id: "layer12", category: "Layer 1-2", question: "無線LANの「DFS」機能とは？", answer: "気象レーダー波を検知したら、自動的にチャネルを変更する機能", explanation: "5GHz帯（W53, W56）を使用する場合に必須です。" },
    { id: "layer12", category: "Layer 1-2", question: "イーサネットフレームのFCS (Frame Check Sequence) の役割は？", answer: "フレームの破損検知（誤り検出）", explanation: "CRC（巡回冗長検査）値が入ります。壊れていれば破棄します。" },

    // --- 2. IP・ルーティング・TCP/UDP (Layer 3-4) ---
    { id: "layer34", category: "Layer 3-4", question: "IPヘッダの TTL (Time To Live) の役割は？", answer: "パケットの無限ループ防止", explanation: "ルータを経由するたびに1減り、0になると破棄されICMP Time Exceededが返ります。" },
    { id: "layer34", category: "Layer 3-4", question: "フラグメンテーション禁止フラグ (DFビット) が1の場合の挙動は？", answer: "パケットがMTUより大きい場合、分割せずに破棄し、ICMPで通知する", explanation: "経路MTU探索（PMTUD）で利用されます。" },
    { id: "layer34", category: "Layer 3-4", question: "CIDR (Classless Inter-Domain Routing) とは？", answer: "クラスA/B/Cの概念を捨て、可変長サブネットマスク(VLSM)でアドレスを管理する手法", explanation: "IPアドレスの無駄遣いを減らし、ルーティングテーブルを集約します。" },
    { id: "layer34", category: "Layer 3-4", question: "ダイナミックルーティングにおける「自律システム (AS)」とは？", answer: "単一の管理ポリシー下にあるネットワークの集合", explanation: "IGPはAS内、EGP(BGP)はAS間のルーティングを行います。" },
    { id: "layer34", category: "Layer 3-4", question: "ディスタンスベクタ型プロトコル（RIPなど）の欠点は？", answer: "収束（コンバージェンス）が遅く、ルーティングループが発生しやすい", explanation: "定期的にテーブル全体をブロードキャストするため帯域も消費します。" },
    { id: "layer34", category: "Layer 3-4", question: "OSPF (リンクステート型) のコスト値の計算基準は？", answer: "帯域幅（100Mbps / 帯域幅 など）", explanation: "帯域が太い回線ほどコストが低くなり、優先されます。" },
    { id: "layer34", category: "Layer 3-4", question: "OSPFにおける「エリア0 (バックボーンエリア)」の役割は？", answer: "全てのエリア間通信の中継点となる", explanation: "他のエリアは必ずエリア0に接続しなければなりません。" },
    { id: "layer34", category: "Layer 3-4", question: "OSPFのネットワークタイプ「NBMA」とは？", answer: "ブロードキャストが使えないマルチアクセス網（フレームリレー等）", explanation: "ネイバーを手動で設定する必要があります。" },
    { id: "layer34", category: "Layer 3-4", question: "BGP-4 で経路制御に使われる「パス属性」の代表例は？", answer: "AS-PATH, NEXT-HOP, LOCAL-PREF, MED", explanation: "パスベクトル型プロトコルであり、AS数などを基準に経路を選びます。" },
    { id: "layer34", category: "Layer 3-4", question: "BGPの「AS-PATH」属性の役割は？", answer: "経由したAS番号のリスト。ループ検知と最短経路選択に使う", explanation: "自分のAS番号が含まれていれば、その経路は破棄します（ループ防止）。" },
    { id: "layer34", category: "Layer 3-4", question: "VRRP (Virtual Router Redundancy Protocol) の目的は？", answer: "デフォルトゲートウェイの冗長化", explanation: "複数のルータで仮想IPと仮想MACアドレスを共有します。" },
    { id: "layer34", category: "Layer 3-4", question: "VRRPマスタールータの選出基準は？", answer: "プライオリティ値が最も大きいルータ", explanation: "値が同じ場合はIPアドレスが大きい方が選ばれます。" },
    { id: "layer34", category: "Layer 3-4", question: "ICMPのリダイレクトメッセージの意味は？", answer: "「もっと良い（近い）ルータがあるからそっちを使ってね」という通知", explanation: "ホストのルーティングテーブルを更新させます。" },
    { id: "layer34", category: "Layer 3-4", question: "TCPの「3ウェイハンドシェイク」の手順は？", answer: "SYN → SYN+ACK → ACK", explanation: "コネクション確立時にシーケンス番号の同期を行います。" },
    { id: "layer34", category: "Layer 3-4", question: "TCPヘッダの「ウィンドウサイズ」の意味は？", answer: "確認応答(ACK)なしで一度に受信できるデータ量", explanation: "フロー制御に使われます。0になると送信停止（ゼロウィンドウ）します。" },
    { id: "layer34", category: "Layer 3-4", question: "TCPの「スライディングウィンドウ」制御とは？", answer: "ACKを待たずに連続してパケットを送り、効率を上げる仕組み", explanation: "受信側の処理能力に合わせてウィンドウサイズを変動させます。" },
    { id: "layer34", category: "Layer 3-4", question: "TCPの「輻輳制御（スロースタート）」とは？", answer: "輻輳ウィンドウを最初は小さく、指数関数的に大きくしていく動作", explanation: "ネットワークの混雑状況を探りながら送信量を増やします。" },
    { id: "layer34", category: "Layer 3-4", question: "TCPの再送制御「高速再転送 (Fast Retransmit)」の発動条件は？", answer: "重複ACKを3回連続で受信したとき", explanation: "タイムアウトを待たずに即座にパケットを再送します。" },
    { id: "layer34", category: "Layer 3-4", question: "UDPの特徴と主な用途は？", answer: "コネクションレスで信頼性はないが高速・低遅延。VoIPや動画配信", explanation: "再送制御や順序制御を行わない分、ヘッダが軽くリアルタイム向きです。" },
    { id: "layer34", category: "Layer 3-4", question: "NAPT (IPマスカレード) におけるポート番号の役割は？", answer: "LAN内の複数のホストを識別するために使う", explanation: "グローバルIP1個で、複数のプライベートIP端末が通信できます。" },
    { id: "layer34", category: "Layer 3-4", question: "IPv6 アドレスの長さと表記法は？", answer: "128ビット。16進数でコロン区切り", explanation: "IPv4は32ビット。アドレス枯渇問題を解決します。" },
    { id: "layer34", category: "Layer 3-4", question: "IPv6 の「リンクローカルアドレス (fe80::/10)」の有効範囲は？", answer: "同一リンク（ルータを越えない）範囲内", explanation: "近隣探索プロトコル(NDP)などで自動的に使われます。" },
    { id: "layer34", category: "Layer 3-4", question: "IPv6 で ARP の代わりに使われるプロトコルは？", answer: "ICMPv6 の NDP (Neighbor Discovery Protocol)", explanation: "近隣要請(NS)と近隣広告(NA)でMACアドレスを解決します。" },
    { id: "layer34", category: "Layer 3-4", question: "DHCPリレーエージェントの役割は？", answer: "異なるセグメントのDHCPサーバへブロードキャストを転送(ユニキャスト化)する", explanation: "ルータやL3スイッチで設定します。" },
    { id: "layer34", category: "Layer 3-4", question: "Anycast (エニーキャスト) アドレスの挙動は？", answer: "同じアドレスを持つ複数のサーバのうち、ネットワーク的に最も近い1台に届く", explanation: "DNSルートサーバの負荷分散などに使われます。" },
    { id: "layer34", category: "Layer 3-4", question: "マルチキャストアドレス (IPv4) のクラスは？", answer: "クラスD (224.0.0.0 ～ 239.255.255.255)", explanation: "特定のグループに参加しているホストだけにパケットを送ります。" },
    { id: "layer34", category: "Layer 3-4", question: "BFD (Bidirectional Forwarding Detection) の目的は？", answer: "隣接機器間の障害をミリ秒単位で高速に検知する", explanation: "ルーティングプロトコルのHelloパケットよりも早く障害を検知し、切り替えを早めます。" },
    { id: "layer34", category: "Layer 3-4", question: "ECMP (Equal-Cost Multi-Path) とは？", answer: "等コストの経路が複数ある場合、トラフィックを分散させて転送する機能", explanation: "帯域の有効利用ができます。" },
    { id: "layer34", category: "Layer 3-4", question: "TCPの TIME_WAIT 状態の目的は？", answer: "遅れて届いたパケットの混入防止と、ACKの確実な到達", explanation: "切断後、2MSL（最大セグメント生存期間の2倍）の間待機します。" },
    { id: "layer34", category: "Layer 3-4", question: "UDPヘッダに含まれる4つのフィールドは？", answer: "送信元ポート、宛先ポート、データ長、チェックサム", explanation: "合計8バイトと非常にシンプルです。" },

    // --- 3. アプリケーション層・サービス (App) ---
    { id: "app", category: "App・サービス", question: "DNSのAレコードとCNAMEレコードの違いは？", answer: "AはIPアドレス、CNAMEは別名（ドメイン名）を定義する", explanation: "CNAMEはエイリアス設定に使います。" },
    { id: "app", category: "App・サービス", question: "DNSの再帰的問合せ (Recursive Query) とは？", answer: "「最終的な答えを教えて」という問合せ（クライアント→キャッシュサーバ）", explanation: "対して権威サーバへは「非再帰的問合せ（反復問合せ）」を行います。" },
    { id: "app", category: "App・サービス", question: "DNSキャッシュポイズニング対策の一つ「ソースポートランダム化」とは？", answer: "問合せ時の送信元ポート番号をランダムにし、偽の応答を弾く手法", explanation: "IDだけでなくポートも合わせないと攻撃が成功しなくなります。" },
    { id: "app", category: "App・サービス", question: "HTTPステータスコード 301 と 302 の違いは？", answer: "301は恒久的な移動、302は一時的な移動", explanation: "301の場合、ブラウザや検索エンジンは新しいURLを記憶します。" },
    { id: "app", category: "App・サービス", question: "HTTPステータスコード 401 と 403 の違いは？", answer: "401は認証が必要（未認証）、403はアクセス権限がない（禁止）", explanation: "401ならID/PWを入れれば見れる可能性があります。" },
    { id: "app", category: "App・サービス", question: "HTTP/2 の主要な機能「ストリームの多重化」とは？", answer: "1つのTCP接続内で複数のリクエスト/レスポンスを並列処理すること", explanation: "HTTP/1.1の課題だったHead-of-Lineブロッキングを解消しました。" },
    { id: "app", category: "App・サービス", question: "HTTP/2 の「ヘッダ圧縮 (HPACK)」の効果は？", answer: "冗長なヘッダ情報を圧縮し、通信量を削減する", explanation: "以前送ったヘッダとの差分だけを送ります。" },
    { id: "app", category: "App・サービス", question: "HTTP/3 がトランスポート層に採用したプロトコルは？", answer: "QUIC (UDPベース)", explanation: "TCPの再送待ちによる遅延を解消し、さらなる高速化を実現しました。" },
    { id: "app", category: "App・サービス", question: "SMTP (25番) と Submission (587番) の違いは？", answer: "587番はメールソフトからサーバへの送信（認証あり）に使われる", explanation: "25番はサーバ間の転送に使われます（OP25B対策）。" },
    { id: "app", category: "App・サービス", question: "IMAP4 と POP3 の決定的な違いは？", answer: "IMAPはサーバ上でメールを管理、POPはPCにダウンロードして管理", explanation: "スマホとPCで同期したいならIMAPが必須です。" },
    { id: "app", category: "App・サービス", question: "電子メールのエンコード方式「Base64」の役割は？", answer: "バイナリデータ（画像等）をテキスト（ASCII文字）に変換して送る", explanation: "データ量が約1.33倍に増えます。" },
    { id: "app", category: "App・サービス", question: "FTPのアクティブモードとパッシブモードの違いは？", answer: "データコネクションをサーバから張るか(Active)、クライアントから張るか(Passive)", explanation: "FWやNAT越えにはパッシブモード（クライアント発）が適しています。" },
    { id: "app", category: "App・サービス", question: "DHCPの4つのメッセージ（DORA）は？", answer: "Discover → Offer → Request → Ack", explanation: "クライアントが探し、サーバが提案し、クライアントが要求し、サーバが承認します。" },
    { id: "app", category: "App・サービス", question: "NTP (Network Time Protocol) の階層構造を何と呼ぶ？", answer: "Stratum (ストラタム)", explanation: "Stratum 1が原子時計などに直結した最上位サーバです。" },
    { id: "app", category: "App・サービス", question: "SNMP (Simple Network Management Protocol) の「Trap」とは？", answer: "エージェント（機器）からマネージャへの自発的な異常通知", explanation: "通常はマネージャがポーリングしますが、緊急時はTrapを送ります。" },
    { id: "app", category: "App・サービス", question: "SNMPv3 で強化された点は？", answer: "認証（USM）と暗号化（VACM）によるセキュリティ機能", explanation: "v1, v2c は平文（コミュニティ名）のみで脆弱でした。" },
    { id: "app", category: "App・サービス", question: "syslog の重要度（Severity）で最も緊急なのは？", answer: "Emergency (0)", explanation: "0:Emergency ～ 7:Debug までの8段階があります。" },
    { id: "app", category: "App・サービス", question: "プロキシサーバの「CONNECTメソッド」とは？", answer: "HTTPS通信などをトンネリングするために使うメソッド", explanation: "プロキシは暗号化の中身を見ずに、右から左へパケットを流します。" },
    { id: "app", category: "App・サービス", question: "リバースプロキシの導入メリットは？", answer: "負荷分散、SSLオフロード、セキュリティ（Webサーバの隠蔽）", explanation: "インターネットとWebサーバの間に立ちます。" },
    { id: "app", category: "App・サービス", question: "CDN (Content Delivery Network) の仕組みは？", answer: "ユーザに近いエッジサーバからコンテンツを配信し、高速化・負荷分散する", explanation: "DNSでユーザを最適なサーバに誘導します。" },
    { id: "app", category: "App・サービス", question: "VoIPにおける SIP の役割は？", answer: "呼制御（電話の発着信、セッションの確立・切断）", explanation: "音声データの転送自体はRTPが行います。" },
    { id: "app", category: "App・サービス", question: "RTP (Real-time Transport Protocol) の特徴は？", answer: "音声や動画に順序番号やタイムスタンプを付与してUDPで送る", explanation: "到着順序の乱れや揺らぎ（ジッタ）を補正するために必要です。" },
    { id: "app", category: "App・サービス", question: "SIPサーバの「レジストラ」の役割は？", answer: "ユーザエージェント（電話機）の現在位置（IPアドレス）を登録する", explanation: "電話番号(URI)とIPアドレスを紐付けます。" },
    { id: "app", category: "App・サービス", question: "LDAP (Lightweight Directory Access Protocol) の用途は？", answer: "ディレクトリサービス（ユーザ情報等の一元管理）へのアクセス", explanation: "Active Directoryへの問合せなどで使われます。" },
    { id: "app", category: "App・サービス", question: "MQTT (Message Queuing Telemetry Transport) の特徴は？", answer: "IoT向けの軽量なPub/Sub型プロトコル", explanation: "ヘッダが小さく、不安定な回線でも動作するように設計されています。" },
    { id: "app", category: "App・サービス", question: "Cookie の「Secure属性」と「HttpOnly属性」の違いは？", answer: "SecureはHTTPSのみ送信、HttpOnlyはJSからのアクセス禁止", explanation: "盗聴防止とXSS対策です。" },
    { id: "app", category: "App・サービス", question: "REST API の特徴は？", answer: "HTTPメソッド(GET, POST等)でリソースを操作するステートレスな設計", explanation: "JSON形式でデータをやり取りするのが一般的です。" },
    { id: "app", category: "App・サービス", question: "WebSocket の特徴は？", answer: "HTTPハンドシェイク後にTCPコネクションを維持し、双方向通信を行う", explanation: "チャットやリアルタイム通知に使われます。" },
    { id: "app", category: "App・サービス", question: "URL と URI の違いは？", answer: "URIは総称（識別子）、URLはその一種で「場所」を示したもの", explanation: "厳密にはURI⊃URLですが、実務上はほぼ同義で使われます。" },
    { id: "app", category: "App・サービス", question: "メールヘッダの「Received」フィールドの意味は？", answer: "メールが経由したサーバの履歴", explanation: "下から上へ追記され、配送経路のトラブルシューティングに使います。" },

    // --- 4. セキュリティ・認証・VPN (Security) ---
    { id: "security", category: "セキュリティ", question: "IPsec の「トンネルモード」と「トランスポートモード」の違いは？", answer: "トンネルはIPパケット全体をカプセル化、トランスポートはデータ部分のみ", explanation: "拠点間VPNはトンネル、端末間はトランスポートが一般的です。" },
    { id: "security", category: "セキュリティ", question: "IPsec のプロトコル「ESP」と「AH」の違いは？", answer: "ESPは「暗号化＋認証」、AHは「認証（改ざん検知）」のみ", explanation: "通常は暗号化できるESPを使います。" },
    { id: "security", category: "セキュリティ", question: "IKE (Internet Key Exchange) のフェーズ1の目的は？", answer: "IKE SA（制御用トンネル）を確立し、安全な通信路を作る", explanation: "メインモードかアグレッシブモードで認証を行います。" },
    { id: "security", category: "セキュリティ", question: "IKE のフェーズ2の目的は？", answer: "IPsec SA（データ転送用トンネル）を確立する", explanation: "実際のパケットを暗号化するための鍵やアルゴリズムを決めます。" },
    { id: "security", category: "セキュリティ", question: "SSL-VPN のメリットは？", answer: "専用ソフト不要でWebブラウザのみで利用でき、ファイアウォールを越えやすい", explanation: "HTTPS(443)を使うため、多くの環境で通ります。" },
    { id: "security", category: "セキュリティ", question: "TLS 1.3 で廃止された機能は？", answer: "RSA鍵交換などの静的な鍵交換（前方秘匿性がないもの）", explanation: "ハンドシェイクが高速化（1-RTT）され、セキュリティも向上しました。" },
    { id: "security", category: "セキュリティ", question: "IEEE 802.1X 認証における「サプリカント」とは？", answer: "認証を受けるクライアントPCやスマホ", explanation: "認証装置はオーセンティケータ、認証サーバはRADIUSサーバと呼びます。" },
    { id: "security", category: "セキュリティ", question: "RADIUS プロトコルの使用ポートとトランスポートは？", answer: "UDP 1812 (認証/認可), 1813 (アカウンティング)", explanation: "TCPではなくUDPを使います。" },
    { id: "security", category: "セキュリティ", question: "EAP-TLS の特徴は？", answer: "クライアントとサーバ双方がデジタル証明書で認証し合う（最強）", explanation: "証明書の配布・管理コストがかかります。" },
    { id: "security", category: "セキュリティ", question: "EAP-PEAP の特徴は？", answer: "サーバ証明書でTLSトンネルを作り、その中でID/PW認証を行う", explanation: "クライアント証明書が不要で導入しやすいです。" },
    { id: "security", category: "セキュリティ", question: "ステートフルパケットインスペクション (SPI) とは？", answer: "通信の状態（文脈）を記憶し、戻りのパケットを動的に許可するFW機能", explanation: "TCPのSYN/ACKフラグなどもチェックします。" },
    { id: "security", category: "セキュリティ", question: "WAF (Web Application Firewall) の防御対象は？", answer: "SQLインジェクションやXSSなどのWebアプリ層への攻撃", explanation: "L7（アプリケーション層）の中身を検査します。" },
    { id: "security", category: "セキュリティ", question: "IDS (検知) と IPS (防御) の配置上の違いは？", answer: "IDSはコピーパケットを監視（ミラー）、IPSは通信経路上に直列配置", explanation: "IPSは攻撃を検知したらその場でパケットをドロップできます。" },
    { id: "security", category: "セキュリティ", question: "DNS amp (DNS増幅) 攻撃の仕組みは？", answer: "送信元を偽装してDNSに問い合わせ、大量の応答を標的に送りつける", explanation: "オープンリゾルバを踏み台にしたDDoS攻撃の一種です。" },
    { id: "security", category: "セキュリティ", question: "SPF (Sender Policy Framework) の仕組みは？", answer: "DNSのTXTレコードに送信元IPを記述し、受信側で照合する", explanation: "Envelope-From（配送用アドレス）を検証します。" },
    { id: "security", category: "セキュリティ", question: "DKIM (DomainKeys Identified Mail) の仕組みは？", answer: "メールに電子署名を付与し、受信側でDNS上の公開鍵で検証する", explanation: "メール内容の改ざん検知と送信者認証を行います。" },
    { id: "security", category: "セキュリティ", question: "DMARC の役割は？", answer: "SPF/DKIM認証失敗時のメールの扱い（拒否/隔離）を送信者が指定する", explanation: "認証結果のレポートを受け取ることも可能です。" },
    { id: "security", category: "セキュリティ", question: "OAuth 2.0 の目的は？", answer: "認可（リソースへのアクセス権限）の委譲", explanation: "認証ではなく「認可」のフレームワークです（ID/PWを渡さずに連携）。" },
    { id: "security", category: "セキュリティ", question: "OpenID Connect (OIDC) の目的は？", answer: "OAuth 2.0 を拡張した「認証」のためのプロトコル", explanation: "IDトークン（JWT）を用いてユーザの身元を確認します。" },
    { id: "security", category: "セキュリティ", question: "ケルベロス認証 (Kerberos) の特徴は？", answer: "チケット方式を用いて、パスワードをネットに流さずSSOを実現する", explanation: "時刻同期が必須です。Windows ADの標準。" },
    { id: "security", category: "セキュリティ", question: "DMZ (非武装地帯) に置くべきサーバは？", answer: "Webサーバ、メールサーバ、DNSサーバなどの公開サーバ", explanation: "内部LANを防御するための緩衝地帯です。" },
    { id: "security", category: "セキュリティ", question: "プロキシサーバのセキュリティ上の効果は？", answer: "内部PCのIP隠蔽、URLフィルタリング、ウイルスチェック", explanation: "代理でアクセスすることで内部を守ります。" },
    { id: "security", category: "セキュリティ", question: "UTM (統合脅威管理) とは？", answer: "FW, VPN, IPS, アンチウイルス等を1台に統合した機器", explanation: "中小規模ネットワークで管理コストを下げるために使われます。" },
    { id: "security", category: "セキュリティ", question: "ゼロトラストネットワークアクセスの原則は？", answer: "「信頼しない」。全てのアクセスを都度認証・認可・検査する", explanation: "VPN境界防御モデルの限界に対する新しい考え方です。" },
    { id: "security", category: "セキュリティ", question: "ARPスプーフィング攻撃とは？", answer: "偽のARP応答を送り、通信を盗聴・乗っ取る攻撃（中間者攻撃）", explanation: "L2スイッチのダイナミックARPインスペクション等で防ぎます。" },
    { id: "security", category: "セキュリティ", question: "SSL/TLS のサーバ証明書の役割は？", answer: "通信先の正当性の証明（なりすまし防止）と、公開鍵の配布", explanation: "ルート証明書から信頼の連鎖（Chain of Trust）で検証します。" },
    { id: "security", category: "セキュリティ", question: "CRL (証明書失効リスト) と OCSP の違いは？", answer: "CRLはリスト全体を配布、OCSPはリアルタイムに個別に問い合わせる", explanation: "OCSPの方がタイムラグが少なく効率的です。" },
    { id: "security", category: "セキュリティ", question: "SAML (Security Assertion Markup Language) とは？", answer: "異なるドメイン間で認証情報をXMLで連携するSSO規格", explanation: "クラウドサービスとのフェデレーション認証によく使われます。" },
    { id: "security", category: "セキュリティ", question: "辞書攻撃とブルートフォース攻撃の違いは？", answer: "辞書は単語リストを使用、ブルートフォースは全文字の組み合わせ", explanation: "パスワードクラックの手法です。" },
    { id: "security", category: "セキュリティ", question: "HSTS (HTTP Strict Transport Security) とは？", answer: "ブラウザに対し、次回から強制的にHTTPSで接続させる仕組み", explanation: "中間者攻撃によるSSLストリッピングを防ぎます。" },

    // --- 5. 設計・運用・新技術 (Design/Ops) ---
    { id: "design", category: "設計・運用", question: "SDN (Software-Defined Networking) における OpenFlow の特徴は？", answer: "データ転送機能（スイッチ）と制御機能（コントローラ）を分離する", explanation: "フローテーブルを用いて集中制御します。" },
    { id: "design", category: "設計・運用", question: "NFV (Network Functions Virtualization) とは？", answer: "ルータやFWなどの専用機器の機能を、汎用サーバ上のソフトとして仮想化する技術", explanation: "ハードウェアに依存せず柔軟に配備できます。" },
    { id: "design", category: "設計・運用", question: "QoS における「シェーピング」と「ポリシング」の違いは？", answer: "シェーピングはバッファして平滑化、ポリシングは超過分を破棄", explanation: "シェーピングは遅延が増えますがパケットロスは減ります。" },
    { id: "design", category: "設計・運用", question: "QoS の DiffServ モデルにおける DSCP 値の役割は？", answer: "パケットの優先度（クラス）を表すラベル", explanation: "IPヘッダのToSフィールドを使います。ルータはこれを見てホップごとに処理を決めます。" },
    { id: "design", category: "設計・運用", question: "マルチキャストの IGMP と PIM の役割分担は？", answer: "IGMPはホスト-ルータ間、PIMはルータ間の配送ツリー構築", explanation: "PIM-SM（Sparse Mode）が一般的です。" },
    { id: "design", category: "設計・運用", question: "オーバーレイネットワーク技術 VXLAN のカプセル化方式は？", answer: "MAC in UDP (L2フレームをUDPで包む)", explanation: "VLAN ID不足（4096個制限）を解消し、1600万個識別可能です。" },
    { id: "design", category: "設計・運用", question: "SD-WAN の主なメリットは？", answer: "インターネット回線と専用線を束ねて、アプリごとに経路を動的制御できる", explanation: "高価なMPLS網のコスト削減や、クラウド利用時のローカルブレイクアウトに使います。" },
    { id: "design", category: "設計・運用", question: "ローカルブレイクアウト (LBO) とは？", answer: "特定の通信（Office365等）をデータセンタを経由させず、各拠点から直接ネットへ逃がす構成", explanation: "センタールータやプロキシのセッション枯渇を防ぎます。" },
    { id: "design", category: "設計・運用", question: "CDN 利用時の DNS の挙動は？", answer: "CNAMEレコードでCDNのドメインに転送し、最適（近場）なIPを返す", explanation: "GSLB（広域負荷分散）技術が使われています。" },
    { id: "design", category: "設計・運用", question: "ロードバランサ (LB) のヘルスチェック機能とは？", answer: "配下のサーバが正常か定期的に確認し、異常なら切り離す機能", explanation: "L3（Ping）、L4（TCP接続）、L7（HTTP応答）チェックなどがあります。" },
    { id: "design", category: "設計・運用", question: "ロードバランサの「セッション維持 (パーシステンス)」とは？", answer: "同一クライアントからの通信を、継続して同じサーバに振り分ける機能", explanation: "Cookieや送信元IPアドレスを基に判断します。これがないとログイン情報が消えたりします。" },
    { id: "design", category: "設計・運用", question: "VRF (Virtual Routing and Forwarding) とは？", answer: "1台のルータ内に独立した複数のルーティングテーブルを持つ技術", explanation: "ネットワークを論理的に完全分離できます（L3版VLANのようなもの）。" },
    { id: "design", category: "設計・運用", question: "Syslog メッセージのファシリティとは？", answer: "ログの出力元（カーネル、メール、ユーザ等）を表す分類", explanation: "ファシリティと重要度(Severity)を組み合わせてフィルタリングします。" },
    { id: "design", category: "設計・運用", question: "NetFlow / IPFIX の役割は？", answer: "通信のフロー情報（送信元/先IP、ポート、パケット数等）を収集・分析する", explanation: "パケットキャプチャより軽量にトラフィック傾向を把握できます。" },
    { id: "design", category: "設計・運用", question: "ミラーポート (SPAN) の用途は？", answer: "スイッチを通過するパケットを複製し、解析用ポートに出力する", explanation: "IDSやパケットアナライザ（Wireshark）を接続して使います。" },
    { id: "design", category: "設計・運用", question: "クラウド接続における「ダイレクトコネクト (専用線接続)」のメリットは？", answer: "安定した帯域、低遅延、セキュリティ（インターネットを通らない）", explanation: "AWS Direct Connect, Azure ExpressRoute など。" },
    { id: "design", category: "設計・運用", question: "光回線の ONU (Optical Network Unit) の役割は？", answer: "光信号と電気信号の相互変換", explanation: "ユーザ宅内に設置される終端装置です。" },
    { id: "design", category: "設計・運用", question: "PON (Passive Optical Network) の特徴は？", answer: "1本の光ファイバをスプリッタで分岐し、複数のユーザで共有する", explanation: "経済的なFTTHの構成技術です。" },
    { id: "design", category: "設計・運用", question: "IEEE 802.11 の CSMA/CA における RTS/CTS 制御とは？", answer: "送信要求(RTS)と送信許可(CTS)を交換してからデータを送る仕組み", explanation: "隠れ端末問題の解決策ですが、オーバーヘッドは増えます。" },
    { id: "design", category: "設計・運用", question: "IPv4 over IPv6 (MAP-E / DS-Lite) の目的は？", answer: "IPv6ネットワーク上でIPv4パケットをカプセル化して通す", explanation: "IPoE方式で混雑するPPPoEを回避し、高速にIPv4サイトへ接続します。" },
    { id: "design", category: "設計・運用", question: "エッジコンピューティングの目的は？", answer: "端末の近く（エッジ）でデータ処理し、遅延短縮と通信量削減を図る", explanation: "クラウドに全データを送るのではなく、分散処理します。" },
    { id: "design", category: "設計・運用", question: "Docker などのコンテナネットワークのデフォルトブリッジ接続は？", answer: "ホスト内でNATされ、外部と通信する（NAPT）", explanation: "外部からアクセスさせるにはポートフォワーディング設定が必要です。" },
    { id: "design", category: "設計・運用", question: "Kubernetes の Pod ネットワークの特徴は？", answer: "全PodがNATなしで相互通信可能なフラットなIP空間を持つ", explanation: "CNIプラグイン（Calico, Flannel等）がこれを実現します。" },
    { id: "design", category: "設計・運用", question: "API ゲートウェイの役割は？", answer: "APIリクエストの入り口として、認証、流量制限、ルーティング等を統合管理する", explanation: "マイクロサービスアーキテクチャで重要です。" },
    { id: "design", category: "設計・運用", question: "5G (第5世代移動通信) の3大特徴は？", answer: "高速大容量、超低遅延、多数同時接続", explanation: "eMBB, URLLC, mMTC と呼ばれます。" },
    { id: "design", category: "設計・運用", question: "ローカル5G とは？", answer: "企業や自治体が自敷地内限定で構築・利用できる5Gネットワーク", explanation: "キャリアのエリアに依存せず、安定した無線環境を作れます。" },
    { id: "design", category: "設計・運用", question: "LPWA (Low Power Wide Area) の特徴は？", answer: "低消費電力で長距離通信が可能だが、速度は遅い", explanation: "IoTセンサー（Sigfox, LoRaWAN, NB-IoT）向けです。" },
    { id: "design", category: "設計・運用", question: "ジッタ (Jitter) とは？", answer: "パケット到着間隔のゆらぎ（ばらつき）", explanation: "音声通話やビデオ会議の品質低下の主な原因です。" },
    { id: "design", category: "設計・運用", question: "可用性指標 MTBF と MTTR の意味は？", answer: "MTBF=平均故障間隔（信頼性）、MTTR=平均復旧時間（保守性）", explanation: "稼働率は MTBF / (MTBF + MTTR) で計算します。" },
    { id: "design", category: "設計・運用", question: "コールドスタンバイとホットスタンバイの違いは？", answer: "コールドは予備機を停止、ホットは起動して即切り替え可能な状態で待機", explanation: "ホットの方が復旧は早いですがコストがかかります。" }
];

// --- ロジック部分 ---

let cardData = [...allCardData];
let currentIndex = 0;

// タイマー用変数
let startTime;
let timerInterval;
let isTimerRunning = false;

const cardElement = document.getElementById('flashcard');
const categoryEl = document.getElementById('category');
const questionEl = document.getElementById('question');
const answerEl = document.getElementById('answer');
const explanationEl = document.getElementById('explanation');
const progressEl = document.getElementById('progress');
const timerEl = document.getElementById('timer');

function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    startTime = Date.now();
    isTimerRunning = true;
    timerInterval = setInterval(() => {
        const elapsedTime = (Date.now() - startTime) / 1000;
        timerEl.textContent = elapsedTime.toFixed(2);
    }, 10);
}

function stopTimer() {
    if (isTimerRunning) {
        clearInterval(timerInterval);
        isTimerRunning = false;
    }
}

function filterCards() {
    const select = document.getElementById('unit-select');
    const selectedUnit = select.value;

    if (selectedUnit === 'all') {
        cardData = [...allCardData];
    } else {
        cardData = allCardData.filter(item => item.id === selectedUnit);
    }

    currentIndex = 0;
    shuffleCards(); 
}

function updateCard() {
    cardElement.classList.remove('is-flipped');

    setTimeout(() => {
        const data = cardData[currentIndex];
        updateCategoryColor(data.id);
        
        categoryEl.textContent = data.category;
        questionEl.textContent = data.question;
        answerEl.textContent = data.answer;
        explanationEl.textContent = data.explanation;
        progressEl.textContent = `${currentIndex + 1} / ${cardData.length}`;

        startTimer();
    }, 200);
}

function updateCategoryColor(id) {
    const colors = {
        layer12: "#0277bd", // 青
        layer34: "#00838f", // シアン
        app: "#ef6c00",     // オレンジ
        security: "#c62828",// 赤
        design: "#6a1b9a"   // 紫
    };
    categoryEl.style.backgroundColor = colors[id] || "#0277bd";
}

function flipCard(event) {
    if (!cardElement.classList.contains('is-flipped')) {
        stopTimer();
    }
    cardElement.classList.toggle('is-flipped');
}

function nextCard() {
    if (currentIndex < cardData.length - 1) {
        currentIndex++;
        updateCard();
    } else {
        const loop = confirm("最後の問題です。最初に戻りますか？");
        if(loop) {
            currentIndex = 0;
            updateCard();
        }
    }
}

function prevCard() {
    if (currentIndex > 0) {
        currentIndex--;
        updateCard();
    }
}

function shuffleCards() {
    for (let i = cardData.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cardData[i], cardData[j]] = [cardData[j], cardData[i]];
    }
    currentIndex = 0;
    updateCard();
}

// 初期化
updateCard();