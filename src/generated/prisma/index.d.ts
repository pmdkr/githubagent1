
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Account
 * 
 */
export type Account = $Result.DefaultSelection<Prisma.$AccountPayload>
/**
 * Model Session
 * 
 */
export type Session = $Result.DefaultSelection<Prisma.$SessionPayload>
/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model VerificationToken
 * 
 */
export type VerificationToken = $Result.DefaultSelection<Prisma.$VerificationTokenPayload>
/**
 * Model AnalysisProject
 * 
 */
export type AnalysisProject = $Result.DefaultSelection<Prisma.$AnalysisProjectPayload>
/**
 * Model AnalysisSession
 * 
 */
export type AnalysisSession = $Result.DefaultSelection<Prisma.$AnalysisSessionPayload>
/**
 * Model AgentTask
 * 
 */
export type AgentTask = $Result.DefaultSelection<Prisma.$AgentTaskPayload>
/**
 * Model AnalysisResult
 * 
 */
export type AnalysisResult = $Result.DefaultSelection<Prisma.$AnalysisResultPayload>
/**
 * Model ProviderUsageStats
 * 
 */
export type ProviderUsageStats = $Result.DefaultSelection<Prisma.$ProviderUsageStatsPayload>
/**
 * Model SystemMetrics
 * 
 */
export type SystemMetrics = $Result.DefaultSelection<Prisma.$SystemMetricsPayload>
/**
 * Model ErrorLog
 * 
 */
export type ErrorLog = $Result.DefaultSelection<Prisma.$ErrorLogPayload>
/**
 * Model AgentConfiguration
 * 
 */
export type AgentConfiguration = $Result.DefaultSelection<Prisma.$AgentConfigurationPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Accounts
 * const accounts = await prisma.account.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Accounts
   * const accounts = await prisma.account.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Executes a typed SQL query and returns a typed result
   * @example
   * ```
   * import { myQuery } from '@prisma/client/sql'
   * 
   * const result = await prisma.$queryRawTyped(myQuery())
   * ```
   */
  $queryRawTyped<T>(typedSql: runtime.TypedSql<unknown[], T>): Prisma.PrismaPromise<T[]>

  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.account`: Exposes CRUD operations for the **Account** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Accounts
    * const accounts = await prisma.account.findMany()
    * ```
    */
  get account(): Prisma.AccountDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.session`: Exposes CRUD operations for the **Session** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Sessions
    * const sessions = await prisma.session.findMany()
    * ```
    */
  get session(): Prisma.SessionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.verificationToken`: Exposes CRUD operations for the **VerificationToken** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more VerificationTokens
    * const verificationTokens = await prisma.verificationToken.findMany()
    * ```
    */
  get verificationToken(): Prisma.VerificationTokenDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.analysisProject`: Exposes CRUD operations for the **AnalysisProject** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AnalysisProjects
    * const analysisProjects = await prisma.analysisProject.findMany()
    * ```
    */
  get analysisProject(): Prisma.AnalysisProjectDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.analysisSession`: Exposes CRUD operations for the **AnalysisSession** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AnalysisSessions
    * const analysisSessions = await prisma.analysisSession.findMany()
    * ```
    */
  get analysisSession(): Prisma.AnalysisSessionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.agentTask`: Exposes CRUD operations for the **AgentTask** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AgentTasks
    * const agentTasks = await prisma.agentTask.findMany()
    * ```
    */
  get agentTask(): Prisma.AgentTaskDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.analysisResult`: Exposes CRUD operations for the **AnalysisResult** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AnalysisResults
    * const analysisResults = await prisma.analysisResult.findMany()
    * ```
    */
  get analysisResult(): Prisma.AnalysisResultDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.providerUsageStats`: Exposes CRUD operations for the **ProviderUsageStats** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProviderUsageStats
    * const providerUsageStats = await prisma.providerUsageStats.findMany()
    * ```
    */
  get providerUsageStats(): Prisma.ProviderUsageStatsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.systemMetrics`: Exposes CRUD operations for the **SystemMetrics** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SystemMetrics
    * const systemMetrics = await prisma.systemMetrics.findMany()
    * ```
    */
  get systemMetrics(): Prisma.SystemMetricsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.errorLog`: Exposes CRUD operations for the **ErrorLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ErrorLogs
    * const errorLogs = await prisma.errorLog.findMany()
    * ```
    */
  get errorLog(): Prisma.ErrorLogDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.agentConfiguration`: Exposes CRUD operations for the **AgentConfiguration** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AgentConfigurations
    * const agentConfigurations = await prisma.agentConfiguration.findMany()
    * ```
    */
  get agentConfiguration(): Prisma.AgentConfigurationDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.9.0
   * Query Engine version: 81e4af48011447c3cc503a190e86995b66d2a28e
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Account: 'Account',
    Session: 'Session',
    User: 'User',
    VerificationToken: 'VerificationToken',
    AnalysisProject: 'AnalysisProject',
    AnalysisSession: 'AnalysisSession',
    AgentTask: 'AgentTask',
    AnalysisResult: 'AnalysisResult',
    ProviderUsageStats: 'ProviderUsageStats',
    SystemMetrics: 'SystemMetrics',
    ErrorLog: 'ErrorLog',
    AgentConfiguration: 'AgentConfiguration'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "account" | "session" | "user" | "verificationToken" | "analysisProject" | "analysisSession" | "agentTask" | "analysisResult" | "providerUsageStats" | "systemMetrics" | "errorLog" | "agentConfiguration"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Account: {
        payload: Prisma.$AccountPayload<ExtArgs>
        fields: Prisma.AccountFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AccountFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AccountFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          findFirst: {
            args: Prisma.AccountFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AccountFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          findMany: {
            args: Prisma.AccountFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>[]
          }
          create: {
            args: Prisma.AccountCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          createMany: {
            args: Prisma.AccountCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AccountCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>[]
          }
          delete: {
            args: Prisma.AccountDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          update: {
            args: Prisma.AccountUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          deleteMany: {
            args: Prisma.AccountDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AccountUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AccountUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>[]
          }
          upsert: {
            args: Prisma.AccountUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          aggregate: {
            args: Prisma.AccountAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAccount>
          }
          groupBy: {
            args: Prisma.AccountGroupByArgs<ExtArgs>
            result: $Utils.Optional<AccountGroupByOutputType>[]
          }
          count: {
            args: Prisma.AccountCountArgs<ExtArgs>
            result: $Utils.Optional<AccountCountAggregateOutputType> | number
          }
        }
      }
      Session: {
        payload: Prisma.$SessionPayload<ExtArgs>
        fields: Prisma.SessionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SessionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SessionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          findFirst: {
            args: Prisma.SessionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SessionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          findMany: {
            args: Prisma.SessionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          create: {
            args: Prisma.SessionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          createMany: {
            args: Prisma.SessionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SessionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          delete: {
            args: Prisma.SessionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          update: {
            args: Prisma.SessionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          deleteMany: {
            args: Prisma.SessionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SessionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SessionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          upsert: {
            args: Prisma.SessionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          aggregate: {
            args: Prisma.SessionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSession>
          }
          groupBy: {
            args: Prisma.SessionGroupByArgs<ExtArgs>
            result: $Utils.Optional<SessionGroupByOutputType>[]
          }
          count: {
            args: Prisma.SessionCountArgs<ExtArgs>
            result: $Utils.Optional<SessionCountAggregateOutputType> | number
          }
        }
      }
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      VerificationToken: {
        payload: Prisma.$VerificationTokenPayload<ExtArgs>
        fields: Prisma.VerificationTokenFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VerificationTokenFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VerificationTokenFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>
          }
          findFirst: {
            args: Prisma.VerificationTokenFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VerificationTokenFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>
          }
          findMany: {
            args: Prisma.VerificationTokenFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>[]
          }
          create: {
            args: Prisma.VerificationTokenCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>
          }
          createMany: {
            args: Prisma.VerificationTokenCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VerificationTokenCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>[]
          }
          delete: {
            args: Prisma.VerificationTokenDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>
          }
          update: {
            args: Prisma.VerificationTokenUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>
          }
          deleteMany: {
            args: Prisma.VerificationTokenDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VerificationTokenUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.VerificationTokenUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>[]
          }
          upsert: {
            args: Prisma.VerificationTokenUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>
          }
          aggregate: {
            args: Prisma.VerificationTokenAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVerificationToken>
          }
          groupBy: {
            args: Prisma.VerificationTokenGroupByArgs<ExtArgs>
            result: $Utils.Optional<VerificationTokenGroupByOutputType>[]
          }
          count: {
            args: Prisma.VerificationTokenCountArgs<ExtArgs>
            result: $Utils.Optional<VerificationTokenCountAggregateOutputType> | number
          }
        }
      }
      AnalysisProject: {
        payload: Prisma.$AnalysisProjectPayload<ExtArgs>
        fields: Prisma.AnalysisProjectFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AnalysisProjectFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisProjectPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AnalysisProjectFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisProjectPayload>
          }
          findFirst: {
            args: Prisma.AnalysisProjectFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisProjectPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AnalysisProjectFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisProjectPayload>
          }
          findMany: {
            args: Prisma.AnalysisProjectFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisProjectPayload>[]
          }
          create: {
            args: Prisma.AnalysisProjectCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisProjectPayload>
          }
          createMany: {
            args: Prisma.AnalysisProjectCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AnalysisProjectCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisProjectPayload>[]
          }
          delete: {
            args: Prisma.AnalysisProjectDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisProjectPayload>
          }
          update: {
            args: Prisma.AnalysisProjectUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisProjectPayload>
          }
          deleteMany: {
            args: Prisma.AnalysisProjectDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AnalysisProjectUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AnalysisProjectUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisProjectPayload>[]
          }
          upsert: {
            args: Prisma.AnalysisProjectUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisProjectPayload>
          }
          aggregate: {
            args: Prisma.AnalysisProjectAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAnalysisProject>
          }
          groupBy: {
            args: Prisma.AnalysisProjectGroupByArgs<ExtArgs>
            result: $Utils.Optional<AnalysisProjectGroupByOutputType>[]
          }
          count: {
            args: Prisma.AnalysisProjectCountArgs<ExtArgs>
            result: $Utils.Optional<AnalysisProjectCountAggregateOutputType> | number
          }
        }
      }
      AnalysisSession: {
        payload: Prisma.$AnalysisSessionPayload<ExtArgs>
        fields: Prisma.AnalysisSessionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AnalysisSessionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisSessionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AnalysisSessionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisSessionPayload>
          }
          findFirst: {
            args: Prisma.AnalysisSessionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisSessionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AnalysisSessionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisSessionPayload>
          }
          findMany: {
            args: Prisma.AnalysisSessionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisSessionPayload>[]
          }
          create: {
            args: Prisma.AnalysisSessionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisSessionPayload>
          }
          createMany: {
            args: Prisma.AnalysisSessionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AnalysisSessionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisSessionPayload>[]
          }
          delete: {
            args: Prisma.AnalysisSessionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisSessionPayload>
          }
          update: {
            args: Prisma.AnalysisSessionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisSessionPayload>
          }
          deleteMany: {
            args: Prisma.AnalysisSessionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AnalysisSessionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AnalysisSessionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisSessionPayload>[]
          }
          upsert: {
            args: Prisma.AnalysisSessionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisSessionPayload>
          }
          aggregate: {
            args: Prisma.AnalysisSessionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAnalysisSession>
          }
          groupBy: {
            args: Prisma.AnalysisSessionGroupByArgs<ExtArgs>
            result: $Utils.Optional<AnalysisSessionGroupByOutputType>[]
          }
          count: {
            args: Prisma.AnalysisSessionCountArgs<ExtArgs>
            result: $Utils.Optional<AnalysisSessionCountAggregateOutputType> | number
          }
        }
      }
      AgentTask: {
        payload: Prisma.$AgentTaskPayload<ExtArgs>
        fields: Prisma.AgentTaskFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AgentTaskFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentTaskPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AgentTaskFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentTaskPayload>
          }
          findFirst: {
            args: Prisma.AgentTaskFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentTaskPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AgentTaskFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentTaskPayload>
          }
          findMany: {
            args: Prisma.AgentTaskFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentTaskPayload>[]
          }
          create: {
            args: Prisma.AgentTaskCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentTaskPayload>
          }
          createMany: {
            args: Prisma.AgentTaskCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AgentTaskCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentTaskPayload>[]
          }
          delete: {
            args: Prisma.AgentTaskDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentTaskPayload>
          }
          update: {
            args: Prisma.AgentTaskUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentTaskPayload>
          }
          deleteMany: {
            args: Prisma.AgentTaskDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AgentTaskUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AgentTaskUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentTaskPayload>[]
          }
          upsert: {
            args: Prisma.AgentTaskUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentTaskPayload>
          }
          aggregate: {
            args: Prisma.AgentTaskAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAgentTask>
          }
          groupBy: {
            args: Prisma.AgentTaskGroupByArgs<ExtArgs>
            result: $Utils.Optional<AgentTaskGroupByOutputType>[]
          }
          count: {
            args: Prisma.AgentTaskCountArgs<ExtArgs>
            result: $Utils.Optional<AgentTaskCountAggregateOutputType> | number
          }
        }
      }
      AnalysisResult: {
        payload: Prisma.$AnalysisResultPayload<ExtArgs>
        fields: Prisma.AnalysisResultFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AnalysisResultFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisResultPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AnalysisResultFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisResultPayload>
          }
          findFirst: {
            args: Prisma.AnalysisResultFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisResultPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AnalysisResultFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisResultPayload>
          }
          findMany: {
            args: Prisma.AnalysisResultFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisResultPayload>[]
          }
          create: {
            args: Prisma.AnalysisResultCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisResultPayload>
          }
          createMany: {
            args: Prisma.AnalysisResultCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AnalysisResultCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisResultPayload>[]
          }
          delete: {
            args: Prisma.AnalysisResultDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisResultPayload>
          }
          update: {
            args: Prisma.AnalysisResultUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisResultPayload>
          }
          deleteMany: {
            args: Prisma.AnalysisResultDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AnalysisResultUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AnalysisResultUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisResultPayload>[]
          }
          upsert: {
            args: Prisma.AnalysisResultUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisResultPayload>
          }
          aggregate: {
            args: Prisma.AnalysisResultAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAnalysisResult>
          }
          groupBy: {
            args: Prisma.AnalysisResultGroupByArgs<ExtArgs>
            result: $Utils.Optional<AnalysisResultGroupByOutputType>[]
          }
          count: {
            args: Prisma.AnalysisResultCountArgs<ExtArgs>
            result: $Utils.Optional<AnalysisResultCountAggregateOutputType> | number
          }
        }
      }
      ProviderUsageStats: {
        payload: Prisma.$ProviderUsageStatsPayload<ExtArgs>
        fields: Prisma.ProviderUsageStatsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProviderUsageStatsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProviderUsageStatsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProviderUsageStatsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProviderUsageStatsPayload>
          }
          findFirst: {
            args: Prisma.ProviderUsageStatsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProviderUsageStatsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProviderUsageStatsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProviderUsageStatsPayload>
          }
          findMany: {
            args: Prisma.ProviderUsageStatsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProviderUsageStatsPayload>[]
          }
          create: {
            args: Prisma.ProviderUsageStatsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProviderUsageStatsPayload>
          }
          createMany: {
            args: Prisma.ProviderUsageStatsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProviderUsageStatsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProviderUsageStatsPayload>[]
          }
          delete: {
            args: Prisma.ProviderUsageStatsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProviderUsageStatsPayload>
          }
          update: {
            args: Prisma.ProviderUsageStatsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProviderUsageStatsPayload>
          }
          deleteMany: {
            args: Prisma.ProviderUsageStatsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProviderUsageStatsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProviderUsageStatsUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProviderUsageStatsPayload>[]
          }
          upsert: {
            args: Prisma.ProviderUsageStatsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProviderUsageStatsPayload>
          }
          aggregate: {
            args: Prisma.ProviderUsageStatsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProviderUsageStats>
          }
          groupBy: {
            args: Prisma.ProviderUsageStatsGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProviderUsageStatsGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProviderUsageStatsCountArgs<ExtArgs>
            result: $Utils.Optional<ProviderUsageStatsCountAggregateOutputType> | number
          }
        }
      }
      SystemMetrics: {
        payload: Prisma.$SystemMetricsPayload<ExtArgs>
        fields: Prisma.SystemMetricsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SystemMetricsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemMetricsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SystemMetricsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemMetricsPayload>
          }
          findFirst: {
            args: Prisma.SystemMetricsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemMetricsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SystemMetricsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemMetricsPayload>
          }
          findMany: {
            args: Prisma.SystemMetricsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemMetricsPayload>[]
          }
          create: {
            args: Prisma.SystemMetricsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemMetricsPayload>
          }
          createMany: {
            args: Prisma.SystemMetricsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SystemMetricsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemMetricsPayload>[]
          }
          delete: {
            args: Prisma.SystemMetricsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemMetricsPayload>
          }
          update: {
            args: Prisma.SystemMetricsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemMetricsPayload>
          }
          deleteMany: {
            args: Prisma.SystemMetricsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SystemMetricsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SystemMetricsUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemMetricsPayload>[]
          }
          upsert: {
            args: Prisma.SystemMetricsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemMetricsPayload>
          }
          aggregate: {
            args: Prisma.SystemMetricsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSystemMetrics>
          }
          groupBy: {
            args: Prisma.SystemMetricsGroupByArgs<ExtArgs>
            result: $Utils.Optional<SystemMetricsGroupByOutputType>[]
          }
          count: {
            args: Prisma.SystemMetricsCountArgs<ExtArgs>
            result: $Utils.Optional<SystemMetricsCountAggregateOutputType> | number
          }
        }
      }
      ErrorLog: {
        payload: Prisma.$ErrorLogPayload<ExtArgs>
        fields: Prisma.ErrorLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ErrorLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ErrorLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ErrorLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ErrorLogPayload>
          }
          findFirst: {
            args: Prisma.ErrorLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ErrorLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ErrorLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ErrorLogPayload>
          }
          findMany: {
            args: Prisma.ErrorLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ErrorLogPayload>[]
          }
          create: {
            args: Prisma.ErrorLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ErrorLogPayload>
          }
          createMany: {
            args: Prisma.ErrorLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ErrorLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ErrorLogPayload>[]
          }
          delete: {
            args: Prisma.ErrorLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ErrorLogPayload>
          }
          update: {
            args: Prisma.ErrorLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ErrorLogPayload>
          }
          deleteMany: {
            args: Prisma.ErrorLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ErrorLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ErrorLogUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ErrorLogPayload>[]
          }
          upsert: {
            args: Prisma.ErrorLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ErrorLogPayload>
          }
          aggregate: {
            args: Prisma.ErrorLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateErrorLog>
          }
          groupBy: {
            args: Prisma.ErrorLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<ErrorLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.ErrorLogCountArgs<ExtArgs>
            result: $Utils.Optional<ErrorLogCountAggregateOutputType> | number
          }
        }
      }
      AgentConfiguration: {
        payload: Prisma.$AgentConfigurationPayload<ExtArgs>
        fields: Prisma.AgentConfigurationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AgentConfigurationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentConfigurationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AgentConfigurationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentConfigurationPayload>
          }
          findFirst: {
            args: Prisma.AgentConfigurationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentConfigurationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AgentConfigurationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentConfigurationPayload>
          }
          findMany: {
            args: Prisma.AgentConfigurationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentConfigurationPayload>[]
          }
          create: {
            args: Prisma.AgentConfigurationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentConfigurationPayload>
          }
          createMany: {
            args: Prisma.AgentConfigurationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AgentConfigurationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentConfigurationPayload>[]
          }
          delete: {
            args: Prisma.AgentConfigurationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentConfigurationPayload>
          }
          update: {
            args: Prisma.AgentConfigurationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentConfigurationPayload>
          }
          deleteMany: {
            args: Prisma.AgentConfigurationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AgentConfigurationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AgentConfigurationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentConfigurationPayload>[]
          }
          upsert: {
            args: Prisma.AgentConfigurationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentConfigurationPayload>
          }
          aggregate: {
            args: Prisma.AgentConfigurationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAgentConfiguration>
          }
          groupBy: {
            args: Prisma.AgentConfigurationGroupByArgs<ExtArgs>
            result: $Utils.Optional<AgentConfigurationGroupByOutputType>[]
          }
          count: {
            args: Prisma.AgentConfigurationCountArgs<ExtArgs>
            result: $Utils.Optional<AgentConfigurationCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRawTyped: {
          args: runtime.UnknownTypedSql,
          result: Prisma.JsonObject
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    account?: AccountOmit
    session?: SessionOmit
    user?: UserOmit
    verificationToken?: VerificationTokenOmit
    analysisProject?: AnalysisProjectOmit
    analysisSession?: AnalysisSessionOmit
    agentTask?: AgentTaskOmit
    analysisResult?: AnalysisResultOmit
    providerUsageStats?: ProviderUsageStatsOmit
    systemMetrics?: SystemMetricsOmit
    errorLog?: ErrorLogOmit
    agentConfiguration?: AgentConfigurationOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    accounts: number
    sessions: number
    analysisProjects: number
    analysisSessions: number
    providerUsageStats: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    accounts?: boolean | UserCountOutputTypeCountAccountsArgs
    sessions?: boolean | UserCountOutputTypeCountSessionsArgs
    analysisProjects?: boolean | UserCountOutputTypeCountAnalysisProjectsArgs
    analysisSessions?: boolean | UserCountOutputTypeCountAnalysisSessionsArgs
    providerUsageStats?: boolean | UserCountOutputTypeCountProviderUsageStatsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountAccountsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AccountWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountSessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SessionWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountAnalysisProjectsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AnalysisProjectWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountAnalysisSessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AnalysisSessionWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountProviderUsageStatsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProviderUsageStatsWhereInput
  }


  /**
   * Count Type AnalysisProjectCountOutputType
   */

  export type AnalysisProjectCountOutputType = {
    analysisSessions: number
  }

  export type AnalysisProjectCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    analysisSessions?: boolean | AnalysisProjectCountOutputTypeCountAnalysisSessionsArgs
  }

  // Custom InputTypes
  /**
   * AnalysisProjectCountOutputType without action
   */
  export type AnalysisProjectCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisProjectCountOutputType
     */
    select?: AnalysisProjectCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AnalysisProjectCountOutputType without action
   */
  export type AnalysisProjectCountOutputTypeCountAnalysisSessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AnalysisSessionWhereInput
  }


  /**
   * Count Type AnalysisSessionCountOutputType
   */

  export type AnalysisSessionCountOutputType = {
    agentTasks: number
    analysisResults: number
  }

  export type AnalysisSessionCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    agentTasks?: boolean | AnalysisSessionCountOutputTypeCountAgentTasksArgs
    analysisResults?: boolean | AnalysisSessionCountOutputTypeCountAnalysisResultsArgs
  }

  // Custom InputTypes
  /**
   * AnalysisSessionCountOutputType without action
   */
  export type AnalysisSessionCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisSessionCountOutputType
     */
    select?: AnalysisSessionCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AnalysisSessionCountOutputType without action
   */
  export type AnalysisSessionCountOutputTypeCountAgentTasksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AgentTaskWhereInput
  }

  /**
   * AnalysisSessionCountOutputType without action
   */
  export type AnalysisSessionCountOutputTypeCountAnalysisResultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AnalysisResultWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Account
   */

  export type AggregateAccount = {
    _count: AccountCountAggregateOutputType | null
    _avg: AccountAvgAggregateOutputType | null
    _sum: AccountSumAggregateOutputType | null
    _min: AccountMinAggregateOutputType | null
    _max: AccountMaxAggregateOutputType | null
  }

  export type AccountAvgAggregateOutputType = {
    expires_at: number | null
  }

  export type AccountSumAggregateOutputType = {
    expires_at: number | null
  }

  export type AccountMinAggregateOutputType = {
    id: string | null
    userId: string | null
    type: string | null
    provider: string | null
    providerAccountId: string | null
    refresh_token: string | null
    access_token: string | null
    expires_at: number | null
    token_type: string | null
    scope: string | null
    id_token: string | null
    session_state: string | null
  }

  export type AccountMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    type: string | null
    provider: string | null
    providerAccountId: string | null
    refresh_token: string | null
    access_token: string | null
    expires_at: number | null
    token_type: string | null
    scope: string | null
    id_token: string | null
    session_state: string | null
  }

  export type AccountCountAggregateOutputType = {
    id: number
    userId: number
    type: number
    provider: number
    providerAccountId: number
    refresh_token: number
    access_token: number
    expires_at: number
    token_type: number
    scope: number
    id_token: number
    session_state: number
    _all: number
  }


  export type AccountAvgAggregateInputType = {
    expires_at?: true
  }

  export type AccountSumAggregateInputType = {
    expires_at?: true
  }

  export type AccountMinAggregateInputType = {
    id?: true
    userId?: true
    type?: true
    provider?: true
    providerAccountId?: true
    refresh_token?: true
    access_token?: true
    expires_at?: true
    token_type?: true
    scope?: true
    id_token?: true
    session_state?: true
  }

  export type AccountMaxAggregateInputType = {
    id?: true
    userId?: true
    type?: true
    provider?: true
    providerAccountId?: true
    refresh_token?: true
    access_token?: true
    expires_at?: true
    token_type?: true
    scope?: true
    id_token?: true
    session_state?: true
  }

  export type AccountCountAggregateInputType = {
    id?: true
    userId?: true
    type?: true
    provider?: true
    providerAccountId?: true
    refresh_token?: true
    access_token?: true
    expires_at?: true
    token_type?: true
    scope?: true
    id_token?: true
    session_state?: true
    _all?: true
  }

  export type AccountAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Account to aggregate.
     */
    where?: AccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Accounts to fetch.
     */
    orderBy?: AccountOrderByWithRelationInput | AccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Accounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Accounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Accounts
    **/
    _count?: true | AccountCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AccountAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AccountSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AccountMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AccountMaxAggregateInputType
  }

  export type GetAccountAggregateType<T extends AccountAggregateArgs> = {
        [P in keyof T & keyof AggregateAccount]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAccount[P]>
      : GetScalarType<T[P], AggregateAccount[P]>
  }




  export type AccountGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AccountWhereInput
    orderBy?: AccountOrderByWithAggregationInput | AccountOrderByWithAggregationInput[]
    by: AccountScalarFieldEnum[] | AccountScalarFieldEnum
    having?: AccountScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AccountCountAggregateInputType | true
    _avg?: AccountAvgAggregateInputType
    _sum?: AccountSumAggregateInputType
    _min?: AccountMinAggregateInputType
    _max?: AccountMaxAggregateInputType
  }

  export type AccountGroupByOutputType = {
    id: string
    userId: string
    type: string
    provider: string
    providerAccountId: string
    refresh_token: string | null
    access_token: string | null
    expires_at: number | null
    token_type: string | null
    scope: string | null
    id_token: string | null
    session_state: string | null
    _count: AccountCountAggregateOutputType | null
    _avg: AccountAvgAggregateOutputType | null
    _sum: AccountSumAggregateOutputType | null
    _min: AccountMinAggregateOutputType | null
    _max: AccountMaxAggregateOutputType | null
  }

  type GetAccountGroupByPayload<T extends AccountGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AccountGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AccountGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AccountGroupByOutputType[P]>
            : GetScalarType<T[P], AccountGroupByOutputType[P]>
        }
      >
    >


  export type AccountSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    type?: boolean
    provider?: boolean
    providerAccountId?: boolean
    refresh_token?: boolean
    access_token?: boolean
    expires_at?: boolean
    token_type?: boolean
    scope?: boolean
    id_token?: boolean
    session_state?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["account"]>

  export type AccountSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    type?: boolean
    provider?: boolean
    providerAccountId?: boolean
    refresh_token?: boolean
    access_token?: boolean
    expires_at?: boolean
    token_type?: boolean
    scope?: boolean
    id_token?: boolean
    session_state?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["account"]>

  export type AccountSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    type?: boolean
    provider?: boolean
    providerAccountId?: boolean
    refresh_token?: boolean
    access_token?: boolean
    expires_at?: boolean
    token_type?: boolean
    scope?: boolean
    id_token?: boolean
    session_state?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["account"]>

  export type AccountSelectScalar = {
    id?: boolean
    userId?: boolean
    type?: boolean
    provider?: boolean
    providerAccountId?: boolean
    refresh_token?: boolean
    access_token?: boolean
    expires_at?: boolean
    token_type?: boolean
    scope?: boolean
    id_token?: boolean
    session_state?: boolean
  }

  export type AccountOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "type" | "provider" | "providerAccountId" | "refresh_token" | "access_token" | "expires_at" | "token_type" | "scope" | "id_token" | "session_state", ExtArgs["result"]["account"]>
  export type AccountInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type AccountIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type AccountIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $AccountPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Account"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      type: string
      provider: string
      providerAccountId: string
      refresh_token: string | null
      access_token: string | null
      expires_at: number | null
      token_type: string | null
      scope: string | null
      id_token: string | null
      session_state: string | null
    }, ExtArgs["result"]["account"]>
    composites: {}
  }

  type AccountGetPayload<S extends boolean | null | undefined | AccountDefaultArgs> = $Result.GetResult<Prisma.$AccountPayload, S>

  type AccountCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AccountFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AccountCountAggregateInputType | true
    }

  export interface AccountDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Account'], meta: { name: 'Account' } }
    /**
     * Find zero or one Account that matches the filter.
     * @param {AccountFindUniqueArgs} args - Arguments to find a Account
     * @example
     * // Get one Account
     * const account = await prisma.account.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AccountFindUniqueArgs>(args: SelectSubset<T, AccountFindUniqueArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Account that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AccountFindUniqueOrThrowArgs} args - Arguments to find a Account
     * @example
     * // Get one Account
     * const account = await prisma.account.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AccountFindUniqueOrThrowArgs>(args: SelectSubset<T, AccountFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Account that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountFindFirstArgs} args - Arguments to find a Account
     * @example
     * // Get one Account
     * const account = await prisma.account.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AccountFindFirstArgs>(args?: SelectSubset<T, AccountFindFirstArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Account that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountFindFirstOrThrowArgs} args - Arguments to find a Account
     * @example
     * // Get one Account
     * const account = await prisma.account.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AccountFindFirstOrThrowArgs>(args?: SelectSubset<T, AccountFindFirstOrThrowArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Accounts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Accounts
     * const accounts = await prisma.account.findMany()
     * 
     * // Get first 10 Accounts
     * const accounts = await prisma.account.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const accountWithIdOnly = await prisma.account.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AccountFindManyArgs>(args?: SelectSubset<T, AccountFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Account.
     * @param {AccountCreateArgs} args - Arguments to create a Account.
     * @example
     * // Create one Account
     * const Account = await prisma.account.create({
     *   data: {
     *     // ... data to create a Account
     *   }
     * })
     * 
     */
    create<T extends AccountCreateArgs>(args: SelectSubset<T, AccountCreateArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Accounts.
     * @param {AccountCreateManyArgs} args - Arguments to create many Accounts.
     * @example
     * // Create many Accounts
     * const account = await prisma.account.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AccountCreateManyArgs>(args?: SelectSubset<T, AccountCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Accounts and returns the data saved in the database.
     * @param {AccountCreateManyAndReturnArgs} args - Arguments to create many Accounts.
     * @example
     * // Create many Accounts
     * const account = await prisma.account.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Accounts and only return the `id`
     * const accountWithIdOnly = await prisma.account.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AccountCreateManyAndReturnArgs>(args?: SelectSubset<T, AccountCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Account.
     * @param {AccountDeleteArgs} args - Arguments to delete one Account.
     * @example
     * // Delete one Account
     * const Account = await prisma.account.delete({
     *   where: {
     *     // ... filter to delete one Account
     *   }
     * })
     * 
     */
    delete<T extends AccountDeleteArgs>(args: SelectSubset<T, AccountDeleteArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Account.
     * @param {AccountUpdateArgs} args - Arguments to update one Account.
     * @example
     * // Update one Account
     * const account = await prisma.account.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AccountUpdateArgs>(args: SelectSubset<T, AccountUpdateArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Accounts.
     * @param {AccountDeleteManyArgs} args - Arguments to filter Accounts to delete.
     * @example
     * // Delete a few Accounts
     * const { count } = await prisma.account.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AccountDeleteManyArgs>(args?: SelectSubset<T, AccountDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Accounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Accounts
     * const account = await prisma.account.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AccountUpdateManyArgs>(args: SelectSubset<T, AccountUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Accounts and returns the data updated in the database.
     * @param {AccountUpdateManyAndReturnArgs} args - Arguments to update many Accounts.
     * @example
     * // Update many Accounts
     * const account = await prisma.account.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Accounts and only return the `id`
     * const accountWithIdOnly = await prisma.account.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AccountUpdateManyAndReturnArgs>(args: SelectSubset<T, AccountUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Account.
     * @param {AccountUpsertArgs} args - Arguments to update or create a Account.
     * @example
     * // Update or create a Account
     * const account = await prisma.account.upsert({
     *   create: {
     *     // ... data to create a Account
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Account we want to update
     *   }
     * })
     */
    upsert<T extends AccountUpsertArgs>(args: SelectSubset<T, AccountUpsertArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Accounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountCountArgs} args - Arguments to filter Accounts to count.
     * @example
     * // Count the number of Accounts
     * const count = await prisma.account.count({
     *   where: {
     *     // ... the filter for the Accounts we want to count
     *   }
     * })
    **/
    count<T extends AccountCountArgs>(
      args?: Subset<T, AccountCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AccountCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Account.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AccountAggregateArgs>(args: Subset<T, AccountAggregateArgs>): Prisma.PrismaPromise<GetAccountAggregateType<T>>

    /**
     * Group by Account.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AccountGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AccountGroupByArgs['orderBy'] }
        : { orderBy?: AccountGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AccountGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAccountGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Account model
   */
  readonly fields: AccountFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Account.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AccountClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Account model
   */
  interface AccountFieldRefs {
    readonly id: FieldRef<"Account", 'String'>
    readonly userId: FieldRef<"Account", 'String'>
    readonly type: FieldRef<"Account", 'String'>
    readonly provider: FieldRef<"Account", 'String'>
    readonly providerAccountId: FieldRef<"Account", 'String'>
    readonly refresh_token: FieldRef<"Account", 'String'>
    readonly access_token: FieldRef<"Account", 'String'>
    readonly expires_at: FieldRef<"Account", 'Int'>
    readonly token_type: FieldRef<"Account", 'String'>
    readonly scope: FieldRef<"Account", 'String'>
    readonly id_token: FieldRef<"Account", 'String'>
    readonly session_state: FieldRef<"Account", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Account findUnique
   */
  export type AccountFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Account to fetch.
     */
    where: AccountWhereUniqueInput
  }

  /**
   * Account findUniqueOrThrow
   */
  export type AccountFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Account to fetch.
     */
    where: AccountWhereUniqueInput
  }

  /**
   * Account findFirst
   */
  export type AccountFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Account to fetch.
     */
    where?: AccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Accounts to fetch.
     */
    orderBy?: AccountOrderByWithRelationInput | AccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Accounts.
     */
    cursor?: AccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Accounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Accounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Accounts.
     */
    distinct?: AccountScalarFieldEnum | AccountScalarFieldEnum[]
  }

  /**
   * Account findFirstOrThrow
   */
  export type AccountFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Account to fetch.
     */
    where?: AccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Accounts to fetch.
     */
    orderBy?: AccountOrderByWithRelationInput | AccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Accounts.
     */
    cursor?: AccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Accounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Accounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Accounts.
     */
    distinct?: AccountScalarFieldEnum | AccountScalarFieldEnum[]
  }

  /**
   * Account findMany
   */
  export type AccountFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Accounts to fetch.
     */
    where?: AccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Accounts to fetch.
     */
    orderBy?: AccountOrderByWithRelationInput | AccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Accounts.
     */
    cursor?: AccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Accounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Accounts.
     */
    skip?: number
    distinct?: AccountScalarFieldEnum | AccountScalarFieldEnum[]
  }

  /**
   * Account create
   */
  export type AccountCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * The data needed to create a Account.
     */
    data: XOR<AccountCreateInput, AccountUncheckedCreateInput>
  }

  /**
   * Account createMany
   */
  export type AccountCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Accounts.
     */
    data: AccountCreateManyInput | AccountCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Account createManyAndReturn
   */
  export type AccountCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * The data used to create many Accounts.
     */
    data: AccountCreateManyInput | AccountCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Account update
   */
  export type AccountUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * The data needed to update a Account.
     */
    data: XOR<AccountUpdateInput, AccountUncheckedUpdateInput>
    /**
     * Choose, which Account to update.
     */
    where: AccountWhereUniqueInput
  }

  /**
   * Account updateMany
   */
  export type AccountUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Accounts.
     */
    data: XOR<AccountUpdateManyMutationInput, AccountUncheckedUpdateManyInput>
    /**
     * Filter which Accounts to update
     */
    where?: AccountWhereInput
    /**
     * Limit how many Accounts to update.
     */
    limit?: number
  }

  /**
   * Account updateManyAndReturn
   */
  export type AccountUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * The data used to update Accounts.
     */
    data: XOR<AccountUpdateManyMutationInput, AccountUncheckedUpdateManyInput>
    /**
     * Filter which Accounts to update
     */
    where?: AccountWhereInput
    /**
     * Limit how many Accounts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Account upsert
   */
  export type AccountUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * The filter to search for the Account to update in case it exists.
     */
    where: AccountWhereUniqueInput
    /**
     * In case the Account found by the `where` argument doesn't exist, create a new Account with this data.
     */
    create: XOR<AccountCreateInput, AccountUncheckedCreateInput>
    /**
     * In case the Account was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AccountUpdateInput, AccountUncheckedUpdateInput>
  }

  /**
   * Account delete
   */
  export type AccountDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter which Account to delete.
     */
    where: AccountWhereUniqueInput
  }

  /**
   * Account deleteMany
   */
  export type AccountDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Accounts to delete
     */
    where?: AccountWhereInput
    /**
     * Limit how many Accounts to delete.
     */
    limit?: number
  }

  /**
   * Account without action
   */
  export type AccountDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
  }


  /**
   * Model Session
   */

  export type AggregateSession = {
    _count: SessionCountAggregateOutputType | null
    _min: SessionMinAggregateOutputType | null
    _max: SessionMaxAggregateOutputType | null
  }

  export type SessionMinAggregateOutputType = {
    id: string | null
    sessionToken: string | null
    userId: string | null
    expires: Date | null
  }

  export type SessionMaxAggregateOutputType = {
    id: string | null
    sessionToken: string | null
    userId: string | null
    expires: Date | null
  }

  export type SessionCountAggregateOutputType = {
    id: number
    sessionToken: number
    userId: number
    expires: number
    _all: number
  }


  export type SessionMinAggregateInputType = {
    id?: true
    sessionToken?: true
    userId?: true
    expires?: true
  }

  export type SessionMaxAggregateInputType = {
    id?: true
    sessionToken?: true
    userId?: true
    expires?: true
  }

  export type SessionCountAggregateInputType = {
    id?: true
    sessionToken?: true
    userId?: true
    expires?: true
    _all?: true
  }

  export type SessionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Session to aggregate.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Sessions
    **/
    _count?: true | SessionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SessionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SessionMaxAggregateInputType
  }

  export type GetSessionAggregateType<T extends SessionAggregateArgs> = {
        [P in keyof T & keyof AggregateSession]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSession[P]>
      : GetScalarType<T[P], AggregateSession[P]>
  }




  export type SessionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SessionWhereInput
    orderBy?: SessionOrderByWithAggregationInput | SessionOrderByWithAggregationInput[]
    by: SessionScalarFieldEnum[] | SessionScalarFieldEnum
    having?: SessionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SessionCountAggregateInputType | true
    _min?: SessionMinAggregateInputType
    _max?: SessionMaxAggregateInputType
  }

  export type SessionGroupByOutputType = {
    id: string
    sessionToken: string
    userId: string
    expires: Date
    _count: SessionCountAggregateOutputType | null
    _min: SessionMinAggregateOutputType | null
    _max: SessionMaxAggregateOutputType | null
  }

  type GetSessionGroupByPayload<T extends SessionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SessionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SessionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SessionGroupByOutputType[P]>
            : GetScalarType<T[P], SessionGroupByOutputType[P]>
        }
      >
    >


  export type SessionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sessionToken?: boolean
    userId?: boolean
    expires?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["session"]>

  export type SessionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sessionToken?: boolean
    userId?: boolean
    expires?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["session"]>

  export type SessionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sessionToken?: boolean
    userId?: boolean
    expires?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["session"]>

  export type SessionSelectScalar = {
    id?: boolean
    sessionToken?: boolean
    userId?: boolean
    expires?: boolean
  }

  export type SessionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "sessionToken" | "userId" | "expires", ExtArgs["result"]["session"]>
  export type SessionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type SessionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type SessionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $SessionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Session"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      sessionToken: string
      userId: string
      expires: Date
    }, ExtArgs["result"]["session"]>
    composites: {}
  }

  type SessionGetPayload<S extends boolean | null | undefined | SessionDefaultArgs> = $Result.GetResult<Prisma.$SessionPayload, S>

  type SessionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SessionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SessionCountAggregateInputType | true
    }

  export interface SessionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Session'], meta: { name: 'Session' } }
    /**
     * Find zero or one Session that matches the filter.
     * @param {SessionFindUniqueArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SessionFindUniqueArgs>(args: SelectSubset<T, SessionFindUniqueArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Session that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SessionFindUniqueOrThrowArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SessionFindUniqueOrThrowArgs>(args: SelectSubset<T, SessionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Session that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindFirstArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SessionFindFirstArgs>(args?: SelectSubset<T, SessionFindFirstArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Session that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindFirstOrThrowArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SessionFindFirstOrThrowArgs>(args?: SelectSubset<T, SessionFindFirstOrThrowArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Sessions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Sessions
     * const sessions = await prisma.session.findMany()
     * 
     * // Get first 10 Sessions
     * const sessions = await prisma.session.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const sessionWithIdOnly = await prisma.session.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SessionFindManyArgs>(args?: SelectSubset<T, SessionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Session.
     * @param {SessionCreateArgs} args - Arguments to create a Session.
     * @example
     * // Create one Session
     * const Session = await prisma.session.create({
     *   data: {
     *     // ... data to create a Session
     *   }
     * })
     * 
     */
    create<T extends SessionCreateArgs>(args: SelectSubset<T, SessionCreateArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Sessions.
     * @param {SessionCreateManyArgs} args - Arguments to create many Sessions.
     * @example
     * // Create many Sessions
     * const session = await prisma.session.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SessionCreateManyArgs>(args?: SelectSubset<T, SessionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Sessions and returns the data saved in the database.
     * @param {SessionCreateManyAndReturnArgs} args - Arguments to create many Sessions.
     * @example
     * // Create many Sessions
     * const session = await prisma.session.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Sessions and only return the `id`
     * const sessionWithIdOnly = await prisma.session.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SessionCreateManyAndReturnArgs>(args?: SelectSubset<T, SessionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Session.
     * @param {SessionDeleteArgs} args - Arguments to delete one Session.
     * @example
     * // Delete one Session
     * const Session = await prisma.session.delete({
     *   where: {
     *     // ... filter to delete one Session
     *   }
     * })
     * 
     */
    delete<T extends SessionDeleteArgs>(args: SelectSubset<T, SessionDeleteArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Session.
     * @param {SessionUpdateArgs} args - Arguments to update one Session.
     * @example
     * // Update one Session
     * const session = await prisma.session.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SessionUpdateArgs>(args: SelectSubset<T, SessionUpdateArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Sessions.
     * @param {SessionDeleteManyArgs} args - Arguments to filter Sessions to delete.
     * @example
     * // Delete a few Sessions
     * const { count } = await prisma.session.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SessionDeleteManyArgs>(args?: SelectSubset<T, SessionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Sessions
     * const session = await prisma.session.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SessionUpdateManyArgs>(args: SelectSubset<T, SessionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sessions and returns the data updated in the database.
     * @param {SessionUpdateManyAndReturnArgs} args - Arguments to update many Sessions.
     * @example
     * // Update many Sessions
     * const session = await prisma.session.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Sessions and only return the `id`
     * const sessionWithIdOnly = await prisma.session.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SessionUpdateManyAndReturnArgs>(args: SelectSubset<T, SessionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Session.
     * @param {SessionUpsertArgs} args - Arguments to update or create a Session.
     * @example
     * // Update or create a Session
     * const session = await prisma.session.upsert({
     *   create: {
     *     // ... data to create a Session
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Session we want to update
     *   }
     * })
     */
    upsert<T extends SessionUpsertArgs>(args: SelectSubset<T, SessionUpsertArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Sessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionCountArgs} args - Arguments to filter Sessions to count.
     * @example
     * // Count the number of Sessions
     * const count = await prisma.session.count({
     *   where: {
     *     // ... the filter for the Sessions we want to count
     *   }
     * })
    **/
    count<T extends SessionCountArgs>(
      args?: Subset<T, SessionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SessionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Session.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SessionAggregateArgs>(args: Subset<T, SessionAggregateArgs>): Prisma.PrismaPromise<GetSessionAggregateType<T>>

    /**
     * Group by Session.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SessionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SessionGroupByArgs['orderBy'] }
        : { orderBy?: SessionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SessionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSessionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Session model
   */
  readonly fields: SessionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Session.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SessionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Session model
   */
  interface SessionFieldRefs {
    readonly id: FieldRef<"Session", 'String'>
    readonly sessionToken: FieldRef<"Session", 'String'>
    readonly userId: FieldRef<"Session", 'String'>
    readonly expires: FieldRef<"Session", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Session findUnique
   */
  export type SessionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session findUniqueOrThrow
   */
  export type SessionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session findFirst
   */
  export type SessionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sessions.
     */
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session findFirstOrThrow
   */
  export type SessionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sessions.
     */
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session findMany
   */
  export type SessionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Sessions to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session create
   */
  export type SessionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * The data needed to create a Session.
     */
    data: XOR<SessionCreateInput, SessionUncheckedCreateInput>
  }

  /**
   * Session createMany
   */
  export type SessionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Sessions.
     */
    data: SessionCreateManyInput | SessionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Session createManyAndReturn
   */
  export type SessionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The data used to create many Sessions.
     */
    data: SessionCreateManyInput | SessionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Session update
   */
  export type SessionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * The data needed to update a Session.
     */
    data: XOR<SessionUpdateInput, SessionUncheckedUpdateInput>
    /**
     * Choose, which Session to update.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session updateMany
   */
  export type SessionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Sessions.
     */
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyInput>
    /**
     * Filter which Sessions to update
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to update.
     */
    limit?: number
  }

  /**
   * Session updateManyAndReturn
   */
  export type SessionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The data used to update Sessions.
     */
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyInput>
    /**
     * Filter which Sessions to update
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Session upsert
   */
  export type SessionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * The filter to search for the Session to update in case it exists.
     */
    where: SessionWhereUniqueInput
    /**
     * In case the Session found by the `where` argument doesn't exist, create a new Session with this data.
     */
    create: XOR<SessionCreateInput, SessionUncheckedCreateInput>
    /**
     * In case the Session was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SessionUpdateInput, SessionUncheckedUpdateInput>
  }

  /**
   * Session delete
   */
  export type SessionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter which Session to delete.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session deleteMany
   */
  export type SessionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Sessions to delete
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to delete.
     */
    limit?: number
  }

  /**
   * Session without action
   */
  export type SessionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
  }


  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserAvgAggregateOutputType = {
    githubId: number | null
    usageQuota: number | null
    usageUsed: number | null
  }

  export type UserSumAggregateOutputType = {
    githubId: number | null
    usageQuota: number | null
    usageUsed: number | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    name: string | null
    email: string | null
    emailVerified: Date | null
    image: string | null
    githubId: number | null
    githubLogin: string | null
    subscriptionTier: string | null
    usageQuota: number | null
    usageUsed: number | null
    createdAt: Date | null
    updatedAt: Date | null
    lastActiveAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    name: string | null
    email: string | null
    emailVerified: Date | null
    image: string | null
    githubId: number | null
    githubLogin: string | null
    subscriptionTier: string | null
    usageQuota: number | null
    usageUsed: number | null
    createdAt: Date | null
    updatedAt: Date | null
    lastActiveAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    name: number
    email: number
    emailVerified: number
    image: number
    githubId: number
    githubLogin: number
    preferences: number
    subscriptionTier: number
    usageQuota: number
    usageUsed: number
    createdAt: number
    updatedAt: number
    lastActiveAt: number
    _all: number
  }


  export type UserAvgAggregateInputType = {
    githubId?: true
    usageQuota?: true
    usageUsed?: true
  }

  export type UserSumAggregateInputType = {
    githubId?: true
    usageQuota?: true
    usageUsed?: true
  }

  export type UserMinAggregateInputType = {
    id?: true
    name?: true
    email?: true
    emailVerified?: true
    image?: true
    githubId?: true
    githubLogin?: true
    subscriptionTier?: true
    usageQuota?: true
    usageUsed?: true
    createdAt?: true
    updatedAt?: true
    lastActiveAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    name?: true
    email?: true
    emailVerified?: true
    image?: true
    githubId?: true
    githubLogin?: true
    subscriptionTier?: true
    usageQuota?: true
    usageUsed?: true
    createdAt?: true
    updatedAt?: true
    lastActiveAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    name?: true
    email?: true
    emailVerified?: true
    image?: true
    githubId?: true
    githubLogin?: true
    preferences?: true
    subscriptionTier?: true
    usageQuota?: true
    usageUsed?: true
    createdAt?: true
    updatedAt?: true
    lastActiveAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _avg?: UserAvgAggregateInputType
    _sum?: UserSumAggregateInputType
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    name: string | null
    email: string | null
    emailVerified: Date | null
    image: string | null
    githubId: number | null
    githubLogin: string | null
    preferences: JsonValue | null
    subscriptionTier: string
    usageQuota: number
    usageUsed: number
    createdAt: Date
    updatedAt: Date
    lastActiveAt: Date | null
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    emailVerified?: boolean
    image?: boolean
    githubId?: boolean
    githubLogin?: boolean
    preferences?: boolean
    subscriptionTier?: boolean
    usageQuota?: boolean
    usageUsed?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    lastActiveAt?: boolean
    accounts?: boolean | User$accountsArgs<ExtArgs>
    sessions?: boolean | User$sessionsArgs<ExtArgs>
    analysisProjects?: boolean | User$analysisProjectsArgs<ExtArgs>
    analysisSessions?: boolean | User$analysisSessionsArgs<ExtArgs>
    providerUsageStats?: boolean | User$providerUsageStatsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    emailVerified?: boolean
    image?: boolean
    githubId?: boolean
    githubLogin?: boolean
    preferences?: boolean
    subscriptionTier?: boolean
    usageQuota?: boolean
    usageUsed?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    lastActiveAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    emailVerified?: boolean
    image?: boolean
    githubId?: boolean
    githubLogin?: boolean
    preferences?: boolean
    subscriptionTier?: boolean
    usageQuota?: boolean
    usageUsed?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    lastActiveAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    name?: boolean
    email?: boolean
    emailVerified?: boolean
    image?: boolean
    githubId?: boolean
    githubLogin?: boolean
    preferences?: boolean
    subscriptionTier?: boolean
    usageQuota?: boolean
    usageUsed?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    lastActiveAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "email" | "emailVerified" | "image" | "githubId" | "githubLogin" | "preferences" | "subscriptionTier" | "usageQuota" | "usageUsed" | "createdAt" | "updatedAt" | "lastActiveAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    accounts?: boolean | User$accountsArgs<ExtArgs>
    sessions?: boolean | User$sessionsArgs<ExtArgs>
    analysisProjects?: boolean | User$analysisProjectsArgs<ExtArgs>
    analysisSessions?: boolean | User$analysisSessionsArgs<ExtArgs>
    providerUsageStats?: boolean | User$providerUsageStatsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      accounts: Prisma.$AccountPayload<ExtArgs>[]
      sessions: Prisma.$SessionPayload<ExtArgs>[]
      analysisProjects: Prisma.$AnalysisProjectPayload<ExtArgs>[]
      analysisSessions: Prisma.$AnalysisSessionPayload<ExtArgs>[]
      providerUsageStats: Prisma.$ProviderUsageStatsPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string | null
      email: string | null
      emailVerified: Date | null
      image: string | null
      githubId: number | null
      githubLogin: string | null
      preferences: Prisma.JsonValue | null
      subscriptionTier: string
      usageQuota: number
      usageUsed: number
      createdAt: Date
      updatedAt: Date
      lastActiveAt: Date | null
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    accounts<T extends User$accountsArgs<ExtArgs> = {}>(args?: Subset<T, User$accountsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    sessions<T extends User$sessionsArgs<ExtArgs> = {}>(args?: Subset<T, User$sessionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    analysisProjects<T extends User$analysisProjectsArgs<ExtArgs> = {}>(args?: Subset<T, User$analysisProjectsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnalysisProjectPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    analysisSessions<T extends User$analysisSessionsArgs<ExtArgs> = {}>(args?: Subset<T, User$analysisSessionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnalysisSessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    providerUsageStats<T extends User$providerUsageStatsArgs<ExtArgs> = {}>(args?: Subset<T, User$providerUsageStatsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProviderUsageStatsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly name: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly emailVerified: FieldRef<"User", 'DateTime'>
    readonly image: FieldRef<"User", 'String'>
    readonly githubId: FieldRef<"User", 'Int'>
    readonly githubLogin: FieldRef<"User", 'String'>
    readonly preferences: FieldRef<"User", 'Json'>
    readonly subscriptionTier: FieldRef<"User", 'String'>
    readonly usageQuota: FieldRef<"User", 'Int'>
    readonly usageUsed: FieldRef<"User", 'Int'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
    readonly lastActiveAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.accounts
   */
  export type User$accountsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    where?: AccountWhereInput
    orderBy?: AccountOrderByWithRelationInput | AccountOrderByWithRelationInput[]
    cursor?: AccountWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AccountScalarFieldEnum | AccountScalarFieldEnum[]
  }

  /**
   * User.sessions
   */
  export type User$sessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    where?: SessionWhereInput
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    cursor?: SessionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * User.analysisProjects
   */
  export type User$analysisProjectsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisProject
     */
    select?: AnalysisProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisProject
     */
    omit?: AnalysisProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisProjectInclude<ExtArgs> | null
    where?: AnalysisProjectWhereInput
    orderBy?: AnalysisProjectOrderByWithRelationInput | AnalysisProjectOrderByWithRelationInput[]
    cursor?: AnalysisProjectWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AnalysisProjectScalarFieldEnum | AnalysisProjectScalarFieldEnum[]
  }

  /**
   * User.analysisSessions
   */
  export type User$analysisSessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisSession
     */
    select?: AnalysisSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisSession
     */
    omit?: AnalysisSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisSessionInclude<ExtArgs> | null
    where?: AnalysisSessionWhereInput
    orderBy?: AnalysisSessionOrderByWithRelationInput | AnalysisSessionOrderByWithRelationInput[]
    cursor?: AnalysisSessionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AnalysisSessionScalarFieldEnum | AnalysisSessionScalarFieldEnum[]
  }

  /**
   * User.providerUsageStats
   */
  export type User$providerUsageStatsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProviderUsageStats
     */
    select?: ProviderUsageStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProviderUsageStats
     */
    omit?: ProviderUsageStatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProviderUsageStatsInclude<ExtArgs> | null
    where?: ProviderUsageStatsWhereInput
    orderBy?: ProviderUsageStatsOrderByWithRelationInput | ProviderUsageStatsOrderByWithRelationInput[]
    cursor?: ProviderUsageStatsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProviderUsageStatsScalarFieldEnum | ProviderUsageStatsScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model VerificationToken
   */

  export type AggregateVerificationToken = {
    _count: VerificationTokenCountAggregateOutputType | null
    _min: VerificationTokenMinAggregateOutputType | null
    _max: VerificationTokenMaxAggregateOutputType | null
  }

  export type VerificationTokenMinAggregateOutputType = {
    identifier: string | null
    token: string | null
    expires: Date | null
  }

  export type VerificationTokenMaxAggregateOutputType = {
    identifier: string | null
    token: string | null
    expires: Date | null
  }

  export type VerificationTokenCountAggregateOutputType = {
    identifier: number
    token: number
    expires: number
    _all: number
  }


  export type VerificationTokenMinAggregateInputType = {
    identifier?: true
    token?: true
    expires?: true
  }

  export type VerificationTokenMaxAggregateInputType = {
    identifier?: true
    token?: true
    expires?: true
  }

  export type VerificationTokenCountAggregateInputType = {
    identifier?: true
    token?: true
    expires?: true
    _all?: true
  }

  export type VerificationTokenAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VerificationToken to aggregate.
     */
    where?: VerificationTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VerificationTokens to fetch.
     */
    orderBy?: VerificationTokenOrderByWithRelationInput | VerificationTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VerificationTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VerificationTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VerificationTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned VerificationTokens
    **/
    _count?: true | VerificationTokenCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VerificationTokenMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VerificationTokenMaxAggregateInputType
  }

  export type GetVerificationTokenAggregateType<T extends VerificationTokenAggregateArgs> = {
        [P in keyof T & keyof AggregateVerificationToken]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVerificationToken[P]>
      : GetScalarType<T[P], AggregateVerificationToken[P]>
  }




  export type VerificationTokenGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VerificationTokenWhereInput
    orderBy?: VerificationTokenOrderByWithAggregationInput | VerificationTokenOrderByWithAggregationInput[]
    by: VerificationTokenScalarFieldEnum[] | VerificationTokenScalarFieldEnum
    having?: VerificationTokenScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VerificationTokenCountAggregateInputType | true
    _min?: VerificationTokenMinAggregateInputType
    _max?: VerificationTokenMaxAggregateInputType
  }

  export type VerificationTokenGroupByOutputType = {
    identifier: string
    token: string
    expires: Date
    _count: VerificationTokenCountAggregateOutputType | null
    _min: VerificationTokenMinAggregateOutputType | null
    _max: VerificationTokenMaxAggregateOutputType | null
  }

  type GetVerificationTokenGroupByPayload<T extends VerificationTokenGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VerificationTokenGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VerificationTokenGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VerificationTokenGroupByOutputType[P]>
            : GetScalarType<T[P], VerificationTokenGroupByOutputType[P]>
        }
      >
    >


  export type VerificationTokenSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    identifier?: boolean
    token?: boolean
    expires?: boolean
  }, ExtArgs["result"]["verificationToken"]>

  export type VerificationTokenSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    identifier?: boolean
    token?: boolean
    expires?: boolean
  }, ExtArgs["result"]["verificationToken"]>

  export type VerificationTokenSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    identifier?: boolean
    token?: boolean
    expires?: boolean
  }, ExtArgs["result"]["verificationToken"]>

  export type VerificationTokenSelectScalar = {
    identifier?: boolean
    token?: boolean
    expires?: boolean
  }

  export type VerificationTokenOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"identifier" | "token" | "expires", ExtArgs["result"]["verificationToken"]>

  export type $VerificationTokenPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "VerificationToken"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      identifier: string
      token: string
      expires: Date
    }, ExtArgs["result"]["verificationToken"]>
    composites: {}
  }

  type VerificationTokenGetPayload<S extends boolean | null | undefined | VerificationTokenDefaultArgs> = $Result.GetResult<Prisma.$VerificationTokenPayload, S>

  type VerificationTokenCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<VerificationTokenFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: VerificationTokenCountAggregateInputType | true
    }

  export interface VerificationTokenDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['VerificationToken'], meta: { name: 'VerificationToken' } }
    /**
     * Find zero or one VerificationToken that matches the filter.
     * @param {VerificationTokenFindUniqueArgs} args - Arguments to find a VerificationToken
     * @example
     * // Get one VerificationToken
     * const verificationToken = await prisma.verificationToken.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VerificationTokenFindUniqueArgs>(args: SelectSubset<T, VerificationTokenFindUniqueArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one VerificationToken that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VerificationTokenFindUniqueOrThrowArgs} args - Arguments to find a VerificationToken
     * @example
     * // Get one VerificationToken
     * const verificationToken = await prisma.verificationToken.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VerificationTokenFindUniqueOrThrowArgs>(args: SelectSubset<T, VerificationTokenFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VerificationToken that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationTokenFindFirstArgs} args - Arguments to find a VerificationToken
     * @example
     * // Get one VerificationToken
     * const verificationToken = await prisma.verificationToken.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VerificationTokenFindFirstArgs>(args?: SelectSubset<T, VerificationTokenFindFirstArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VerificationToken that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationTokenFindFirstOrThrowArgs} args - Arguments to find a VerificationToken
     * @example
     * // Get one VerificationToken
     * const verificationToken = await prisma.verificationToken.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VerificationTokenFindFirstOrThrowArgs>(args?: SelectSubset<T, VerificationTokenFindFirstOrThrowArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more VerificationTokens that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationTokenFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all VerificationTokens
     * const verificationTokens = await prisma.verificationToken.findMany()
     * 
     * // Get first 10 VerificationTokens
     * const verificationTokens = await prisma.verificationToken.findMany({ take: 10 })
     * 
     * // Only select the `identifier`
     * const verificationTokenWithIdentifierOnly = await prisma.verificationToken.findMany({ select: { identifier: true } })
     * 
     */
    findMany<T extends VerificationTokenFindManyArgs>(args?: SelectSubset<T, VerificationTokenFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a VerificationToken.
     * @param {VerificationTokenCreateArgs} args - Arguments to create a VerificationToken.
     * @example
     * // Create one VerificationToken
     * const VerificationToken = await prisma.verificationToken.create({
     *   data: {
     *     // ... data to create a VerificationToken
     *   }
     * })
     * 
     */
    create<T extends VerificationTokenCreateArgs>(args: SelectSubset<T, VerificationTokenCreateArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many VerificationTokens.
     * @param {VerificationTokenCreateManyArgs} args - Arguments to create many VerificationTokens.
     * @example
     * // Create many VerificationTokens
     * const verificationToken = await prisma.verificationToken.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VerificationTokenCreateManyArgs>(args?: SelectSubset<T, VerificationTokenCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many VerificationTokens and returns the data saved in the database.
     * @param {VerificationTokenCreateManyAndReturnArgs} args - Arguments to create many VerificationTokens.
     * @example
     * // Create many VerificationTokens
     * const verificationToken = await prisma.verificationToken.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many VerificationTokens and only return the `identifier`
     * const verificationTokenWithIdentifierOnly = await prisma.verificationToken.createManyAndReturn({
     *   select: { identifier: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VerificationTokenCreateManyAndReturnArgs>(args?: SelectSubset<T, VerificationTokenCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a VerificationToken.
     * @param {VerificationTokenDeleteArgs} args - Arguments to delete one VerificationToken.
     * @example
     * // Delete one VerificationToken
     * const VerificationToken = await prisma.verificationToken.delete({
     *   where: {
     *     // ... filter to delete one VerificationToken
     *   }
     * })
     * 
     */
    delete<T extends VerificationTokenDeleteArgs>(args: SelectSubset<T, VerificationTokenDeleteArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one VerificationToken.
     * @param {VerificationTokenUpdateArgs} args - Arguments to update one VerificationToken.
     * @example
     * // Update one VerificationToken
     * const verificationToken = await prisma.verificationToken.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VerificationTokenUpdateArgs>(args: SelectSubset<T, VerificationTokenUpdateArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more VerificationTokens.
     * @param {VerificationTokenDeleteManyArgs} args - Arguments to filter VerificationTokens to delete.
     * @example
     * // Delete a few VerificationTokens
     * const { count } = await prisma.verificationToken.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VerificationTokenDeleteManyArgs>(args?: SelectSubset<T, VerificationTokenDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VerificationTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationTokenUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many VerificationTokens
     * const verificationToken = await prisma.verificationToken.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VerificationTokenUpdateManyArgs>(args: SelectSubset<T, VerificationTokenUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VerificationTokens and returns the data updated in the database.
     * @param {VerificationTokenUpdateManyAndReturnArgs} args - Arguments to update many VerificationTokens.
     * @example
     * // Update many VerificationTokens
     * const verificationToken = await prisma.verificationToken.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more VerificationTokens and only return the `identifier`
     * const verificationTokenWithIdentifierOnly = await prisma.verificationToken.updateManyAndReturn({
     *   select: { identifier: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends VerificationTokenUpdateManyAndReturnArgs>(args: SelectSubset<T, VerificationTokenUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one VerificationToken.
     * @param {VerificationTokenUpsertArgs} args - Arguments to update or create a VerificationToken.
     * @example
     * // Update or create a VerificationToken
     * const verificationToken = await prisma.verificationToken.upsert({
     *   create: {
     *     // ... data to create a VerificationToken
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the VerificationToken we want to update
     *   }
     * })
     */
    upsert<T extends VerificationTokenUpsertArgs>(args: SelectSubset<T, VerificationTokenUpsertArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of VerificationTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationTokenCountArgs} args - Arguments to filter VerificationTokens to count.
     * @example
     * // Count the number of VerificationTokens
     * const count = await prisma.verificationToken.count({
     *   where: {
     *     // ... the filter for the VerificationTokens we want to count
     *   }
     * })
    **/
    count<T extends VerificationTokenCountArgs>(
      args?: Subset<T, VerificationTokenCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VerificationTokenCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a VerificationToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationTokenAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends VerificationTokenAggregateArgs>(args: Subset<T, VerificationTokenAggregateArgs>): Prisma.PrismaPromise<GetVerificationTokenAggregateType<T>>

    /**
     * Group by VerificationToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationTokenGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends VerificationTokenGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VerificationTokenGroupByArgs['orderBy'] }
        : { orderBy?: VerificationTokenGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, VerificationTokenGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVerificationTokenGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the VerificationToken model
   */
  readonly fields: VerificationTokenFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for VerificationToken.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VerificationTokenClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the VerificationToken model
   */
  interface VerificationTokenFieldRefs {
    readonly identifier: FieldRef<"VerificationToken", 'String'>
    readonly token: FieldRef<"VerificationToken", 'String'>
    readonly expires: FieldRef<"VerificationToken", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * VerificationToken findUnique
   */
  export type VerificationTokenFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * Filter, which VerificationToken to fetch.
     */
    where: VerificationTokenWhereUniqueInput
  }

  /**
   * VerificationToken findUniqueOrThrow
   */
  export type VerificationTokenFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * Filter, which VerificationToken to fetch.
     */
    where: VerificationTokenWhereUniqueInput
  }

  /**
   * VerificationToken findFirst
   */
  export type VerificationTokenFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * Filter, which VerificationToken to fetch.
     */
    where?: VerificationTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VerificationTokens to fetch.
     */
    orderBy?: VerificationTokenOrderByWithRelationInput | VerificationTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VerificationTokens.
     */
    cursor?: VerificationTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VerificationTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VerificationTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VerificationTokens.
     */
    distinct?: VerificationTokenScalarFieldEnum | VerificationTokenScalarFieldEnum[]
  }

  /**
   * VerificationToken findFirstOrThrow
   */
  export type VerificationTokenFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * Filter, which VerificationToken to fetch.
     */
    where?: VerificationTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VerificationTokens to fetch.
     */
    orderBy?: VerificationTokenOrderByWithRelationInput | VerificationTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VerificationTokens.
     */
    cursor?: VerificationTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VerificationTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VerificationTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VerificationTokens.
     */
    distinct?: VerificationTokenScalarFieldEnum | VerificationTokenScalarFieldEnum[]
  }

  /**
   * VerificationToken findMany
   */
  export type VerificationTokenFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * Filter, which VerificationTokens to fetch.
     */
    where?: VerificationTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VerificationTokens to fetch.
     */
    orderBy?: VerificationTokenOrderByWithRelationInput | VerificationTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing VerificationTokens.
     */
    cursor?: VerificationTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VerificationTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VerificationTokens.
     */
    skip?: number
    distinct?: VerificationTokenScalarFieldEnum | VerificationTokenScalarFieldEnum[]
  }

  /**
   * VerificationToken create
   */
  export type VerificationTokenCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * The data needed to create a VerificationToken.
     */
    data: XOR<VerificationTokenCreateInput, VerificationTokenUncheckedCreateInput>
  }

  /**
   * VerificationToken createMany
   */
  export type VerificationTokenCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many VerificationTokens.
     */
    data: VerificationTokenCreateManyInput | VerificationTokenCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * VerificationToken createManyAndReturn
   */
  export type VerificationTokenCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * The data used to create many VerificationTokens.
     */
    data: VerificationTokenCreateManyInput | VerificationTokenCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * VerificationToken update
   */
  export type VerificationTokenUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * The data needed to update a VerificationToken.
     */
    data: XOR<VerificationTokenUpdateInput, VerificationTokenUncheckedUpdateInput>
    /**
     * Choose, which VerificationToken to update.
     */
    where: VerificationTokenWhereUniqueInput
  }

  /**
   * VerificationToken updateMany
   */
  export type VerificationTokenUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update VerificationTokens.
     */
    data: XOR<VerificationTokenUpdateManyMutationInput, VerificationTokenUncheckedUpdateManyInput>
    /**
     * Filter which VerificationTokens to update
     */
    where?: VerificationTokenWhereInput
    /**
     * Limit how many VerificationTokens to update.
     */
    limit?: number
  }

  /**
   * VerificationToken updateManyAndReturn
   */
  export type VerificationTokenUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * The data used to update VerificationTokens.
     */
    data: XOR<VerificationTokenUpdateManyMutationInput, VerificationTokenUncheckedUpdateManyInput>
    /**
     * Filter which VerificationTokens to update
     */
    where?: VerificationTokenWhereInput
    /**
     * Limit how many VerificationTokens to update.
     */
    limit?: number
  }

  /**
   * VerificationToken upsert
   */
  export type VerificationTokenUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * The filter to search for the VerificationToken to update in case it exists.
     */
    where: VerificationTokenWhereUniqueInput
    /**
     * In case the VerificationToken found by the `where` argument doesn't exist, create a new VerificationToken with this data.
     */
    create: XOR<VerificationTokenCreateInput, VerificationTokenUncheckedCreateInput>
    /**
     * In case the VerificationToken was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VerificationTokenUpdateInput, VerificationTokenUncheckedUpdateInput>
  }

  /**
   * VerificationToken delete
   */
  export type VerificationTokenDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * Filter which VerificationToken to delete.
     */
    where: VerificationTokenWhereUniqueInput
  }

  /**
   * VerificationToken deleteMany
   */
  export type VerificationTokenDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VerificationTokens to delete
     */
    where?: VerificationTokenWhereInput
    /**
     * Limit how many VerificationTokens to delete.
     */
    limit?: number
  }

  /**
   * VerificationToken without action
   */
  export type VerificationTokenDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
  }


  /**
   * Model AnalysisProject
   */

  export type AggregateAnalysisProject = {
    _count: AnalysisProjectCountAggregateOutputType | null
    _avg: AnalysisProjectAvgAggregateOutputType | null
    _sum: AnalysisProjectSumAggregateOutputType | null
    _min: AnalysisProjectMinAggregateOutputType | null
    _max: AnalysisProjectMaxAggregateOutputType | null
  }

  export type AnalysisProjectAvgAggregateOutputType = {
    totalSessions: number | null
  }

  export type AnalysisProjectSumAggregateOutputType = {
    totalSessions: number | null
  }

  export type AnalysisProjectMinAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    githubOwner: string | null
    githubRepo: string | null
    githubUrl: string | null
    language: string | null
    framework: string | null
    size: string | null
    complexity: string | null
    hasTests: boolean | null
    hasDocumentation: boolean | null
    status: string | null
    totalSessions: number | null
    lastAnalyzedAt: Date | null
    userId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AnalysisProjectMaxAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    githubOwner: string | null
    githubRepo: string | null
    githubUrl: string | null
    language: string | null
    framework: string | null
    size: string | null
    complexity: string | null
    hasTests: boolean | null
    hasDocumentation: boolean | null
    status: string | null
    totalSessions: number | null
    lastAnalyzedAt: Date | null
    userId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AnalysisProjectCountAggregateOutputType = {
    id: number
    name: number
    description: number
    githubOwner: number
    githubRepo: number
    githubUrl: number
    language: number
    framework: number
    size: number
    complexity: number
    hasTests: number
    hasDocumentation: number
    analysisConfig: number
    status: number
    totalSessions: number
    lastAnalyzedAt: number
    userId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type AnalysisProjectAvgAggregateInputType = {
    totalSessions?: true
  }

  export type AnalysisProjectSumAggregateInputType = {
    totalSessions?: true
  }

  export type AnalysisProjectMinAggregateInputType = {
    id?: true
    name?: true
    description?: true
    githubOwner?: true
    githubRepo?: true
    githubUrl?: true
    language?: true
    framework?: true
    size?: true
    complexity?: true
    hasTests?: true
    hasDocumentation?: true
    status?: true
    totalSessions?: true
    lastAnalyzedAt?: true
    userId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AnalysisProjectMaxAggregateInputType = {
    id?: true
    name?: true
    description?: true
    githubOwner?: true
    githubRepo?: true
    githubUrl?: true
    language?: true
    framework?: true
    size?: true
    complexity?: true
    hasTests?: true
    hasDocumentation?: true
    status?: true
    totalSessions?: true
    lastAnalyzedAt?: true
    userId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AnalysisProjectCountAggregateInputType = {
    id?: true
    name?: true
    description?: true
    githubOwner?: true
    githubRepo?: true
    githubUrl?: true
    language?: true
    framework?: true
    size?: true
    complexity?: true
    hasTests?: true
    hasDocumentation?: true
    analysisConfig?: true
    status?: true
    totalSessions?: true
    lastAnalyzedAt?: true
    userId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type AnalysisProjectAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AnalysisProject to aggregate.
     */
    where?: AnalysisProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnalysisProjects to fetch.
     */
    orderBy?: AnalysisProjectOrderByWithRelationInput | AnalysisProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AnalysisProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnalysisProjects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnalysisProjects.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AnalysisProjects
    **/
    _count?: true | AnalysisProjectCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AnalysisProjectAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AnalysisProjectSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AnalysisProjectMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AnalysisProjectMaxAggregateInputType
  }

  export type GetAnalysisProjectAggregateType<T extends AnalysisProjectAggregateArgs> = {
        [P in keyof T & keyof AggregateAnalysisProject]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAnalysisProject[P]>
      : GetScalarType<T[P], AggregateAnalysisProject[P]>
  }




  export type AnalysisProjectGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AnalysisProjectWhereInput
    orderBy?: AnalysisProjectOrderByWithAggregationInput | AnalysisProjectOrderByWithAggregationInput[]
    by: AnalysisProjectScalarFieldEnum[] | AnalysisProjectScalarFieldEnum
    having?: AnalysisProjectScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AnalysisProjectCountAggregateInputType | true
    _avg?: AnalysisProjectAvgAggregateInputType
    _sum?: AnalysisProjectSumAggregateInputType
    _min?: AnalysisProjectMinAggregateInputType
    _max?: AnalysisProjectMaxAggregateInputType
  }

  export type AnalysisProjectGroupByOutputType = {
    id: string
    name: string
    description: string | null
    githubOwner: string
    githubRepo: string
    githubUrl: string
    language: string | null
    framework: string | null
    size: string | null
    complexity: string | null
    hasTests: boolean
    hasDocumentation: boolean
    analysisConfig: JsonValue
    status: string
    totalSessions: number
    lastAnalyzedAt: Date | null
    userId: string
    createdAt: Date
    updatedAt: Date
    _count: AnalysisProjectCountAggregateOutputType | null
    _avg: AnalysisProjectAvgAggregateOutputType | null
    _sum: AnalysisProjectSumAggregateOutputType | null
    _min: AnalysisProjectMinAggregateOutputType | null
    _max: AnalysisProjectMaxAggregateOutputType | null
  }

  type GetAnalysisProjectGroupByPayload<T extends AnalysisProjectGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AnalysisProjectGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AnalysisProjectGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AnalysisProjectGroupByOutputType[P]>
            : GetScalarType<T[P], AnalysisProjectGroupByOutputType[P]>
        }
      >
    >


  export type AnalysisProjectSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    githubOwner?: boolean
    githubRepo?: boolean
    githubUrl?: boolean
    language?: boolean
    framework?: boolean
    size?: boolean
    complexity?: boolean
    hasTests?: boolean
    hasDocumentation?: boolean
    analysisConfig?: boolean
    status?: boolean
    totalSessions?: boolean
    lastAnalyzedAt?: boolean
    userId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    analysisSessions?: boolean | AnalysisProject$analysisSessionsArgs<ExtArgs>
    _count?: boolean | AnalysisProjectCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["analysisProject"]>

  export type AnalysisProjectSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    githubOwner?: boolean
    githubRepo?: boolean
    githubUrl?: boolean
    language?: boolean
    framework?: boolean
    size?: boolean
    complexity?: boolean
    hasTests?: boolean
    hasDocumentation?: boolean
    analysisConfig?: boolean
    status?: boolean
    totalSessions?: boolean
    lastAnalyzedAt?: boolean
    userId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["analysisProject"]>

  export type AnalysisProjectSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    githubOwner?: boolean
    githubRepo?: boolean
    githubUrl?: boolean
    language?: boolean
    framework?: boolean
    size?: boolean
    complexity?: boolean
    hasTests?: boolean
    hasDocumentation?: boolean
    analysisConfig?: boolean
    status?: boolean
    totalSessions?: boolean
    lastAnalyzedAt?: boolean
    userId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["analysisProject"]>

  export type AnalysisProjectSelectScalar = {
    id?: boolean
    name?: boolean
    description?: boolean
    githubOwner?: boolean
    githubRepo?: boolean
    githubUrl?: boolean
    language?: boolean
    framework?: boolean
    size?: boolean
    complexity?: boolean
    hasTests?: boolean
    hasDocumentation?: boolean
    analysisConfig?: boolean
    status?: boolean
    totalSessions?: boolean
    lastAnalyzedAt?: boolean
    userId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type AnalysisProjectOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "description" | "githubOwner" | "githubRepo" | "githubUrl" | "language" | "framework" | "size" | "complexity" | "hasTests" | "hasDocumentation" | "analysisConfig" | "status" | "totalSessions" | "lastAnalyzedAt" | "userId" | "createdAt" | "updatedAt", ExtArgs["result"]["analysisProject"]>
  export type AnalysisProjectInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    analysisSessions?: boolean | AnalysisProject$analysisSessionsArgs<ExtArgs>
    _count?: boolean | AnalysisProjectCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type AnalysisProjectIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type AnalysisProjectIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $AnalysisProjectPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AnalysisProject"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      analysisSessions: Prisma.$AnalysisSessionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      description: string | null
      githubOwner: string
      githubRepo: string
      githubUrl: string
      language: string | null
      framework: string | null
      size: string | null
      complexity: string | null
      hasTests: boolean
      hasDocumentation: boolean
      analysisConfig: Prisma.JsonValue
      status: string
      totalSessions: number
      lastAnalyzedAt: Date | null
      userId: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["analysisProject"]>
    composites: {}
  }

  type AnalysisProjectGetPayload<S extends boolean | null | undefined | AnalysisProjectDefaultArgs> = $Result.GetResult<Prisma.$AnalysisProjectPayload, S>

  type AnalysisProjectCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AnalysisProjectFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AnalysisProjectCountAggregateInputType | true
    }

  export interface AnalysisProjectDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AnalysisProject'], meta: { name: 'AnalysisProject' } }
    /**
     * Find zero or one AnalysisProject that matches the filter.
     * @param {AnalysisProjectFindUniqueArgs} args - Arguments to find a AnalysisProject
     * @example
     * // Get one AnalysisProject
     * const analysisProject = await prisma.analysisProject.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AnalysisProjectFindUniqueArgs>(args: SelectSubset<T, AnalysisProjectFindUniqueArgs<ExtArgs>>): Prisma__AnalysisProjectClient<$Result.GetResult<Prisma.$AnalysisProjectPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AnalysisProject that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AnalysisProjectFindUniqueOrThrowArgs} args - Arguments to find a AnalysisProject
     * @example
     * // Get one AnalysisProject
     * const analysisProject = await prisma.analysisProject.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AnalysisProjectFindUniqueOrThrowArgs>(args: SelectSubset<T, AnalysisProjectFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AnalysisProjectClient<$Result.GetResult<Prisma.$AnalysisProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AnalysisProject that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalysisProjectFindFirstArgs} args - Arguments to find a AnalysisProject
     * @example
     * // Get one AnalysisProject
     * const analysisProject = await prisma.analysisProject.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AnalysisProjectFindFirstArgs>(args?: SelectSubset<T, AnalysisProjectFindFirstArgs<ExtArgs>>): Prisma__AnalysisProjectClient<$Result.GetResult<Prisma.$AnalysisProjectPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AnalysisProject that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalysisProjectFindFirstOrThrowArgs} args - Arguments to find a AnalysisProject
     * @example
     * // Get one AnalysisProject
     * const analysisProject = await prisma.analysisProject.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AnalysisProjectFindFirstOrThrowArgs>(args?: SelectSubset<T, AnalysisProjectFindFirstOrThrowArgs<ExtArgs>>): Prisma__AnalysisProjectClient<$Result.GetResult<Prisma.$AnalysisProjectPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AnalysisProjects that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalysisProjectFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AnalysisProjects
     * const analysisProjects = await prisma.analysisProject.findMany()
     * 
     * // Get first 10 AnalysisProjects
     * const analysisProjects = await prisma.analysisProject.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const analysisProjectWithIdOnly = await prisma.analysisProject.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AnalysisProjectFindManyArgs>(args?: SelectSubset<T, AnalysisProjectFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnalysisProjectPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AnalysisProject.
     * @param {AnalysisProjectCreateArgs} args - Arguments to create a AnalysisProject.
     * @example
     * // Create one AnalysisProject
     * const AnalysisProject = await prisma.analysisProject.create({
     *   data: {
     *     // ... data to create a AnalysisProject
     *   }
     * })
     * 
     */
    create<T extends AnalysisProjectCreateArgs>(args: SelectSubset<T, AnalysisProjectCreateArgs<ExtArgs>>): Prisma__AnalysisProjectClient<$Result.GetResult<Prisma.$AnalysisProjectPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AnalysisProjects.
     * @param {AnalysisProjectCreateManyArgs} args - Arguments to create many AnalysisProjects.
     * @example
     * // Create many AnalysisProjects
     * const analysisProject = await prisma.analysisProject.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AnalysisProjectCreateManyArgs>(args?: SelectSubset<T, AnalysisProjectCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AnalysisProjects and returns the data saved in the database.
     * @param {AnalysisProjectCreateManyAndReturnArgs} args - Arguments to create many AnalysisProjects.
     * @example
     * // Create many AnalysisProjects
     * const analysisProject = await prisma.analysisProject.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AnalysisProjects and only return the `id`
     * const analysisProjectWithIdOnly = await prisma.analysisProject.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AnalysisProjectCreateManyAndReturnArgs>(args?: SelectSubset<T, AnalysisProjectCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnalysisProjectPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AnalysisProject.
     * @param {AnalysisProjectDeleteArgs} args - Arguments to delete one AnalysisProject.
     * @example
     * // Delete one AnalysisProject
     * const AnalysisProject = await prisma.analysisProject.delete({
     *   where: {
     *     // ... filter to delete one AnalysisProject
     *   }
     * })
     * 
     */
    delete<T extends AnalysisProjectDeleteArgs>(args: SelectSubset<T, AnalysisProjectDeleteArgs<ExtArgs>>): Prisma__AnalysisProjectClient<$Result.GetResult<Prisma.$AnalysisProjectPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AnalysisProject.
     * @param {AnalysisProjectUpdateArgs} args - Arguments to update one AnalysisProject.
     * @example
     * // Update one AnalysisProject
     * const analysisProject = await prisma.analysisProject.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AnalysisProjectUpdateArgs>(args: SelectSubset<T, AnalysisProjectUpdateArgs<ExtArgs>>): Prisma__AnalysisProjectClient<$Result.GetResult<Prisma.$AnalysisProjectPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AnalysisProjects.
     * @param {AnalysisProjectDeleteManyArgs} args - Arguments to filter AnalysisProjects to delete.
     * @example
     * // Delete a few AnalysisProjects
     * const { count } = await prisma.analysisProject.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AnalysisProjectDeleteManyArgs>(args?: SelectSubset<T, AnalysisProjectDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AnalysisProjects.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalysisProjectUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AnalysisProjects
     * const analysisProject = await prisma.analysisProject.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AnalysisProjectUpdateManyArgs>(args: SelectSubset<T, AnalysisProjectUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AnalysisProjects and returns the data updated in the database.
     * @param {AnalysisProjectUpdateManyAndReturnArgs} args - Arguments to update many AnalysisProjects.
     * @example
     * // Update many AnalysisProjects
     * const analysisProject = await prisma.analysisProject.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AnalysisProjects and only return the `id`
     * const analysisProjectWithIdOnly = await prisma.analysisProject.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AnalysisProjectUpdateManyAndReturnArgs>(args: SelectSubset<T, AnalysisProjectUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnalysisProjectPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AnalysisProject.
     * @param {AnalysisProjectUpsertArgs} args - Arguments to update or create a AnalysisProject.
     * @example
     * // Update or create a AnalysisProject
     * const analysisProject = await prisma.analysisProject.upsert({
     *   create: {
     *     // ... data to create a AnalysisProject
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AnalysisProject we want to update
     *   }
     * })
     */
    upsert<T extends AnalysisProjectUpsertArgs>(args: SelectSubset<T, AnalysisProjectUpsertArgs<ExtArgs>>): Prisma__AnalysisProjectClient<$Result.GetResult<Prisma.$AnalysisProjectPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AnalysisProjects.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalysisProjectCountArgs} args - Arguments to filter AnalysisProjects to count.
     * @example
     * // Count the number of AnalysisProjects
     * const count = await prisma.analysisProject.count({
     *   where: {
     *     // ... the filter for the AnalysisProjects we want to count
     *   }
     * })
    **/
    count<T extends AnalysisProjectCountArgs>(
      args?: Subset<T, AnalysisProjectCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AnalysisProjectCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AnalysisProject.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalysisProjectAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AnalysisProjectAggregateArgs>(args: Subset<T, AnalysisProjectAggregateArgs>): Prisma.PrismaPromise<GetAnalysisProjectAggregateType<T>>

    /**
     * Group by AnalysisProject.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalysisProjectGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AnalysisProjectGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AnalysisProjectGroupByArgs['orderBy'] }
        : { orderBy?: AnalysisProjectGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AnalysisProjectGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAnalysisProjectGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AnalysisProject model
   */
  readonly fields: AnalysisProjectFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AnalysisProject.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AnalysisProjectClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    analysisSessions<T extends AnalysisProject$analysisSessionsArgs<ExtArgs> = {}>(args?: Subset<T, AnalysisProject$analysisSessionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnalysisSessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AnalysisProject model
   */
  interface AnalysisProjectFieldRefs {
    readonly id: FieldRef<"AnalysisProject", 'String'>
    readonly name: FieldRef<"AnalysisProject", 'String'>
    readonly description: FieldRef<"AnalysisProject", 'String'>
    readonly githubOwner: FieldRef<"AnalysisProject", 'String'>
    readonly githubRepo: FieldRef<"AnalysisProject", 'String'>
    readonly githubUrl: FieldRef<"AnalysisProject", 'String'>
    readonly language: FieldRef<"AnalysisProject", 'String'>
    readonly framework: FieldRef<"AnalysisProject", 'String'>
    readonly size: FieldRef<"AnalysisProject", 'String'>
    readonly complexity: FieldRef<"AnalysisProject", 'String'>
    readonly hasTests: FieldRef<"AnalysisProject", 'Boolean'>
    readonly hasDocumentation: FieldRef<"AnalysisProject", 'Boolean'>
    readonly analysisConfig: FieldRef<"AnalysisProject", 'Json'>
    readonly status: FieldRef<"AnalysisProject", 'String'>
    readonly totalSessions: FieldRef<"AnalysisProject", 'Int'>
    readonly lastAnalyzedAt: FieldRef<"AnalysisProject", 'DateTime'>
    readonly userId: FieldRef<"AnalysisProject", 'String'>
    readonly createdAt: FieldRef<"AnalysisProject", 'DateTime'>
    readonly updatedAt: FieldRef<"AnalysisProject", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AnalysisProject findUnique
   */
  export type AnalysisProjectFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisProject
     */
    select?: AnalysisProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisProject
     */
    omit?: AnalysisProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisProjectInclude<ExtArgs> | null
    /**
     * Filter, which AnalysisProject to fetch.
     */
    where: AnalysisProjectWhereUniqueInput
  }

  /**
   * AnalysisProject findUniqueOrThrow
   */
  export type AnalysisProjectFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisProject
     */
    select?: AnalysisProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisProject
     */
    omit?: AnalysisProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisProjectInclude<ExtArgs> | null
    /**
     * Filter, which AnalysisProject to fetch.
     */
    where: AnalysisProjectWhereUniqueInput
  }

  /**
   * AnalysisProject findFirst
   */
  export type AnalysisProjectFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisProject
     */
    select?: AnalysisProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisProject
     */
    omit?: AnalysisProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisProjectInclude<ExtArgs> | null
    /**
     * Filter, which AnalysisProject to fetch.
     */
    where?: AnalysisProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnalysisProjects to fetch.
     */
    orderBy?: AnalysisProjectOrderByWithRelationInput | AnalysisProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AnalysisProjects.
     */
    cursor?: AnalysisProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnalysisProjects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnalysisProjects.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AnalysisProjects.
     */
    distinct?: AnalysisProjectScalarFieldEnum | AnalysisProjectScalarFieldEnum[]
  }

  /**
   * AnalysisProject findFirstOrThrow
   */
  export type AnalysisProjectFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisProject
     */
    select?: AnalysisProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisProject
     */
    omit?: AnalysisProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisProjectInclude<ExtArgs> | null
    /**
     * Filter, which AnalysisProject to fetch.
     */
    where?: AnalysisProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnalysisProjects to fetch.
     */
    orderBy?: AnalysisProjectOrderByWithRelationInput | AnalysisProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AnalysisProjects.
     */
    cursor?: AnalysisProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnalysisProjects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnalysisProjects.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AnalysisProjects.
     */
    distinct?: AnalysisProjectScalarFieldEnum | AnalysisProjectScalarFieldEnum[]
  }

  /**
   * AnalysisProject findMany
   */
  export type AnalysisProjectFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisProject
     */
    select?: AnalysisProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisProject
     */
    omit?: AnalysisProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisProjectInclude<ExtArgs> | null
    /**
     * Filter, which AnalysisProjects to fetch.
     */
    where?: AnalysisProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnalysisProjects to fetch.
     */
    orderBy?: AnalysisProjectOrderByWithRelationInput | AnalysisProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AnalysisProjects.
     */
    cursor?: AnalysisProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnalysisProjects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnalysisProjects.
     */
    skip?: number
    distinct?: AnalysisProjectScalarFieldEnum | AnalysisProjectScalarFieldEnum[]
  }

  /**
   * AnalysisProject create
   */
  export type AnalysisProjectCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisProject
     */
    select?: AnalysisProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisProject
     */
    omit?: AnalysisProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisProjectInclude<ExtArgs> | null
    /**
     * The data needed to create a AnalysisProject.
     */
    data: XOR<AnalysisProjectCreateInput, AnalysisProjectUncheckedCreateInput>
  }

  /**
   * AnalysisProject createMany
   */
  export type AnalysisProjectCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AnalysisProjects.
     */
    data: AnalysisProjectCreateManyInput | AnalysisProjectCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AnalysisProject createManyAndReturn
   */
  export type AnalysisProjectCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisProject
     */
    select?: AnalysisProjectSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisProject
     */
    omit?: AnalysisProjectOmit<ExtArgs> | null
    /**
     * The data used to create many AnalysisProjects.
     */
    data: AnalysisProjectCreateManyInput | AnalysisProjectCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisProjectIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * AnalysisProject update
   */
  export type AnalysisProjectUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisProject
     */
    select?: AnalysisProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisProject
     */
    omit?: AnalysisProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisProjectInclude<ExtArgs> | null
    /**
     * The data needed to update a AnalysisProject.
     */
    data: XOR<AnalysisProjectUpdateInput, AnalysisProjectUncheckedUpdateInput>
    /**
     * Choose, which AnalysisProject to update.
     */
    where: AnalysisProjectWhereUniqueInput
  }

  /**
   * AnalysisProject updateMany
   */
  export type AnalysisProjectUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AnalysisProjects.
     */
    data: XOR<AnalysisProjectUpdateManyMutationInput, AnalysisProjectUncheckedUpdateManyInput>
    /**
     * Filter which AnalysisProjects to update
     */
    where?: AnalysisProjectWhereInput
    /**
     * Limit how many AnalysisProjects to update.
     */
    limit?: number
  }

  /**
   * AnalysisProject updateManyAndReturn
   */
  export type AnalysisProjectUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisProject
     */
    select?: AnalysisProjectSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisProject
     */
    omit?: AnalysisProjectOmit<ExtArgs> | null
    /**
     * The data used to update AnalysisProjects.
     */
    data: XOR<AnalysisProjectUpdateManyMutationInput, AnalysisProjectUncheckedUpdateManyInput>
    /**
     * Filter which AnalysisProjects to update
     */
    where?: AnalysisProjectWhereInput
    /**
     * Limit how many AnalysisProjects to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisProjectIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * AnalysisProject upsert
   */
  export type AnalysisProjectUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisProject
     */
    select?: AnalysisProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisProject
     */
    omit?: AnalysisProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisProjectInclude<ExtArgs> | null
    /**
     * The filter to search for the AnalysisProject to update in case it exists.
     */
    where: AnalysisProjectWhereUniqueInput
    /**
     * In case the AnalysisProject found by the `where` argument doesn't exist, create a new AnalysisProject with this data.
     */
    create: XOR<AnalysisProjectCreateInput, AnalysisProjectUncheckedCreateInput>
    /**
     * In case the AnalysisProject was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AnalysisProjectUpdateInput, AnalysisProjectUncheckedUpdateInput>
  }

  /**
   * AnalysisProject delete
   */
  export type AnalysisProjectDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisProject
     */
    select?: AnalysisProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisProject
     */
    omit?: AnalysisProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisProjectInclude<ExtArgs> | null
    /**
     * Filter which AnalysisProject to delete.
     */
    where: AnalysisProjectWhereUniqueInput
  }

  /**
   * AnalysisProject deleteMany
   */
  export type AnalysisProjectDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AnalysisProjects to delete
     */
    where?: AnalysisProjectWhereInput
    /**
     * Limit how many AnalysisProjects to delete.
     */
    limit?: number
  }

  /**
   * AnalysisProject.analysisSessions
   */
  export type AnalysisProject$analysisSessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisSession
     */
    select?: AnalysisSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisSession
     */
    omit?: AnalysisSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisSessionInclude<ExtArgs> | null
    where?: AnalysisSessionWhereInput
    orderBy?: AnalysisSessionOrderByWithRelationInput | AnalysisSessionOrderByWithRelationInput[]
    cursor?: AnalysisSessionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AnalysisSessionScalarFieldEnum | AnalysisSessionScalarFieldEnum[]
  }

  /**
   * AnalysisProject without action
   */
  export type AnalysisProjectDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisProject
     */
    select?: AnalysisProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisProject
     */
    omit?: AnalysisProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisProjectInclude<ExtArgs> | null
  }


  /**
   * Model AnalysisSession
   */

  export type AggregateAnalysisSession = {
    _count: AnalysisSessionCountAggregateOutputType | null
    _avg: AnalysisSessionAvgAggregateOutputType | null
    _sum: AnalysisSessionSumAggregateOutputType | null
    _min: AnalysisSessionMinAggregateOutputType | null
    _max: AnalysisSessionMaxAggregateOutputType | null
  }

  export type AnalysisSessionAvgAggregateOutputType = {
    progress: number | null
    estimatedDuration: number | null
    totalTasks: number | null
    completedTasks: number | null
    failedTasks: number | null
    totalCost: Decimal | null
    totalTokens: number | null
  }

  export type AnalysisSessionSumAggregateOutputType = {
    progress: number | null
    estimatedDuration: number | null
    totalTasks: number | null
    completedTasks: number | null
    failedTasks: number | null
    totalCost: Decimal | null
    totalTokens: number | null
  }

  export type AnalysisSessionMinAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    analysisType: string | null
    analysisDepth: string | null
    status: string | null
    progress: number | null
    startTime: Date | null
    endTime: Date | null
    estimatedDuration: number | null
    totalTasks: number | null
    completedTasks: number | null
    failedTasks: number | null
    totalCost: Decimal | null
    totalTokens: number | null
    projectId: string | null
    userId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AnalysisSessionMaxAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    analysisType: string | null
    analysisDepth: string | null
    status: string | null
    progress: number | null
    startTime: Date | null
    endTime: Date | null
    estimatedDuration: number | null
    totalTasks: number | null
    completedTasks: number | null
    failedTasks: number | null
    totalCost: Decimal | null
    totalTokens: number | null
    projectId: string | null
    userId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AnalysisSessionCountAggregateOutputType = {
    id: number
    name: number
    description: number
    analysisType: number
    analysisDepth: number
    config: number
    status: number
    progress: number
    startTime: number
    endTime: number
    estimatedDuration: number
    totalTasks: number
    completedTasks: number
    failedTasks: number
    totalCost: number
    totalTokens: number
    projectId: number
    userId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type AnalysisSessionAvgAggregateInputType = {
    progress?: true
    estimatedDuration?: true
    totalTasks?: true
    completedTasks?: true
    failedTasks?: true
    totalCost?: true
    totalTokens?: true
  }

  export type AnalysisSessionSumAggregateInputType = {
    progress?: true
    estimatedDuration?: true
    totalTasks?: true
    completedTasks?: true
    failedTasks?: true
    totalCost?: true
    totalTokens?: true
  }

  export type AnalysisSessionMinAggregateInputType = {
    id?: true
    name?: true
    description?: true
    analysisType?: true
    analysisDepth?: true
    status?: true
    progress?: true
    startTime?: true
    endTime?: true
    estimatedDuration?: true
    totalTasks?: true
    completedTasks?: true
    failedTasks?: true
    totalCost?: true
    totalTokens?: true
    projectId?: true
    userId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AnalysisSessionMaxAggregateInputType = {
    id?: true
    name?: true
    description?: true
    analysisType?: true
    analysisDepth?: true
    status?: true
    progress?: true
    startTime?: true
    endTime?: true
    estimatedDuration?: true
    totalTasks?: true
    completedTasks?: true
    failedTasks?: true
    totalCost?: true
    totalTokens?: true
    projectId?: true
    userId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AnalysisSessionCountAggregateInputType = {
    id?: true
    name?: true
    description?: true
    analysisType?: true
    analysisDepth?: true
    config?: true
    status?: true
    progress?: true
    startTime?: true
    endTime?: true
    estimatedDuration?: true
    totalTasks?: true
    completedTasks?: true
    failedTasks?: true
    totalCost?: true
    totalTokens?: true
    projectId?: true
    userId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type AnalysisSessionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AnalysisSession to aggregate.
     */
    where?: AnalysisSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnalysisSessions to fetch.
     */
    orderBy?: AnalysisSessionOrderByWithRelationInput | AnalysisSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AnalysisSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnalysisSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnalysisSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AnalysisSessions
    **/
    _count?: true | AnalysisSessionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AnalysisSessionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AnalysisSessionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AnalysisSessionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AnalysisSessionMaxAggregateInputType
  }

  export type GetAnalysisSessionAggregateType<T extends AnalysisSessionAggregateArgs> = {
        [P in keyof T & keyof AggregateAnalysisSession]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAnalysisSession[P]>
      : GetScalarType<T[P], AggregateAnalysisSession[P]>
  }




  export type AnalysisSessionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AnalysisSessionWhereInput
    orderBy?: AnalysisSessionOrderByWithAggregationInput | AnalysisSessionOrderByWithAggregationInput[]
    by: AnalysisSessionScalarFieldEnum[] | AnalysisSessionScalarFieldEnum
    having?: AnalysisSessionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AnalysisSessionCountAggregateInputType | true
    _avg?: AnalysisSessionAvgAggregateInputType
    _sum?: AnalysisSessionSumAggregateInputType
    _min?: AnalysisSessionMinAggregateInputType
    _max?: AnalysisSessionMaxAggregateInputType
  }

  export type AnalysisSessionGroupByOutputType = {
    id: string
    name: string | null
    description: string | null
    analysisType: string
    analysisDepth: string
    config: JsonValue
    status: string
    progress: number
    startTime: Date
    endTime: Date | null
    estimatedDuration: number | null
    totalTasks: number
    completedTasks: number
    failedTasks: number
    totalCost: Decimal
    totalTokens: number
    projectId: string
    userId: string
    createdAt: Date
    updatedAt: Date
    _count: AnalysisSessionCountAggregateOutputType | null
    _avg: AnalysisSessionAvgAggregateOutputType | null
    _sum: AnalysisSessionSumAggregateOutputType | null
    _min: AnalysisSessionMinAggregateOutputType | null
    _max: AnalysisSessionMaxAggregateOutputType | null
  }

  type GetAnalysisSessionGroupByPayload<T extends AnalysisSessionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AnalysisSessionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AnalysisSessionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AnalysisSessionGroupByOutputType[P]>
            : GetScalarType<T[P], AnalysisSessionGroupByOutputType[P]>
        }
      >
    >


  export type AnalysisSessionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    analysisType?: boolean
    analysisDepth?: boolean
    config?: boolean
    status?: boolean
    progress?: boolean
    startTime?: boolean
    endTime?: boolean
    estimatedDuration?: boolean
    totalTasks?: boolean
    completedTasks?: boolean
    failedTasks?: boolean
    totalCost?: boolean
    totalTokens?: boolean
    projectId?: boolean
    userId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    project?: boolean | AnalysisProjectDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
    agentTasks?: boolean | AnalysisSession$agentTasksArgs<ExtArgs>
    analysisResults?: boolean | AnalysisSession$analysisResultsArgs<ExtArgs>
    _count?: boolean | AnalysisSessionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["analysisSession"]>

  export type AnalysisSessionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    analysisType?: boolean
    analysisDepth?: boolean
    config?: boolean
    status?: boolean
    progress?: boolean
    startTime?: boolean
    endTime?: boolean
    estimatedDuration?: boolean
    totalTasks?: boolean
    completedTasks?: boolean
    failedTasks?: boolean
    totalCost?: boolean
    totalTokens?: boolean
    projectId?: boolean
    userId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    project?: boolean | AnalysisProjectDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["analysisSession"]>

  export type AnalysisSessionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    analysisType?: boolean
    analysisDepth?: boolean
    config?: boolean
    status?: boolean
    progress?: boolean
    startTime?: boolean
    endTime?: boolean
    estimatedDuration?: boolean
    totalTasks?: boolean
    completedTasks?: boolean
    failedTasks?: boolean
    totalCost?: boolean
    totalTokens?: boolean
    projectId?: boolean
    userId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    project?: boolean | AnalysisProjectDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["analysisSession"]>

  export type AnalysisSessionSelectScalar = {
    id?: boolean
    name?: boolean
    description?: boolean
    analysisType?: boolean
    analysisDepth?: boolean
    config?: boolean
    status?: boolean
    progress?: boolean
    startTime?: boolean
    endTime?: boolean
    estimatedDuration?: boolean
    totalTasks?: boolean
    completedTasks?: boolean
    failedTasks?: boolean
    totalCost?: boolean
    totalTokens?: boolean
    projectId?: boolean
    userId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type AnalysisSessionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "description" | "analysisType" | "analysisDepth" | "config" | "status" | "progress" | "startTime" | "endTime" | "estimatedDuration" | "totalTasks" | "completedTasks" | "failedTasks" | "totalCost" | "totalTokens" | "projectId" | "userId" | "createdAt" | "updatedAt", ExtArgs["result"]["analysisSession"]>
  export type AnalysisSessionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | AnalysisProjectDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
    agentTasks?: boolean | AnalysisSession$agentTasksArgs<ExtArgs>
    analysisResults?: boolean | AnalysisSession$analysisResultsArgs<ExtArgs>
    _count?: boolean | AnalysisSessionCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type AnalysisSessionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | AnalysisProjectDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type AnalysisSessionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | AnalysisProjectDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $AnalysisSessionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AnalysisSession"
    objects: {
      project: Prisma.$AnalysisProjectPayload<ExtArgs>
      user: Prisma.$UserPayload<ExtArgs>
      agentTasks: Prisma.$AgentTaskPayload<ExtArgs>[]
      analysisResults: Prisma.$AnalysisResultPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string | null
      description: string | null
      analysisType: string
      analysisDepth: string
      config: Prisma.JsonValue
      status: string
      progress: number
      startTime: Date
      endTime: Date | null
      estimatedDuration: number | null
      totalTasks: number
      completedTasks: number
      failedTasks: number
      totalCost: Prisma.Decimal
      totalTokens: number
      projectId: string
      userId: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["analysisSession"]>
    composites: {}
  }

  type AnalysisSessionGetPayload<S extends boolean | null | undefined | AnalysisSessionDefaultArgs> = $Result.GetResult<Prisma.$AnalysisSessionPayload, S>

  type AnalysisSessionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AnalysisSessionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AnalysisSessionCountAggregateInputType | true
    }

  export interface AnalysisSessionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AnalysisSession'], meta: { name: 'AnalysisSession' } }
    /**
     * Find zero or one AnalysisSession that matches the filter.
     * @param {AnalysisSessionFindUniqueArgs} args - Arguments to find a AnalysisSession
     * @example
     * // Get one AnalysisSession
     * const analysisSession = await prisma.analysisSession.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AnalysisSessionFindUniqueArgs>(args: SelectSubset<T, AnalysisSessionFindUniqueArgs<ExtArgs>>): Prisma__AnalysisSessionClient<$Result.GetResult<Prisma.$AnalysisSessionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AnalysisSession that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AnalysisSessionFindUniqueOrThrowArgs} args - Arguments to find a AnalysisSession
     * @example
     * // Get one AnalysisSession
     * const analysisSession = await prisma.analysisSession.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AnalysisSessionFindUniqueOrThrowArgs>(args: SelectSubset<T, AnalysisSessionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AnalysisSessionClient<$Result.GetResult<Prisma.$AnalysisSessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AnalysisSession that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalysisSessionFindFirstArgs} args - Arguments to find a AnalysisSession
     * @example
     * // Get one AnalysisSession
     * const analysisSession = await prisma.analysisSession.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AnalysisSessionFindFirstArgs>(args?: SelectSubset<T, AnalysisSessionFindFirstArgs<ExtArgs>>): Prisma__AnalysisSessionClient<$Result.GetResult<Prisma.$AnalysisSessionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AnalysisSession that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalysisSessionFindFirstOrThrowArgs} args - Arguments to find a AnalysisSession
     * @example
     * // Get one AnalysisSession
     * const analysisSession = await prisma.analysisSession.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AnalysisSessionFindFirstOrThrowArgs>(args?: SelectSubset<T, AnalysisSessionFindFirstOrThrowArgs<ExtArgs>>): Prisma__AnalysisSessionClient<$Result.GetResult<Prisma.$AnalysisSessionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AnalysisSessions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalysisSessionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AnalysisSessions
     * const analysisSessions = await prisma.analysisSession.findMany()
     * 
     * // Get first 10 AnalysisSessions
     * const analysisSessions = await prisma.analysisSession.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const analysisSessionWithIdOnly = await prisma.analysisSession.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AnalysisSessionFindManyArgs>(args?: SelectSubset<T, AnalysisSessionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnalysisSessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AnalysisSession.
     * @param {AnalysisSessionCreateArgs} args - Arguments to create a AnalysisSession.
     * @example
     * // Create one AnalysisSession
     * const AnalysisSession = await prisma.analysisSession.create({
     *   data: {
     *     // ... data to create a AnalysisSession
     *   }
     * })
     * 
     */
    create<T extends AnalysisSessionCreateArgs>(args: SelectSubset<T, AnalysisSessionCreateArgs<ExtArgs>>): Prisma__AnalysisSessionClient<$Result.GetResult<Prisma.$AnalysisSessionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AnalysisSessions.
     * @param {AnalysisSessionCreateManyArgs} args - Arguments to create many AnalysisSessions.
     * @example
     * // Create many AnalysisSessions
     * const analysisSession = await prisma.analysisSession.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AnalysisSessionCreateManyArgs>(args?: SelectSubset<T, AnalysisSessionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AnalysisSessions and returns the data saved in the database.
     * @param {AnalysisSessionCreateManyAndReturnArgs} args - Arguments to create many AnalysisSessions.
     * @example
     * // Create many AnalysisSessions
     * const analysisSession = await prisma.analysisSession.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AnalysisSessions and only return the `id`
     * const analysisSessionWithIdOnly = await prisma.analysisSession.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AnalysisSessionCreateManyAndReturnArgs>(args?: SelectSubset<T, AnalysisSessionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnalysisSessionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AnalysisSession.
     * @param {AnalysisSessionDeleteArgs} args - Arguments to delete one AnalysisSession.
     * @example
     * // Delete one AnalysisSession
     * const AnalysisSession = await prisma.analysisSession.delete({
     *   where: {
     *     // ... filter to delete one AnalysisSession
     *   }
     * })
     * 
     */
    delete<T extends AnalysisSessionDeleteArgs>(args: SelectSubset<T, AnalysisSessionDeleteArgs<ExtArgs>>): Prisma__AnalysisSessionClient<$Result.GetResult<Prisma.$AnalysisSessionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AnalysisSession.
     * @param {AnalysisSessionUpdateArgs} args - Arguments to update one AnalysisSession.
     * @example
     * // Update one AnalysisSession
     * const analysisSession = await prisma.analysisSession.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AnalysisSessionUpdateArgs>(args: SelectSubset<T, AnalysisSessionUpdateArgs<ExtArgs>>): Prisma__AnalysisSessionClient<$Result.GetResult<Prisma.$AnalysisSessionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AnalysisSessions.
     * @param {AnalysisSessionDeleteManyArgs} args - Arguments to filter AnalysisSessions to delete.
     * @example
     * // Delete a few AnalysisSessions
     * const { count } = await prisma.analysisSession.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AnalysisSessionDeleteManyArgs>(args?: SelectSubset<T, AnalysisSessionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AnalysisSessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalysisSessionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AnalysisSessions
     * const analysisSession = await prisma.analysisSession.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AnalysisSessionUpdateManyArgs>(args: SelectSubset<T, AnalysisSessionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AnalysisSessions and returns the data updated in the database.
     * @param {AnalysisSessionUpdateManyAndReturnArgs} args - Arguments to update many AnalysisSessions.
     * @example
     * // Update many AnalysisSessions
     * const analysisSession = await prisma.analysisSession.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AnalysisSessions and only return the `id`
     * const analysisSessionWithIdOnly = await prisma.analysisSession.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AnalysisSessionUpdateManyAndReturnArgs>(args: SelectSubset<T, AnalysisSessionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnalysisSessionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AnalysisSession.
     * @param {AnalysisSessionUpsertArgs} args - Arguments to update or create a AnalysisSession.
     * @example
     * // Update or create a AnalysisSession
     * const analysisSession = await prisma.analysisSession.upsert({
     *   create: {
     *     // ... data to create a AnalysisSession
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AnalysisSession we want to update
     *   }
     * })
     */
    upsert<T extends AnalysisSessionUpsertArgs>(args: SelectSubset<T, AnalysisSessionUpsertArgs<ExtArgs>>): Prisma__AnalysisSessionClient<$Result.GetResult<Prisma.$AnalysisSessionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AnalysisSessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalysisSessionCountArgs} args - Arguments to filter AnalysisSessions to count.
     * @example
     * // Count the number of AnalysisSessions
     * const count = await prisma.analysisSession.count({
     *   where: {
     *     // ... the filter for the AnalysisSessions we want to count
     *   }
     * })
    **/
    count<T extends AnalysisSessionCountArgs>(
      args?: Subset<T, AnalysisSessionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AnalysisSessionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AnalysisSession.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalysisSessionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AnalysisSessionAggregateArgs>(args: Subset<T, AnalysisSessionAggregateArgs>): Prisma.PrismaPromise<GetAnalysisSessionAggregateType<T>>

    /**
     * Group by AnalysisSession.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalysisSessionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AnalysisSessionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AnalysisSessionGroupByArgs['orderBy'] }
        : { orderBy?: AnalysisSessionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AnalysisSessionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAnalysisSessionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AnalysisSession model
   */
  readonly fields: AnalysisSessionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AnalysisSession.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AnalysisSessionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    project<T extends AnalysisProjectDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AnalysisProjectDefaultArgs<ExtArgs>>): Prisma__AnalysisProjectClient<$Result.GetResult<Prisma.$AnalysisProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    agentTasks<T extends AnalysisSession$agentTasksArgs<ExtArgs> = {}>(args?: Subset<T, AnalysisSession$agentTasksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AgentTaskPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    analysisResults<T extends AnalysisSession$analysisResultsArgs<ExtArgs> = {}>(args?: Subset<T, AnalysisSession$analysisResultsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnalysisResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AnalysisSession model
   */
  interface AnalysisSessionFieldRefs {
    readonly id: FieldRef<"AnalysisSession", 'String'>
    readonly name: FieldRef<"AnalysisSession", 'String'>
    readonly description: FieldRef<"AnalysisSession", 'String'>
    readonly analysisType: FieldRef<"AnalysisSession", 'String'>
    readonly analysisDepth: FieldRef<"AnalysisSession", 'String'>
    readonly config: FieldRef<"AnalysisSession", 'Json'>
    readonly status: FieldRef<"AnalysisSession", 'String'>
    readonly progress: FieldRef<"AnalysisSession", 'Float'>
    readonly startTime: FieldRef<"AnalysisSession", 'DateTime'>
    readonly endTime: FieldRef<"AnalysisSession", 'DateTime'>
    readonly estimatedDuration: FieldRef<"AnalysisSession", 'Int'>
    readonly totalTasks: FieldRef<"AnalysisSession", 'Int'>
    readonly completedTasks: FieldRef<"AnalysisSession", 'Int'>
    readonly failedTasks: FieldRef<"AnalysisSession", 'Int'>
    readonly totalCost: FieldRef<"AnalysisSession", 'Decimal'>
    readonly totalTokens: FieldRef<"AnalysisSession", 'Int'>
    readonly projectId: FieldRef<"AnalysisSession", 'String'>
    readonly userId: FieldRef<"AnalysisSession", 'String'>
    readonly createdAt: FieldRef<"AnalysisSession", 'DateTime'>
    readonly updatedAt: FieldRef<"AnalysisSession", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AnalysisSession findUnique
   */
  export type AnalysisSessionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisSession
     */
    select?: AnalysisSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisSession
     */
    omit?: AnalysisSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisSessionInclude<ExtArgs> | null
    /**
     * Filter, which AnalysisSession to fetch.
     */
    where: AnalysisSessionWhereUniqueInput
  }

  /**
   * AnalysisSession findUniqueOrThrow
   */
  export type AnalysisSessionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisSession
     */
    select?: AnalysisSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisSession
     */
    omit?: AnalysisSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisSessionInclude<ExtArgs> | null
    /**
     * Filter, which AnalysisSession to fetch.
     */
    where: AnalysisSessionWhereUniqueInput
  }

  /**
   * AnalysisSession findFirst
   */
  export type AnalysisSessionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisSession
     */
    select?: AnalysisSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisSession
     */
    omit?: AnalysisSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisSessionInclude<ExtArgs> | null
    /**
     * Filter, which AnalysisSession to fetch.
     */
    where?: AnalysisSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnalysisSessions to fetch.
     */
    orderBy?: AnalysisSessionOrderByWithRelationInput | AnalysisSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AnalysisSessions.
     */
    cursor?: AnalysisSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnalysisSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnalysisSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AnalysisSessions.
     */
    distinct?: AnalysisSessionScalarFieldEnum | AnalysisSessionScalarFieldEnum[]
  }

  /**
   * AnalysisSession findFirstOrThrow
   */
  export type AnalysisSessionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisSession
     */
    select?: AnalysisSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisSession
     */
    omit?: AnalysisSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisSessionInclude<ExtArgs> | null
    /**
     * Filter, which AnalysisSession to fetch.
     */
    where?: AnalysisSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnalysisSessions to fetch.
     */
    orderBy?: AnalysisSessionOrderByWithRelationInput | AnalysisSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AnalysisSessions.
     */
    cursor?: AnalysisSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnalysisSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnalysisSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AnalysisSessions.
     */
    distinct?: AnalysisSessionScalarFieldEnum | AnalysisSessionScalarFieldEnum[]
  }

  /**
   * AnalysisSession findMany
   */
  export type AnalysisSessionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisSession
     */
    select?: AnalysisSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisSession
     */
    omit?: AnalysisSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisSessionInclude<ExtArgs> | null
    /**
     * Filter, which AnalysisSessions to fetch.
     */
    where?: AnalysisSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnalysisSessions to fetch.
     */
    orderBy?: AnalysisSessionOrderByWithRelationInput | AnalysisSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AnalysisSessions.
     */
    cursor?: AnalysisSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnalysisSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnalysisSessions.
     */
    skip?: number
    distinct?: AnalysisSessionScalarFieldEnum | AnalysisSessionScalarFieldEnum[]
  }

  /**
   * AnalysisSession create
   */
  export type AnalysisSessionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisSession
     */
    select?: AnalysisSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisSession
     */
    omit?: AnalysisSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisSessionInclude<ExtArgs> | null
    /**
     * The data needed to create a AnalysisSession.
     */
    data: XOR<AnalysisSessionCreateInput, AnalysisSessionUncheckedCreateInput>
  }

  /**
   * AnalysisSession createMany
   */
  export type AnalysisSessionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AnalysisSessions.
     */
    data: AnalysisSessionCreateManyInput | AnalysisSessionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AnalysisSession createManyAndReturn
   */
  export type AnalysisSessionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisSession
     */
    select?: AnalysisSessionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisSession
     */
    omit?: AnalysisSessionOmit<ExtArgs> | null
    /**
     * The data used to create many AnalysisSessions.
     */
    data: AnalysisSessionCreateManyInput | AnalysisSessionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisSessionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * AnalysisSession update
   */
  export type AnalysisSessionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisSession
     */
    select?: AnalysisSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisSession
     */
    omit?: AnalysisSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisSessionInclude<ExtArgs> | null
    /**
     * The data needed to update a AnalysisSession.
     */
    data: XOR<AnalysisSessionUpdateInput, AnalysisSessionUncheckedUpdateInput>
    /**
     * Choose, which AnalysisSession to update.
     */
    where: AnalysisSessionWhereUniqueInput
  }

  /**
   * AnalysisSession updateMany
   */
  export type AnalysisSessionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AnalysisSessions.
     */
    data: XOR<AnalysisSessionUpdateManyMutationInput, AnalysisSessionUncheckedUpdateManyInput>
    /**
     * Filter which AnalysisSessions to update
     */
    where?: AnalysisSessionWhereInput
    /**
     * Limit how many AnalysisSessions to update.
     */
    limit?: number
  }

  /**
   * AnalysisSession updateManyAndReturn
   */
  export type AnalysisSessionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisSession
     */
    select?: AnalysisSessionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisSession
     */
    omit?: AnalysisSessionOmit<ExtArgs> | null
    /**
     * The data used to update AnalysisSessions.
     */
    data: XOR<AnalysisSessionUpdateManyMutationInput, AnalysisSessionUncheckedUpdateManyInput>
    /**
     * Filter which AnalysisSessions to update
     */
    where?: AnalysisSessionWhereInput
    /**
     * Limit how many AnalysisSessions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisSessionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * AnalysisSession upsert
   */
  export type AnalysisSessionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisSession
     */
    select?: AnalysisSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisSession
     */
    omit?: AnalysisSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisSessionInclude<ExtArgs> | null
    /**
     * The filter to search for the AnalysisSession to update in case it exists.
     */
    where: AnalysisSessionWhereUniqueInput
    /**
     * In case the AnalysisSession found by the `where` argument doesn't exist, create a new AnalysisSession with this data.
     */
    create: XOR<AnalysisSessionCreateInput, AnalysisSessionUncheckedCreateInput>
    /**
     * In case the AnalysisSession was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AnalysisSessionUpdateInput, AnalysisSessionUncheckedUpdateInput>
  }

  /**
   * AnalysisSession delete
   */
  export type AnalysisSessionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisSession
     */
    select?: AnalysisSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisSession
     */
    omit?: AnalysisSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisSessionInclude<ExtArgs> | null
    /**
     * Filter which AnalysisSession to delete.
     */
    where: AnalysisSessionWhereUniqueInput
  }

  /**
   * AnalysisSession deleteMany
   */
  export type AnalysisSessionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AnalysisSessions to delete
     */
    where?: AnalysisSessionWhereInput
    /**
     * Limit how many AnalysisSessions to delete.
     */
    limit?: number
  }

  /**
   * AnalysisSession.agentTasks
   */
  export type AnalysisSession$agentTasksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentTask
     */
    select?: AgentTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentTask
     */
    omit?: AgentTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentTaskInclude<ExtArgs> | null
    where?: AgentTaskWhereInput
    orderBy?: AgentTaskOrderByWithRelationInput | AgentTaskOrderByWithRelationInput[]
    cursor?: AgentTaskWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AgentTaskScalarFieldEnum | AgentTaskScalarFieldEnum[]
  }

  /**
   * AnalysisSession.analysisResults
   */
  export type AnalysisSession$analysisResultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisResult
     */
    select?: AnalysisResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisResult
     */
    omit?: AnalysisResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisResultInclude<ExtArgs> | null
    where?: AnalysisResultWhereInput
    orderBy?: AnalysisResultOrderByWithRelationInput | AnalysisResultOrderByWithRelationInput[]
    cursor?: AnalysisResultWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AnalysisResultScalarFieldEnum | AnalysisResultScalarFieldEnum[]
  }

  /**
   * AnalysisSession without action
   */
  export type AnalysisSessionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisSession
     */
    select?: AnalysisSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisSession
     */
    omit?: AnalysisSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisSessionInclude<ExtArgs> | null
  }


  /**
   * Model AgentTask
   */

  export type AggregateAgentTask = {
    _count: AgentTaskCountAggregateOutputType | null
    _avg: AgentTaskAvgAggregateOutputType | null
    _sum: AgentTaskSumAggregateOutputType | null
    _min: AgentTaskMinAggregateOutputType | null
    _max: AgentTaskMaxAggregateOutputType | null
  }

  export type AgentTaskAvgAggregateOutputType = {
    priority: number | null
    progress: number | null
    tokensUsed: number | null
    cost: Decimal | null
  }

  export type AgentTaskSumAggregateOutputType = {
    priority: number | null
    progress: number | null
    tokensUsed: number | null
    cost: Decimal | null
  }

  export type AgentTaskMinAggregateOutputType = {
    id: string | null
    type: string | null
    priority: number | null
    assignedAgent: string | null
    agentProvider: string | null
    agentModel: string | null
    status: string | null
    progress: number | null
    startTime: Date | null
    endTime: Date | null
    error: string | null
    tokensUsed: number | null
    cost: Decimal | null
    sessionId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AgentTaskMaxAggregateOutputType = {
    id: string | null
    type: string | null
    priority: number | null
    assignedAgent: string | null
    agentProvider: string | null
    agentModel: string | null
    status: string | null
    progress: number | null
    startTime: Date | null
    endTime: Date | null
    error: string | null
    tokensUsed: number | null
    cost: Decimal | null
    sessionId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AgentTaskCountAggregateOutputType = {
    id: number
    type: number
    priority: number
    payload: number
    dependencies: number
    assignedAgent: number
    agentProvider: number
    agentModel: number
    status: number
    progress: number
    startTime: number
    endTime: number
    result: number
    error: number
    tokensUsed: number
    cost: number
    sessionId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type AgentTaskAvgAggregateInputType = {
    priority?: true
    progress?: true
    tokensUsed?: true
    cost?: true
  }

  export type AgentTaskSumAggregateInputType = {
    priority?: true
    progress?: true
    tokensUsed?: true
    cost?: true
  }

  export type AgentTaskMinAggregateInputType = {
    id?: true
    type?: true
    priority?: true
    assignedAgent?: true
    agentProvider?: true
    agentModel?: true
    status?: true
    progress?: true
    startTime?: true
    endTime?: true
    error?: true
    tokensUsed?: true
    cost?: true
    sessionId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AgentTaskMaxAggregateInputType = {
    id?: true
    type?: true
    priority?: true
    assignedAgent?: true
    agentProvider?: true
    agentModel?: true
    status?: true
    progress?: true
    startTime?: true
    endTime?: true
    error?: true
    tokensUsed?: true
    cost?: true
    sessionId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AgentTaskCountAggregateInputType = {
    id?: true
    type?: true
    priority?: true
    payload?: true
    dependencies?: true
    assignedAgent?: true
    agentProvider?: true
    agentModel?: true
    status?: true
    progress?: true
    startTime?: true
    endTime?: true
    result?: true
    error?: true
    tokensUsed?: true
    cost?: true
    sessionId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type AgentTaskAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AgentTask to aggregate.
     */
    where?: AgentTaskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AgentTasks to fetch.
     */
    orderBy?: AgentTaskOrderByWithRelationInput | AgentTaskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AgentTaskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AgentTasks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AgentTasks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AgentTasks
    **/
    _count?: true | AgentTaskCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AgentTaskAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AgentTaskSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AgentTaskMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AgentTaskMaxAggregateInputType
  }

  export type GetAgentTaskAggregateType<T extends AgentTaskAggregateArgs> = {
        [P in keyof T & keyof AggregateAgentTask]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAgentTask[P]>
      : GetScalarType<T[P], AggregateAgentTask[P]>
  }




  export type AgentTaskGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AgentTaskWhereInput
    orderBy?: AgentTaskOrderByWithAggregationInput | AgentTaskOrderByWithAggregationInput[]
    by: AgentTaskScalarFieldEnum[] | AgentTaskScalarFieldEnum
    having?: AgentTaskScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AgentTaskCountAggregateInputType | true
    _avg?: AgentTaskAvgAggregateInputType
    _sum?: AgentTaskSumAggregateInputType
    _min?: AgentTaskMinAggregateInputType
    _max?: AgentTaskMaxAggregateInputType
  }

  export type AgentTaskGroupByOutputType = {
    id: string
    type: string
    priority: number
    payload: JsonValue
    dependencies: string[]
    assignedAgent: string | null
    agentProvider: string | null
    agentModel: string | null
    status: string
    progress: number
    startTime: Date | null
    endTime: Date | null
    result: JsonValue | null
    error: string | null
    tokensUsed: number
    cost: Decimal
    sessionId: string
    createdAt: Date
    updatedAt: Date
    _count: AgentTaskCountAggregateOutputType | null
    _avg: AgentTaskAvgAggregateOutputType | null
    _sum: AgentTaskSumAggregateOutputType | null
    _min: AgentTaskMinAggregateOutputType | null
    _max: AgentTaskMaxAggregateOutputType | null
  }

  type GetAgentTaskGroupByPayload<T extends AgentTaskGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AgentTaskGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AgentTaskGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AgentTaskGroupByOutputType[P]>
            : GetScalarType<T[P], AgentTaskGroupByOutputType[P]>
        }
      >
    >


  export type AgentTaskSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    type?: boolean
    priority?: boolean
    payload?: boolean
    dependencies?: boolean
    assignedAgent?: boolean
    agentProvider?: boolean
    agentModel?: boolean
    status?: boolean
    progress?: boolean
    startTime?: boolean
    endTime?: boolean
    result?: boolean
    error?: boolean
    tokensUsed?: boolean
    cost?: boolean
    sessionId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    session?: boolean | AnalysisSessionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["agentTask"]>

  export type AgentTaskSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    type?: boolean
    priority?: boolean
    payload?: boolean
    dependencies?: boolean
    assignedAgent?: boolean
    agentProvider?: boolean
    agentModel?: boolean
    status?: boolean
    progress?: boolean
    startTime?: boolean
    endTime?: boolean
    result?: boolean
    error?: boolean
    tokensUsed?: boolean
    cost?: boolean
    sessionId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    session?: boolean | AnalysisSessionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["agentTask"]>

  export type AgentTaskSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    type?: boolean
    priority?: boolean
    payload?: boolean
    dependencies?: boolean
    assignedAgent?: boolean
    agentProvider?: boolean
    agentModel?: boolean
    status?: boolean
    progress?: boolean
    startTime?: boolean
    endTime?: boolean
    result?: boolean
    error?: boolean
    tokensUsed?: boolean
    cost?: boolean
    sessionId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    session?: boolean | AnalysisSessionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["agentTask"]>

  export type AgentTaskSelectScalar = {
    id?: boolean
    type?: boolean
    priority?: boolean
    payload?: boolean
    dependencies?: boolean
    assignedAgent?: boolean
    agentProvider?: boolean
    agentModel?: boolean
    status?: boolean
    progress?: boolean
    startTime?: boolean
    endTime?: boolean
    result?: boolean
    error?: boolean
    tokensUsed?: boolean
    cost?: boolean
    sessionId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type AgentTaskOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "type" | "priority" | "payload" | "dependencies" | "assignedAgent" | "agentProvider" | "agentModel" | "status" | "progress" | "startTime" | "endTime" | "result" | "error" | "tokensUsed" | "cost" | "sessionId" | "createdAt" | "updatedAt", ExtArgs["result"]["agentTask"]>
  export type AgentTaskInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    session?: boolean | AnalysisSessionDefaultArgs<ExtArgs>
  }
  export type AgentTaskIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    session?: boolean | AnalysisSessionDefaultArgs<ExtArgs>
  }
  export type AgentTaskIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    session?: boolean | AnalysisSessionDefaultArgs<ExtArgs>
  }

  export type $AgentTaskPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AgentTask"
    objects: {
      session: Prisma.$AnalysisSessionPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      type: string
      priority: number
      payload: Prisma.JsonValue
      dependencies: string[]
      assignedAgent: string | null
      agentProvider: string | null
      agentModel: string | null
      status: string
      progress: number
      startTime: Date | null
      endTime: Date | null
      result: Prisma.JsonValue | null
      error: string | null
      tokensUsed: number
      cost: Prisma.Decimal
      sessionId: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["agentTask"]>
    composites: {}
  }

  type AgentTaskGetPayload<S extends boolean | null | undefined | AgentTaskDefaultArgs> = $Result.GetResult<Prisma.$AgentTaskPayload, S>

  type AgentTaskCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AgentTaskFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AgentTaskCountAggregateInputType | true
    }

  export interface AgentTaskDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AgentTask'], meta: { name: 'AgentTask' } }
    /**
     * Find zero or one AgentTask that matches the filter.
     * @param {AgentTaskFindUniqueArgs} args - Arguments to find a AgentTask
     * @example
     * // Get one AgentTask
     * const agentTask = await prisma.agentTask.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AgentTaskFindUniqueArgs>(args: SelectSubset<T, AgentTaskFindUniqueArgs<ExtArgs>>): Prisma__AgentTaskClient<$Result.GetResult<Prisma.$AgentTaskPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AgentTask that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AgentTaskFindUniqueOrThrowArgs} args - Arguments to find a AgentTask
     * @example
     * // Get one AgentTask
     * const agentTask = await prisma.agentTask.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AgentTaskFindUniqueOrThrowArgs>(args: SelectSubset<T, AgentTaskFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AgentTaskClient<$Result.GetResult<Prisma.$AgentTaskPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AgentTask that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentTaskFindFirstArgs} args - Arguments to find a AgentTask
     * @example
     * // Get one AgentTask
     * const agentTask = await prisma.agentTask.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AgentTaskFindFirstArgs>(args?: SelectSubset<T, AgentTaskFindFirstArgs<ExtArgs>>): Prisma__AgentTaskClient<$Result.GetResult<Prisma.$AgentTaskPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AgentTask that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentTaskFindFirstOrThrowArgs} args - Arguments to find a AgentTask
     * @example
     * // Get one AgentTask
     * const agentTask = await prisma.agentTask.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AgentTaskFindFirstOrThrowArgs>(args?: SelectSubset<T, AgentTaskFindFirstOrThrowArgs<ExtArgs>>): Prisma__AgentTaskClient<$Result.GetResult<Prisma.$AgentTaskPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AgentTasks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentTaskFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AgentTasks
     * const agentTasks = await prisma.agentTask.findMany()
     * 
     * // Get first 10 AgentTasks
     * const agentTasks = await prisma.agentTask.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const agentTaskWithIdOnly = await prisma.agentTask.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AgentTaskFindManyArgs>(args?: SelectSubset<T, AgentTaskFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AgentTaskPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AgentTask.
     * @param {AgentTaskCreateArgs} args - Arguments to create a AgentTask.
     * @example
     * // Create one AgentTask
     * const AgentTask = await prisma.agentTask.create({
     *   data: {
     *     // ... data to create a AgentTask
     *   }
     * })
     * 
     */
    create<T extends AgentTaskCreateArgs>(args: SelectSubset<T, AgentTaskCreateArgs<ExtArgs>>): Prisma__AgentTaskClient<$Result.GetResult<Prisma.$AgentTaskPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AgentTasks.
     * @param {AgentTaskCreateManyArgs} args - Arguments to create many AgentTasks.
     * @example
     * // Create many AgentTasks
     * const agentTask = await prisma.agentTask.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AgentTaskCreateManyArgs>(args?: SelectSubset<T, AgentTaskCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AgentTasks and returns the data saved in the database.
     * @param {AgentTaskCreateManyAndReturnArgs} args - Arguments to create many AgentTasks.
     * @example
     * // Create many AgentTasks
     * const agentTask = await prisma.agentTask.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AgentTasks and only return the `id`
     * const agentTaskWithIdOnly = await prisma.agentTask.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AgentTaskCreateManyAndReturnArgs>(args?: SelectSubset<T, AgentTaskCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AgentTaskPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AgentTask.
     * @param {AgentTaskDeleteArgs} args - Arguments to delete one AgentTask.
     * @example
     * // Delete one AgentTask
     * const AgentTask = await prisma.agentTask.delete({
     *   where: {
     *     // ... filter to delete one AgentTask
     *   }
     * })
     * 
     */
    delete<T extends AgentTaskDeleteArgs>(args: SelectSubset<T, AgentTaskDeleteArgs<ExtArgs>>): Prisma__AgentTaskClient<$Result.GetResult<Prisma.$AgentTaskPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AgentTask.
     * @param {AgentTaskUpdateArgs} args - Arguments to update one AgentTask.
     * @example
     * // Update one AgentTask
     * const agentTask = await prisma.agentTask.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AgentTaskUpdateArgs>(args: SelectSubset<T, AgentTaskUpdateArgs<ExtArgs>>): Prisma__AgentTaskClient<$Result.GetResult<Prisma.$AgentTaskPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AgentTasks.
     * @param {AgentTaskDeleteManyArgs} args - Arguments to filter AgentTasks to delete.
     * @example
     * // Delete a few AgentTasks
     * const { count } = await prisma.agentTask.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AgentTaskDeleteManyArgs>(args?: SelectSubset<T, AgentTaskDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AgentTasks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentTaskUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AgentTasks
     * const agentTask = await prisma.agentTask.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AgentTaskUpdateManyArgs>(args: SelectSubset<T, AgentTaskUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AgentTasks and returns the data updated in the database.
     * @param {AgentTaskUpdateManyAndReturnArgs} args - Arguments to update many AgentTasks.
     * @example
     * // Update many AgentTasks
     * const agentTask = await prisma.agentTask.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AgentTasks and only return the `id`
     * const agentTaskWithIdOnly = await prisma.agentTask.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AgentTaskUpdateManyAndReturnArgs>(args: SelectSubset<T, AgentTaskUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AgentTaskPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AgentTask.
     * @param {AgentTaskUpsertArgs} args - Arguments to update or create a AgentTask.
     * @example
     * // Update or create a AgentTask
     * const agentTask = await prisma.agentTask.upsert({
     *   create: {
     *     // ... data to create a AgentTask
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AgentTask we want to update
     *   }
     * })
     */
    upsert<T extends AgentTaskUpsertArgs>(args: SelectSubset<T, AgentTaskUpsertArgs<ExtArgs>>): Prisma__AgentTaskClient<$Result.GetResult<Prisma.$AgentTaskPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AgentTasks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentTaskCountArgs} args - Arguments to filter AgentTasks to count.
     * @example
     * // Count the number of AgentTasks
     * const count = await prisma.agentTask.count({
     *   where: {
     *     // ... the filter for the AgentTasks we want to count
     *   }
     * })
    **/
    count<T extends AgentTaskCountArgs>(
      args?: Subset<T, AgentTaskCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AgentTaskCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AgentTask.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentTaskAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AgentTaskAggregateArgs>(args: Subset<T, AgentTaskAggregateArgs>): Prisma.PrismaPromise<GetAgentTaskAggregateType<T>>

    /**
     * Group by AgentTask.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentTaskGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AgentTaskGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AgentTaskGroupByArgs['orderBy'] }
        : { orderBy?: AgentTaskGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AgentTaskGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAgentTaskGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AgentTask model
   */
  readonly fields: AgentTaskFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AgentTask.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AgentTaskClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    session<T extends AnalysisSessionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AnalysisSessionDefaultArgs<ExtArgs>>): Prisma__AnalysisSessionClient<$Result.GetResult<Prisma.$AnalysisSessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AgentTask model
   */
  interface AgentTaskFieldRefs {
    readonly id: FieldRef<"AgentTask", 'String'>
    readonly type: FieldRef<"AgentTask", 'String'>
    readonly priority: FieldRef<"AgentTask", 'Int'>
    readonly payload: FieldRef<"AgentTask", 'Json'>
    readonly dependencies: FieldRef<"AgentTask", 'String[]'>
    readonly assignedAgent: FieldRef<"AgentTask", 'String'>
    readonly agentProvider: FieldRef<"AgentTask", 'String'>
    readonly agentModel: FieldRef<"AgentTask", 'String'>
    readonly status: FieldRef<"AgentTask", 'String'>
    readonly progress: FieldRef<"AgentTask", 'Float'>
    readonly startTime: FieldRef<"AgentTask", 'DateTime'>
    readonly endTime: FieldRef<"AgentTask", 'DateTime'>
    readonly result: FieldRef<"AgentTask", 'Json'>
    readonly error: FieldRef<"AgentTask", 'String'>
    readonly tokensUsed: FieldRef<"AgentTask", 'Int'>
    readonly cost: FieldRef<"AgentTask", 'Decimal'>
    readonly sessionId: FieldRef<"AgentTask", 'String'>
    readonly createdAt: FieldRef<"AgentTask", 'DateTime'>
    readonly updatedAt: FieldRef<"AgentTask", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AgentTask findUnique
   */
  export type AgentTaskFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentTask
     */
    select?: AgentTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentTask
     */
    omit?: AgentTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentTaskInclude<ExtArgs> | null
    /**
     * Filter, which AgentTask to fetch.
     */
    where: AgentTaskWhereUniqueInput
  }

  /**
   * AgentTask findUniqueOrThrow
   */
  export type AgentTaskFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentTask
     */
    select?: AgentTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentTask
     */
    omit?: AgentTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentTaskInclude<ExtArgs> | null
    /**
     * Filter, which AgentTask to fetch.
     */
    where: AgentTaskWhereUniqueInput
  }

  /**
   * AgentTask findFirst
   */
  export type AgentTaskFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentTask
     */
    select?: AgentTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentTask
     */
    omit?: AgentTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentTaskInclude<ExtArgs> | null
    /**
     * Filter, which AgentTask to fetch.
     */
    where?: AgentTaskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AgentTasks to fetch.
     */
    orderBy?: AgentTaskOrderByWithRelationInput | AgentTaskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AgentTasks.
     */
    cursor?: AgentTaskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AgentTasks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AgentTasks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AgentTasks.
     */
    distinct?: AgentTaskScalarFieldEnum | AgentTaskScalarFieldEnum[]
  }

  /**
   * AgentTask findFirstOrThrow
   */
  export type AgentTaskFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentTask
     */
    select?: AgentTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentTask
     */
    omit?: AgentTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentTaskInclude<ExtArgs> | null
    /**
     * Filter, which AgentTask to fetch.
     */
    where?: AgentTaskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AgentTasks to fetch.
     */
    orderBy?: AgentTaskOrderByWithRelationInput | AgentTaskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AgentTasks.
     */
    cursor?: AgentTaskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AgentTasks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AgentTasks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AgentTasks.
     */
    distinct?: AgentTaskScalarFieldEnum | AgentTaskScalarFieldEnum[]
  }

  /**
   * AgentTask findMany
   */
  export type AgentTaskFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentTask
     */
    select?: AgentTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentTask
     */
    omit?: AgentTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentTaskInclude<ExtArgs> | null
    /**
     * Filter, which AgentTasks to fetch.
     */
    where?: AgentTaskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AgentTasks to fetch.
     */
    orderBy?: AgentTaskOrderByWithRelationInput | AgentTaskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AgentTasks.
     */
    cursor?: AgentTaskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AgentTasks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AgentTasks.
     */
    skip?: number
    distinct?: AgentTaskScalarFieldEnum | AgentTaskScalarFieldEnum[]
  }

  /**
   * AgentTask create
   */
  export type AgentTaskCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentTask
     */
    select?: AgentTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentTask
     */
    omit?: AgentTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentTaskInclude<ExtArgs> | null
    /**
     * The data needed to create a AgentTask.
     */
    data: XOR<AgentTaskCreateInput, AgentTaskUncheckedCreateInput>
  }

  /**
   * AgentTask createMany
   */
  export type AgentTaskCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AgentTasks.
     */
    data: AgentTaskCreateManyInput | AgentTaskCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AgentTask createManyAndReturn
   */
  export type AgentTaskCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentTask
     */
    select?: AgentTaskSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AgentTask
     */
    omit?: AgentTaskOmit<ExtArgs> | null
    /**
     * The data used to create many AgentTasks.
     */
    data: AgentTaskCreateManyInput | AgentTaskCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentTaskIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * AgentTask update
   */
  export type AgentTaskUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentTask
     */
    select?: AgentTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentTask
     */
    omit?: AgentTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentTaskInclude<ExtArgs> | null
    /**
     * The data needed to update a AgentTask.
     */
    data: XOR<AgentTaskUpdateInput, AgentTaskUncheckedUpdateInput>
    /**
     * Choose, which AgentTask to update.
     */
    where: AgentTaskWhereUniqueInput
  }

  /**
   * AgentTask updateMany
   */
  export type AgentTaskUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AgentTasks.
     */
    data: XOR<AgentTaskUpdateManyMutationInput, AgentTaskUncheckedUpdateManyInput>
    /**
     * Filter which AgentTasks to update
     */
    where?: AgentTaskWhereInput
    /**
     * Limit how many AgentTasks to update.
     */
    limit?: number
  }

  /**
   * AgentTask updateManyAndReturn
   */
  export type AgentTaskUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentTask
     */
    select?: AgentTaskSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AgentTask
     */
    omit?: AgentTaskOmit<ExtArgs> | null
    /**
     * The data used to update AgentTasks.
     */
    data: XOR<AgentTaskUpdateManyMutationInput, AgentTaskUncheckedUpdateManyInput>
    /**
     * Filter which AgentTasks to update
     */
    where?: AgentTaskWhereInput
    /**
     * Limit how many AgentTasks to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentTaskIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * AgentTask upsert
   */
  export type AgentTaskUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentTask
     */
    select?: AgentTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentTask
     */
    omit?: AgentTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentTaskInclude<ExtArgs> | null
    /**
     * The filter to search for the AgentTask to update in case it exists.
     */
    where: AgentTaskWhereUniqueInput
    /**
     * In case the AgentTask found by the `where` argument doesn't exist, create a new AgentTask with this data.
     */
    create: XOR<AgentTaskCreateInput, AgentTaskUncheckedCreateInput>
    /**
     * In case the AgentTask was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AgentTaskUpdateInput, AgentTaskUncheckedUpdateInput>
  }

  /**
   * AgentTask delete
   */
  export type AgentTaskDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentTask
     */
    select?: AgentTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentTask
     */
    omit?: AgentTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentTaskInclude<ExtArgs> | null
    /**
     * Filter which AgentTask to delete.
     */
    where: AgentTaskWhereUniqueInput
  }

  /**
   * AgentTask deleteMany
   */
  export type AgentTaskDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AgentTasks to delete
     */
    where?: AgentTaskWhereInput
    /**
     * Limit how many AgentTasks to delete.
     */
    limit?: number
  }

  /**
   * AgentTask without action
   */
  export type AgentTaskDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentTask
     */
    select?: AgentTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentTask
     */
    omit?: AgentTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentTaskInclude<ExtArgs> | null
  }


  /**
   * Model AnalysisResult
   */

  export type AggregateAnalysisResult = {
    _count: AnalysisResultCountAggregateOutputType | null
    _avg: AnalysisResultAvgAggregateOutputType | null
    _sum: AnalysisResultSumAggregateOutputType | null
    _min: AnalysisResultMinAggregateOutputType | null
    _max: AnalysisResultMaxAggregateOutputType | null
  }

  export type AnalysisResultAvgAggregateOutputType = {
    line: number | null
    column: number | null
    confidence: number | null
  }

  export type AnalysisResultSumAggregateOutputType = {
    line: number | null
    column: number | null
    confidence: number | null
  }

  export type AnalysisResultMinAggregateOutputType = {
    id: string | null
    type: string | null
    category: string | null
    severity: string | null
    title: string | null
    description: string | null
    file: string | null
    line: number | null
    column: number | null
    codeSnippet: string | null
    suggestion: string | null
    ruleId: string | null
    framework: string | null
    language: string | null
    confidence: number | null
    impact: string | null
    effort: string | null
    fixable: boolean | null
    fixSuggestion: string | null
    sessionId: string | null
    createdAt: Date | null
  }

  export type AnalysisResultMaxAggregateOutputType = {
    id: string | null
    type: string | null
    category: string | null
    severity: string | null
    title: string | null
    description: string | null
    file: string | null
    line: number | null
    column: number | null
    codeSnippet: string | null
    suggestion: string | null
    ruleId: string | null
    framework: string | null
    language: string | null
    confidence: number | null
    impact: string | null
    effort: string | null
    fixable: boolean | null
    fixSuggestion: string | null
    sessionId: string | null
    createdAt: Date | null
  }

  export type AnalysisResultCountAggregateOutputType = {
    id: number
    type: number
    category: number
    severity: number
    title: number
    description: number
    file: number
    line: number
    column: number
    codeSnippet: number
    suggestion: number
    ruleId: number
    framework: number
    language: number
    confidence: number
    impact: number
    effort: number
    fixable: number
    fixSuggestion: number
    data: number
    sessionId: number
    createdAt: number
    _all: number
  }


  export type AnalysisResultAvgAggregateInputType = {
    line?: true
    column?: true
    confidence?: true
  }

  export type AnalysisResultSumAggregateInputType = {
    line?: true
    column?: true
    confidence?: true
  }

  export type AnalysisResultMinAggregateInputType = {
    id?: true
    type?: true
    category?: true
    severity?: true
    title?: true
    description?: true
    file?: true
    line?: true
    column?: true
    codeSnippet?: true
    suggestion?: true
    ruleId?: true
    framework?: true
    language?: true
    confidence?: true
    impact?: true
    effort?: true
    fixable?: true
    fixSuggestion?: true
    sessionId?: true
    createdAt?: true
  }

  export type AnalysisResultMaxAggregateInputType = {
    id?: true
    type?: true
    category?: true
    severity?: true
    title?: true
    description?: true
    file?: true
    line?: true
    column?: true
    codeSnippet?: true
    suggestion?: true
    ruleId?: true
    framework?: true
    language?: true
    confidence?: true
    impact?: true
    effort?: true
    fixable?: true
    fixSuggestion?: true
    sessionId?: true
    createdAt?: true
  }

  export type AnalysisResultCountAggregateInputType = {
    id?: true
    type?: true
    category?: true
    severity?: true
    title?: true
    description?: true
    file?: true
    line?: true
    column?: true
    codeSnippet?: true
    suggestion?: true
    ruleId?: true
    framework?: true
    language?: true
    confidence?: true
    impact?: true
    effort?: true
    fixable?: true
    fixSuggestion?: true
    data?: true
    sessionId?: true
    createdAt?: true
    _all?: true
  }

  export type AnalysisResultAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AnalysisResult to aggregate.
     */
    where?: AnalysisResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnalysisResults to fetch.
     */
    orderBy?: AnalysisResultOrderByWithRelationInput | AnalysisResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AnalysisResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnalysisResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnalysisResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AnalysisResults
    **/
    _count?: true | AnalysisResultCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AnalysisResultAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AnalysisResultSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AnalysisResultMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AnalysisResultMaxAggregateInputType
  }

  export type GetAnalysisResultAggregateType<T extends AnalysisResultAggregateArgs> = {
        [P in keyof T & keyof AggregateAnalysisResult]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAnalysisResult[P]>
      : GetScalarType<T[P], AggregateAnalysisResult[P]>
  }




  export type AnalysisResultGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AnalysisResultWhereInput
    orderBy?: AnalysisResultOrderByWithAggregationInput | AnalysisResultOrderByWithAggregationInput[]
    by: AnalysisResultScalarFieldEnum[] | AnalysisResultScalarFieldEnum
    having?: AnalysisResultScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AnalysisResultCountAggregateInputType | true
    _avg?: AnalysisResultAvgAggregateInputType
    _sum?: AnalysisResultSumAggregateInputType
    _min?: AnalysisResultMinAggregateInputType
    _max?: AnalysisResultMaxAggregateInputType
  }

  export type AnalysisResultGroupByOutputType = {
    id: string
    type: string
    category: string
    severity: string
    title: string
    description: string
    file: string | null
    line: number | null
    column: number | null
    codeSnippet: string | null
    suggestion: string | null
    ruleId: string | null
    framework: string | null
    language: string | null
    confidence: number
    impact: string | null
    effort: string | null
    fixable: boolean
    fixSuggestion: string | null
    data: JsonValue | null
    sessionId: string
    createdAt: Date
    _count: AnalysisResultCountAggregateOutputType | null
    _avg: AnalysisResultAvgAggregateOutputType | null
    _sum: AnalysisResultSumAggregateOutputType | null
    _min: AnalysisResultMinAggregateOutputType | null
    _max: AnalysisResultMaxAggregateOutputType | null
  }

  type GetAnalysisResultGroupByPayload<T extends AnalysisResultGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AnalysisResultGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AnalysisResultGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AnalysisResultGroupByOutputType[P]>
            : GetScalarType<T[P], AnalysisResultGroupByOutputType[P]>
        }
      >
    >


  export type AnalysisResultSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    type?: boolean
    category?: boolean
    severity?: boolean
    title?: boolean
    description?: boolean
    file?: boolean
    line?: boolean
    column?: boolean
    codeSnippet?: boolean
    suggestion?: boolean
    ruleId?: boolean
    framework?: boolean
    language?: boolean
    confidence?: boolean
    impact?: boolean
    effort?: boolean
    fixable?: boolean
    fixSuggestion?: boolean
    data?: boolean
    sessionId?: boolean
    createdAt?: boolean
    session?: boolean | AnalysisSessionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["analysisResult"]>

  export type AnalysisResultSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    type?: boolean
    category?: boolean
    severity?: boolean
    title?: boolean
    description?: boolean
    file?: boolean
    line?: boolean
    column?: boolean
    codeSnippet?: boolean
    suggestion?: boolean
    ruleId?: boolean
    framework?: boolean
    language?: boolean
    confidence?: boolean
    impact?: boolean
    effort?: boolean
    fixable?: boolean
    fixSuggestion?: boolean
    data?: boolean
    sessionId?: boolean
    createdAt?: boolean
    session?: boolean | AnalysisSessionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["analysisResult"]>

  export type AnalysisResultSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    type?: boolean
    category?: boolean
    severity?: boolean
    title?: boolean
    description?: boolean
    file?: boolean
    line?: boolean
    column?: boolean
    codeSnippet?: boolean
    suggestion?: boolean
    ruleId?: boolean
    framework?: boolean
    language?: boolean
    confidence?: boolean
    impact?: boolean
    effort?: boolean
    fixable?: boolean
    fixSuggestion?: boolean
    data?: boolean
    sessionId?: boolean
    createdAt?: boolean
    session?: boolean | AnalysisSessionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["analysisResult"]>

  export type AnalysisResultSelectScalar = {
    id?: boolean
    type?: boolean
    category?: boolean
    severity?: boolean
    title?: boolean
    description?: boolean
    file?: boolean
    line?: boolean
    column?: boolean
    codeSnippet?: boolean
    suggestion?: boolean
    ruleId?: boolean
    framework?: boolean
    language?: boolean
    confidence?: boolean
    impact?: boolean
    effort?: boolean
    fixable?: boolean
    fixSuggestion?: boolean
    data?: boolean
    sessionId?: boolean
    createdAt?: boolean
  }

  export type AnalysisResultOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "type" | "category" | "severity" | "title" | "description" | "file" | "line" | "column" | "codeSnippet" | "suggestion" | "ruleId" | "framework" | "language" | "confidence" | "impact" | "effort" | "fixable" | "fixSuggestion" | "data" | "sessionId" | "createdAt", ExtArgs["result"]["analysisResult"]>
  export type AnalysisResultInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    session?: boolean | AnalysisSessionDefaultArgs<ExtArgs>
  }
  export type AnalysisResultIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    session?: boolean | AnalysisSessionDefaultArgs<ExtArgs>
  }
  export type AnalysisResultIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    session?: boolean | AnalysisSessionDefaultArgs<ExtArgs>
  }

  export type $AnalysisResultPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AnalysisResult"
    objects: {
      session: Prisma.$AnalysisSessionPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      type: string
      category: string
      severity: string
      title: string
      description: string
      file: string | null
      line: number | null
      column: number | null
      codeSnippet: string | null
      suggestion: string | null
      ruleId: string | null
      framework: string | null
      language: string | null
      confidence: number
      impact: string | null
      effort: string | null
      fixable: boolean
      fixSuggestion: string | null
      data: Prisma.JsonValue | null
      sessionId: string
      createdAt: Date
    }, ExtArgs["result"]["analysisResult"]>
    composites: {}
  }

  type AnalysisResultGetPayload<S extends boolean | null | undefined | AnalysisResultDefaultArgs> = $Result.GetResult<Prisma.$AnalysisResultPayload, S>

  type AnalysisResultCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AnalysisResultFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AnalysisResultCountAggregateInputType | true
    }

  export interface AnalysisResultDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AnalysisResult'], meta: { name: 'AnalysisResult' } }
    /**
     * Find zero or one AnalysisResult that matches the filter.
     * @param {AnalysisResultFindUniqueArgs} args - Arguments to find a AnalysisResult
     * @example
     * // Get one AnalysisResult
     * const analysisResult = await prisma.analysisResult.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AnalysisResultFindUniqueArgs>(args: SelectSubset<T, AnalysisResultFindUniqueArgs<ExtArgs>>): Prisma__AnalysisResultClient<$Result.GetResult<Prisma.$AnalysisResultPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AnalysisResult that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AnalysisResultFindUniqueOrThrowArgs} args - Arguments to find a AnalysisResult
     * @example
     * // Get one AnalysisResult
     * const analysisResult = await prisma.analysisResult.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AnalysisResultFindUniqueOrThrowArgs>(args: SelectSubset<T, AnalysisResultFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AnalysisResultClient<$Result.GetResult<Prisma.$AnalysisResultPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AnalysisResult that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalysisResultFindFirstArgs} args - Arguments to find a AnalysisResult
     * @example
     * // Get one AnalysisResult
     * const analysisResult = await prisma.analysisResult.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AnalysisResultFindFirstArgs>(args?: SelectSubset<T, AnalysisResultFindFirstArgs<ExtArgs>>): Prisma__AnalysisResultClient<$Result.GetResult<Prisma.$AnalysisResultPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AnalysisResult that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalysisResultFindFirstOrThrowArgs} args - Arguments to find a AnalysisResult
     * @example
     * // Get one AnalysisResult
     * const analysisResult = await prisma.analysisResult.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AnalysisResultFindFirstOrThrowArgs>(args?: SelectSubset<T, AnalysisResultFindFirstOrThrowArgs<ExtArgs>>): Prisma__AnalysisResultClient<$Result.GetResult<Prisma.$AnalysisResultPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AnalysisResults that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalysisResultFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AnalysisResults
     * const analysisResults = await prisma.analysisResult.findMany()
     * 
     * // Get first 10 AnalysisResults
     * const analysisResults = await prisma.analysisResult.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const analysisResultWithIdOnly = await prisma.analysisResult.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AnalysisResultFindManyArgs>(args?: SelectSubset<T, AnalysisResultFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnalysisResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AnalysisResult.
     * @param {AnalysisResultCreateArgs} args - Arguments to create a AnalysisResult.
     * @example
     * // Create one AnalysisResult
     * const AnalysisResult = await prisma.analysisResult.create({
     *   data: {
     *     // ... data to create a AnalysisResult
     *   }
     * })
     * 
     */
    create<T extends AnalysisResultCreateArgs>(args: SelectSubset<T, AnalysisResultCreateArgs<ExtArgs>>): Prisma__AnalysisResultClient<$Result.GetResult<Prisma.$AnalysisResultPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AnalysisResults.
     * @param {AnalysisResultCreateManyArgs} args - Arguments to create many AnalysisResults.
     * @example
     * // Create many AnalysisResults
     * const analysisResult = await prisma.analysisResult.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AnalysisResultCreateManyArgs>(args?: SelectSubset<T, AnalysisResultCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AnalysisResults and returns the data saved in the database.
     * @param {AnalysisResultCreateManyAndReturnArgs} args - Arguments to create many AnalysisResults.
     * @example
     * // Create many AnalysisResults
     * const analysisResult = await prisma.analysisResult.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AnalysisResults and only return the `id`
     * const analysisResultWithIdOnly = await prisma.analysisResult.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AnalysisResultCreateManyAndReturnArgs>(args?: SelectSubset<T, AnalysisResultCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnalysisResultPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AnalysisResult.
     * @param {AnalysisResultDeleteArgs} args - Arguments to delete one AnalysisResult.
     * @example
     * // Delete one AnalysisResult
     * const AnalysisResult = await prisma.analysisResult.delete({
     *   where: {
     *     // ... filter to delete one AnalysisResult
     *   }
     * })
     * 
     */
    delete<T extends AnalysisResultDeleteArgs>(args: SelectSubset<T, AnalysisResultDeleteArgs<ExtArgs>>): Prisma__AnalysisResultClient<$Result.GetResult<Prisma.$AnalysisResultPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AnalysisResult.
     * @param {AnalysisResultUpdateArgs} args - Arguments to update one AnalysisResult.
     * @example
     * // Update one AnalysisResult
     * const analysisResult = await prisma.analysisResult.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AnalysisResultUpdateArgs>(args: SelectSubset<T, AnalysisResultUpdateArgs<ExtArgs>>): Prisma__AnalysisResultClient<$Result.GetResult<Prisma.$AnalysisResultPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AnalysisResults.
     * @param {AnalysisResultDeleteManyArgs} args - Arguments to filter AnalysisResults to delete.
     * @example
     * // Delete a few AnalysisResults
     * const { count } = await prisma.analysisResult.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AnalysisResultDeleteManyArgs>(args?: SelectSubset<T, AnalysisResultDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AnalysisResults.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalysisResultUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AnalysisResults
     * const analysisResult = await prisma.analysisResult.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AnalysisResultUpdateManyArgs>(args: SelectSubset<T, AnalysisResultUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AnalysisResults and returns the data updated in the database.
     * @param {AnalysisResultUpdateManyAndReturnArgs} args - Arguments to update many AnalysisResults.
     * @example
     * // Update many AnalysisResults
     * const analysisResult = await prisma.analysisResult.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AnalysisResults and only return the `id`
     * const analysisResultWithIdOnly = await prisma.analysisResult.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AnalysisResultUpdateManyAndReturnArgs>(args: SelectSubset<T, AnalysisResultUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnalysisResultPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AnalysisResult.
     * @param {AnalysisResultUpsertArgs} args - Arguments to update or create a AnalysisResult.
     * @example
     * // Update or create a AnalysisResult
     * const analysisResult = await prisma.analysisResult.upsert({
     *   create: {
     *     // ... data to create a AnalysisResult
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AnalysisResult we want to update
     *   }
     * })
     */
    upsert<T extends AnalysisResultUpsertArgs>(args: SelectSubset<T, AnalysisResultUpsertArgs<ExtArgs>>): Prisma__AnalysisResultClient<$Result.GetResult<Prisma.$AnalysisResultPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AnalysisResults.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalysisResultCountArgs} args - Arguments to filter AnalysisResults to count.
     * @example
     * // Count the number of AnalysisResults
     * const count = await prisma.analysisResult.count({
     *   where: {
     *     // ... the filter for the AnalysisResults we want to count
     *   }
     * })
    **/
    count<T extends AnalysisResultCountArgs>(
      args?: Subset<T, AnalysisResultCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AnalysisResultCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AnalysisResult.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalysisResultAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AnalysisResultAggregateArgs>(args: Subset<T, AnalysisResultAggregateArgs>): Prisma.PrismaPromise<GetAnalysisResultAggregateType<T>>

    /**
     * Group by AnalysisResult.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalysisResultGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AnalysisResultGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AnalysisResultGroupByArgs['orderBy'] }
        : { orderBy?: AnalysisResultGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AnalysisResultGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAnalysisResultGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AnalysisResult model
   */
  readonly fields: AnalysisResultFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AnalysisResult.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AnalysisResultClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    session<T extends AnalysisSessionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AnalysisSessionDefaultArgs<ExtArgs>>): Prisma__AnalysisSessionClient<$Result.GetResult<Prisma.$AnalysisSessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AnalysisResult model
   */
  interface AnalysisResultFieldRefs {
    readonly id: FieldRef<"AnalysisResult", 'String'>
    readonly type: FieldRef<"AnalysisResult", 'String'>
    readonly category: FieldRef<"AnalysisResult", 'String'>
    readonly severity: FieldRef<"AnalysisResult", 'String'>
    readonly title: FieldRef<"AnalysisResult", 'String'>
    readonly description: FieldRef<"AnalysisResult", 'String'>
    readonly file: FieldRef<"AnalysisResult", 'String'>
    readonly line: FieldRef<"AnalysisResult", 'Int'>
    readonly column: FieldRef<"AnalysisResult", 'Int'>
    readonly codeSnippet: FieldRef<"AnalysisResult", 'String'>
    readonly suggestion: FieldRef<"AnalysisResult", 'String'>
    readonly ruleId: FieldRef<"AnalysisResult", 'String'>
    readonly framework: FieldRef<"AnalysisResult", 'String'>
    readonly language: FieldRef<"AnalysisResult", 'String'>
    readonly confidence: FieldRef<"AnalysisResult", 'Float'>
    readonly impact: FieldRef<"AnalysisResult", 'String'>
    readonly effort: FieldRef<"AnalysisResult", 'String'>
    readonly fixable: FieldRef<"AnalysisResult", 'Boolean'>
    readonly fixSuggestion: FieldRef<"AnalysisResult", 'String'>
    readonly data: FieldRef<"AnalysisResult", 'Json'>
    readonly sessionId: FieldRef<"AnalysisResult", 'String'>
    readonly createdAt: FieldRef<"AnalysisResult", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AnalysisResult findUnique
   */
  export type AnalysisResultFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisResult
     */
    select?: AnalysisResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisResult
     */
    omit?: AnalysisResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisResultInclude<ExtArgs> | null
    /**
     * Filter, which AnalysisResult to fetch.
     */
    where: AnalysisResultWhereUniqueInput
  }

  /**
   * AnalysisResult findUniqueOrThrow
   */
  export type AnalysisResultFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisResult
     */
    select?: AnalysisResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisResult
     */
    omit?: AnalysisResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisResultInclude<ExtArgs> | null
    /**
     * Filter, which AnalysisResult to fetch.
     */
    where: AnalysisResultWhereUniqueInput
  }

  /**
   * AnalysisResult findFirst
   */
  export type AnalysisResultFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisResult
     */
    select?: AnalysisResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisResult
     */
    omit?: AnalysisResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisResultInclude<ExtArgs> | null
    /**
     * Filter, which AnalysisResult to fetch.
     */
    where?: AnalysisResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnalysisResults to fetch.
     */
    orderBy?: AnalysisResultOrderByWithRelationInput | AnalysisResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AnalysisResults.
     */
    cursor?: AnalysisResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnalysisResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnalysisResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AnalysisResults.
     */
    distinct?: AnalysisResultScalarFieldEnum | AnalysisResultScalarFieldEnum[]
  }

  /**
   * AnalysisResult findFirstOrThrow
   */
  export type AnalysisResultFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisResult
     */
    select?: AnalysisResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisResult
     */
    omit?: AnalysisResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisResultInclude<ExtArgs> | null
    /**
     * Filter, which AnalysisResult to fetch.
     */
    where?: AnalysisResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnalysisResults to fetch.
     */
    orderBy?: AnalysisResultOrderByWithRelationInput | AnalysisResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AnalysisResults.
     */
    cursor?: AnalysisResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnalysisResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnalysisResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AnalysisResults.
     */
    distinct?: AnalysisResultScalarFieldEnum | AnalysisResultScalarFieldEnum[]
  }

  /**
   * AnalysisResult findMany
   */
  export type AnalysisResultFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisResult
     */
    select?: AnalysisResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisResult
     */
    omit?: AnalysisResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisResultInclude<ExtArgs> | null
    /**
     * Filter, which AnalysisResults to fetch.
     */
    where?: AnalysisResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnalysisResults to fetch.
     */
    orderBy?: AnalysisResultOrderByWithRelationInput | AnalysisResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AnalysisResults.
     */
    cursor?: AnalysisResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnalysisResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnalysisResults.
     */
    skip?: number
    distinct?: AnalysisResultScalarFieldEnum | AnalysisResultScalarFieldEnum[]
  }

  /**
   * AnalysisResult create
   */
  export type AnalysisResultCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisResult
     */
    select?: AnalysisResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisResult
     */
    omit?: AnalysisResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisResultInclude<ExtArgs> | null
    /**
     * The data needed to create a AnalysisResult.
     */
    data: XOR<AnalysisResultCreateInput, AnalysisResultUncheckedCreateInput>
  }

  /**
   * AnalysisResult createMany
   */
  export type AnalysisResultCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AnalysisResults.
     */
    data: AnalysisResultCreateManyInput | AnalysisResultCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AnalysisResult createManyAndReturn
   */
  export type AnalysisResultCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisResult
     */
    select?: AnalysisResultSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisResult
     */
    omit?: AnalysisResultOmit<ExtArgs> | null
    /**
     * The data used to create many AnalysisResults.
     */
    data: AnalysisResultCreateManyInput | AnalysisResultCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisResultIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * AnalysisResult update
   */
  export type AnalysisResultUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisResult
     */
    select?: AnalysisResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisResult
     */
    omit?: AnalysisResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisResultInclude<ExtArgs> | null
    /**
     * The data needed to update a AnalysisResult.
     */
    data: XOR<AnalysisResultUpdateInput, AnalysisResultUncheckedUpdateInput>
    /**
     * Choose, which AnalysisResult to update.
     */
    where: AnalysisResultWhereUniqueInput
  }

  /**
   * AnalysisResult updateMany
   */
  export type AnalysisResultUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AnalysisResults.
     */
    data: XOR<AnalysisResultUpdateManyMutationInput, AnalysisResultUncheckedUpdateManyInput>
    /**
     * Filter which AnalysisResults to update
     */
    where?: AnalysisResultWhereInput
    /**
     * Limit how many AnalysisResults to update.
     */
    limit?: number
  }

  /**
   * AnalysisResult updateManyAndReturn
   */
  export type AnalysisResultUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisResult
     */
    select?: AnalysisResultSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisResult
     */
    omit?: AnalysisResultOmit<ExtArgs> | null
    /**
     * The data used to update AnalysisResults.
     */
    data: XOR<AnalysisResultUpdateManyMutationInput, AnalysisResultUncheckedUpdateManyInput>
    /**
     * Filter which AnalysisResults to update
     */
    where?: AnalysisResultWhereInput
    /**
     * Limit how many AnalysisResults to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisResultIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * AnalysisResult upsert
   */
  export type AnalysisResultUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisResult
     */
    select?: AnalysisResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisResult
     */
    omit?: AnalysisResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisResultInclude<ExtArgs> | null
    /**
     * The filter to search for the AnalysisResult to update in case it exists.
     */
    where: AnalysisResultWhereUniqueInput
    /**
     * In case the AnalysisResult found by the `where` argument doesn't exist, create a new AnalysisResult with this data.
     */
    create: XOR<AnalysisResultCreateInput, AnalysisResultUncheckedCreateInput>
    /**
     * In case the AnalysisResult was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AnalysisResultUpdateInput, AnalysisResultUncheckedUpdateInput>
  }

  /**
   * AnalysisResult delete
   */
  export type AnalysisResultDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisResult
     */
    select?: AnalysisResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisResult
     */
    omit?: AnalysisResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisResultInclude<ExtArgs> | null
    /**
     * Filter which AnalysisResult to delete.
     */
    where: AnalysisResultWhereUniqueInput
  }

  /**
   * AnalysisResult deleteMany
   */
  export type AnalysisResultDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AnalysisResults to delete
     */
    where?: AnalysisResultWhereInput
    /**
     * Limit how many AnalysisResults to delete.
     */
    limit?: number
  }

  /**
   * AnalysisResult without action
   */
  export type AnalysisResultDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisResult
     */
    select?: AnalysisResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnalysisResult
     */
    omit?: AnalysisResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisResultInclude<ExtArgs> | null
  }


  /**
   * Model ProviderUsageStats
   */

  export type AggregateProviderUsageStats = {
    _count: ProviderUsageStatsCountAggregateOutputType | null
    _avg: ProviderUsageStatsAvgAggregateOutputType | null
    _sum: ProviderUsageStatsSumAggregateOutputType | null
    _min: ProviderUsageStatsMinAggregateOutputType | null
    _max: ProviderUsageStatsMaxAggregateOutputType | null
  }

  export type ProviderUsageStatsAvgAggregateOutputType = {
    requestCount: number | null
    successCount: number | null
    errorCount: number | null
    totalTokens: number | null
    promptTokens: number | null
    completionTokens: number | null
    totalCost: Decimal | null
    avgLatency: number | null
    minLatency: number | null
    maxLatency: number | null
  }

  export type ProviderUsageStatsSumAggregateOutputType = {
    requestCount: number | null
    successCount: number | null
    errorCount: number | null
    totalTokens: number | null
    promptTokens: number | null
    completionTokens: number | null
    totalCost: Decimal | null
    avgLatency: number | null
    minLatency: number | null
    maxLatency: number | null
  }

  export type ProviderUsageStatsMinAggregateOutputType = {
    id: string | null
    provider: string | null
    model: string | null
    requestCount: number | null
    successCount: number | null
    errorCount: number | null
    totalTokens: number | null
    promptTokens: number | null
    completionTokens: number | null
    totalCost: Decimal | null
    avgLatency: number | null
    minLatency: number | null
    maxLatency: number | null
    date: Date | null
    period: string | null
    userId: string | null
  }

  export type ProviderUsageStatsMaxAggregateOutputType = {
    id: string | null
    provider: string | null
    model: string | null
    requestCount: number | null
    successCount: number | null
    errorCount: number | null
    totalTokens: number | null
    promptTokens: number | null
    completionTokens: number | null
    totalCost: Decimal | null
    avgLatency: number | null
    minLatency: number | null
    maxLatency: number | null
    date: Date | null
    period: string | null
    userId: string | null
  }

  export type ProviderUsageStatsCountAggregateOutputType = {
    id: number
    provider: number
    model: number
    requestCount: number
    successCount: number
    errorCount: number
    totalTokens: number
    promptTokens: number
    completionTokens: number
    totalCost: number
    avgLatency: number
    minLatency: number
    maxLatency: number
    date: number
    period: number
    userId: number
    _all: number
  }


  export type ProviderUsageStatsAvgAggregateInputType = {
    requestCount?: true
    successCount?: true
    errorCount?: true
    totalTokens?: true
    promptTokens?: true
    completionTokens?: true
    totalCost?: true
    avgLatency?: true
    minLatency?: true
    maxLatency?: true
  }

  export type ProviderUsageStatsSumAggregateInputType = {
    requestCount?: true
    successCount?: true
    errorCount?: true
    totalTokens?: true
    promptTokens?: true
    completionTokens?: true
    totalCost?: true
    avgLatency?: true
    minLatency?: true
    maxLatency?: true
  }

  export type ProviderUsageStatsMinAggregateInputType = {
    id?: true
    provider?: true
    model?: true
    requestCount?: true
    successCount?: true
    errorCount?: true
    totalTokens?: true
    promptTokens?: true
    completionTokens?: true
    totalCost?: true
    avgLatency?: true
    minLatency?: true
    maxLatency?: true
    date?: true
    period?: true
    userId?: true
  }

  export type ProviderUsageStatsMaxAggregateInputType = {
    id?: true
    provider?: true
    model?: true
    requestCount?: true
    successCount?: true
    errorCount?: true
    totalTokens?: true
    promptTokens?: true
    completionTokens?: true
    totalCost?: true
    avgLatency?: true
    minLatency?: true
    maxLatency?: true
    date?: true
    period?: true
    userId?: true
  }

  export type ProviderUsageStatsCountAggregateInputType = {
    id?: true
    provider?: true
    model?: true
    requestCount?: true
    successCount?: true
    errorCount?: true
    totalTokens?: true
    promptTokens?: true
    completionTokens?: true
    totalCost?: true
    avgLatency?: true
    minLatency?: true
    maxLatency?: true
    date?: true
    period?: true
    userId?: true
    _all?: true
  }

  export type ProviderUsageStatsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProviderUsageStats to aggregate.
     */
    where?: ProviderUsageStatsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProviderUsageStats to fetch.
     */
    orderBy?: ProviderUsageStatsOrderByWithRelationInput | ProviderUsageStatsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProviderUsageStatsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProviderUsageStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProviderUsageStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProviderUsageStats
    **/
    _count?: true | ProviderUsageStatsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProviderUsageStatsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProviderUsageStatsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProviderUsageStatsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProviderUsageStatsMaxAggregateInputType
  }

  export type GetProviderUsageStatsAggregateType<T extends ProviderUsageStatsAggregateArgs> = {
        [P in keyof T & keyof AggregateProviderUsageStats]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProviderUsageStats[P]>
      : GetScalarType<T[P], AggregateProviderUsageStats[P]>
  }




  export type ProviderUsageStatsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProviderUsageStatsWhereInput
    orderBy?: ProviderUsageStatsOrderByWithAggregationInput | ProviderUsageStatsOrderByWithAggregationInput[]
    by: ProviderUsageStatsScalarFieldEnum[] | ProviderUsageStatsScalarFieldEnum
    having?: ProviderUsageStatsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProviderUsageStatsCountAggregateInputType | true
    _avg?: ProviderUsageStatsAvgAggregateInputType
    _sum?: ProviderUsageStatsSumAggregateInputType
    _min?: ProviderUsageStatsMinAggregateInputType
    _max?: ProviderUsageStatsMaxAggregateInputType
  }

  export type ProviderUsageStatsGroupByOutputType = {
    id: string
    provider: string
    model: string
    requestCount: number
    successCount: number
    errorCount: number
    totalTokens: number
    promptTokens: number
    completionTokens: number
    totalCost: Decimal
    avgLatency: number
    minLatency: number
    maxLatency: number
    date: Date
    period: string
    userId: string
    _count: ProviderUsageStatsCountAggregateOutputType | null
    _avg: ProviderUsageStatsAvgAggregateOutputType | null
    _sum: ProviderUsageStatsSumAggregateOutputType | null
    _min: ProviderUsageStatsMinAggregateOutputType | null
    _max: ProviderUsageStatsMaxAggregateOutputType | null
  }

  type GetProviderUsageStatsGroupByPayload<T extends ProviderUsageStatsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProviderUsageStatsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProviderUsageStatsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProviderUsageStatsGroupByOutputType[P]>
            : GetScalarType<T[P], ProviderUsageStatsGroupByOutputType[P]>
        }
      >
    >


  export type ProviderUsageStatsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    provider?: boolean
    model?: boolean
    requestCount?: boolean
    successCount?: boolean
    errorCount?: boolean
    totalTokens?: boolean
    promptTokens?: boolean
    completionTokens?: boolean
    totalCost?: boolean
    avgLatency?: boolean
    minLatency?: boolean
    maxLatency?: boolean
    date?: boolean
    period?: boolean
    userId?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["providerUsageStats"]>

  export type ProviderUsageStatsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    provider?: boolean
    model?: boolean
    requestCount?: boolean
    successCount?: boolean
    errorCount?: boolean
    totalTokens?: boolean
    promptTokens?: boolean
    completionTokens?: boolean
    totalCost?: boolean
    avgLatency?: boolean
    minLatency?: boolean
    maxLatency?: boolean
    date?: boolean
    period?: boolean
    userId?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["providerUsageStats"]>

  export type ProviderUsageStatsSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    provider?: boolean
    model?: boolean
    requestCount?: boolean
    successCount?: boolean
    errorCount?: boolean
    totalTokens?: boolean
    promptTokens?: boolean
    completionTokens?: boolean
    totalCost?: boolean
    avgLatency?: boolean
    minLatency?: boolean
    maxLatency?: boolean
    date?: boolean
    period?: boolean
    userId?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["providerUsageStats"]>

  export type ProviderUsageStatsSelectScalar = {
    id?: boolean
    provider?: boolean
    model?: boolean
    requestCount?: boolean
    successCount?: boolean
    errorCount?: boolean
    totalTokens?: boolean
    promptTokens?: boolean
    completionTokens?: boolean
    totalCost?: boolean
    avgLatency?: boolean
    minLatency?: boolean
    maxLatency?: boolean
    date?: boolean
    period?: boolean
    userId?: boolean
  }

  export type ProviderUsageStatsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "provider" | "model" | "requestCount" | "successCount" | "errorCount" | "totalTokens" | "promptTokens" | "completionTokens" | "totalCost" | "avgLatency" | "minLatency" | "maxLatency" | "date" | "period" | "userId", ExtArgs["result"]["providerUsageStats"]>
  export type ProviderUsageStatsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type ProviderUsageStatsIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type ProviderUsageStatsIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $ProviderUsageStatsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProviderUsageStats"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      provider: string
      model: string
      requestCount: number
      successCount: number
      errorCount: number
      totalTokens: number
      promptTokens: number
      completionTokens: number
      totalCost: Prisma.Decimal
      avgLatency: number
      minLatency: number
      maxLatency: number
      date: Date
      period: string
      userId: string
    }, ExtArgs["result"]["providerUsageStats"]>
    composites: {}
  }

  type ProviderUsageStatsGetPayload<S extends boolean | null | undefined | ProviderUsageStatsDefaultArgs> = $Result.GetResult<Prisma.$ProviderUsageStatsPayload, S>

  type ProviderUsageStatsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProviderUsageStatsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProviderUsageStatsCountAggregateInputType | true
    }

  export interface ProviderUsageStatsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProviderUsageStats'], meta: { name: 'ProviderUsageStats' } }
    /**
     * Find zero or one ProviderUsageStats that matches the filter.
     * @param {ProviderUsageStatsFindUniqueArgs} args - Arguments to find a ProviderUsageStats
     * @example
     * // Get one ProviderUsageStats
     * const providerUsageStats = await prisma.providerUsageStats.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProviderUsageStatsFindUniqueArgs>(args: SelectSubset<T, ProviderUsageStatsFindUniqueArgs<ExtArgs>>): Prisma__ProviderUsageStatsClient<$Result.GetResult<Prisma.$ProviderUsageStatsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ProviderUsageStats that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProviderUsageStatsFindUniqueOrThrowArgs} args - Arguments to find a ProviderUsageStats
     * @example
     * // Get one ProviderUsageStats
     * const providerUsageStats = await prisma.providerUsageStats.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProviderUsageStatsFindUniqueOrThrowArgs>(args: SelectSubset<T, ProviderUsageStatsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProviderUsageStatsClient<$Result.GetResult<Prisma.$ProviderUsageStatsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProviderUsageStats that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProviderUsageStatsFindFirstArgs} args - Arguments to find a ProviderUsageStats
     * @example
     * // Get one ProviderUsageStats
     * const providerUsageStats = await prisma.providerUsageStats.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProviderUsageStatsFindFirstArgs>(args?: SelectSubset<T, ProviderUsageStatsFindFirstArgs<ExtArgs>>): Prisma__ProviderUsageStatsClient<$Result.GetResult<Prisma.$ProviderUsageStatsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProviderUsageStats that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProviderUsageStatsFindFirstOrThrowArgs} args - Arguments to find a ProviderUsageStats
     * @example
     * // Get one ProviderUsageStats
     * const providerUsageStats = await prisma.providerUsageStats.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProviderUsageStatsFindFirstOrThrowArgs>(args?: SelectSubset<T, ProviderUsageStatsFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProviderUsageStatsClient<$Result.GetResult<Prisma.$ProviderUsageStatsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ProviderUsageStats that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProviderUsageStatsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProviderUsageStats
     * const providerUsageStats = await prisma.providerUsageStats.findMany()
     * 
     * // Get first 10 ProviderUsageStats
     * const providerUsageStats = await prisma.providerUsageStats.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const providerUsageStatsWithIdOnly = await prisma.providerUsageStats.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProviderUsageStatsFindManyArgs>(args?: SelectSubset<T, ProviderUsageStatsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProviderUsageStatsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ProviderUsageStats.
     * @param {ProviderUsageStatsCreateArgs} args - Arguments to create a ProviderUsageStats.
     * @example
     * // Create one ProviderUsageStats
     * const ProviderUsageStats = await prisma.providerUsageStats.create({
     *   data: {
     *     // ... data to create a ProviderUsageStats
     *   }
     * })
     * 
     */
    create<T extends ProviderUsageStatsCreateArgs>(args: SelectSubset<T, ProviderUsageStatsCreateArgs<ExtArgs>>): Prisma__ProviderUsageStatsClient<$Result.GetResult<Prisma.$ProviderUsageStatsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ProviderUsageStats.
     * @param {ProviderUsageStatsCreateManyArgs} args - Arguments to create many ProviderUsageStats.
     * @example
     * // Create many ProviderUsageStats
     * const providerUsageStats = await prisma.providerUsageStats.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProviderUsageStatsCreateManyArgs>(args?: SelectSubset<T, ProviderUsageStatsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProviderUsageStats and returns the data saved in the database.
     * @param {ProviderUsageStatsCreateManyAndReturnArgs} args - Arguments to create many ProviderUsageStats.
     * @example
     * // Create many ProviderUsageStats
     * const providerUsageStats = await prisma.providerUsageStats.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProviderUsageStats and only return the `id`
     * const providerUsageStatsWithIdOnly = await prisma.providerUsageStats.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProviderUsageStatsCreateManyAndReturnArgs>(args?: SelectSubset<T, ProviderUsageStatsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProviderUsageStatsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ProviderUsageStats.
     * @param {ProviderUsageStatsDeleteArgs} args - Arguments to delete one ProviderUsageStats.
     * @example
     * // Delete one ProviderUsageStats
     * const ProviderUsageStats = await prisma.providerUsageStats.delete({
     *   where: {
     *     // ... filter to delete one ProviderUsageStats
     *   }
     * })
     * 
     */
    delete<T extends ProviderUsageStatsDeleteArgs>(args: SelectSubset<T, ProviderUsageStatsDeleteArgs<ExtArgs>>): Prisma__ProviderUsageStatsClient<$Result.GetResult<Prisma.$ProviderUsageStatsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ProviderUsageStats.
     * @param {ProviderUsageStatsUpdateArgs} args - Arguments to update one ProviderUsageStats.
     * @example
     * // Update one ProviderUsageStats
     * const providerUsageStats = await prisma.providerUsageStats.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProviderUsageStatsUpdateArgs>(args: SelectSubset<T, ProviderUsageStatsUpdateArgs<ExtArgs>>): Prisma__ProviderUsageStatsClient<$Result.GetResult<Prisma.$ProviderUsageStatsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ProviderUsageStats.
     * @param {ProviderUsageStatsDeleteManyArgs} args - Arguments to filter ProviderUsageStats to delete.
     * @example
     * // Delete a few ProviderUsageStats
     * const { count } = await prisma.providerUsageStats.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProviderUsageStatsDeleteManyArgs>(args?: SelectSubset<T, ProviderUsageStatsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProviderUsageStats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProviderUsageStatsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProviderUsageStats
     * const providerUsageStats = await prisma.providerUsageStats.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProviderUsageStatsUpdateManyArgs>(args: SelectSubset<T, ProviderUsageStatsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProviderUsageStats and returns the data updated in the database.
     * @param {ProviderUsageStatsUpdateManyAndReturnArgs} args - Arguments to update many ProviderUsageStats.
     * @example
     * // Update many ProviderUsageStats
     * const providerUsageStats = await prisma.providerUsageStats.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ProviderUsageStats and only return the `id`
     * const providerUsageStatsWithIdOnly = await prisma.providerUsageStats.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProviderUsageStatsUpdateManyAndReturnArgs>(args: SelectSubset<T, ProviderUsageStatsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProviderUsageStatsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ProviderUsageStats.
     * @param {ProviderUsageStatsUpsertArgs} args - Arguments to update or create a ProviderUsageStats.
     * @example
     * // Update or create a ProviderUsageStats
     * const providerUsageStats = await prisma.providerUsageStats.upsert({
     *   create: {
     *     // ... data to create a ProviderUsageStats
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProviderUsageStats we want to update
     *   }
     * })
     */
    upsert<T extends ProviderUsageStatsUpsertArgs>(args: SelectSubset<T, ProviderUsageStatsUpsertArgs<ExtArgs>>): Prisma__ProviderUsageStatsClient<$Result.GetResult<Prisma.$ProviderUsageStatsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ProviderUsageStats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProviderUsageStatsCountArgs} args - Arguments to filter ProviderUsageStats to count.
     * @example
     * // Count the number of ProviderUsageStats
     * const count = await prisma.providerUsageStats.count({
     *   where: {
     *     // ... the filter for the ProviderUsageStats we want to count
     *   }
     * })
    **/
    count<T extends ProviderUsageStatsCountArgs>(
      args?: Subset<T, ProviderUsageStatsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProviderUsageStatsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProviderUsageStats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProviderUsageStatsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProviderUsageStatsAggregateArgs>(args: Subset<T, ProviderUsageStatsAggregateArgs>): Prisma.PrismaPromise<GetProviderUsageStatsAggregateType<T>>

    /**
     * Group by ProviderUsageStats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProviderUsageStatsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProviderUsageStatsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProviderUsageStatsGroupByArgs['orderBy'] }
        : { orderBy?: ProviderUsageStatsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProviderUsageStatsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProviderUsageStatsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProviderUsageStats model
   */
  readonly fields: ProviderUsageStatsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProviderUsageStats.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProviderUsageStatsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ProviderUsageStats model
   */
  interface ProviderUsageStatsFieldRefs {
    readonly id: FieldRef<"ProviderUsageStats", 'String'>
    readonly provider: FieldRef<"ProviderUsageStats", 'String'>
    readonly model: FieldRef<"ProviderUsageStats", 'String'>
    readonly requestCount: FieldRef<"ProviderUsageStats", 'Int'>
    readonly successCount: FieldRef<"ProviderUsageStats", 'Int'>
    readonly errorCount: FieldRef<"ProviderUsageStats", 'Int'>
    readonly totalTokens: FieldRef<"ProviderUsageStats", 'Int'>
    readonly promptTokens: FieldRef<"ProviderUsageStats", 'Int'>
    readonly completionTokens: FieldRef<"ProviderUsageStats", 'Int'>
    readonly totalCost: FieldRef<"ProviderUsageStats", 'Decimal'>
    readonly avgLatency: FieldRef<"ProviderUsageStats", 'Float'>
    readonly minLatency: FieldRef<"ProviderUsageStats", 'Float'>
    readonly maxLatency: FieldRef<"ProviderUsageStats", 'Float'>
    readonly date: FieldRef<"ProviderUsageStats", 'DateTime'>
    readonly period: FieldRef<"ProviderUsageStats", 'String'>
    readonly userId: FieldRef<"ProviderUsageStats", 'String'>
  }
    

  // Custom InputTypes
  /**
   * ProviderUsageStats findUnique
   */
  export type ProviderUsageStatsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProviderUsageStats
     */
    select?: ProviderUsageStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProviderUsageStats
     */
    omit?: ProviderUsageStatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProviderUsageStatsInclude<ExtArgs> | null
    /**
     * Filter, which ProviderUsageStats to fetch.
     */
    where: ProviderUsageStatsWhereUniqueInput
  }

  /**
   * ProviderUsageStats findUniqueOrThrow
   */
  export type ProviderUsageStatsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProviderUsageStats
     */
    select?: ProviderUsageStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProviderUsageStats
     */
    omit?: ProviderUsageStatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProviderUsageStatsInclude<ExtArgs> | null
    /**
     * Filter, which ProviderUsageStats to fetch.
     */
    where: ProviderUsageStatsWhereUniqueInput
  }

  /**
   * ProviderUsageStats findFirst
   */
  export type ProviderUsageStatsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProviderUsageStats
     */
    select?: ProviderUsageStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProviderUsageStats
     */
    omit?: ProviderUsageStatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProviderUsageStatsInclude<ExtArgs> | null
    /**
     * Filter, which ProviderUsageStats to fetch.
     */
    where?: ProviderUsageStatsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProviderUsageStats to fetch.
     */
    orderBy?: ProviderUsageStatsOrderByWithRelationInput | ProviderUsageStatsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProviderUsageStats.
     */
    cursor?: ProviderUsageStatsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProviderUsageStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProviderUsageStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProviderUsageStats.
     */
    distinct?: ProviderUsageStatsScalarFieldEnum | ProviderUsageStatsScalarFieldEnum[]
  }

  /**
   * ProviderUsageStats findFirstOrThrow
   */
  export type ProviderUsageStatsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProviderUsageStats
     */
    select?: ProviderUsageStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProviderUsageStats
     */
    omit?: ProviderUsageStatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProviderUsageStatsInclude<ExtArgs> | null
    /**
     * Filter, which ProviderUsageStats to fetch.
     */
    where?: ProviderUsageStatsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProviderUsageStats to fetch.
     */
    orderBy?: ProviderUsageStatsOrderByWithRelationInput | ProviderUsageStatsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProviderUsageStats.
     */
    cursor?: ProviderUsageStatsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProviderUsageStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProviderUsageStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProviderUsageStats.
     */
    distinct?: ProviderUsageStatsScalarFieldEnum | ProviderUsageStatsScalarFieldEnum[]
  }

  /**
   * ProviderUsageStats findMany
   */
  export type ProviderUsageStatsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProviderUsageStats
     */
    select?: ProviderUsageStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProviderUsageStats
     */
    omit?: ProviderUsageStatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProviderUsageStatsInclude<ExtArgs> | null
    /**
     * Filter, which ProviderUsageStats to fetch.
     */
    where?: ProviderUsageStatsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProviderUsageStats to fetch.
     */
    orderBy?: ProviderUsageStatsOrderByWithRelationInput | ProviderUsageStatsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProviderUsageStats.
     */
    cursor?: ProviderUsageStatsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProviderUsageStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProviderUsageStats.
     */
    skip?: number
    distinct?: ProviderUsageStatsScalarFieldEnum | ProviderUsageStatsScalarFieldEnum[]
  }

  /**
   * ProviderUsageStats create
   */
  export type ProviderUsageStatsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProviderUsageStats
     */
    select?: ProviderUsageStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProviderUsageStats
     */
    omit?: ProviderUsageStatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProviderUsageStatsInclude<ExtArgs> | null
    /**
     * The data needed to create a ProviderUsageStats.
     */
    data: XOR<ProviderUsageStatsCreateInput, ProviderUsageStatsUncheckedCreateInput>
  }

  /**
   * ProviderUsageStats createMany
   */
  export type ProviderUsageStatsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProviderUsageStats.
     */
    data: ProviderUsageStatsCreateManyInput | ProviderUsageStatsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProviderUsageStats createManyAndReturn
   */
  export type ProviderUsageStatsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProviderUsageStats
     */
    select?: ProviderUsageStatsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProviderUsageStats
     */
    omit?: ProviderUsageStatsOmit<ExtArgs> | null
    /**
     * The data used to create many ProviderUsageStats.
     */
    data: ProviderUsageStatsCreateManyInput | ProviderUsageStatsCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProviderUsageStatsIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProviderUsageStats update
   */
  export type ProviderUsageStatsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProviderUsageStats
     */
    select?: ProviderUsageStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProviderUsageStats
     */
    omit?: ProviderUsageStatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProviderUsageStatsInclude<ExtArgs> | null
    /**
     * The data needed to update a ProviderUsageStats.
     */
    data: XOR<ProviderUsageStatsUpdateInput, ProviderUsageStatsUncheckedUpdateInput>
    /**
     * Choose, which ProviderUsageStats to update.
     */
    where: ProviderUsageStatsWhereUniqueInput
  }

  /**
   * ProviderUsageStats updateMany
   */
  export type ProviderUsageStatsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProviderUsageStats.
     */
    data: XOR<ProviderUsageStatsUpdateManyMutationInput, ProviderUsageStatsUncheckedUpdateManyInput>
    /**
     * Filter which ProviderUsageStats to update
     */
    where?: ProviderUsageStatsWhereInput
    /**
     * Limit how many ProviderUsageStats to update.
     */
    limit?: number
  }

  /**
   * ProviderUsageStats updateManyAndReturn
   */
  export type ProviderUsageStatsUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProviderUsageStats
     */
    select?: ProviderUsageStatsSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProviderUsageStats
     */
    omit?: ProviderUsageStatsOmit<ExtArgs> | null
    /**
     * The data used to update ProviderUsageStats.
     */
    data: XOR<ProviderUsageStatsUpdateManyMutationInput, ProviderUsageStatsUncheckedUpdateManyInput>
    /**
     * Filter which ProviderUsageStats to update
     */
    where?: ProviderUsageStatsWhereInput
    /**
     * Limit how many ProviderUsageStats to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProviderUsageStatsIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProviderUsageStats upsert
   */
  export type ProviderUsageStatsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProviderUsageStats
     */
    select?: ProviderUsageStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProviderUsageStats
     */
    omit?: ProviderUsageStatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProviderUsageStatsInclude<ExtArgs> | null
    /**
     * The filter to search for the ProviderUsageStats to update in case it exists.
     */
    where: ProviderUsageStatsWhereUniqueInput
    /**
     * In case the ProviderUsageStats found by the `where` argument doesn't exist, create a new ProviderUsageStats with this data.
     */
    create: XOR<ProviderUsageStatsCreateInput, ProviderUsageStatsUncheckedCreateInput>
    /**
     * In case the ProviderUsageStats was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProviderUsageStatsUpdateInput, ProviderUsageStatsUncheckedUpdateInput>
  }

  /**
   * ProviderUsageStats delete
   */
  export type ProviderUsageStatsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProviderUsageStats
     */
    select?: ProviderUsageStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProviderUsageStats
     */
    omit?: ProviderUsageStatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProviderUsageStatsInclude<ExtArgs> | null
    /**
     * Filter which ProviderUsageStats to delete.
     */
    where: ProviderUsageStatsWhereUniqueInput
  }

  /**
   * ProviderUsageStats deleteMany
   */
  export type ProviderUsageStatsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProviderUsageStats to delete
     */
    where?: ProviderUsageStatsWhereInput
    /**
     * Limit how many ProviderUsageStats to delete.
     */
    limit?: number
  }

  /**
   * ProviderUsageStats without action
   */
  export type ProviderUsageStatsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProviderUsageStats
     */
    select?: ProviderUsageStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProviderUsageStats
     */
    omit?: ProviderUsageStatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProviderUsageStatsInclude<ExtArgs> | null
  }


  /**
   * Model SystemMetrics
   */

  export type AggregateSystemMetrics = {
    _count: SystemMetricsCountAggregateOutputType | null
    _avg: SystemMetricsAvgAggregateOutputType | null
    _sum: SystemMetricsSumAggregateOutputType | null
    _min: SystemMetricsMinAggregateOutputType | null
    _max: SystemMetricsMaxAggregateOutputType | null
  }

  export type SystemMetricsAvgAggregateOutputType = {
    value: number | null
  }

  export type SystemMetricsSumAggregateOutputType = {
    value: number | null
  }

  export type SystemMetricsMinAggregateOutputType = {
    id: string | null
    metricType: string | null
    name: string | null
    value: number | null
    unit: string | null
    category: string | null
    source: string | null
    timestamp: Date | null
  }

  export type SystemMetricsMaxAggregateOutputType = {
    id: string | null
    metricType: string | null
    name: string | null
    value: number | null
    unit: string | null
    category: string | null
    source: string | null
    timestamp: Date | null
  }

  export type SystemMetricsCountAggregateOutputType = {
    id: number
    metricType: number
    name: number
    value: number
    unit: number
    category: number
    source: number
    metadata: number
    timestamp: number
    _all: number
  }


  export type SystemMetricsAvgAggregateInputType = {
    value?: true
  }

  export type SystemMetricsSumAggregateInputType = {
    value?: true
  }

  export type SystemMetricsMinAggregateInputType = {
    id?: true
    metricType?: true
    name?: true
    value?: true
    unit?: true
    category?: true
    source?: true
    timestamp?: true
  }

  export type SystemMetricsMaxAggregateInputType = {
    id?: true
    metricType?: true
    name?: true
    value?: true
    unit?: true
    category?: true
    source?: true
    timestamp?: true
  }

  export type SystemMetricsCountAggregateInputType = {
    id?: true
    metricType?: true
    name?: true
    value?: true
    unit?: true
    category?: true
    source?: true
    metadata?: true
    timestamp?: true
    _all?: true
  }

  export type SystemMetricsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SystemMetrics to aggregate.
     */
    where?: SystemMetricsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SystemMetrics to fetch.
     */
    orderBy?: SystemMetricsOrderByWithRelationInput | SystemMetricsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SystemMetricsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SystemMetrics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SystemMetrics.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SystemMetrics
    **/
    _count?: true | SystemMetricsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SystemMetricsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SystemMetricsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SystemMetricsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SystemMetricsMaxAggregateInputType
  }

  export type GetSystemMetricsAggregateType<T extends SystemMetricsAggregateArgs> = {
        [P in keyof T & keyof AggregateSystemMetrics]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSystemMetrics[P]>
      : GetScalarType<T[P], AggregateSystemMetrics[P]>
  }




  export type SystemMetricsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SystemMetricsWhereInput
    orderBy?: SystemMetricsOrderByWithAggregationInput | SystemMetricsOrderByWithAggregationInput[]
    by: SystemMetricsScalarFieldEnum[] | SystemMetricsScalarFieldEnum
    having?: SystemMetricsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SystemMetricsCountAggregateInputType | true
    _avg?: SystemMetricsAvgAggregateInputType
    _sum?: SystemMetricsSumAggregateInputType
    _min?: SystemMetricsMinAggregateInputType
    _max?: SystemMetricsMaxAggregateInputType
  }

  export type SystemMetricsGroupByOutputType = {
    id: string
    metricType: string
    name: string
    value: number
    unit: string | null
    category: string | null
    source: string | null
    metadata: JsonValue | null
    timestamp: Date
    _count: SystemMetricsCountAggregateOutputType | null
    _avg: SystemMetricsAvgAggregateOutputType | null
    _sum: SystemMetricsSumAggregateOutputType | null
    _min: SystemMetricsMinAggregateOutputType | null
    _max: SystemMetricsMaxAggregateOutputType | null
  }

  type GetSystemMetricsGroupByPayload<T extends SystemMetricsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SystemMetricsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SystemMetricsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SystemMetricsGroupByOutputType[P]>
            : GetScalarType<T[P], SystemMetricsGroupByOutputType[P]>
        }
      >
    >


  export type SystemMetricsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    metricType?: boolean
    name?: boolean
    value?: boolean
    unit?: boolean
    category?: boolean
    source?: boolean
    metadata?: boolean
    timestamp?: boolean
  }, ExtArgs["result"]["systemMetrics"]>

  export type SystemMetricsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    metricType?: boolean
    name?: boolean
    value?: boolean
    unit?: boolean
    category?: boolean
    source?: boolean
    metadata?: boolean
    timestamp?: boolean
  }, ExtArgs["result"]["systemMetrics"]>

  export type SystemMetricsSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    metricType?: boolean
    name?: boolean
    value?: boolean
    unit?: boolean
    category?: boolean
    source?: boolean
    metadata?: boolean
    timestamp?: boolean
  }, ExtArgs["result"]["systemMetrics"]>

  export type SystemMetricsSelectScalar = {
    id?: boolean
    metricType?: boolean
    name?: boolean
    value?: boolean
    unit?: boolean
    category?: boolean
    source?: boolean
    metadata?: boolean
    timestamp?: boolean
  }

  export type SystemMetricsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "metricType" | "name" | "value" | "unit" | "category" | "source" | "metadata" | "timestamp", ExtArgs["result"]["systemMetrics"]>

  export type $SystemMetricsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SystemMetrics"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      metricType: string
      name: string
      value: number
      unit: string | null
      category: string | null
      source: string | null
      metadata: Prisma.JsonValue | null
      timestamp: Date
    }, ExtArgs["result"]["systemMetrics"]>
    composites: {}
  }

  type SystemMetricsGetPayload<S extends boolean | null | undefined | SystemMetricsDefaultArgs> = $Result.GetResult<Prisma.$SystemMetricsPayload, S>

  type SystemMetricsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SystemMetricsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SystemMetricsCountAggregateInputType | true
    }

  export interface SystemMetricsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SystemMetrics'], meta: { name: 'SystemMetrics' } }
    /**
     * Find zero or one SystemMetrics that matches the filter.
     * @param {SystemMetricsFindUniqueArgs} args - Arguments to find a SystemMetrics
     * @example
     * // Get one SystemMetrics
     * const systemMetrics = await prisma.systemMetrics.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SystemMetricsFindUniqueArgs>(args: SelectSubset<T, SystemMetricsFindUniqueArgs<ExtArgs>>): Prisma__SystemMetricsClient<$Result.GetResult<Prisma.$SystemMetricsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SystemMetrics that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SystemMetricsFindUniqueOrThrowArgs} args - Arguments to find a SystemMetrics
     * @example
     * // Get one SystemMetrics
     * const systemMetrics = await prisma.systemMetrics.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SystemMetricsFindUniqueOrThrowArgs>(args: SelectSubset<T, SystemMetricsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SystemMetricsClient<$Result.GetResult<Prisma.$SystemMetricsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SystemMetrics that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemMetricsFindFirstArgs} args - Arguments to find a SystemMetrics
     * @example
     * // Get one SystemMetrics
     * const systemMetrics = await prisma.systemMetrics.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SystemMetricsFindFirstArgs>(args?: SelectSubset<T, SystemMetricsFindFirstArgs<ExtArgs>>): Prisma__SystemMetricsClient<$Result.GetResult<Prisma.$SystemMetricsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SystemMetrics that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemMetricsFindFirstOrThrowArgs} args - Arguments to find a SystemMetrics
     * @example
     * // Get one SystemMetrics
     * const systemMetrics = await prisma.systemMetrics.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SystemMetricsFindFirstOrThrowArgs>(args?: SelectSubset<T, SystemMetricsFindFirstOrThrowArgs<ExtArgs>>): Prisma__SystemMetricsClient<$Result.GetResult<Prisma.$SystemMetricsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SystemMetrics that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemMetricsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SystemMetrics
     * const systemMetrics = await prisma.systemMetrics.findMany()
     * 
     * // Get first 10 SystemMetrics
     * const systemMetrics = await prisma.systemMetrics.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const systemMetricsWithIdOnly = await prisma.systemMetrics.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SystemMetricsFindManyArgs>(args?: SelectSubset<T, SystemMetricsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SystemMetricsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SystemMetrics.
     * @param {SystemMetricsCreateArgs} args - Arguments to create a SystemMetrics.
     * @example
     * // Create one SystemMetrics
     * const SystemMetrics = await prisma.systemMetrics.create({
     *   data: {
     *     // ... data to create a SystemMetrics
     *   }
     * })
     * 
     */
    create<T extends SystemMetricsCreateArgs>(args: SelectSubset<T, SystemMetricsCreateArgs<ExtArgs>>): Prisma__SystemMetricsClient<$Result.GetResult<Prisma.$SystemMetricsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SystemMetrics.
     * @param {SystemMetricsCreateManyArgs} args - Arguments to create many SystemMetrics.
     * @example
     * // Create many SystemMetrics
     * const systemMetrics = await prisma.systemMetrics.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SystemMetricsCreateManyArgs>(args?: SelectSubset<T, SystemMetricsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SystemMetrics and returns the data saved in the database.
     * @param {SystemMetricsCreateManyAndReturnArgs} args - Arguments to create many SystemMetrics.
     * @example
     * // Create many SystemMetrics
     * const systemMetrics = await prisma.systemMetrics.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SystemMetrics and only return the `id`
     * const systemMetricsWithIdOnly = await prisma.systemMetrics.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SystemMetricsCreateManyAndReturnArgs>(args?: SelectSubset<T, SystemMetricsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SystemMetricsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SystemMetrics.
     * @param {SystemMetricsDeleteArgs} args - Arguments to delete one SystemMetrics.
     * @example
     * // Delete one SystemMetrics
     * const SystemMetrics = await prisma.systemMetrics.delete({
     *   where: {
     *     // ... filter to delete one SystemMetrics
     *   }
     * })
     * 
     */
    delete<T extends SystemMetricsDeleteArgs>(args: SelectSubset<T, SystemMetricsDeleteArgs<ExtArgs>>): Prisma__SystemMetricsClient<$Result.GetResult<Prisma.$SystemMetricsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SystemMetrics.
     * @param {SystemMetricsUpdateArgs} args - Arguments to update one SystemMetrics.
     * @example
     * // Update one SystemMetrics
     * const systemMetrics = await prisma.systemMetrics.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SystemMetricsUpdateArgs>(args: SelectSubset<T, SystemMetricsUpdateArgs<ExtArgs>>): Prisma__SystemMetricsClient<$Result.GetResult<Prisma.$SystemMetricsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SystemMetrics.
     * @param {SystemMetricsDeleteManyArgs} args - Arguments to filter SystemMetrics to delete.
     * @example
     * // Delete a few SystemMetrics
     * const { count } = await prisma.systemMetrics.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SystemMetricsDeleteManyArgs>(args?: SelectSubset<T, SystemMetricsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SystemMetrics.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemMetricsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SystemMetrics
     * const systemMetrics = await prisma.systemMetrics.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SystemMetricsUpdateManyArgs>(args: SelectSubset<T, SystemMetricsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SystemMetrics and returns the data updated in the database.
     * @param {SystemMetricsUpdateManyAndReturnArgs} args - Arguments to update many SystemMetrics.
     * @example
     * // Update many SystemMetrics
     * const systemMetrics = await prisma.systemMetrics.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SystemMetrics and only return the `id`
     * const systemMetricsWithIdOnly = await prisma.systemMetrics.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SystemMetricsUpdateManyAndReturnArgs>(args: SelectSubset<T, SystemMetricsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SystemMetricsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SystemMetrics.
     * @param {SystemMetricsUpsertArgs} args - Arguments to update or create a SystemMetrics.
     * @example
     * // Update or create a SystemMetrics
     * const systemMetrics = await prisma.systemMetrics.upsert({
     *   create: {
     *     // ... data to create a SystemMetrics
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SystemMetrics we want to update
     *   }
     * })
     */
    upsert<T extends SystemMetricsUpsertArgs>(args: SelectSubset<T, SystemMetricsUpsertArgs<ExtArgs>>): Prisma__SystemMetricsClient<$Result.GetResult<Prisma.$SystemMetricsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SystemMetrics.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemMetricsCountArgs} args - Arguments to filter SystemMetrics to count.
     * @example
     * // Count the number of SystemMetrics
     * const count = await prisma.systemMetrics.count({
     *   where: {
     *     // ... the filter for the SystemMetrics we want to count
     *   }
     * })
    **/
    count<T extends SystemMetricsCountArgs>(
      args?: Subset<T, SystemMetricsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SystemMetricsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SystemMetrics.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemMetricsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SystemMetricsAggregateArgs>(args: Subset<T, SystemMetricsAggregateArgs>): Prisma.PrismaPromise<GetSystemMetricsAggregateType<T>>

    /**
     * Group by SystemMetrics.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemMetricsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SystemMetricsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SystemMetricsGroupByArgs['orderBy'] }
        : { orderBy?: SystemMetricsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SystemMetricsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSystemMetricsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SystemMetrics model
   */
  readonly fields: SystemMetricsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SystemMetrics.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SystemMetricsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SystemMetrics model
   */
  interface SystemMetricsFieldRefs {
    readonly id: FieldRef<"SystemMetrics", 'String'>
    readonly metricType: FieldRef<"SystemMetrics", 'String'>
    readonly name: FieldRef<"SystemMetrics", 'String'>
    readonly value: FieldRef<"SystemMetrics", 'Float'>
    readonly unit: FieldRef<"SystemMetrics", 'String'>
    readonly category: FieldRef<"SystemMetrics", 'String'>
    readonly source: FieldRef<"SystemMetrics", 'String'>
    readonly metadata: FieldRef<"SystemMetrics", 'Json'>
    readonly timestamp: FieldRef<"SystemMetrics", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SystemMetrics findUnique
   */
  export type SystemMetricsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemMetrics
     */
    select?: SystemMetricsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemMetrics
     */
    omit?: SystemMetricsOmit<ExtArgs> | null
    /**
     * Filter, which SystemMetrics to fetch.
     */
    where: SystemMetricsWhereUniqueInput
  }

  /**
   * SystemMetrics findUniqueOrThrow
   */
  export type SystemMetricsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemMetrics
     */
    select?: SystemMetricsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemMetrics
     */
    omit?: SystemMetricsOmit<ExtArgs> | null
    /**
     * Filter, which SystemMetrics to fetch.
     */
    where: SystemMetricsWhereUniqueInput
  }

  /**
   * SystemMetrics findFirst
   */
  export type SystemMetricsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemMetrics
     */
    select?: SystemMetricsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemMetrics
     */
    omit?: SystemMetricsOmit<ExtArgs> | null
    /**
     * Filter, which SystemMetrics to fetch.
     */
    where?: SystemMetricsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SystemMetrics to fetch.
     */
    orderBy?: SystemMetricsOrderByWithRelationInput | SystemMetricsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SystemMetrics.
     */
    cursor?: SystemMetricsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SystemMetrics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SystemMetrics.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SystemMetrics.
     */
    distinct?: SystemMetricsScalarFieldEnum | SystemMetricsScalarFieldEnum[]
  }

  /**
   * SystemMetrics findFirstOrThrow
   */
  export type SystemMetricsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemMetrics
     */
    select?: SystemMetricsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemMetrics
     */
    omit?: SystemMetricsOmit<ExtArgs> | null
    /**
     * Filter, which SystemMetrics to fetch.
     */
    where?: SystemMetricsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SystemMetrics to fetch.
     */
    orderBy?: SystemMetricsOrderByWithRelationInput | SystemMetricsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SystemMetrics.
     */
    cursor?: SystemMetricsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SystemMetrics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SystemMetrics.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SystemMetrics.
     */
    distinct?: SystemMetricsScalarFieldEnum | SystemMetricsScalarFieldEnum[]
  }

  /**
   * SystemMetrics findMany
   */
  export type SystemMetricsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemMetrics
     */
    select?: SystemMetricsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemMetrics
     */
    omit?: SystemMetricsOmit<ExtArgs> | null
    /**
     * Filter, which SystemMetrics to fetch.
     */
    where?: SystemMetricsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SystemMetrics to fetch.
     */
    orderBy?: SystemMetricsOrderByWithRelationInput | SystemMetricsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SystemMetrics.
     */
    cursor?: SystemMetricsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SystemMetrics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SystemMetrics.
     */
    skip?: number
    distinct?: SystemMetricsScalarFieldEnum | SystemMetricsScalarFieldEnum[]
  }

  /**
   * SystemMetrics create
   */
  export type SystemMetricsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemMetrics
     */
    select?: SystemMetricsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemMetrics
     */
    omit?: SystemMetricsOmit<ExtArgs> | null
    /**
     * The data needed to create a SystemMetrics.
     */
    data: XOR<SystemMetricsCreateInput, SystemMetricsUncheckedCreateInput>
  }

  /**
   * SystemMetrics createMany
   */
  export type SystemMetricsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SystemMetrics.
     */
    data: SystemMetricsCreateManyInput | SystemMetricsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SystemMetrics createManyAndReturn
   */
  export type SystemMetricsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemMetrics
     */
    select?: SystemMetricsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SystemMetrics
     */
    omit?: SystemMetricsOmit<ExtArgs> | null
    /**
     * The data used to create many SystemMetrics.
     */
    data: SystemMetricsCreateManyInput | SystemMetricsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SystemMetrics update
   */
  export type SystemMetricsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemMetrics
     */
    select?: SystemMetricsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemMetrics
     */
    omit?: SystemMetricsOmit<ExtArgs> | null
    /**
     * The data needed to update a SystemMetrics.
     */
    data: XOR<SystemMetricsUpdateInput, SystemMetricsUncheckedUpdateInput>
    /**
     * Choose, which SystemMetrics to update.
     */
    where: SystemMetricsWhereUniqueInput
  }

  /**
   * SystemMetrics updateMany
   */
  export type SystemMetricsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SystemMetrics.
     */
    data: XOR<SystemMetricsUpdateManyMutationInput, SystemMetricsUncheckedUpdateManyInput>
    /**
     * Filter which SystemMetrics to update
     */
    where?: SystemMetricsWhereInput
    /**
     * Limit how many SystemMetrics to update.
     */
    limit?: number
  }

  /**
   * SystemMetrics updateManyAndReturn
   */
  export type SystemMetricsUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemMetrics
     */
    select?: SystemMetricsSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SystemMetrics
     */
    omit?: SystemMetricsOmit<ExtArgs> | null
    /**
     * The data used to update SystemMetrics.
     */
    data: XOR<SystemMetricsUpdateManyMutationInput, SystemMetricsUncheckedUpdateManyInput>
    /**
     * Filter which SystemMetrics to update
     */
    where?: SystemMetricsWhereInput
    /**
     * Limit how many SystemMetrics to update.
     */
    limit?: number
  }

  /**
   * SystemMetrics upsert
   */
  export type SystemMetricsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemMetrics
     */
    select?: SystemMetricsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemMetrics
     */
    omit?: SystemMetricsOmit<ExtArgs> | null
    /**
     * The filter to search for the SystemMetrics to update in case it exists.
     */
    where: SystemMetricsWhereUniqueInput
    /**
     * In case the SystemMetrics found by the `where` argument doesn't exist, create a new SystemMetrics with this data.
     */
    create: XOR<SystemMetricsCreateInput, SystemMetricsUncheckedCreateInput>
    /**
     * In case the SystemMetrics was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SystemMetricsUpdateInput, SystemMetricsUncheckedUpdateInput>
  }

  /**
   * SystemMetrics delete
   */
  export type SystemMetricsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemMetrics
     */
    select?: SystemMetricsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemMetrics
     */
    omit?: SystemMetricsOmit<ExtArgs> | null
    /**
     * Filter which SystemMetrics to delete.
     */
    where: SystemMetricsWhereUniqueInput
  }

  /**
   * SystemMetrics deleteMany
   */
  export type SystemMetricsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SystemMetrics to delete
     */
    where?: SystemMetricsWhereInput
    /**
     * Limit how many SystemMetrics to delete.
     */
    limit?: number
  }

  /**
   * SystemMetrics without action
   */
  export type SystemMetricsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemMetrics
     */
    select?: SystemMetricsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemMetrics
     */
    omit?: SystemMetricsOmit<ExtArgs> | null
  }


  /**
   * Model ErrorLog
   */

  export type AggregateErrorLog = {
    _count: ErrorLogCountAggregateOutputType | null
    _min: ErrorLogMinAggregateOutputType | null
    _max: ErrorLogMaxAggregateOutputType | null
  }

  export type ErrorLogMinAggregateOutputType = {
    id: string | null
    errorType: string | null
    errorCode: string | null
    message: string | null
    stack: string | null
    source: string | null
    userId: string | null
    sessionId: string | null
    taskId: string | null
    requestId: string | null
    userAgent: string | null
    ipAddress: string | null
    timestamp: Date | null
  }

  export type ErrorLogMaxAggregateOutputType = {
    id: string | null
    errorType: string | null
    errorCode: string | null
    message: string | null
    stack: string | null
    source: string | null
    userId: string | null
    sessionId: string | null
    taskId: string | null
    requestId: string | null
    userAgent: string | null
    ipAddress: string | null
    timestamp: Date | null
  }

  export type ErrorLogCountAggregateOutputType = {
    id: number
    errorType: number
    errorCode: number
    message: number
    stack: number
    source: number
    userId: number
    sessionId: number
    taskId: number
    requestId: number
    userAgent: number
    ipAddress: number
    metadata: number
    timestamp: number
    _all: number
  }


  export type ErrorLogMinAggregateInputType = {
    id?: true
    errorType?: true
    errorCode?: true
    message?: true
    stack?: true
    source?: true
    userId?: true
    sessionId?: true
    taskId?: true
    requestId?: true
    userAgent?: true
    ipAddress?: true
    timestamp?: true
  }

  export type ErrorLogMaxAggregateInputType = {
    id?: true
    errorType?: true
    errorCode?: true
    message?: true
    stack?: true
    source?: true
    userId?: true
    sessionId?: true
    taskId?: true
    requestId?: true
    userAgent?: true
    ipAddress?: true
    timestamp?: true
  }

  export type ErrorLogCountAggregateInputType = {
    id?: true
    errorType?: true
    errorCode?: true
    message?: true
    stack?: true
    source?: true
    userId?: true
    sessionId?: true
    taskId?: true
    requestId?: true
    userAgent?: true
    ipAddress?: true
    metadata?: true
    timestamp?: true
    _all?: true
  }

  export type ErrorLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ErrorLog to aggregate.
     */
    where?: ErrorLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ErrorLogs to fetch.
     */
    orderBy?: ErrorLogOrderByWithRelationInput | ErrorLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ErrorLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ErrorLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ErrorLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ErrorLogs
    **/
    _count?: true | ErrorLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ErrorLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ErrorLogMaxAggregateInputType
  }

  export type GetErrorLogAggregateType<T extends ErrorLogAggregateArgs> = {
        [P in keyof T & keyof AggregateErrorLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateErrorLog[P]>
      : GetScalarType<T[P], AggregateErrorLog[P]>
  }




  export type ErrorLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ErrorLogWhereInput
    orderBy?: ErrorLogOrderByWithAggregationInput | ErrorLogOrderByWithAggregationInput[]
    by: ErrorLogScalarFieldEnum[] | ErrorLogScalarFieldEnum
    having?: ErrorLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ErrorLogCountAggregateInputType | true
    _min?: ErrorLogMinAggregateInputType
    _max?: ErrorLogMaxAggregateInputType
  }

  export type ErrorLogGroupByOutputType = {
    id: string
    errorType: string
    errorCode: string | null
    message: string
    stack: string | null
    source: string | null
    userId: string | null
    sessionId: string | null
    taskId: string | null
    requestId: string | null
    userAgent: string | null
    ipAddress: string | null
    metadata: JsonValue | null
    timestamp: Date
    _count: ErrorLogCountAggregateOutputType | null
    _min: ErrorLogMinAggregateOutputType | null
    _max: ErrorLogMaxAggregateOutputType | null
  }

  type GetErrorLogGroupByPayload<T extends ErrorLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ErrorLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ErrorLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ErrorLogGroupByOutputType[P]>
            : GetScalarType<T[P], ErrorLogGroupByOutputType[P]>
        }
      >
    >


  export type ErrorLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    errorType?: boolean
    errorCode?: boolean
    message?: boolean
    stack?: boolean
    source?: boolean
    userId?: boolean
    sessionId?: boolean
    taskId?: boolean
    requestId?: boolean
    userAgent?: boolean
    ipAddress?: boolean
    metadata?: boolean
    timestamp?: boolean
  }, ExtArgs["result"]["errorLog"]>

  export type ErrorLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    errorType?: boolean
    errorCode?: boolean
    message?: boolean
    stack?: boolean
    source?: boolean
    userId?: boolean
    sessionId?: boolean
    taskId?: boolean
    requestId?: boolean
    userAgent?: boolean
    ipAddress?: boolean
    metadata?: boolean
    timestamp?: boolean
  }, ExtArgs["result"]["errorLog"]>

  export type ErrorLogSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    errorType?: boolean
    errorCode?: boolean
    message?: boolean
    stack?: boolean
    source?: boolean
    userId?: boolean
    sessionId?: boolean
    taskId?: boolean
    requestId?: boolean
    userAgent?: boolean
    ipAddress?: boolean
    metadata?: boolean
    timestamp?: boolean
  }, ExtArgs["result"]["errorLog"]>

  export type ErrorLogSelectScalar = {
    id?: boolean
    errorType?: boolean
    errorCode?: boolean
    message?: boolean
    stack?: boolean
    source?: boolean
    userId?: boolean
    sessionId?: boolean
    taskId?: boolean
    requestId?: boolean
    userAgent?: boolean
    ipAddress?: boolean
    metadata?: boolean
    timestamp?: boolean
  }

  export type ErrorLogOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "errorType" | "errorCode" | "message" | "stack" | "source" | "userId" | "sessionId" | "taskId" | "requestId" | "userAgent" | "ipAddress" | "metadata" | "timestamp", ExtArgs["result"]["errorLog"]>

  export type $ErrorLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ErrorLog"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      errorType: string
      errorCode: string | null
      message: string
      stack: string | null
      source: string | null
      userId: string | null
      sessionId: string | null
      taskId: string | null
      requestId: string | null
      userAgent: string | null
      ipAddress: string | null
      metadata: Prisma.JsonValue | null
      timestamp: Date
    }, ExtArgs["result"]["errorLog"]>
    composites: {}
  }

  type ErrorLogGetPayload<S extends boolean | null | undefined | ErrorLogDefaultArgs> = $Result.GetResult<Prisma.$ErrorLogPayload, S>

  type ErrorLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ErrorLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ErrorLogCountAggregateInputType | true
    }

  export interface ErrorLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ErrorLog'], meta: { name: 'ErrorLog' } }
    /**
     * Find zero or one ErrorLog that matches the filter.
     * @param {ErrorLogFindUniqueArgs} args - Arguments to find a ErrorLog
     * @example
     * // Get one ErrorLog
     * const errorLog = await prisma.errorLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ErrorLogFindUniqueArgs>(args: SelectSubset<T, ErrorLogFindUniqueArgs<ExtArgs>>): Prisma__ErrorLogClient<$Result.GetResult<Prisma.$ErrorLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ErrorLog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ErrorLogFindUniqueOrThrowArgs} args - Arguments to find a ErrorLog
     * @example
     * // Get one ErrorLog
     * const errorLog = await prisma.errorLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ErrorLogFindUniqueOrThrowArgs>(args: SelectSubset<T, ErrorLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ErrorLogClient<$Result.GetResult<Prisma.$ErrorLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ErrorLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ErrorLogFindFirstArgs} args - Arguments to find a ErrorLog
     * @example
     * // Get one ErrorLog
     * const errorLog = await prisma.errorLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ErrorLogFindFirstArgs>(args?: SelectSubset<T, ErrorLogFindFirstArgs<ExtArgs>>): Prisma__ErrorLogClient<$Result.GetResult<Prisma.$ErrorLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ErrorLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ErrorLogFindFirstOrThrowArgs} args - Arguments to find a ErrorLog
     * @example
     * // Get one ErrorLog
     * const errorLog = await prisma.errorLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ErrorLogFindFirstOrThrowArgs>(args?: SelectSubset<T, ErrorLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__ErrorLogClient<$Result.GetResult<Prisma.$ErrorLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ErrorLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ErrorLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ErrorLogs
     * const errorLogs = await prisma.errorLog.findMany()
     * 
     * // Get first 10 ErrorLogs
     * const errorLogs = await prisma.errorLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const errorLogWithIdOnly = await prisma.errorLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ErrorLogFindManyArgs>(args?: SelectSubset<T, ErrorLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ErrorLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ErrorLog.
     * @param {ErrorLogCreateArgs} args - Arguments to create a ErrorLog.
     * @example
     * // Create one ErrorLog
     * const ErrorLog = await prisma.errorLog.create({
     *   data: {
     *     // ... data to create a ErrorLog
     *   }
     * })
     * 
     */
    create<T extends ErrorLogCreateArgs>(args: SelectSubset<T, ErrorLogCreateArgs<ExtArgs>>): Prisma__ErrorLogClient<$Result.GetResult<Prisma.$ErrorLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ErrorLogs.
     * @param {ErrorLogCreateManyArgs} args - Arguments to create many ErrorLogs.
     * @example
     * // Create many ErrorLogs
     * const errorLog = await prisma.errorLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ErrorLogCreateManyArgs>(args?: SelectSubset<T, ErrorLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ErrorLogs and returns the data saved in the database.
     * @param {ErrorLogCreateManyAndReturnArgs} args - Arguments to create many ErrorLogs.
     * @example
     * // Create many ErrorLogs
     * const errorLog = await prisma.errorLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ErrorLogs and only return the `id`
     * const errorLogWithIdOnly = await prisma.errorLog.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ErrorLogCreateManyAndReturnArgs>(args?: SelectSubset<T, ErrorLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ErrorLogPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ErrorLog.
     * @param {ErrorLogDeleteArgs} args - Arguments to delete one ErrorLog.
     * @example
     * // Delete one ErrorLog
     * const ErrorLog = await prisma.errorLog.delete({
     *   where: {
     *     // ... filter to delete one ErrorLog
     *   }
     * })
     * 
     */
    delete<T extends ErrorLogDeleteArgs>(args: SelectSubset<T, ErrorLogDeleteArgs<ExtArgs>>): Prisma__ErrorLogClient<$Result.GetResult<Prisma.$ErrorLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ErrorLog.
     * @param {ErrorLogUpdateArgs} args - Arguments to update one ErrorLog.
     * @example
     * // Update one ErrorLog
     * const errorLog = await prisma.errorLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ErrorLogUpdateArgs>(args: SelectSubset<T, ErrorLogUpdateArgs<ExtArgs>>): Prisma__ErrorLogClient<$Result.GetResult<Prisma.$ErrorLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ErrorLogs.
     * @param {ErrorLogDeleteManyArgs} args - Arguments to filter ErrorLogs to delete.
     * @example
     * // Delete a few ErrorLogs
     * const { count } = await prisma.errorLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ErrorLogDeleteManyArgs>(args?: SelectSubset<T, ErrorLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ErrorLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ErrorLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ErrorLogs
     * const errorLog = await prisma.errorLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ErrorLogUpdateManyArgs>(args: SelectSubset<T, ErrorLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ErrorLogs and returns the data updated in the database.
     * @param {ErrorLogUpdateManyAndReturnArgs} args - Arguments to update many ErrorLogs.
     * @example
     * // Update many ErrorLogs
     * const errorLog = await prisma.errorLog.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ErrorLogs and only return the `id`
     * const errorLogWithIdOnly = await prisma.errorLog.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ErrorLogUpdateManyAndReturnArgs>(args: SelectSubset<T, ErrorLogUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ErrorLogPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ErrorLog.
     * @param {ErrorLogUpsertArgs} args - Arguments to update or create a ErrorLog.
     * @example
     * // Update or create a ErrorLog
     * const errorLog = await prisma.errorLog.upsert({
     *   create: {
     *     // ... data to create a ErrorLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ErrorLog we want to update
     *   }
     * })
     */
    upsert<T extends ErrorLogUpsertArgs>(args: SelectSubset<T, ErrorLogUpsertArgs<ExtArgs>>): Prisma__ErrorLogClient<$Result.GetResult<Prisma.$ErrorLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ErrorLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ErrorLogCountArgs} args - Arguments to filter ErrorLogs to count.
     * @example
     * // Count the number of ErrorLogs
     * const count = await prisma.errorLog.count({
     *   where: {
     *     // ... the filter for the ErrorLogs we want to count
     *   }
     * })
    **/
    count<T extends ErrorLogCountArgs>(
      args?: Subset<T, ErrorLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ErrorLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ErrorLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ErrorLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ErrorLogAggregateArgs>(args: Subset<T, ErrorLogAggregateArgs>): Prisma.PrismaPromise<GetErrorLogAggregateType<T>>

    /**
     * Group by ErrorLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ErrorLogGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ErrorLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ErrorLogGroupByArgs['orderBy'] }
        : { orderBy?: ErrorLogGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ErrorLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetErrorLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ErrorLog model
   */
  readonly fields: ErrorLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ErrorLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ErrorLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ErrorLog model
   */
  interface ErrorLogFieldRefs {
    readonly id: FieldRef<"ErrorLog", 'String'>
    readonly errorType: FieldRef<"ErrorLog", 'String'>
    readonly errorCode: FieldRef<"ErrorLog", 'String'>
    readonly message: FieldRef<"ErrorLog", 'String'>
    readonly stack: FieldRef<"ErrorLog", 'String'>
    readonly source: FieldRef<"ErrorLog", 'String'>
    readonly userId: FieldRef<"ErrorLog", 'String'>
    readonly sessionId: FieldRef<"ErrorLog", 'String'>
    readonly taskId: FieldRef<"ErrorLog", 'String'>
    readonly requestId: FieldRef<"ErrorLog", 'String'>
    readonly userAgent: FieldRef<"ErrorLog", 'String'>
    readonly ipAddress: FieldRef<"ErrorLog", 'String'>
    readonly metadata: FieldRef<"ErrorLog", 'Json'>
    readonly timestamp: FieldRef<"ErrorLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ErrorLog findUnique
   */
  export type ErrorLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ErrorLog
     */
    select?: ErrorLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ErrorLog
     */
    omit?: ErrorLogOmit<ExtArgs> | null
    /**
     * Filter, which ErrorLog to fetch.
     */
    where: ErrorLogWhereUniqueInput
  }

  /**
   * ErrorLog findUniqueOrThrow
   */
  export type ErrorLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ErrorLog
     */
    select?: ErrorLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ErrorLog
     */
    omit?: ErrorLogOmit<ExtArgs> | null
    /**
     * Filter, which ErrorLog to fetch.
     */
    where: ErrorLogWhereUniqueInput
  }

  /**
   * ErrorLog findFirst
   */
  export type ErrorLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ErrorLog
     */
    select?: ErrorLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ErrorLog
     */
    omit?: ErrorLogOmit<ExtArgs> | null
    /**
     * Filter, which ErrorLog to fetch.
     */
    where?: ErrorLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ErrorLogs to fetch.
     */
    orderBy?: ErrorLogOrderByWithRelationInput | ErrorLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ErrorLogs.
     */
    cursor?: ErrorLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ErrorLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ErrorLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ErrorLogs.
     */
    distinct?: ErrorLogScalarFieldEnum | ErrorLogScalarFieldEnum[]
  }

  /**
   * ErrorLog findFirstOrThrow
   */
  export type ErrorLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ErrorLog
     */
    select?: ErrorLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ErrorLog
     */
    omit?: ErrorLogOmit<ExtArgs> | null
    /**
     * Filter, which ErrorLog to fetch.
     */
    where?: ErrorLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ErrorLogs to fetch.
     */
    orderBy?: ErrorLogOrderByWithRelationInput | ErrorLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ErrorLogs.
     */
    cursor?: ErrorLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ErrorLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ErrorLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ErrorLogs.
     */
    distinct?: ErrorLogScalarFieldEnum | ErrorLogScalarFieldEnum[]
  }

  /**
   * ErrorLog findMany
   */
  export type ErrorLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ErrorLog
     */
    select?: ErrorLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ErrorLog
     */
    omit?: ErrorLogOmit<ExtArgs> | null
    /**
     * Filter, which ErrorLogs to fetch.
     */
    where?: ErrorLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ErrorLogs to fetch.
     */
    orderBy?: ErrorLogOrderByWithRelationInput | ErrorLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ErrorLogs.
     */
    cursor?: ErrorLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ErrorLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ErrorLogs.
     */
    skip?: number
    distinct?: ErrorLogScalarFieldEnum | ErrorLogScalarFieldEnum[]
  }

  /**
   * ErrorLog create
   */
  export type ErrorLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ErrorLog
     */
    select?: ErrorLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ErrorLog
     */
    omit?: ErrorLogOmit<ExtArgs> | null
    /**
     * The data needed to create a ErrorLog.
     */
    data: XOR<ErrorLogCreateInput, ErrorLogUncheckedCreateInput>
  }

  /**
   * ErrorLog createMany
   */
  export type ErrorLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ErrorLogs.
     */
    data: ErrorLogCreateManyInput | ErrorLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ErrorLog createManyAndReturn
   */
  export type ErrorLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ErrorLog
     */
    select?: ErrorLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ErrorLog
     */
    omit?: ErrorLogOmit<ExtArgs> | null
    /**
     * The data used to create many ErrorLogs.
     */
    data: ErrorLogCreateManyInput | ErrorLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ErrorLog update
   */
  export type ErrorLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ErrorLog
     */
    select?: ErrorLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ErrorLog
     */
    omit?: ErrorLogOmit<ExtArgs> | null
    /**
     * The data needed to update a ErrorLog.
     */
    data: XOR<ErrorLogUpdateInput, ErrorLogUncheckedUpdateInput>
    /**
     * Choose, which ErrorLog to update.
     */
    where: ErrorLogWhereUniqueInput
  }

  /**
   * ErrorLog updateMany
   */
  export type ErrorLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ErrorLogs.
     */
    data: XOR<ErrorLogUpdateManyMutationInput, ErrorLogUncheckedUpdateManyInput>
    /**
     * Filter which ErrorLogs to update
     */
    where?: ErrorLogWhereInput
    /**
     * Limit how many ErrorLogs to update.
     */
    limit?: number
  }

  /**
   * ErrorLog updateManyAndReturn
   */
  export type ErrorLogUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ErrorLog
     */
    select?: ErrorLogSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ErrorLog
     */
    omit?: ErrorLogOmit<ExtArgs> | null
    /**
     * The data used to update ErrorLogs.
     */
    data: XOR<ErrorLogUpdateManyMutationInput, ErrorLogUncheckedUpdateManyInput>
    /**
     * Filter which ErrorLogs to update
     */
    where?: ErrorLogWhereInput
    /**
     * Limit how many ErrorLogs to update.
     */
    limit?: number
  }

  /**
   * ErrorLog upsert
   */
  export type ErrorLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ErrorLog
     */
    select?: ErrorLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ErrorLog
     */
    omit?: ErrorLogOmit<ExtArgs> | null
    /**
     * The filter to search for the ErrorLog to update in case it exists.
     */
    where: ErrorLogWhereUniqueInput
    /**
     * In case the ErrorLog found by the `where` argument doesn't exist, create a new ErrorLog with this data.
     */
    create: XOR<ErrorLogCreateInput, ErrorLogUncheckedCreateInput>
    /**
     * In case the ErrorLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ErrorLogUpdateInput, ErrorLogUncheckedUpdateInput>
  }

  /**
   * ErrorLog delete
   */
  export type ErrorLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ErrorLog
     */
    select?: ErrorLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ErrorLog
     */
    omit?: ErrorLogOmit<ExtArgs> | null
    /**
     * Filter which ErrorLog to delete.
     */
    where: ErrorLogWhereUniqueInput
  }

  /**
   * ErrorLog deleteMany
   */
  export type ErrorLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ErrorLogs to delete
     */
    where?: ErrorLogWhereInput
    /**
     * Limit how many ErrorLogs to delete.
     */
    limit?: number
  }

  /**
   * ErrorLog without action
   */
  export type ErrorLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ErrorLog
     */
    select?: ErrorLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ErrorLog
     */
    omit?: ErrorLogOmit<ExtArgs> | null
  }


  /**
   * Model AgentConfiguration
   */

  export type AggregateAgentConfiguration = {
    _count: AgentConfigurationCountAggregateOutputType | null
    _avg: AgentConfigurationAvgAggregateOutputType | null
    _sum: AgentConfigurationSumAggregateOutputType | null
    _min: AgentConfigurationMinAggregateOutputType | null
    _max: AgentConfigurationMaxAggregateOutputType | null
  }

  export type AgentConfigurationAvgAggregateOutputType = {
    temperature: number | null
    maxTokens: number | null
    timeout: number | null
    retries: number | null
  }

  export type AgentConfigurationSumAggregateOutputType = {
    temperature: number | null
    maxTokens: number | null
    timeout: number | null
    retries: number | null
  }

  export type AgentConfigurationMinAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    version: string | null
    agentType: string | null
    provider: string | null
    model: string | null
    temperature: number | null
    maxTokens: number | null
    timeout: number | null
    retries: number | null
    isActive: boolean | null
    isDefault: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AgentConfigurationMaxAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    version: string | null
    agentType: string | null
    provider: string | null
    model: string | null
    temperature: number | null
    maxTokens: number | null
    timeout: number | null
    retries: number | null
    isActive: boolean | null
    isDefault: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AgentConfigurationCountAggregateOutputType = {
    id: number
    name: number
    description: number
    version: number
    agentType: number
    provider: number
    model: number
    temperature: number
    maxTokens: number
    timeout: number
    retries: number
    config: number
    isActive: number
    isDefault: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type AgentConfigurationAvgAggregateInputType = {
    temperature?: true
    maxTokens?: true
    timeout?: true
    retries?: true
  }

  export type AgentConfigurationSumAggregateInputType = {
    temperature?: true
    maxTokens?: true
    timeout?: true
    retries?: true
  }

  export type AgentConfigurationMinAggregateInputType = {
    id?: true
    name?: true
    description?: true
    version?: true
    agentType?: true
    provider?: true
    model?: true
    temperature?: true
    maxTokens?: true
    timeout?: true
    retries?: true
    isActive?: true
    isDefault?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AgentConfigurationMaxAggregateInputType = {
    id?: true
    name?: true
    description?: true
    version?: true
    agentType?: true
    provider?: true
    model?: true
    temperature?: true
    maxTokens?: true
    timeout?: true
    retries?: true
    isActive?: true
    isDefault?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AgentConfigurationCountAggregateInputType = {
    id?: true
    name?: true
    description?: true
    version?: true
    agentType?: true
    provider?: true
    model?: true
    temperature?: true
    maxTokens?: true
    timeout?: true
    retries?: true
    config?: true
    isActive?: true
    isDefault?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type AgentConfigurationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AgentConfiguration to aggregate.
     */
    where?: AgentConfigurationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AgentConfigurations to fetch.
     */
    orderBy?: AgentConfigurationOrderByWithRelationInput | AgentConfigurationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AgentConfigurationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AgentConfigurations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AgentConfigurations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AgentConfigurations
    **/
    _count?: true | AgentConfigurationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AgentConfigurationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AgentConfigurationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AgentConfigurationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AgentConfigurationMaxAggregateInputType
  }

  export type GetAgentConfigurationAggregateType<T extends AgentConfigurationAggregateArgs> = {
        [P in keyof T & keyof AggregateAgentConfiguration]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAgentConfiguration[P]>
      : GetScalarType<T[P], AggregateAgentConfiguration[P]>
  }




  export type AgentConfigurationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AgentConfigurationWhereInput
    orderBy?: AgentConfigurationOrderByWithAggregationInput | AgentConfigurationOrderByWithAggregationInput[]
    by: AgentConfigurationScalarFieldEnum[] | AgentConfigurationScalarFieldEnum
    having?: AgentConfigurationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AgentConfigurationCountAggregateInputType | true
    _avg?: AgentConfigurationAvgAggregateInputType
    _sum?: AgentConfigurationSumAggregateInputType
    _min?: AgentConfigurationMinAggregateInputType
    _max?: AgentConfigurationMaxAggregateInputType
  }

  export type AgentConfigurationGroupByOutputType = {
    id: string
    name: string
    description: string | null
    version: string
    agentType: string
    provider: string
    model: string
    temperature: number
    maxTokens: number
    timeout: number
    retries: number
    config: JsonValue
    isActive: boolean
    isDefault: boolean
    createdAt: Date
    updatedAt: Date
    _count: AgentConfigurationCountAggregateOutputType | null
    _avg: AgentConfigurationAvgAggregateOutputType | null
    _sum: AgentConfigurationSumAggregateOutputType | null
    _min: AgentConfigurationMinAggregateOutputType | null
    _max: AgentConfigurationMaxAggregateOutputType | null
  }

  type GetAgentConfigurationGroupByPayload<T extends AgentConfigurationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AgentConfigurationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AgentConfigurationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AgentConfigurationGroupByOutputType[P]>
            : GetScalarType<T[P], AgentConfigurationGroupByOutputType[P]>
        }
      >
    >


  export type AgentConfigurationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    version?: boolean
    agentType?: boolean
    provider?: boolean
    model?: boolean
    temperature?: boolean
    maxTokens?: boolean
    timeout?: boolean
    retries?: boolean
    config?: boolean
    isActive?: boolean
    isDefault?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["agentConfiguration"]>

  export type AgentConfigurationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    version?: boolean
    agentType?: boolean
    provider?: boolean
    model?: boolean
    temperature?: boolean
    maxTokens?: boolean
    timeout?: boolean
    retries?: boolean
    config?: boolean
    isActive?: boolean
    isDefault?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["agentConfiguration"]>

  export type AgentConfigurationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    version?: boolean
    agentType?: boolean
    provider?: boolean
    model?: boolean
    temperature?: boolean
    maxTokens?: boolean
    timeout?: boolean
    retries?: boolean
    config?: boolean
    isActive?: boolean
    isDefault?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["agentConfiguration"]>

  export type AgentConfigurationSelectScalar = {
    id?: boolean
    name?: boolean
    description?: boolean
    version?: boolean
    agentType?: boolean
    provider?: boolean
    model?: boolean
    temperature?: boolean
    maxTokens?: boolean
    timeout?: boolean
    retries?: boolean
    config?: boolean
    isActive?: boolean
    isDefault?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type AgentConfigurationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "description" | "version" | "agentType" | "provider" | "model" | "temperature" | "maxTokens" | "timeout" | "retries" | "config" | "isActive" | "isDefault" | "createdAt" | "updatedAt", ExtArgs["result"]["agentConfiguration"]>

  export type $AgentConfigurationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AgentConfiguration"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      description: string | null
      version: string
      agentType: string
      provider: string
      model: string
      temperature: number
      maxTokens: number
      timeout: number
      retries: number
      config: Prisma.JsonValue
      isActive: boolean
      isDefault: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["agentConfiguration"]>
    composites: {}
  }

  type AgentConfigurationGetPayload<S extends boolean | null | undefined | AgentConfigurationDefaultArgs> = $Result.GetResult<Prisma.$AgentConfigurationPayload, S>

  type AgentConfigurationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AgentConfigurationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AgentConfigurationCountAggregateInputType | true
    }

  export interface AgentConfigurationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AgentConfiguration'], meta: { name: 'AgentConfiguration' } }
    /**
     * Find zero or one AgentConfiguration that matches the filter.
     * @param {AgentConfigurationFindUniqueArgs} args - Arguments to find a AgentConfiguration
     * @example
     * // Get one AgentConfiguration
     * const agentConfiguration = await prisma.agentConfiguration.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AgentConfigurationFindUniqueArgs>(args: SelectSubset<T, AgentConfigurationFindUniqueArgs<ExtArgs>>): Prisma__AgentConfigurationClient<$Result.GetResult<Prisma.$AgentConfigurationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AgentConfiguration that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AgentConfigurationFindUniqueOrThrowArgs} args - Arguments to find a AgentConfiguration
     * @example
     * // Get one AgentConfiguration
     * const agentConfiguration = await prisma.agentConfiguration.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AgentConfigurationFindUniqueOrThrowArgs>(args: SelectSubset<T, AgentConfigurationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AgentConfigurationClient<$Result.GetResult<Prisma.$AgentConfigurationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AgentConfiguration that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentConfigurationFindFirstArgs} args - Arguments to find a AgentConfiguration
     * @example
     * // Get one AgentConfiguration
     * const agentConfiguration = await prisma.agentConfiguration.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AgentConfigurationFindFirstArgs>(args?: SelectSubset<T, AgentConfigurationFindFirstArgs<ExtArgs>>): Prisma__AgentConfigurationClient<$Result.GetResult<Prisma.$AgentConfigurationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AgentConfiguration that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentConfigurationFindFirstOrThrowArgs} args - Arguments to find a AgentConfiguration
     * @example
     * // Get one AgentConfiguration
     * const agentConfiguration = await prisma.agentConfiguration.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AgentConfigurationFindFirstOrThrowArgs>(args?: SelectSubset<T, AgentConfigurationFindFirstOrThrowArgs<ExtArgs>>): Prisma__AgentConfigurationClient<$Result.GetResult<Prisma.$AgentConfigurationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AgentConfigurations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentConfigurationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AgentConfigurations
     * const agentConfigurations = await prisma.agentConfiguration.findMany()
     * 
     * // Get first 10 AgentConfigurations
     * const agentConfigurations = await prisma.agentConfiguration.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const agentConfigurationWithIdOnly = await prisma.agentConfiguration.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AgentConfigurationFindManyArgs>(args?: SelectSubset<T, AgentConfigurationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AgentConfigurationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AgentConfiguration.
     * @param {AgentConfigurationCreateArgs} args - Arguments to create a AgentConfiguration.
     * @example
     * // Create one AgentConfiguration
     * const AgentConfiguration = await prisma.agentConfiguration.create({
     *   data: {
     *     // ... data to create a AgentConfiguration
     *   }
     * })
     * 
     */
    create<T extends AgentConfigurationCreateArgs>(args: SelectSubset<T, AgentConfigurationCreateArgs<ExtArgs>>): Prisma__AgentConfigurationClient<$Result.GetResult<Prisma.$AgentConfigurationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AgentConfigurations.
     * @param {AgentConfigurationCreateManyArgs} args - Arguments to create many AgentConfigurations.
     * @example
     * // Create many AgentConfigurations
     * const agentConfiguration = await prisma.agentConfiguration.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AgentConfigurationCreateManyArgs>(args?: SelectSubset<T, AgentConfigurationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AgentConfigurations and returns the data saved in the database.
     * @param {AgentConfigurationCreateManyAndReturnArgs} args - Arguments to create many AgentConfigurations.
     * @example
     * // Create many AgentConfigurations
     * const agentConfiguration = await prisma.agentConfiguration.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AgentConfigurations and only return the `id`
     * const agentConfigurationWithIdOnly = await prisma.agentConfiguration.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AgentConfigurationCreateManyAndReturnArgs>(args?: SelectSubset<T, AgentConfigurationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AgentConfigurationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AgentConfiguration.
     * @param {AgentConfigurationDeleteArgs} args - Arguments to delete one AgentConfiguration.
     * @example
     * // Delete one AgentConfiguration
     * const AgentConfiguration = await prisma.agentConfiguration.delete({
     *   where: {
     *     // ... filter to delete one AgentConfiguration
     *   }
     * })
     * 
     */
    delete<T extends AgentConfigurationDeleteArgs>(args: SelectSubset<T, AgentConfigurationDeleteArgs<ExtArgs>>): Prisma__AgentConfigurationClient<$Result.GetResult<Prisma.$AgentConfigurationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AgentConfiguration.
     * @param {AgentConfigurationUpdateArgs} args - Arguments to update one AgentConfiguration.
     * @example
     * // Update one AgentConfiguration
     * const agentConfiguration = await prisma.agentConfiguration.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AgentConfigurationUpdateArgs>(args: SelectSubset<T, AgentConfigurationUpdateArgs<ExtArgs>>): Prisma__AgentConfigurationClient<$Result.GetResult<Prisma.$AgentConfigurationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AgentConfigurations.
     * @param {AgentConfigurationDeleteManyArgs} args - Arguments to filter AgentConfigurations to delete.
     * @example
     * // Delete a few AgentConfigurations
     * const { count } = await prisma.agentConfiguration.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AgentConfigurationDeleteManyArgs>(args?: SelectSubset<T, AgentConfigurationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AgentConfigurations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentConfigurationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AgentConfigurations
     * const agentConfiguration = await prisma.agentConfiguration.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AgentConfigurationUpdateManyArgs>(args: SelectSubset<T, AgentConfigurationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AgentConfigurations and returns the data updated in the database.
     * @param {AgentConfigurationUpdateManyAndReturnArgs} args - Arguments to update many AgentConfigurations.
     * @example
     * // Update many AgentConfigurations
     * const agentConfiguration = await prisma.agentConfiguration.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AgentConfigurations and only return the `id`
     * const agentConfigurationWithIdOnly = await prisma.agentConfiguration.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AgentConfigurationUpdateManyAndReturnArgs>(args: SelectSubset<T, AgentConfigurationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AgentConfigurationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AgentConfiguration.
     * @param {AgentConfigurationUpsertArgs} args - Arguments to update or create a AgentConfiguration.
     * @example
     * // Update or create a AgentConfiguration
     * const agentConfiguration = await prisma.agentConfiguration.upsert({
     *   create: {
     *     // ... data to create a AgentConfiguration
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AgentConfiguration we want to update
     *   }
     * })
     */
    upsert<T extends AgentConfigurationUpsertArgs>(args: SelectSubset<T, AgentConfigurationUpsertArgs<ExtArgs>>): Prisma__AgentConfigurationClient<$Result.GetResult<Prisma.$AgentConfigurationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AgentConfigurations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentConfigurationCountArgs} args - Arguments to filter AgentConfigurations to count.
     * @example
     * // Count the number of AgentConfigurations
     * const count = await prisma.agentConfiguration.count({
     *   where: {
     *     // ... the filter for the AgentConfigurations we want to count
     *   }
     * })
    **/
    count<T extends AgentConfigurationCountArgs>(
      args?: Subset<T, AgentConfigurationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AgentConfigurationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AgentConfiguration.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentConfigurationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AgentConfigurationAggregateArgs>(args: Subset<T, AgentConfigurationAggregateArgs>): Prisma.PrismaPromise<GetAgentConfigurationAggregateType<T>>

    /**
     * Group by AgentConfiguration.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentConfigurationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AgentConfigurationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AgentConfigurationGroupByArgs['orderBy'] }
        : { orderBy?: AgentConfigurationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AgentConfigurationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAgentConfigurationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AgentConfiguration model
   */
  readonly fields: AgentConfigurationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AgentConfiguration.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AgentConfigurationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AgentConfiguration model
   */
  interface AgentConfigurationFieldRefs {
    readonly id: FieldRef<"AgentConfiguration", 'String'>
    readonly name: FieldRef<"AgentConfiguration", 'String'>
    readonly description: FieldRef<"AgentConfiguration", 'String'>
    readonly version: FieldRef<"AgentConfiguration", 'String'>
    readonly agentType: FieldRef<"AgentConfiguration", 'String'>
    readonly provider: FieldRef<"AgentConfiguration", 'String'>
    readonly model: FieldRef<"AgentConfiguration", 'String'>
    readonly temperature: FieldRef<"AgentConfiguration", 'Float'>
    readonly maxTokens: FieldRef<"AgentConfiguration", 'Int'>
    readonly timeout: FieldRef<"AgentConfiguration", 'Int'>
    readonly retries: FieldRef<"AgentConfiguration", 'Int'>
    readonly config: FieldRef<"AgentConfiguration", 'Json'>
    readonly isActive: FieldRef<"AgentConfiguration", 'Boolean'>
    readonly isDefault: FieldRef<"AgentConfiguration", 'Boolean'>
    readonly createdAt: FieldRef<"AgentConfiguration", 'DateTime'>
    readonly updatedAt: FieldRef<"AgentConfiguration", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AgentConfiguration findUnique
   */
  export type AgentConfigurationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentConfiguration
     */
    select?: AgentConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentConfiguration
     */
    omit?: AgentConfigurationOmit<ExtArgs> | null
    /**
     * Filter, which AgentConfiguration to fetch.
     */
    where: AgentConfigurationWhereUniqueInput
  }

  /**
   * AgentConfiguration findUniqueOrThrow
   */
  export type AgentConfigurationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentConfiguration
     */
    select?: AgentConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentConfiguration
     */
    omit?: AgentConfigurationOmit<ExtArgs> | null
    /**
     * Filter, which AgentConfiguration to fetch.
     */
    where: AgentConfigurationWhereUniqueInput
  }

  /**
   * AgentConfiguration findFirst
   */
  export type AgentConfigurationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentConfiguration
     */
    select?: AgentConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentConfiguration
     */
    omit?: AgentConfigurationOmit<ExtArgs> | null
    /**
     * Filter, which AgentConfiguration to fetch.
     */
    where?: AgentConfigurationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AgentConfigurations to fetch.
     */
    orderBy?: AgentConfigurationOrderByWithRelationInput | AgentConfigurationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AgentConfigurations.
     */
    cursor?: AgentConfigurationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AgentConfigurations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AgentConfigurations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AgentConfigurations.
     */
    distinct?: AgentConfigurationScalarFieldEnum | AgentConfigurationScalarFieldEnum[]
  }

  /**
   * AgentConfiguration findFirstOrThrow
   */
  export type AgentConfigurationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentConfiguration
     */
    select?: AgentConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentConfiguration
     */
    omit?: AgentConfigurationOmit<ExtArgs> | null
    /**
     * Filter, which AgentConfiguration to fetch.
     */
    where?: AgentConfigurationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AgentConfigurations to fetch.
     */
    orderBy?: AgentConfigurationOrderByWithRelationInput | AgentConfigurationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AgentConfigurations.
     */
    cursor?: AgentConfigurationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AgentConfigurations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AgentConfigurations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AgentConfigurations.
     */
    distinct?: AgentConfigurationScalarFieldEnum | AgentConfigurationScalarFieldEnum[]
  }

  /**
   * AgentConfiguration findMany
   */
  export type AgentConfigurationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentConfiguration
     */
    select?: AgentConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentConfiguration
     */
    omit?: AgentConfigurationOmit<ExtArgs> | null
    /**
     * Filter, which AgentConfigurations to fetch.
     */
    where?: AgentConfigurationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AgentConfigurations to fetch.
     */
    orderBy?: AgentConfigurationOrderByWithRelationInput | AgentConfigurationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AgentConfigurations.
     */
    cursor?: AgentConfigurationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AgentConfigurations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AgentConfigurations.
     */
    skip?: number
    distinct?: AgentConfigurationScalarFieldEnum | AgentConfigurationScalarFieldEnum[]
  }

  /**
   * AgentConfiguration create
   */
  export type AgentConfigurationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentConfiguration
     */
    select?: AgentConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentConfiguration
     */
    omit?: AgentConfigurationOmit<ExtArgs> | null
    /**
     * The data needed to create a AgentConfiguration.
     */
    data: XOR<AgentConfigurationCreateInput, AgentConfigurationUncheckedCreateInput>
  }

  /**
   * AgentConfiguration createMany
   */
  export type AgentConfigurationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AgentConfigurations.
     */
    data: AgentConfigurationCreateManyInput | AgentConfigurationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AgentConfiguration createManyAndReturn
   */
  export type AgentConfigurationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentConfiguration
     */
    select?: AgentConfigurationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AgentConfiguration
     */
    omit?: AgentConfigurationOmit<ExtArgs> | null
    /**
     * The data used to create many AgentConfigurations.
     */
    data: AgentConfigurationCreateManyInput | AgentConfigurationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AgentConfiguration update
   */
  export type AgentConfigurationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentConfiguration
     */
    select?: AgentConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentConfiguration
     */
    omit?: AgentConfigurationOmit<ExtArgs> | null
    /**
     * The data needed to update a AgentConfiguration.
     */
    data: XOR<AgentConfigurationUpdateInput, AgentConfigurationUncheckedUpdateInput>
    /**
     * Choose, which AgentConfiguration to update.
     */
    where: AgentConfigurationWhereUniqueInput
  }

  /**
   * AgentConfiguration updateMany
   */
  export type AgentConfigurationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AgentConfigurations.
     */
    data: XOR<AgentConfigurationUpdateManyMutationInput, AgentConfigurationUncheckedUpdateManyInput>
    /**
     * Filter which AgentConfigurations to update
     */
    where?: AgentConfigurationWhereInput
    /**
     * Limit how many AgentConfigurations to update.
     */
    limit?: number
  }

  /**
   * AgentConfiguration updateManyAndReturn
   */
  export type AgentConfigurationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentConfiguration
     */
    select?: AgentConfigurationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AgentConfiguration
     */
    omit?: AgentConfigurationOmit<ExtArgs> | null
    /**
     * The data used to update AgentConfigurations.
     */
    data: XOR<AgentConfigurationUpdateManyMutationInput, AgentConfigurationUncheckedUpdateManyInput>
    /**
     * Filter which AgentConfigurations to update
     */
    where?: AgentConfigurationWhereInput
    /**
     * Limit how many AgentConfigurations to update.
     */
    limit?: number
  }

  /**
   * AgentConfiguration upsert
   */
  export type AgentConfigurationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentConfiguration
     */
    select?: AgentConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentConfiguration
     */
    omit?: AgentConfigurationOmit<ExtArgs> | null
    /**
     * The filter to search for the AgentConfiguration to update in case it exists.
     */
    where: AgentConfigurationWhereUniqueInput
    /**
     * In case the AgentConfiguration found by the `where` argument doesn't exist, create a new AgentConfiguration with this data.
     */
    create: XOR<AgentConfigurationCreateInput, AgentConfigurationUncheckedCreateInput>
    /**
     * In case the AgentConfiguration was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AgentConfigurationUpdateInput, AgentConfigurationUncheckedUpdateInput>
  }

  /**
   * AgentConfiguration delete
   */
  export type AgentConfigurationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentConfiguration
     */
    select?: AgentConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentConfiguration
     */
    omit?: AgentConfigurationOmit<ExtArgs> | null
    /**
     * Filter which AgentConfiguration to delete.
     */
    where: AgentConfigurationWhereUniqueInput
  }

  /**
   * AgentConfiguration deleteMany
   */
  export type AgentConfigurationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AgentConfigurations to delete
     */
    where?: AgentConfigurationWhereInput
    /**
     * Limit how many AgentConfigurations to delete.
     */
    limit?: number
  }

  /**
   * AgentConfiguration without action
   */
  export type AgentConfigurationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentConfiguration
     */
    select?: AgentConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentConfiguration
     */
    omit?: AgentConfigurationOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const AccountScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    type: 'type',
    provider: 'provider',
    providerAccountId: 'providerAccountId',
    refresh_token: 'refresh_token',
    access_token: 'access_token',
    expires_at: 'expires_at',
    token_type: 'token_type',
    scope: 'scope',
    id_token: 'id_token',
    session_state: 'session_state'
  };

  export type AccountScalarFieldEnum = (typeof AccountScalarFieldEnum)[keyof typeof AccountScalarFieldEnum]


  export const SessionScalarFieldEnum: {
    id: 'id',
    sessionToken: 'sessionToken',
    userId: 'userId',
    expires: 'expires'
  };

  export type SessionScalarFieldEnum = (typeof SessionScalarFieldEnum)[keyof typeof SessionScalarFieldEnum]


  export const UserScalarFieldEnum: {
    id: 'id',
    name: 'name',
    email: 'email',
    emailVerified: 'emailVerified',
    image: 'image',
    githubId: 'githubId',
    githubLogin: 'githubLogin',
    preferences: 'preferences',
    subscriptionTier: 'subscriptionTier',
    usageQuota: 'usageQuota',
    usageUsed: 'usageUsed',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    lastActiveAt: 'lastActiveAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const VerificationTokenScalarFieldEnum: {
    identifier: 'identifier',
    token: 'token',
    expires: 'expires'
  };

  export type VerificationTokenScalarFieldEnum = (typeof VerificationTokenScalarFieldEnum)[keyof typeof VerificationTokenScalarFieldEnum]


  export const AnalysisProjectScalarFieldEnum: {
    id: 'id',
    name: 'name',
    description: 'description',
    githubOwner: 'githubOwner',
    githubRepo: 'githubRepo',
    githubUrl: 'githubUrl',
    language: 'language',
    framework: 'framework',
    size: 'size',
    complexity: 'complexity',
    hasTests: 'hasTests',
    hasDocumentation: 'hasDocumentation',
    analysisConfig: 'analysisConfig',
    status: 'status',
    totalSessions: 'totalSessions',
    lastAnalyzedAt: 'lastAnalyzedAt',
    userId: 'userId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type AnalysisProjectScalarFieldEnum = (typeof AnalysisProjectScalarFieldEnum)[keyof typeof AnalysisProjectScalarFieldEnum]


  export const AnalysisSessionScalarFieldEnum: {
    id: 'id',
    name: 'name',
    description: 'description',
    analysisType: 'analysisType',
    analysisDepth: 'analysisDepth',
    config: 'config',
    status: 'status',
    progress: 'progress',
    startTime: 'startTime',
    endTime: 'endTime',
    estimatedDuration: 'estimatedDuration',
    totalTasks: 'totalTasks',
    completedTasks: 'completedTasks',
    failedTasks: 'failedTasks',
    totalCost: 'totalCost',
    totalTokens: 'totalTokens',
    projectId: 'projectId',
    userId: 'userId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type AnalysisSessionScalarFieldEnum = (typeof AnalysisSessionScalarFieldEnum)[keyof typeof AnalysisSessionScalarFieldEnum]


  export const AgentTaskScalarFieldEnum: {
    id: 'id',
    type: 'type',
    priority: 'priority',
    payload: 'payload',
    dependencies: 'dependencies',
    assignedAgent: 'assignedAgent',
    agentProvider: 'agentProvider',
    agentModel: 'agentModel',
    status: 'status',
    progress: 'progress',
    startTime: 'startTime',
    endTime: 'endTime',
    result: 'result',
    error: 'error',
    tokensUsed: 'tokensUsed',
    cost: 'cost',
    sessionId: 'sessionId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type AgentTaskScalarFieldEnum = (typeof AgentTaskScalarFieldEnum)[keyof typeof AgentTaskScalarFieldEnum]


  export const AnalysisResultScalarFieldEnum: {
    id: 'id',
    type: 'type',
    category: 'category',
    severity: 'severity',
    title: 'title',
    description: 'description',
    file: 'file',
    line: 'line',
    column: 'column',
    codeSnippet: 'codeSnippet',
    suggestion: 'suggestion',
    ruleId: 'ruleId',
    framework: 'framework',
    language: 'language',
    confidence: 'confidence',
    impact: 'impact',
    effort: 'effort',
    fixable: 'fixable',
    fixSuggestion: 'fixSuggestion',
    data: 'data',
    sessionId: 'sessionId',
    createdAt: 'createdAt'
  };

  export type AnalysisResultScalarFieldEnum = (typeof AnalysisResultScalarFieldEnum)[keyof typeof AnalysisResultScalarFieldEnum]


  export const ProviderUsageStatsScalarFieldEnum: {
    id: 'id',
    provider: 'provider',
    model: 'model',
    requestCount: 'requestCount',
    successCount: 'successCount',
    errorCount: 'errorCount',
    totalTokens: 'totalTokens',
    promptTokens: 'promptTokens',
    completionTokens: 'completionTokens',
    totalCost: 'totalCost',
    avgLatency: 'avgLatency',
    minLatency: 'minLatency',
    maxLatency: 'maxLatency',
    date: 'date',
    period: 'period',
    userId: 'userId'
  };

  export type ProviderUsageStatsScalarFieldEnum = (typeof ProviderUsageStatsScalarFieldEnum)[keyof typeof ProviderUsageStatsScalarFieldEnum]


  export const SystemMetricsScalarFieldEnum: {
    id: 'id',
    metricType: 'metricType',
    name: 'name',
    value: 'value',
    unit: 'unit',
    category: 'category',
    source: 'source',
    metadata: 'metadata',
    timestamp: 'timestamp'
  };

  export type SystemMetricsScalarFieldEnum = (typeof SystemMetricsScalarFieldEnum)[keyof typeof SystemMetricsScalarFieldEnum]


  export const ErrorLogScalarFieldEnum: {
    id: 'id',
    errorType: 'errorType',
    errorCode: 'errorCode',
    message: 'message',
    stack: 'stack',
    source: 'source',
    userId: 'userId',
    sessionId: 'sessionId',
    taskId: 'taskId',
    requestId: 'requestId',
    userAgent: 'userAgent',
    ipAddress: 'ipAddress',
    metadata: 'metadata',
    timestamp: 'timestamp'
  };

  export type ErrorLogScalarFieldEnum = (typeof ErrorLogScalarFieldEnum)[keyof typeof ErrorLogScalarFieldEnum]


  export const AgentConfigurationScalarFieldEnum: {
    id: 'id',
    name: 'name',
    description: 'description',
    version: 'version',
    agentType: 'agentType',
    provider: 'provider',
    model: 'model',
    temperature: 'temperature',
    maxTokens: 'maxTokens',
    timeout: 'timeout',
    retries: 'retries',
    config: 'config',
    isActive: 'isActive',
    isDefault: 'isDefault',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type AgentConfigurationScalarFieldEnum = (typeof AgentConfigurationScalarFieldEnum)[keyof typeof AgentConfigurationScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    
  /**
   * Deep Input Types
   */


  export type AccountWhereInput = {
    AND?: AccountWhereInput | AccountWhereInput[]
    OR?: AccountWhereInput[]
    NOT?: AccountWhereInput | AccountWhereInput[]
    id?: StringFilter<"Account"> | string
    userId?: StringFilter<"Account"> | string
    type?: StringFilter<"Account"> | string
    provider?: StringFilter<"Account"> | string
    providerAccountId?: StringFilter<"Account"> | string
    refresh_token?: StringNullableFilter<"Account"> | string | null
    access_token?: StringNullableFilter<"Account"> | string | null
    expires_at?: IntNullableFilter<"Account"> | number | null
    token_type?: StringNullableFilter<"Account"> | string | null
    scope?: StringNullableFilter<"Account"> | string | null
    id_token?: StringNullableFilter<"Account"> | string | null
    session_state?: StringNullableFilter<"Account"> | string | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type AccountOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    provider?: SortOrder
    providerAccountId?: SortOrder
    refresh_token?: SortOrderInput | SortOrder
    access_token?: SortOrderInput | SortOrder
    expires_at?: SortOrderInput | SortOrder
    token_type?: SortOrderInput | SortOrder
    scope?: SortOrderInput | SortOrder
    id_token?: SortOrderInput | SortOrder
    session_state?: SortOrderInput | SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type AccountWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    provider_providerAccountId?: AccountProviderProviderAccountIdCompoundUniqueInput
    AND?: AccountWhereInput | AccountWhereInput[]
    OR?: AccountWhereInput[]
    NOT?: AccountWhereInput | AccountWhereInput[]
    userId?: StringFilter<"Account"> | string
    type?: StringFilter<"Account"> | string
    provider?: StringFilter<"Account"> | string
    providerAccountId?: StringFilter<"Account"> | string
    refresh_token?: StringNullableFilter<"Account"> | string | null
    access_token?: StringNullableFilter<"Account"> | string | null
    expires_at?: IntNullableFilter<"Account"> | number | null
    token_type?: StringNullableFilter<"Account"> | string | null
    scope?: StringNullableFilter<"Account"> | string | null
    id_token?: StringNullableFilter<"Account"> | string | null
    session_state?: StringNullableFilter<"Account"> | string | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "provider_providerAccountId">

  export type AccountOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    provider?: SortOrder
    providerAccountId?: SortOrder
    refresh_token?: SortOrderInput | SortOrder
    access_token?: SortOrderInput | SortOrder
    expires_at?: SortOrderInput | SortOrder
    token_type?: SortOrderInput | SortOrder
    scope?: SortOrderInput | SortOrder
    id_token?: SortOrderInput | SortOrder
    session_state?: SortOrderInput | SortOrder
    _count?: AccountCountOrderByAggregateInput
    _avg?: AccountAvgOrderByAggregateInput
    _max?: AccountMaxOrderByAggregateInput
    _min?: AccountMinOrderByAggregateInput
    _sum?: AccountSumOrderByAggregateInput
  }

  export type AccountScalarWhereWithAggregatesInput = {
    AND?: AccountScalarWhereWithAggregatesInput | AccountScalarWhereWithAggregatesInput[]
    OR?: AccountScalarWhereWithAggregatesInput[]
    NOT?: AccountScalarWhereWithAggregatesInput | AccountScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Account"> | string
    userId?: StringWithAggregatesFilter<"Account"> | string
    type?: StringWithAggregatesFilter<"Account"> | string
    provider?: StringWithAggregatesFilter<"Account"> | string
    providerAccountId?: StringWithAggregatesFilter<"Account"> | string
    refresh_token?: StringNullableWithAggregatesFilter<"Account"> | string | null
    access_token?: StringNullableWithAggregatesFilter<"Account"> | string | null
    expires_at?: IntNullableWithAggregatesFilter<"Account"> | number | null
    token_type?: StringNullableWithAggregatesFilter<"Account"> | string | null
    scope?: StringNullableWithAggregatesFilter<"Account"> | string | null
    id_token?: StringNullableWithAggregatesFilter<"Account"> | string | null
    session_state?: StringNullableWithAggregatesFilter<"Account"> | string | null
  }

  export type SessionWhereInput = {
    AND?: SessionWhereInput | SessionWhereInput[]
    OR?: SessionWhereInput[]
    NOT?: SessionWhereInput | SessionWhereInput[]
    id?: StringFilter<"Session"> | string
    sessionToken?: StringFilter<"Session"> | string
    userId?: StringFilter<"Session"> | string
    expires?: DateTimeFilter<"Session"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type SessionOrderByWithRelationInput = {
    id?: SortOrder
    sessionToken?: SortOrder
    userId?: SortOrder
    expires?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type SessionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    sessionToken?: string
    AND?: SessionWhereInput | SessionWhereInput[]
    OR?: SessionWhereInput[]
    NOT?: SessionWhereInput | SessionWhereInput[]
    userId?: StringFilter<"Session"> | string
    expires?: DateTimeFilter<"Session"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "sessionToken">

  export type SessionOrderByWithAggregationInput = {
    id?: SortOrder
    sessionToken?: SortOrder
    userId?: SortOrder
    expires?: SortOrder
    _count?: SessionCountOrderByAggregateInput
    _max?: SessionMaxOrderByAggregateInput
    _min?: SessionMinOrderByAggregateInput
  }

  export type SessionScalarWhereWithAggregatesInput = {
    AND?: SessionScalarWhereWithAggregatesInput | SessionScalarWhereWithAggregatesInput[]
    OR?: SessionScalarWhereWithAggregatesInput[]
    NOT?: SessionScalarWhereWithAggregatesInput | SessionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Session"> | string
    sessionToken?: StringWithAggregatesFilter<"Session"> | string
    userId?: StringWithAggregatesFilter<"Session"> | string
    expires?: DateTimeWithAggregatesFilter<"Session"> | Date | string
  }

  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    name?: StringNullableFilter<"User"> | string | null
    email?: StringNullableFilter<"User"> | string | null
    emailVerified?: DateTimeNullableFilter<"User"> | Date | string | null
    image?: StringNullableFilter<"User"> | string | null
    githubId?: IntNullableFilter<"User"> | number | null
    githubLogin?: StringNullableFilter<"User"> | string | null
    preferences?: JsonNullableFilter<"User">
    subscriptionTier?: StringFilter<"User"> | string
    usageQuota?: IntFilter<"User"> | number
    usageUsed?: IntFilter<"User"> | number
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    lastActiveAt?: DateTimeNullableFilter<"User"> | Date | string | null
    accounts?: AccountListRelationFilter
    sessions?: SessionListRelationFilter
    analysisProjects?: AnalysisProjectListRelationFilter
    analysisSessions?: AnalysisSessionListRelationFilter
    providerUsageStats?: ProviderUsageStatsListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    emailVerified?: SortOrderInput | SortOrder
    image?: SortOrderInput | SortOrder
    githubId?: SortOrderInput | SortOrder
    githubLogin?: SortOrderInput | SortOrder
    preferences?: SortOrderInput | SortOrder
    subscriptionTier?: SortOrder
    usageQuota?: SortOrder
    usageUsed?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    lastActiveAt?: SortOrderInput | SortOrder
    accounts?: AccountOrderByRelationAggregateInput
    sessions?: SessionOrderByRelationAggregateInput
    analysisProjects?: AnalysisProjectOrderByRelationAggregateInput
    analysisSessions?: AnalysisSessionOrderByRelationAggregateInput
    providerUsageStats?: ProviderUsageStatsOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    githubId?: number
    githubLogin?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    name?: StringNullableFilter<"User"> | string | null
    emailVerified?: DateTimeNullableFilter<"User"> | Date | string | null
    image?: StringNullableFilter<"User"> | string | null
    preferences?: JsonNullableFilter<"User">
    subscriptionTier?: StringFilter<"User"> | string
    usageQuota?: IntFilter<"User"> | number
    usageUsed?: IntFilter<"User"> | number
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    lastActiveAt?: DateTimeNullableFilter<"User"> | Date | string | null
    accounts?: AccountListRelationFilter
    sessions?: SessionListRelationFilter
    analysisProjects?: AnalysisProjectListRelationFilter
    analysisSessions?: AnalysisSessionListRelationFilter
    providerUsageStats?: ProviderUsageStatsListRelationFilter
  }, "id" | "email" | "githubId" | "githubLogin">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    emailVerified?: SortOrderInput | SortOrder
    image?: SortOrderInput | SortOrder
    githubId?: SortOrderInput | SortOrder
    githubLogin?: SortOrderInput | SortOrder
    preferences?: SortOrderInput | SortOrder
    subscriptionTier?: SortOrder
    usageQuota?: SortOrder
    usageUsed?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    lastActiveAt?: SortOrderInput | SortOrder
    _count?: UserCountOrderByAggregateInput
    _avg?: UserAvgOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
    _sum?: UserSumOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    name?: StringNullableWithAggregatesFilter<"User"> | string | null
    email?: StringNullableWithAggregatesFilter<"User"> | string | null
    emailVerified?: DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null
    image?: StringNullableWithAggregatesFilter<"User"> | string | null
    githubId?: IntNullableWithAggregatesFilter<"User"> | number | null
    githubLogin?: StringNullableWithAggregatesFilter<"User"> | string | null
    preferences?: JsonNullableWithAggregatesFilter<"User">
    subscriptionTier?: StringWithAggregatesFilter<"User"> | string
    usageQuota?: IntWithAggregatesFilter<"User"> | number
    usageUsed?: IntWithAggregatesFilter<"User"> | number
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    lastActiveAt?: DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null
  }

  export type VerificationTokenWhereInput = {
    AND?: VerificationTokenWhereInput | VerificationTokenWhereInput[]
    OR?: VerificationTokenWhereInput[]
    NOT?: VerificationTokenWhereInput | VerificationTokenWhereInput[]
    identifier?: StringFilter<"VerificationToken"> | string
    token?: StringFilter<"VerificationToken"> | string
    expires?: DateTimeFilter<"VerificationToken"> | Date | string
  }

  export type VerificationTokenOrderByWithRelationInput = {
    identifier?: SortOrder
    token?: SortOrder
    expires?: SortOrder
  }

  export type VerificationTokenWhereUniqueInput = Prisma.AtLeast<{
    token?: string
    identifier_token?: VerificationTokenIdentifierTokenCompoundUniqueInput
    AND?: VerificationTokenWhereInput | VerificationTokenWhereInput[]
    OR?: VerificationTokenWhereInput[]
    NOT?: VerificationTokenWhereInput | VerificationTokenWhereInput[]
    identifier?: StringFilter<"VerificationToken"> | string
    expires?: DateTimeFilter<"VerificationToken"> | Date | string
  }, "token" | "identifier_token">

  export type VerificationTokenOrderByWithAggregationInput = {
    identifier?: SortOrder
    token?: SortOrder
    expires?: SortOrder
    _count?: VerificationTokenCountOrderByAggregateInput
    _max?: VerificationTokenMaxOrderByAggregateInput
    _min?: VerificationTokenMinOrderByAggregateInput
  }

  export type VerificationTokenScalarWhereWithAggregatesInput = {
    AND?: VerificationTokenScalarWhereWithAggregatesInput | VerificationTokenScalarWhereWithAggregatesInput[]
    OR?: VerificationTokenScalarWhereWithAggregatesInput[]
    NOT?: VerificationTokenScalarWhereWithAggregatesInput | VerificationTokenScalarWhereWithAggregatesInput[]
    identifier?: StringWithAggregatesFilter<"VerificationToken"> | string
    token?: StringWithAggregatesFilter<"VerificationToken"> | string
    expires?: DateTimeWithAggregatesFilter<"VerificationToken"> | Date | string
  }

  export type AnalysisProjectWhereInput = {
    AND?: AnalysisProjectWhereInput | AnalysisProjectWhereInput[]
    OR?: AnalysisProjectWhereInput[]
    NOT?: AnalysisProjectWhereInput | AnalysisProjectWhereInput[]
    id?: StringFilter<"AnalysisProject"> | string
    name?: StringFilter<"AnalysisProject"> | string
    description?: StringNullableFilter<"AnalysisProject"> | string | null
    githubOwner?: StringFilter<"AnalysisProject"> | string
    githubRepo?: StringFilter<"AnalysisProject"> | string
    githubUrl?: StringFilter<"AnalysisProject"> | string
    language?: StringNullableFilter<"AnalysisProject"> | string | null
    framework?: StringNullableFilter<"AnalysisProject"> | string | null
    size?: StringNullableFilter<"AnalysisProject"> | string | null
    complexity?: StringNullableFilter<"AnalysisProject"> | string | null
    hasTests?: BoolFilter<"AnalysisProject"> | boolean
    hasDocumentation?: BoolFilter<"AnalysisProject"> | boolean
    analysisConfig?: JsonFilter<"AnalysisProject">
    status?: StringFilter<"AnalysisProject"> | string
    totalSessions?: IntFilter<"AnalysisProject"> | number
    lastAnalyzedAt?: DateTimeNullableFilter<"AnalysisProject"> | Date | string | null
    userId?: StringFilter<"AnalysisProject"> | string
    createdAt?: DateTimeFilter<"AnalysisProject"> | Date | string
    updatedAt?: DateTimeFilter<"AnalysisProject"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    analysisSessions?: AnalysisSessionListRelationFilter
  }

  export type AnalysisProjectOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    githubOwner?: SortOrder
    githubRepo?: SortOrder
    githubUrl?: SortOrder
    language?: SortOrderInput | SortOrder
    framework?: SortOrderInput | SortOrder
    size?: SortOrderInput | SortOrder
    complexity?: SortOrderInput | SortOrder
    hasTests?: SortOrder
    hasDocumentation?: SortOrder
    analysisConfig?: SortOrder
    status?: SortOrder
    totalSessions?: SortOrder
    lastAnalyzedAt?: SortOrderInput | SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserOrderByWithRelationInput
    analysisSessions?: AnalysisSessionOrderByRelationAggregateInput
  }

  export type AnalysisProjectWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    userId_githubOwner_githubRepo?: AnalysisProjectUserIdGithubOwnerGithubRepoCompoundUniqueInput
    AND?: AnalysisProjectWhereInput | AnalysisProjectWhereInput[]
    OR?: AnalysisProjectWhereInput[]
    NOT?: AnalysisProjectWhereInput | AnalysisProjectWhereInput[]
    name?: StringFilter<"AnalysisProject"> | string
    description?: StringNullableFilter<"AnalysisProject"> | string | null
    githubOwner?: StringFilter<"AnalysisProject"> | string
    githubRepo?: StringFilter<"AnalysisProject"> | string
    githubUrl?: StringFilter<"AnalysisProject"> | string
    language?: StringNullableFilter<"AnalysisProject"> | string | null
    framework?: StringNullableFilter<"AnalysisProject"> | string | null
    size?: StringNullableFilter<"AnalysisProject"> | string | null
    complexity?: StringNullableFilter<"AnalysisProject"> | string | null
    hasTests?: BoolFilter<"AnalysisProject"> | boolean
    hasDocumentation?: BoolFilter<"AnalysisProject"> | boolean
    analysisConfig?: JsonFilter<"AnalysisProject">
    status?: StringFilter<"AnalysisProject"> | string
    totalSessions?: IntFilter<"AnalysisProject"> | number
    lastAnalyzedAt?: DateTimeNullableFilter<"AnalysisProject"> | Date | string | null
    userId?: StringFilter<"AnalysisProject"> | string
    createdAt?: DateTimeFilter<"AnalysisProject"> | Date | string
    updatedAt?: DateTimeFilter<"AnalysisProject"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    analysisSessions?: AnalysisSessionListRelationFilter
  }, "id" | "userId_githubOwner_githubRepo">

  export type AnalysisProjectOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    githubOwner?: SortOrder
    githubRepo?: SortOrder
    githubUrl?: SortOrder
    language?: SortOrderInput | SortOrder
    framework?: SortOrderInput | SortOrder
    size?: SortOrderInput | SortOrder
    complexity?: SortOrderInput | SortOrder
    hasTests?: SortOrder
    hasDocumentation?: SortOrder
    analysisConfig?: SortOrder
    status?: SortOrder
    totalSessions?: SortOrder
    lastAnalyzedAt?: SortOrderInput | SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: AnalysisProjectCountOrderByAggregateInput
    _avg?: AnalysisProjectAvgOrderByAggregateInput
    _max?: AnalysisProjectMaxOrderByAggregateInput
    _min?: AnalysisProjectMinOrderByAggregateInput
    _sum?: AnalysisProjectSumOrderByAggregateInput
  }

  export type AnalysisProjectScalarWhereWithAggregatesInput = {
    AND?: AnalysisProjectScalarWhereWithAggregatesInput | AnalysisProjectScalarWhereWithAggregatesInput[]
    OR?: AnalysisProjectScalarWhereWithAggregatesInput[]
    NOT?: AnalysisProjectScalarWhereWithAggregatesInput | AnalysisProjectScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AnalysisProject"> | string
    name?: StringWithAggregatesFilter<"AnalysisProject"> | string
    description?: StringNullableWithAggregatesFilter<"AnalysisProject"> | string | null
    githubOwner?: StringWithAggregatesFilter<"AnalysisProject"> | string
    githubRepo?: StringWithAggregatesFilter<"AnalysisProject"> | string
    githubUrl?: StringWithAggregatesFilter<"AnalysisProject"> | string
    language?: StringNullableWithAggregatesFilter<"AnalysisProject"> | string | null
    framework?: StringNullableWithAggregatesFilter<"AnalysisProject"> | string | null
    size?: StringNullableWithAggregatesFilter<"AnalysisProject"> | string | null
    complexity?: StringNullableWithAggregatesFilter<"AnalysisProject"> | string | null
    hasTests?: BoolWithAggregatesFilter<"AnalysisProject"> | boolean
    hasDocumentation?: BoolWithAggregatesFilter<"AnalysisProject"> | boolean
    analysisConfig?: JsonWithAggregatesFilter<"AnalysisProject">
    status?: StringWithAggregatesFilter<"AnalysisProject"> | string
    totalSessions?: IntWithAggregatesFilter<"AnalysisProject"> | number
    lastAnalyzedAt?: DateTimeNullableWithAggregatesFilter<"AnalysisProject"> | Date | string | null
    userId?: StringWithAggregatesFilter<"AnalysisProject"> | string
    createdAt?: DateTimeWithAggregatesFilter<"AnalysisProject"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"AnalysisProject"> | Date | string
  }

  export type AnalysisSessionWhereInput = {
    AND?: AnalysisSessionWhereInput | AnalysisSessionWhereInput[]
    OR?: AnalysisSessionWhereInput[]
    NOT?: AnalysisSessionWhereInput | AnalysisSessionWhereInput[]
    id?: StringFilter<"AnalysisSession"> | string
    name?: StringNullableFilter<"AnalysisSession"> | string | null
    description?: StringNullableFilter<"AnalysisSession"> | string | null
    analysisType?: StringFilter<"AnalysisSession"> | string
    analysisDepth?: StringFilter<"AnalysisSession"> | string
    config?: JsonFilter<"AnalysisSession">
    status?: StringFilter<"AnalysisSession"> | string
    progress?: FloatFilter<"AnalysisSession"> | number
    startTime?: DateTimeFilter<"AnalysisSession"> | Date | string
    endTime?: DateTimeNullableFilter<"AnalysisSession"> | Date | string | null
    estimatedDuration?: IntNullableFilter<"AnalysisSession"> | number | null
    totalTasks?: IntFilter<"AnalysisSession"> | number
    completedTasks?: IntFilter<"AnalysisSession"> | number
    failedTasks?: IntFilter<"AnalysisSession"> | number
    totalCost?: DecimalFilter<"AnalysisSession"> | Decimal | DecimalJsLike | number | string
    totalTokens?: IntFilter<"AnalysisSession"> | number
    projectId?: StringFilter<"AnalysisSession"> | string
    userId?: StringFilter<"AnalysisSession"> | string
    createdAt?: DateTimeFilter<"AnalysisSession"> | Date | string
    updatedAt?: DateTimeFilter<"AnalysisSession"> | Date | string
    project?: XOR<AnalysisProjectScalarRelationFilter, AnalysisProjectWhereInput>
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    agentTasks?: AgentTaskListRelationFilter
    analysisResults?: AnalysisResultListRelationFilter
  }

  export type AnalysisSessionOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    analysisType?: SortOrder
    analysisDepth?: SortOrder
    config?: SortOrder
    status?: SortOrder
    progress?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrderInput | SortOrder
    estimatedDuration?: SortOrderInput | SortOrder
    totalTasks?: SortOrder
    completedTasks?: SortOrder
    failedTasks?: SortOrder
    totalCost?: SortOrder
    totalTokens?: SortOrder
    projectId?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    project?: AnalysisProjectOrderByWithRelationInput
    user?: UserOrderByWithRelationInput
    agentTasks?: AgentTaskOrderByRelationAggregateInput
    analysisResults?: AnalysisResultOrderByRelationAggregateInput
  }

  export type AnalysisSessionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AnalysisSessionWhereInput | AnalysisSessionWhereInput[]
    OR?: AnalysisSessionWhereInput[]
    NOT?: AnalysisSessionWhereInput | AnalysisSessionWhereInput[]
    name?: StringNullableFilter<"AnalysisSession"> | string | null
    description?: StringNullableFilter<"AnalysisSession"> | string | null
    analysisType?: StringFilter<"AnalysisSession"> | string
    analysisDepth?: StringFilter<"AnalysisSession"> | string
    config?: JsonFilter<"AnalysisSession">
    status?: StringFilter<"AnalysisSession"> | string
    progress?: FloatFilter<"AnalysisSession"> | number
    startTime?: DateTimeFilter<"AnalysisSession"> | Date | string
    endTime?: DateTimeNullableFilter<"AnalysisSession"> | Date | string | null
    estimatedDuration?: IntNullableFilter<"AnalysisSession"> | number | null
    totalTasks?: IntFilter<"AnalysisSession"> | number
    completedTasks?: IntFilter<"AnalysisSession"> | number
    failedTasks?: IntFilter<"AnalysisSession"> | number
    totalCost?: DecimalFilter<"AnalysisSession"> | Decimal | DecimalJsLike | number | string
    totalTokens?: IntFilter<"AnalysisSession"> | number
    projectId?: StringFilter<"AnalysisSession"> | string
    userId?: StringFilter<"AnalysisSession"> | string
    createdAt?: DateTimeFilter<"AnalysisSession"> | Date | string
    updatedAt?: DateTimeFilter<"AnalysisSession"> | Date | string
    project?: XOR<AnalysisProjectScalarRelationFilter, AnalysisProjectWhereInput>
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    agentTasks?: AgentTaskListRelationFilter
    analysisResults?: AnalysisResultListRelationFilter
  }, "id">

  export type AnalysisSessionOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    analysisType?: SortOrder
    analysisDepth?: SortOrder
    config?: SortOrder
    status?: SortOrder
    progress?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrderInput | SortOrder
    estimatedDuration?: SortOrderInput | SortOrder
    totalTasks?: SortOrder
    completedTasks?: SortOrder
    failedTasks?: SortOrder
    totalCost?: SortOrder
    totalTokens?: SortOrder
    projectId?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: AnalysisSessionCountOrderByAggregateInput
    _avg?: AnalysisSessionAvgOrderByAggregateInput
    _max?: AnalysisSessionMaxOrderByAggregateInput
    _min?: AnalysisSessionMinOrderByAggregateInput
    _sum?: AnalysisSessionSumOrderByAggregateInput
  }

  export type AnalysisSessionScalarWhereWithAggregatesInput = {
    AND?: AnalysisSessionScalarWhereWithAggregatesInput | AnalysisSessionScalarWhereWithAggregatesInput[]
    OR?: AnalysisSessionScalarWhereWithAggregatesInput[]
    NOT?: AnalysisSessionScalarWhereWithAggregatesInput | AnalysisSessionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AnalysisSession"> | string
    name?: StringNullableWithAggregatesFilter<"AnalysisSession"> | string | null
    description?: StringNullableWithAggregatesFilter<"AnalysisSession"> | string | null
    analysisType?: StringWithAggregatesFilter<"AnalysisSession"> | string
    analysisDepth?: StringWithAggregatesFilter<"AnalysisSession"> | string
    config?: JsonWithAggregatesFilter<"AnalysisSession">
    status?: StringWithAggregatesFilter<"AnalysisSession"> | string
    progress?: FloatWithAggregatesFilter<"AnalysisSession"> | number
    startTime?: DateTimeWithAggregatesFilter<"AnalysisSession"> | Date | string
    endTime?: DateTimeNullableWithAggregatesFilter<"AnalysisSession"> | Date | string | null
    estimatedDuration?: IntNullableWithAggregatesFilter<"AnalysisSession"> | number | null
    totalTasks?: IntWithAggregatesFilter<"AnalysisSession"> | number
    completedTasks?: IntWithAggregatesFilter<"AnalysisSession"> | number
    failedTasks?: IntWithAggregatesFilter<"AnalysisSession"> | number
    totalCost?: DecimalWithAggregatesFilter<"AnalysisSession"> | Decimal | DecimalJsLike | number | string
    totalTokens?: IntWithAggregatesFilter<"AnalysisSession"> | number
    projectId?: StringWithAggregatesFilter<"AnalysisSession"> | string
    userId?: StringWithAggregatesFilter<"AnalysisSession"> | string
    createdAt?: DateTimeWithAggregatesFilter<"AnalysisSession"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"AnalysisSession"> | Date | string
  }

  export type AgentTaskWhereInput = {
    AND?: AgentTaskWhereInput | AgentTaskWhereInput[]
    OR?: AgentTaskWhereInput[]
    NOT?: AgentTaskWhereInput | AgentTaskWhereInput[]
    id?: StringFilter<"AgentTask"> | string
    type?: StringFilter<"AgentTask"> | string
    priority?: IntFilter<"AgentTask"> | number
    payload?: JsonFilter<"AgentTask">
    dependencies?: StringNullableListFilter<"AgentTask">
    assignedAgent?: StringNullableFilter<"AgentTask"> | string | null
    agentProvider?: StringNullableFilter<"AgentTask"> | string | null
    agentModel?: StringNullableFilter<"AgentTask"> | string | null
    status?: StringFilter<"AgentTask"> | string
    progress?: FloatFilter<"AgentTask"> | number
    startTime?: DateTimeNullableFilter<"AgentTask"> | Date | string | null
    endTime?: DateTimeNullableFilter<"AgentTask"> | Date | string | null
    result?: JsonNullableFilter<"AgentTask">
    error?: StringNullableFilter<"AgentTask"> | string | null
    tokensUsed?: IntFilter<"AgentTask"> | number
    cost?: DecimalFilter<"AgentTask"> | Decimal | DecimalJsLike | number | string
    sessionId?: StringFilter<"AgentTask"> | string
    createdAt?: DateTimeFilter<"AgentTask"> | Date | string
    updatedAt?: DateTimeFilter<"AgentTask"> | Date | string
    session?: XOR<AnalysisSessionScalarRelationFilter, AnalysisSessionWhereInput>
  }

  export type AgentTaskOrderByWithRelationInput = {
    id?: SortOrder
    type?: SortOrder
    priority?: SortOrder
    payload?: SortOrder
    dependencies?: SortOrder
    assignedAgent?: SortOrderInput | SortOrder
    agentProvider?: SortOrderInput | SortOrder
    agentModel?: SortOrderInput | SortOrder
    status?: SortOrder
    progress?: SortOrder
    startTime?: SortOrderInput | SortOrder
    endTime?: SortOrderInput | SortOrder
    result?: SortOrderInput | SortOrder
    error?: SortOrderInput | SortOrder
    tokensUsed?: SortOrder
    cost?: SortOrder
    sessionId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    session?: AnalysisSessionOrderByWithRelationInput
  }

  export type AgentTaskWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AgentTaskWhereInput | AgentTaskWhereInput[]
    OR?: AgentTaskWhereInput[]
    NOT?: AgentTaskWhereInput | AgentTaskWhereInput[]
    type?: StringFilter<"AgentTask"> | string
    priority?: IntFilter<"AgentTask"> | number
    payload?: JsonFilter<"AgentTask">
    dependencies?: StringNullableListFilter<"AgentTask">
    assignedAgent?: StringNullableFilter<"AgentTask"> | string | null
    agentProvider?: StringNullableFilter<"AgentTask"> | string | null
    agentModel?: StringNullableFilter<"AgentTask"> | string | null
    status?: StringFilter<"AgentTask"> | string
    progress?: FloatFilter<"AgentTask"> | number
    startTime?: DateTimeNullableFilter<"AgentTask"> | Date | string | null
    endTime?: DateTimeNullableFilter<"AgentTask"> | Date | string | null
    result?: JsonNullableFilter<"AgentTask">
    error?: StringNullableFilter<"AgentTask"> | string | null
    tokensUsed?: IntFilter<"AgentTask"> | number
    cost?: DecimalFilter<"AgentTask"> | Decimal | DecimalJsLike | number | string
    sessionId?: StringFilter<"AgentTask"> | string
    createdAt?: DateTimeFilter<"AgentTask"> | Date | string
    updatedAt?: DateTimeFilter<"AgentTask"> | Date | string
    session?: XOR<AnalysisSessionScalarRelationFilter, AnalysisSessionWhereInput>
  }, "id">

  export type AgentTaskOrderByWithAggregationInput = {
    id?: SortOrder
    type?: SortOrder
    priority?: SortOrder
    payload?: SortOrder
    dependencies?: SortOrder
    assignedAgent?: SortOrderInput | SortOrder
    agentProvider?: SortOrderInput | SortOrder
    agentModel?: SortOrderInput | SortOrder
    status?: SortOrder
    progress?: SortOrder
    startTime?: SortOrderInput | SortOrder
    endTime?: SortOrderInput | SortOrder
    result?: SortOrderInput | SortOrder
    error?: SortOrderInput | SortOrder
    tokensUsed?: SortOrder
    cost?: SortOrder
    sessionId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: AgentTaskCountOrderByAggregateInput
    _avg?: AgentTaskAvgOrderByAggregateInput
    _max?: AgentTaskMaxOrderByAggregateInput
    _min?: AgentTaskMinOrderByAggregateInput
    _sum?: AgentTaskSumOrderByAggregateInput
  }

  export type AgentTaskScalarWhereWithAggregatesInput = {
    AND?: AgentTaskScalarWhereWithAggregatesInput | AgentTaskScalarWhereWithAggregatesInput[]
    OR?: AgentTaskScalarWhereWithAggregatesInput[]
    NOT?: AgentTaskScalarWhereWithAggregatesInput | AgentTaskScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AgentTask"> | string
    type?: StringWithAggregatesFilter<"AgentTask"> | string
    priority?: IntWithAggregatesFilter<"AgentTask"> | number
    payload?: JsonWithAggregatesFilter<"AgentTask">
    dependencies?: StringNullableListFilter<"AgentTask">
    assignedAgent?: StringNullableWithAggregatesFilter<"AgentTask"> | string | null
    agentProvider?: StringNullableWithAggregatesFilter<"AgentTask"> | string | null
    agentModel?: StringNullableWithAggregatesFilter<"AgentTask"> | string | null
    status?: StringWithAggregatesFilter<"AgentTask"> | string
    progress?: FloatWithAggregatesFilter<"AgentTask"> | number
    startTime?: DateTimeNullableWithAggregatesFilter<"AgentTask"> | Date | string | null
    endTime?: DateTimeNullableWithAggregatesFilter<"AgentTask"> | Date | string | null
    result?: JsonNullableWithAggregatesFilter<"AgentTask">
    error?: StringNullableWithAggregatesFilter<"AgentTask"> | string | null
    tokensUsed?: IntWithAggregatesFilter<"AgentTask"> | number
    cost?: DecimalWithAggregatesFilter<"AgentTask"> | Decimal | DecimalJsLike | number | string
    sessionId?: StringWithAggregatesFilter<"AgentTask"> | string
    createdAt?: DateTimeWithAggregatesFilter<"AgentTask"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"AgentTask"> | Date | string
  }

  export type AnalysisResultWhereInput = {
    AND?: AnalysisResultWhereInput | AnalysisResultWhereInput[]
    OR?: AnalysisResultWhereInput[]
    NOT?: AnalysisResultWhereInput | AnalysisResultWhereInput[]
    id?: StringFilter<"AnalysisResult"> | string
    type?: StringFilter<"AnalysisResult"> | string
    category?: StringFilter<"AnalysisResult"> | string
    severity?: StringFilter<"AnalysisResult"> | string
    title?: StringFilter<"AnalysisResult"> | string
    description?: StringFilter<"AnalysisResult"> | string
    file?: StringNullableFilter<"AnalysisResult"> | string | null
    line?: IntNullableFilter<"AnalysisResult"> | number | null
    column?: IntNullableFilter<"AnalysisResult"> | number | null
    codeSnippet?: StringNullableFilter<"AnalysisResult"> | string | null
    suggestion?: StringNullableFilter<"AnalysisResult"> | string | null
    ruleId?: StringNullableFilter<"AnalysisResult"> | string | null
    framework?: StringNullableFilter<"AnalysisResult"> | string | null
    language?: StringNullableFilter<"AnalysisResult"> | string | null
    confidence?: FloatFilter<"AnalysisResult"> | number
    impact?: StringNullableFilter<"AnalysisResult"> | string | null
    effort?: StringNullableFilter<"AnalysisResult"> | string | null
    fixable?: BoolFilter<"AnalysisResult"> | boolean
    fixSuggestion?: StringNullableFilter<"AnalysisResult"> | string | null
    data?: JsonNullableFilter<"AnalysisResult">
    sessionId?: StringFilter<"AnalysisResult"> | string
    createdAt?: DateTimeFilter<"AnalysisResult"> | Date | string
    session?: XOR<AnalysisSessionScalarRelationFilter, AnalysisSessionWhereInput>
  }

  export type AnalysisResultOrderByWithRelationInput = {
    id?: SortOrder
    type?: SortOrder
    category?: SortOrder
    severity?: SortOrder
    title?: SortOrder
    description?: SortOrder
    file?: SortOrderInput | SortOrder
    line?: SortOrderInput | SortOrder
    column?: SortOrderInput | SortOrder
    codeSnippet?: SortOrderInput | SortOrder
    suggestion?: SortOrderInput | SortOrder
    ruleId?: SortOrderInput | SortOrder
    framework?: SortOrderInput | SortOrder
    language?: SortOrderInput | SortOrder
    confidence?: SortOrder
    impact?: SortOrderInput | SortOrder
    effort?: SortOrderInput | SortOrder
    fixable?: SortOrder
    fixSuggestion?: SortOrderInput | SortOrder
    data?: SortOrderInput | SortOrder
    sessionId?: SortOrder
    createdAt?: SortOrder
    session?: AnalysisSessionOrderByWithRelationInput
  }

  export type AnalysisResultWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AnalysisResultWhereInput | AnalysisResultWhereInput[]
    OR?: AnalysisResultWhereInput[]
    NOT?: AnalysisResultWhereInput | AnalysisResultWhereInput[]
    type?: StringFilter<"AnalysisResult"> | string
    category?: StringFilter<"AnalysisResult"> | string
    severity?: StringFilter<"AnalysisResult"> | string
    title?: StringFilter<"AnalysisResult"> | string
    description?: StringFilter<"AnalysisResult"> | string
    file?: StringNullableFilter<"AnalysisResult"> | string | null
    line?: IntNullableFilter<"AnalysisResult"> | number | null
    column?: IntNullableFilter<"AnalysisResult"> | number | null
    codeSnippet?: StringNullableFilter<"AnalysisResult"> | string | null
    suggestion?: StringNullableFilter<"AnalysisResult"> | string | null
    ruleId?: StringNullableFilter<"AnalysisResult"> | string | null
    framework?: StringNullableFilter<"AnalysisResult"> | string | null
    language?: StringNullableFilter<"AnalysisResult"> | string | null
    confidence?: FloatFilter<"AnalysisResult"> | number
    impact?: StringNullableFilter<"AnalysisResult"> | string | null
    effort?: StringNullableFilter<"AnalysisResult"> | string | null
    fixable?: BoolFilter<"AnalysisResult"> | boolean
    fixSuggestion?: StringNullableFilter<"AnalysisResult"> | string | null
    data?: JsonNullableFilter<"AnalysisResult">
    sessionId?: StringFilter<"AnalysisResult"> | string
    createdAt?: DateTimeFilter<"AnalysisResult"> | Date | string
    session?: XOR<AnalysisSessionScalarRelationFilter, AnalysisSessionWhereInput>
  }, "id">

  export type AnalysisResultOrderByWithAggregationInput = {
    id?: SortOrder
    type?: SortOrder
    category?: SortOrder
    severity?: SortOrder
    title?: SortOrder
    description?: SortOrder
    file?: SortOrderInput | SortOrder
    line?: SortOrderInput | SortOrder
    column?: SortOrderInput | SortOrder
    codeSnippet?: SortOrderInput | SortOrder
    suggestion?: SortOrderInput | SortOrder
    ruleId?: SortOrderInput | SortOrder
    framework?: SortOrderInput | SortOrder
    language?: SortOrderInput | SortOrder
    confidence?: SortOrder
    impact?: SortOrderInput | SortOrder
    effort?: SortOrderInput | SortOrder
    fixable?: SortOrder
    fixSuggestion?: SortOrderInput | SortOrder
    data?: SortOrderInput | SortOrder
    sessionId?: SortOrder
    createdAt?: SortOrder
    _count?: AnalysisResultCountOrderByAggregateInput
    _avg?: AnalysisResultAvgOrderByAggregateInput
    _max?: AnalysisResultMaxOrderByAggregateInput
    _min?: AnalysisResultMinOrderByAggregateInput
    _sum?: AnalysisResultSumOrderByAggregateInput
  }

  export type AnalysisResultScalarWhereWithAggregatesInput = {
    AND?: AnalysisResultScalarWhereWithAggregatesInput | AnalysisResultScalarWhereWithAggregatesInput[]
    OR?: AnalysisResultScalarWhereWithAggregatesInput[]
    NOT?: AnalysisResultScalarWhereWithAggregatesInput | AnalysisResultScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AnalysisResult"> | string
    type?: StringWithAggregatesFilter<"AnalysisResult"> | string
    category?: StringWithAggregatesFilter<"AnalysisResult"> | string
    severity?: StringWithAggregatesFilter<"AnalysisResult"> | string
    title?: StringWithAggregatesFilter<"AnalysisResult"> | string
    description?: StringWithAggregatesFilter<"AnalysisResult"> | string
    file?: StringNullableWithAggregatesFilter<"AnalysisResult"> | string | null
    line?: IntNullableWithAggregatesFilter<"AnalysisResult"> | number | null
    column?: IntNullableWithAggregatesFilter<"AnalysisResult"> | number | null
    codeSnippet?: StringNullableWithAggregatesFilter<"AnalysisResult"> | string | null
    suggestion?: StringNullableWithAggregatesFilter<"AnalysisResult"> | string | null
    ruleId?: StringNullableWithAggregatesFilter<"AnalysisResult"> | string | null
    framework?: StringNullableWithAggregatesFilter<"AnalysisResult"> | string | null
    language?: StringNullableWithAggregatesFilter<"AnalysisResult"> | string | null
    confidence?: FloatWithAggregatesFilter<"AnalysisResult"> | number
    impact?: StringNullableWithAggregatesFilter<"AnalysisResult"> | string | null
    effort?: StringNullableWithAggregatesFilter<"AnalysisResult"> | string | null
    fixable?: BoolWithAggregatesFilter<"AnalysisResult"> | boolean
    fixSuggestion?: StringNullableWithAggregatesFilter<"AnalysisResult"> | string | null
    data?: JsonNullableWithAggregatesFilter<"AnalysisResult">
    sessionId?: StringWithAggregatesFilter<"AnalysisResult"> | string
    createdAt?: DateTimeWithAggregatesFilter<"AnalysisResult"> | Date | string
  }

  export type ProviderUsageStatsWhereInput = {
    AND?: ProviderUsageStatsWhereInput | ProviderUsageStatsWhereInput[]
    OR?: ProviderUsageStatsWhereInput[]
    NOT?: ProviderUsageStatsWhereInput | ProviderUsageStatsWhereInput[]
    id?: StringFilter<"ProviderUsageStats"> | string
    provider?: StringFilter<"ProviderUsageStats"> | string
    model?: StringFilter<"ProviderUsageStats"> | string
    requestCount?: IntFilter<"ProviderUsageStats"> | number
    successCount?: IntFilter<"ProviderUsageStats"> | number
    errorCount?: IntFilter<"ProviderUsageStats"> | number
    totalTokens?: IntFilter<"ProviderUsageStats"> | number
    promptTokens?: IntFilter<"ProviderUsageStats"> | number
    completionTokens?: IntFilter<"ProviderUsageStats"> | number
    totalCost?: DecimalFilter<"ProviderUsageStats"> | Decimal | DecimalJsLike | number | string
    avgLatency?: FloatFilter<"ProviderUsageStats"> | number
    minLatency?: FloatFilter<"ProviderUsageStats"> | number
    maxLatency?: FloatFilter<"ProviderUsageStats"> | number
    date?: DateTimeFilter<"ProviderUsageStats"> | Date | string
    period?: StringFilter<"ProviderUsageStats"> | string
    userId?: StringFilter<"ProviderUsageStats"> | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type ProviderUsageStatsOrderByWithRelationInput = {
    id?: SortOrder
    provider?: SortOrder
    model?: SortOrder
    requestCount?: SortOrder
    successCount?: SortOrder
    errorCount?: SortOrder
    totalTokens?: SortOrder
    promptTokens?: SortOrder
    completionTokens?: SortOrder
    totalCost?: SortOrder
    avgLatency?: SortOrder
    minLatency?: SortOrder
    maxLatency?: SortOrder
    date?: SortOrder
    period?: SortOrder
    userId?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type ProviderUsageStatsWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    userId_provider_model_date_period?: ProviderUsageStatsUserIdProviderModelDatePeriodCompoundUniqueInput
    AND?: ProviderUsageStatsWhereInput | ProviderUsageStatsWhereInput[]
    OR?: ProviderUsageStatsWhereInput[]
    NOT?: ProviderUsageStatsWhereInput | ProviderUsageStatsWhereInput[]
    provider?: StringFilter<"ProviderUsageStats"> | string
    model?: StringFilter<"ProviderUsageStats"> | string
    requestCount?: IntFilter<"ProviderUsageStats"> | number
    successCount?: IntFilter<"ProviderUsageStats"> | number
    errorCount?: IntFilter<"ProviderUsageStats"> | number
    totalTokens?: IntFilter<"ProviderUsageStats"> | number
    promptTokens?: IntFilter<"ProviderUsageStats"> | number
    completionTokens?: IntFilter<"ProviderUsageStats"> | number
    totalCost?: DecimalFilter<"ProviderUsageStats"> | Decimal | DecimalJsLike | number | string
    avgLatency?: FloatFilter<"ProviderUsageStats"> | number
    minLatency?: FloatFilter<"ProviderUsageStats"> | number
    maxLatency?: FloatFilter<"ProviderUsageStats"> | number
    date?: DateTimeFilter<"ProviderUsageStats"> | Date | string
    period?: StringFilter<"ProviderUsageStats"> | string
    userId?: StringFilter<"ProviderUsageStats"> | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "userId_provider_model_date_period">

  export type ProviderUsageStatsOrderByWithAggregationInput = {
    id?: SortOrder
    provider?: SortOrder
    model?: SortOrder
    requestCount?: SortOrder
    successCount?: SortOrder
    errorCount?: SortOrder
    totalTokens?: SortOrder
    promptTokens?: SortOrder
    completionTokens?: SortOrder
    totalCost?: SortOrder
    avgLatency?: SortOrder
    minLatency?: SortOrder
    maxLatency?: SortOrder
    date?: SortOrder
    period?: SortOrder
    userId?: SortOrder
    _count?: ProviderUsageStatsCountOrderByAggregateInput
    _avg?: ProviderUsageStatsAvgOrderByAggregateInput
    _max?: ProviderUsageStatsMaxOrderByAggregateInput
    _min?: ProviderUsageStatsMinOrderByAggregateInput
    _sum?: ProviderUsageStatsSumOrderByAggregateInput
  }

  export type ProviderUsageStatsScalarWhereWithAggregatesInput = {
    AND?: ProviderUsageStatsScalarWhereWithAggregatesInput | ProviderUsageStatsScalarWhereWithAggregatesInput[]
    OR?: ProviderUsageStatsScalarWhereWithAggregatesInput[]
    NOT?: ProviderUsageStatsScalarWhereWithAggregatesInput | ProviderUsageStatsScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ProviderUsageStats"> | string
    provider?: StringWithAggregatesFilter<"ProviderUsageStats"> | string
    model?: StringWithAggregatesFilter<"ProviderUsageStats"> | string
    requestCount?: IntWithAggregatesFilter<"ProviderUsageStats"> | number
    successCount?: IntWithAggregatesFilter<"ProviderUsageStats"> | number
    errorCount?: IntWithAggregatesFilter<"ProviderUsageStats"> | number
    totalTokens?: IntWithAggregatesFilter<"ProviderUsageStats"> | number
    promptTokens?: IntWithAggregatesFilter<"ProviderUsageStats"> | number
    completionTokens?: IntWithAggregatesFilter<"ProviderUsageStats"> | number
    totalCost?: DecimalWithAggregatesFilter<"ProviderUsageStats"> | Decimal | DecimalJsLike | number | string
    avgLatency?: FloatWithAggregatesFilter<"ProviderUsageStats"> | number
    minLatency?: FloatWithAggregatesFilter<"ProviderUsageStats"> | number
    maxLatency?: FloatWithAggregatesFilter<"ProviderUsageStats"> | number
    date?: DateTimeWithAggregatesFilter<"ProviderUsageStats"> | Date | string
    period?: StringWithAggregatesFilter<"ProviderUsageStats"> | string
    userId?: StringWithAggregatesFilter<"ProviderUsageStats"> | string
  }

  export type SystemMetricsWhereInput = {
    AND?: SystemMetricsWhereInput | SystemMetricsWhereInput[]
    OR?: SystemMetricsWhereInput[]
    NOT?: SystemMetricsWhereInput | SystemMetricsWhereInput[]
    id?: StringFilter<"SystemMetrics"> | string
    metricType?: StringFilter<"SystemMetrics"> | string
    name?: StringFilter<"SystemMetrics"> | string
    value?: FloatFilter<"SystemMetrics"> | number
    unit?: StringNullableFilter<"SystemMetrics"> | string | null
    category?: StringNullableFilter<"SystemMetrics"> | string | null
    source?: StringNullableFilter<"SystemMetrics"> | string | null
    metadata?: JsonNullableFilter<"SystemMetrics">
    timestamp?: DateTimeFilter<"SystemMetrics"> | Date | string
  }

  export type SystemMetricsOrderByWithRelationInput = {
    id?: SortOrder
    metricType?: SortOrder
    name?: SortOrder
    value?: SortOrder
    unit?: SortOrderInput | SortOrder
    category?: SortOrderInput | SortOrder
    source?: SortOrderInput | SortOrder
    metadata?: SortOrderInput | SortOrder
    timestamp?: SortOrder
  }

  export type SystemMetricsWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SystemMetricsWhereInput | SystemMetricsWhereInput[]
    OR?: SystemMetricsWhereInput[]
    NOT?: SystemMetricsWhereInput | SystemMetricsWhereInput[]
    metricType?: StringFilter<"SystemMetrics"> | string
    name?: StringFilter<"SystemMetrics"> | string
    value?: FloatFilter<"SystemMetrics"> | number
    unit?: StringNullableFilter<"SystemMetrics"> | string | null
    category?: StringNullableFilter<"SystemMetrics"> | string | null
    source?: StringNullableFilter<"SystemMetrics"> | string | null
    metadata?: JsonNullableFilter<"SystemMetrics">
    timestamp?: DateTimeFilter<"SystemMetrics"> | Date | string
  }, "id">

  export type SystemMetricsOrderByWithAggregationInput = {
    id?: SortOrder
    metricType?: SortOrder
    name?: SortOrder
    value?: SortOrder
    unit?: SortOrderInput | SortOrder
    category?: SortOrderInput | SortOrder
    source?: SortOrderInput | SortOrder
    metadata?: SortOrderInput | SortOrder
    timestamp?: SortOrder
    _count?: SystemMetricsCountOrderByAggregateInput
    _avg?: SystemMetricsAvgOrderByAggregateInput
    _max?: SystemMetricsMaxOrderByAggregateInput
    _min?: SystemMetricsMinOrderByAggregateInput
    _sum?: SystemMetricsSumOrderByAggregateInput
  }

  export type SystemMetricsScalarWhereWithAggregatesInput = {
    AND?: SystemMetricsScalarWhereWithAggregatesInput | SystemMetricsScalarWhereWithAggregatesInput[]
    OR?: SystemMetricsScalarWhereWithAggregatesInput[]
    NOT?: SystemMetricsScalarWhereWithAggregatesInput | SystemMetricsScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"SystemMetrics"> | string
    metricType?: StringWithAggregatesFilter<"SystemMetrics"> | string
    name?: StringWithAggregatesFilter<"SystemMetrics"> | string
    value?: FloatWithAggregatesFilter<"SystemMetrics"> | number
    unit?: StringNullableWithAggregatesFilter<"SystemMetrics"> | string | null
    category?: StringNullableWithAggregatesFilter<"SystemMetrics"> | string | null
    source?: StringNullableWithAggregatesFilter<"SystemMetrics"> | string | null
    metadata?: JsonNullableWithAggregatesFilter<"SystemMetrics">
    timestamp?: DateTimeWithAggregatesFilter<"SystemMetrics"> | Date | string
  }

  export type ErrorLogWhereInput = {
    AND?: ErrorLogWhereInput | ErrorLogWhereInput[]
    OR?: ErrorLogWhereInput[]
    NOT?: ErrorLogWhereInput | ErrorLogWhereInput[]
    id?: StringFilter<"ErrorLog"> | string
    errorType?: StringFilter<"ErrorLog"> | string
    errorCode?: StringNullableFilter<"ErrorLog"> | string | null
    message?: StringFilter<"ErrorLog"> | string
    stack?: StringNullableFilter<"ErrorLog"> | string | null
    source?: StringNullableFilter<"ErrorLog"> | string | null
    userId?: StringNullableFilter<"ErrorLog"> | string | null
    sessionId?: StringNullableFilter<"ErrorLog"> | string | null
    taskId?: StringNullableFilter<"ErrorLog"> | string | null
    requestId?: StringNullableFilter<"ErrorLog"> | string | null
    userAgent?: StringNullableFilter<"ErrorLog"> | string | null
    ipAddress?: StringNullableFilter<"ErrorLog"> | string | null
    metadata?: JsonNullableFilter<"ErrorLog">
    timestamp?: DateTimeFilter<"ErrorLog"> | Date | string
  }

  export type ErrorLogOrderByWithRelationInput = {
    id?: SortOrder
    errorType?: SortOrder
    errorCode?: SortOrderInput | SortOrder
    message?: SortOrder
    stack?: SortOrderInput | SortOrder
    source?: SortOrderInput | SortOrder
    userId?: SortOrderInput | SortOrder
    sessionId?: SortOrderInput | SortOrder
    taskId?: SortOrderInput | SortOrder
    requestId?: SortOrderInput | SortOrder
    userAgent?: SortOrderInput | SortOrder
    ipAddress?: SortOrderInput | SortOrder
    metadata?: SortOrderInput | SortOrder
    timestamp?: SortOrder
  }

  export type ErrorLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ErrorLogWhereInput | ErrorLogWhereInput[]
    OR?: ErrorLogWhereInput[]
    NOT?: ErrorLogWhereInput | ErrorLogWhereInput[]
    errorType?: StringFilter<"ErrorLog"> | string
    errorCode?: StringNullableFilter<"ErrorLog"> | string | null
    message?: StringFilter<"ErrorLog"> | string
    stack?: StringNullableFilter<"ErrorLog"> | string | null
    source?: StringNullableFilter<"ErrorLog"> | string | null
    userId?: StringNullableFilter<"ErrorLog"> | string | null
    sessionId?: StringNullableFilter<"ErrorLog"> | string | null
    taskId?: StringNullableFilter<"ErrorLog"> | string | null
    requestId?: StringNullableFilter<"ErrorLog"> | string | null
    userAgent?: StringNullableFilter<"ErrorLog"> | string | null
    ipAddress?: StringNullableFilter<"ErrorLog"> | string | null
    metadata?: JsonNullableFilter<"ErrorLog">
    timestamp?: DateTimeFilter<"ErrorLog"> | Date | string
  }, "id">

  export type ErrorLogOrderByWithAggregationInput = {
    id?: SortOrder
    errorType?: SortOrder
    errorCode?: SortOrderInput | SortOrder
    message?: SortOrder
    stack?: SortOrderInput | SortOrder
    source?: SortOrderInput | SortOrder
    userId?: SortOrderInput | SortOrder
    sessionId?: SortOrderInput | SortOrder
    taskId?: SortOrderInput | SortOrder
    requestId?: SortOrderInput | SortOrder
    userAgent?: SortOrderInput | SortOrder
    ipAddress?: SortOrderInput | SortOrder
    metadata?: SortOrderInput | SortOrder
    timestamp?: SortOrder
    _count?: ErrorLogCountOrderByAggregateInput
    _max?: ErrorLogMaxOrderByAggregateInput
    _min?: ErrorLogMinOrderByAggregateInput
  }

  export type ErrorLogScalarWhereWithAggregatesInput = {
    AND?: ErrorLogScalarWhereWithAggregatesInput | ErrorLogScalarWhereWithAggregatesInput[]
    OR?: ErrorLogScalarWhereWithAggregatesInput[]
    NOT?: ErrorLogScalarWhereWithAggregatesInput | ErrorLogScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ErrorLog"> | string
    errorType?: StringWithAggregatesFilter<"ErrorLog"> | string
    errorCode?: StringNullableWithAggregatesFilter<"ErrorLog"> | string | null
    message?: StringWithAggregatesFilter<"ErrorLog"> | string
    stack?: StringNullableWithAggregatesFilter<"ErrorLog"> | string | null
    source?: StringNullableWithAggregatesFilter<"ErrorLog"> | string | null
    userId?: StringNullableWithAggregatesFilter<"ErrorLog"> | string | null
    sessionId?: StringNullableWithAggregatesFilter<"ErrorLog"> | string | null
    taskId?: StringNullableWithAggregatesFilter<"ErrorLog"> | string | null
    requestId?: StringNullableWithAggregatesFilter<"ErrorLog"> | string | null
    userAgent?: StringNullableWithAggregatesFilter<"ErrorLog"> | string | null
    ipAddress?: StringNullableWithAggregatesFilter<"ErrorLog"> | string | null
    metadata?: JsonNullableWithAggregatesFilter<"ErrorLog">
    timestamp?: DateTimeWithAggregatesFilter<"ErrorLog"> | Date | string
  }

  export type AgentConfigurationWhereInput = {
    AND?: AgentConfigurationWhereInput | AgentConfigurationWhereInput[]
    OR?: AgentConfigurationWhereInput[]
    NOT?: AgentConfigurationWhereInput | AgentConfigurationWhereInput[]
    id?: StringFilter<"AgentConfiguration"> | string
    name?: StringFilter<"AgentConfiguration"> | string
    description?: StringNullableFilter<"AgentConfiguration"> | string | null
    version?: StringFilter<"AgentConfiguration"> | string
    agentType?: StringFilter<"AgentConfiguration"> | string
    provider?: StringFilter<"AgentConfiguration"> | string
    model?: StringFilter<"AgentConfiguration"> | string
    temperature?: FloatFilter<"AgentConfiguration"> | number
    maxTokens?: IntFilter<"AgentConfiguration"> | number
    timeout?: IntFilter<"AgentConfiguration"> | number
    retries?: IntFilter<"AgentConfiguration"> | number
    config?: JsonFilter<"AgentConfiguration">
    isActive?: BoolFilter<"AgentConfiguration"> | boolean
    isDefault?: BoolFilter<"AgentConfiguration"> | boolean
    createdAt?: DateTimeFilter<"AgentConfiguration"> | Date | string
    updatedAt?: DateTimeFilter<"AgentConfiguration"> | Date | string
  }

  export type AgentConfigurationOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    version?: SortOrder
    agentType?: SortOrder
    provider?: SortOrder
    model?: SortOrder
    temperature?: SortOrder
    maxTokens?: SortOrder
    timeout?: SortOrder
    retries?: SortOrder
    config?: SortOrder
    isActive?: SortOrder
    isDefault?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AgentConfigurationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    name?: string
    AND?: AgentConfigurationWhereInput | AgentConfigurationWhereInput[]
    OR?: AgentConfigurationWhereInput[]
    NOT?: AgentConfigurationWhereInput | AgentConfigurationWhereInput[]
    description?: StringNullableFilter<"AgentConfiguration"> | string | null
    version?: StringFilter<"AgentConfiguration"> | string
    agentType?: StringFilter<"AgentConfiguration"> | string
    provider?: StringFilter<"AgentConfiguration"> | string
    model?: StringFilter<"AgentConfiguration"> | string
    temperature?: FloatFilter<"AgentConfiguration"> | number
    maxTokens?: IntFilter<"AgentConfiguration"> | number
    timeout?: IntFilter<"AgentConfiguration"> | number
    retries?: IntFilter<"AgentConfiguration"> | number
    config?: JsonFilter<"AgentConfiguration">
    isActive?: BoolFilter<"AgentConfiguration"> | boolean
    isDefault?: BoolFilter<"AgentConfiguration"> | boolean
    createdAt?: DateTimeFilter<"AgentConfiguration"> | Date | string
    updatedAt?: DateTimeFilter<"AgentConfiguration"> | Date | string
  }, "id" | "name">

  export type AgentConfigurationOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    version?: SortOrder
    agentType?: SortOrder
    provider?: SortOrder
    model?: SortOrder
    temperature?: SortOrder
    maxTokens?: SortOrder
    timeout?: SortOrder
    retries?: SortOrder
    config?: SortOrder
    isActive?: SortOrder
    isDefault?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: AgentConfigurationCountOrderByAggregateInput
    _avg?: AgentConfigurationAvgOrderByAggregateInput
    _max?: AgentConfigurationMaxOrderByAggregateInput
    _min?: AgentConfigurationMinOrderByAggregateInput
    _sum?: AgentConfigurationSumOrderByAggregateInput
  }

  export type AgentConfigurationScalarWhereWithAggregatesInput = {
    AND?: AgentConfigurationScalarWhereWithAggregatesInput | AgentConfigurationScalarWhereWithAggregatesInput[]
    OR?: AgentConfigurationScalarWhereWithAggregatesInput[]
    NOT?: AgentConfigurationScalarWhereWithAggregatesInput | AgentConfigurationScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AgentConfiguration"> | string
    name?: StringWithAggregatesFilter<"AgentConfiguration"> | string
    description?: StringNullableWithAggregatesFilter<"AgentConfiguration"> | string | null
    version?: StringWithAggregatesFilter<"AgentConfiguration"> | string
    agentType?: StringWithAggregatesFilter<"AgentConfiguration"> | string
    provider?: StringWithAggregatesFilter<"AgentConfiguration"> | string
    model?: StringWithAggregatesFilter<"AgentConfiguration"> | string
    temperature?: FloatWithAggregatesFilter<"AgentConfiguration"> | number
    maxTokens?: IntWithAggregatesFilter<"AgentConfiguration"> | number
    timeout?: IntWithAggregatesFilter<"AgentConfiguration"> | number
    retries?: IntWithAggregatesFilter<"AgentConfiguration"> | number
    config?: JsonWithAggregatesFilter<"AgentConfiguration">
    isActive?: BoolWithAggregatesFilter<"AgentConfiguration"> | boolean
    isDefault?: BoolWithAggregatesFilter<"AgentConfiguration"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"AgentConfiguration"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"AgentConfiguration"> | Date | string
  }

  export type AccountCreateInput = {
    id?: string
    type: string
    provider: string
    providerAccountId: string
    refresh_token?: string | null
    access_token?: string | null
    expires_at?: number | null
    token_type?: string | null
    scope?: string | null
    id_token?: string | null
    session_state?: string | null
    user: UserCreateNestedOneWithoutAccountsInput
  }

  export type AccountUncheckedCreateInput = {
    id?: string
    userId: string
    type: string
    provider: string
    providerAccountId: string
    refresh_token?: string | null
    access_token?: string | null
    expires_at?: number | null
    token_type?: string | null
    scope?: string | null
    id_token?: string | null
    session_state?: string | null
  }

  export type AccountUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    providerAccountId?: StringFieldUpdateOperationsInput | string
    refresh_token?: NullableStringFieldUpdateOperationsInput | string | null
    access_token?: NullableStringFieldUpdateOperationsInput | string | null
    expires_at?: NullableIntFieldUpdateOperationsInput | number | null
    token_type?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    id_token?: NullableStringFieldUpdateOperationsInput | string | null
    session_state?: NullableStringFieldUpdateOperationsInput | string | null
    user?: UserUpdateOneRequiredWithoutAccountsNestedInput
  }

  export type AccountUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    providerAccountId?: StringFieldUpdateOperationsInput | string
    refresh_token?: NullableStringFieldUpdateOperationsInput | string | null
    access_token?: NullableStringFieldUpdateOperationsInput | string | null
    expires_at?: NullableIntFieldUpdateOperationsInput | number | null
    token_type?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    id_token?: NullableStringFieldUpdateOperationsInput | string | null
    session_state?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type AccountCreateManyInput = {
    id?: string
    userId: string
    type: string
    provider: string
    providerAccountId: string
    refresh_token?: string | null
    access_token?: string | null
    expires_at?: number | null
    token_type?: string | null
    scope?: string | null
    id_token?: string | null
    session_state?: string | null
  }

  export type AccountUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    providerAccountId?: StringFieldUpdateOperationsInput | string
    refresh_token?: NullableStringFieldUpdateOperationsInput | string | null
    access_token?: NullableStringFieldUpdateOperationsInput | string | null
    expires_at?: NullableIntFieldUpdateOperationsInput | number | null
    token_type?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    id_token?: NullableStringFieldUpdateOperationsInput | string | null
    session_state?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type AccountUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    providerAccountId?: StringFieldUpdateOperationsInput | string
    refresh_token?: NullableStringFieldUpdateOperationsInput | string | null
    access_token?: NullableStringFieldUpdateOperationsInput | string | null
    expires_at?: NullableIntFieldUpdateOperationsInput | number | null
    token_type?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    id_token?: NullableStringFieldUpdateOperationsInput | string | null
    session_state?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type SessionCreateInput = {
    id?: string
    sessionToken: string
    expires: Date | string
    user: UserCreateNestedOneWithoutSessionsInput
  }

  export type SessionUncheckedCreateInput = {
    id?: string
    sessionToken: string
    userId: string
    expires: Date | string
  }

  export type SessionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionToken?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutSessionsNestedInput
  }

  export type SessionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionToken?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionCreateManyInput = {
    id?: string
    sessionToken: string
    userId: string
    expires: Date | string
  }

  export type SessionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionToken?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionToken?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    githubId?: number | null
    githubLogin?: string | null
    preferences?: NullableJsonNullValueInput | InputJsonValue
    subscriptionTier?: string
    usageQuota?: number
    usageUsed?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    lastActiveAt?: Date | string | null
    accounts?: AccountCreateNestedManyWithoutUserInput
    sessions?: SessionCreateNestedManyWithoutUserInput
    analysisProjects?: AnalysisProjectCreateNestedManyWithoutUserInput
    analysisSessions?: AnalysisSessionCreateNestedManyWithoutUserInput
    providerUsageStats?: ProviderUsageStatsCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    githubId?: number | null
    githubLogin?: string | null
    preferences?: NullableJsonNullValueInput | InputJsonValue
    subscriptionTier?: string
    usageQuota?: number
    usageUsed?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    lastActiveAt?: Date | string | null
    accounts?: AccountUncheckedCreateNestedManyWithoutUserInput
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    analysisProjects?: AnalysisProjectUncheckedCreateNestedManyWithoutUserInput
    analysisSessions?: AnalysisSessionUncheckedCreateNestedManyWithoutUserInput
    providerUsageStats?: ProviderUsageStatsUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    githubId?: NullableIntFieldUpdateOperationsInput | number | null
    githubLogin?: NullableStringFieldUpdateOperationsInput | string | null
    preferences?: NullableJsonNullValueInput | InputJsonValue
    subscriptionTier?: StringFieldUpdateOperationsInput | string
    usageQuota?: IntFieldUpdateOperationsInput | number
    usageUsed?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accounts?: AccountUpdateManyWithoutUserNestedInput
    sessions?: SessionUpdateManyWithoutUserNestedInput
    analysisProjects?: AnalysisProjectUpdateManyWithoutUserNestedInput
    analysisSessions?: AnalysisSessionUpdateManyWithoutUserNestedInput
    providerUsageStats?: ProviderUsageStatsUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    githubId?: NullableIntFieldUpdateOperationsInput | number | null
    githubLogin?: NullableStringFieldUpdateOperationsInput | string | null
    preferences?: NullableJsonNullValueInput | InputJsonValue
    subscriptionTier?: StringFieldUpdateOperationsInput | string
    usageQuota?: IntFieldUpdateOperationsInput | number
    usageUsed?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accounts?: AccountUncheckedUpdateManyWithoutUserNestedInput
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    analysisProjects?: AnalysisProjectUncheckedUpdateManyWithoutUserNestedInput
    analysisSessions?: AnalysisSessionUncheckedUpdateManyWithoutUserNestedInput
    providerUsageStats?: ProviderUsageStatsUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    githubId?: number | null
    githubLogin?: string | null
    preferences?: NullableJsonNullValueInput | InputJsonValue
    subscriptionTier?: string
    usageQuota?: number
    usageUsed?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    lastActiveAt?: Date | string | null
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    githubId?: NullableIntFieldUpdateOperationsInput | number | null
    githubLogin?: NullableStringFieldUpdateOperationsInput | string | null
    preferences?: NullableJsonNullValueInput | InputJsonValue
    subscriptionTier?: StringFieldUpdateOperationsInput | string
    usageQuota?: IntFieldUpdateOperationsInput | number
    usageUsed?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    githubId?: NullableIntFieldUpdateOperationsInput | number | null
    githubLogin?: NullableStringFieldUpdateOperationsInput | string | null
    preferences?: NullableJsonNullValueInput | InputJsonValue
    subscriptionTier?: StringFieldUpdateOperationsInput | string
    usageQuota?: IntFieldUpdateOperationsInput | number
    usageUsed?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type VerificationTokenCreateInput = {
    identifier: string
    token: string
    expires: Date | string
  }

  export type VerificationTokenUncheckedCreateInput = {
    identifier: string
    token: string
    expires: Date | string
  }

  export type VerificationTokenUpdateInput = {
    identifier?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VerificationTokenUncheckedUpdateInput = {
    identifier?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VerificationTokenCreateManyInput = {
    identifier: string
    token: string
    expires: Date | string
  }

  export type VerificationTokenUpdateManyMutationInput = {
    identifier?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VerificationTokenUncheckedUpdateManyInput = {
    identifier?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnalysisProjectCreateInput = {
    id?: string
    name: string
    description?: string | null
    githubOwner: string
    githubRepo: string
    githubUrl: string
    language?: string | null
    framework?: string | null
    size?: string | null
    complexity?: string | null
    hasTests?: boolean
    hasDocumentation?: boolean
    analysisConfig?: JsonNullValueInput | InputJsonValue
    status?: string
    totalSessions?: number
    lastAnalyzedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutAnalysisProjectsInput
    analysisSessions?: AnalysisSessionCreateNestedManyWithoutProjectInput
  }

  export type AnalysisProjectUncheckedCreateInput = {
    id?: string
    name: string
    description?: string | null
    githubOwner: string
    githubRepo: string
    githubUrl: string
    language?: string | null
    framework?: string | null
    size?: string | null
    complexity?: string | null
    hasTests?: boolean
    hasDocumentation?: boolean
    analysisConfig?: JsonNullValueInput | InputJsonValue
    status?: string
    totalSessions?: number
    lastAnalyzedAt?: Date | string | null
    userId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    analysisSessions?: AnalysisSessionUncheckedCreateNestedManyWithoutProjectInput
  }

  export type AnalysisProjectUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    githubOwner?: StringFieldUpdateOperationsInput | string
    githubRepo?: StringFieldUpdateOperationsInput | string
    githubUrl?: StringFieldUpdateOperationsInput | string
    language?: NullableStringFieldUpdateOperationsInput | string | null
    framework?: NullableStringFieldUpdateOperationsInput | string | null
    size?: NullableStringFieldUpdateOperationsInput | string | null
    complexity?: NullableStringFieldUpdateOperationsInput | string | null
    hasTests?: BoolFieldUpdateOperationsInput | boolean
    hasDocumentation?: BoolFieldUpdateOperationsInput | boolean
    analysisConfig?: JsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    totalSessions?: IntFieldUpdateOperationsInput | number
    lastAnalyzedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutAnalysisProjectsNestedInput
    analysisSessions?: AnalysisSessionUpdateManyWithoutProjectNestedInput
  }

  export type AnalysisProjectUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    githubOwner?: StringFieldUpdateOperationsInput | string
    githubRepo?: StringFieldUpdateOperationsInput | string
    githubUrl?: StringFieldUpdateOperationsInput | string
    language?: NullableStringFieldUpdateOperationsInput | string | null
    framework?: NullableStringFieldUpdateOperationsInput | string | null
    size?: NullableStringFieldUpdateOperationsInput | string | null
    complexity?: NullableStringFieldUpdateOperationsInput | string | null
    hasTests?: BoolFieldUpdateOperationsInput | boolean
    hasDocumentation?: BoolFieldUpdateOperationsInput | boolean
    analysisConfig?: JsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    totalSessions?: IntFieldUpdateOperationsInput | number
    lastAnalyzedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    analysisSessions?: AnalysisSessionUncheckedUpdateManyWithoutProjectNestedInput
  }

  export type AnalysisProjectCreateManyInput = {
    id?: string
    name: string
    description?: string | null
    githubOwner: string
    githubRepo: string
    githubUrl: string
    language?: string | null
    framework?: string | null
    size?: string | null
    complexity?: string | null
    hasTests?: boolean
    hasDocumentation?: boolean
    analysisConfig?: JsonNullValueInput | InputJsonValue
    status?: string
    totalSessions?: number
    lastAnalyzedAt?: Date | string | null
    userId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AnalysisProjectUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    githubOwner?: StringFieldUpdateOperationsInput | string
    githubRepo?: StringFieldUpdateOperationsInput | string
    githubUrl?: StringFieldUpdateOperationsInput | string
    language?: NullableStringFieldUpdateOperationsInput | string | null
    framework?: NullableStringFieldUpdateOperationsInput | string | null
    size?: NullableStringFieldUpdateOperationsInput | string | null
    complexity?: NullableStringFieldUpdateOperationsInput | string | null
    hasTests?: BoolFieldUpdateOperationsInput | boolean
    hasDocumentation?: BoolFieldUpdateOperationsInput | boolean
    analysisConfig?: JsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    totalSessions?: IntFieldUpdateOperationsInput | number
    lastAnalyzedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnalysisProjectUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    githubOwner?: StringFieldUpdateOperationsInput | string
    githubRepo?: StringFieldUpdateOperationsInput | string
    githubUrl?: StringFieldUpdateOperationsInput | string
    language?: NullableStringFieldUpdateOperationsInput | string | null
    framework?: NullableStringFieldUpdateOperationsInput | string | null
    size?: NullableStringFieldUpdateOperationsInput | string | null
    complexity?: NullableStringFieldUpdateOperationsInput | string | null
    hasTests?: BoolFieldUpdateOperationsInput | boolean
    hasDocumentation?: BoolFieldUpdateOperationsInput | boolean
    analysisConfig?: JsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    totalSessions?: IntFieldUpdateOperationsInput | number
    lastAnalyzedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnalysisSessionCreateInput = {
    id?: string
    name?: string | null
    description?: string | null
    analysisType?: string
    analysisDepth?: string
    config?: JsonNullValueInput | InputJsonValue
    status?: string
    progress?: number
    startTime?: Date | string
    endTime?: Date | string | null
    estimatedDuration?: number | null
    totalTasks?: number
    completedTasks?: number
    failedTasks?: number
    totalCost?: Decimal | DecimalJsLike | number | string
    totalTokens?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    project: AnalysisProjectCreateNestedOneWithoutAnalysisSessionsInput
    user: UserCreateNestedOneWithoutAnalysisSessionsInput
    agentTasks?: AgentTaskCreateNestedManyWithoutSessionInput
    analysisResults?: AnalysisResultCreateNestedManyWithoutSessionInput
  }

  export type AnalysisSessionUncheckedCreateInput = {
    id?: string
    name?: string | null
    description?: string | null
    analysisType?: string
    analysisDepth?: string
    config?: JsonNullValueInput | InputJsonValue
    status?: string
    progress?: number
    startTime?: Date | string
    endTime?: Date | string | null
    estimatedDuration?: number | null
    totalTasks?: number
    completedTasks?: number
    failedTasks?: number
    totalCost?: Decimal | DecimalJsLike | number | string
    totalTokens?: number
    projectId: string
    userId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    agentTasks?: AgentTaskUncheckedCreateNestedManyWithoutSessionInput
    analysisResults?: AnalysisResultUncheckedCreateNestedManyWithoutSessionInput
  }

  export type AnalysisSessionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    analysisType?: StringFieldUpdateOperationsInput | string
    analysisDepth?: StringFieldUpdateOperationsInput | string
    config?: JsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    progress?: FloatFieldUpdateOperationsInput | number
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    estimatedDuration?: NullableIntFieldUpdateOperationsInput | number | null
    totalTasks?: IntFieldUpdateOperationsInput | number
    completedTasks?: IntFieldUpdateOperationsInput | number
    failedTasks?: IntFieldUpdateOperationsInput | number
    totalCost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalTokens?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    project?: AnalysisProjectUpdateOneRequiredWithoutAnalysisSessionsNestedInput
    user?: UserUpdateOneRequiredWithoutAnalysisSessionsNestedInput
    agentTasks?: AgentTaskUpdateManyWithoutSessionNestedInput
    analysisResults?: AnalysisResultUpdateManyWithoutSessionNestedInput
  }

  export type AnalysisSessionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    analysisType?: StringFieldUpdateOperationsInput | string
    analysisDepth?: StringFieldUpdateOperationsInput | string
    config?: JsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    progress?: FloatFieldUpdateOperationsInput | number
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    estimatedDuration?: NullableIntFieldUpdateOperationsInput | number | null
    totalTasks?: IntFieldUpdateOperationsInput | number
    completedTasks?: IntFieldUpdateOperationsInput | number
    failedTasks?: IntFieldUpdateOperationsInput | number
    totalCost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalTokens?: IntFieldUpdateOperationsInput | number
    projectId?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    agentTasks?: AgentTaskUncheckedUpdateManyWithoutSessionNestedInput
    analysisResults?: AnalysisResultUncheckedUpdateManyWithoutSessionNestedInput
  }

  export type AnalysisSessionCreateManyInput = {
    id?: string
    name?: string | null
    description?: string | null
    analysisType?: string
    analysisDepth?: string
    config?: JsonNullValueInput | InputJsonValue
    status?: string
    progress?: number
    startTime?: Date | string
    endTime?: Date | string | null
    estimatedDuration?: number | null
    totalTasks?: number
    completedTasks?: number
    failedTasks?: number
    totalCost?: Decimal | DecimalJsLike | number | string
    totalTokens?: number
    projectId: string
    userId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AnalysisSessionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    analysisType?: StringFieldUpdateOperationsInput | string
    analysisDepth?: StringFieldUpdateOperationsInput | string
    config?: JsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    progress?: FloatFieldUpdateOperationsInput | number
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    estimatedDuration?: NullableIntFieldUpdateOperationsInput | number | null
    totalTasks?: IntFieldUpdateOperationsInput | number
    completedTasks?: IntFieldUpdateOperationsInput | number
    failedTasks?: IntFieldUpdateOperationsInput | number
    totalCost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalTokens?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnalysisSessionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    analysisType?: StringFieldUpdateOperationsInput | string
    analysisDepth?: StringFieldUpdateOperationsInput | string
    config?: JsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    progress?: FloatFieldUpdateOperationsInput | number
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    estimatedDuration?: NullableIntFieldUpdateOperationsInput | number | null
    totalTasks?: IntFieldUpdateOperationsInput | number
    completedTasks?: IntFieldUpdateOperationsInput | number
    failedTasks?: IntFieldUpdateOperationsInput | number
    totalCost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalTokens?: IntFieldUpdateOperationsInput | number
    projectId?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AgentTaskCreateInput = {
    id?: string
    type: string
    priority?: number
    payload?: JsonNullValueInput | InputJsonValue
    dependencies?: AgentTaskCreatedependenciesInput | string[]
    assignedAgent?: string | null
    agentProvider?: string | null
    agentModel?: string | null
    status?: string
    progress?: number
    startTime?: Date | string | null
    endTime?: Date | string | null
    result?: NullableJsonNullValueInput | InputJsonValue
    error?: string | null
    tokensUsed?: number
    cost?: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
    session: AnalysisSessionCreateNestedOneWithoutAgentTasksInput
  }

  export type AgentTaskUncheckedCreateInput = {
    id?: string
    type: string
    priority?: number
    payload?: JsonNullValueInput | InputJsonValue
    dependencies?: AgentTaskCreatedependenciesInput | string[]
    assignedAgent?: string | null
    agentProvider?: string | null
    agentModel?: string | null
    status?: string
    progress?: number
    startTime?: Date | string | null
    endTime?: Date | string | null
    result?: NullableJsonNullValueInput | InputJsonValue
    error?: string | null
    tokensUsed?: number
    cost?: Decimal | DecimalJsLike | number | string
    sessionId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AgentTaskUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    priority?: IntFieldUpdateOperationsInput | number
    payload?: JsonNullValueInput | InputJsonValue
    dependencies?: AgentTaskUpdatedependenciesInput | string[]
    assignedAgent?: NullableStringFieldUpdateOperationsInput | string | null
    agentProvider?: NullableStringFieldUpdateOperationsInput | string | null
    agentModel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    progress?: FloatFieldUpdateOperationsInput | number
    startTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    result?: NullableJsonNullValueInput | InputJsonValue
    error?: NullableStringFieldUpdateOperationsInput | string | null
    tokensUsed?: IntFieldUpdateOperationsInput | number
    cost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    session?: AnalysisSessionUpdateOneRequiredWithoutAgentTasksNestedInput
  }

  export type AgentTaskUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    priority?: IntFieldUpdateOperationsInput | number
    payload?: JsonNullValueInput | InputJsonValue
    dependencies?: AgentTaskUpdatedependenciesInput | string[]
    assignedAgent?: NullableStringFieldUpdateOperationsInput | string | null
    agentProvider?: NullableStringFieldUpdateOperationsInput | string | null
    agentModel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    progress?: FloatFieldUpdateOperationsInput | number
    startTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    result?: NullableJsonNullValueInput | InputJsonValue
    error?: NullableStringFieldUpdateOperationsInput | string | null
    tokensUsed?: IntFieldUpdateOperationsInput | number
    cost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    sessionId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AgentTaskCreateManyInput = {
    id?: string
    type: string
    priority?: number
    payload?: JsonNullValueInput | InputJsonValue
    dependencies?: AgentTaskCreatedependenciesInput | string[]
    assignedAgent?: string | null
    agentProvider?: string | null
    agentModel?: string | null
    status?: string
    progress?: number
    startTime?: Date | string | null
    endTime?: Date | string | null
    result?: NullableJsonNullValueInput | InputJsonValue
    error?: string | null
    tokensUsed?: number
    cost?: Decimal | DecimalJsLike | number | string
    sessionId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AgentTaskUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    priority?: IntFieldUpdateOperationsInput | number
    payload?: JsonNullValueInput | InputJsonValue
    dependencies?: AgentTaskUpdatedependenciesInput | string[]
    assignedAgent?: NullableStringFieldUpdateOperationsInput | string | null
    agentProvider?: NullableStringFieldUpdateOperationsInput | string | null
    agentModel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    progress?: FloatFieldUpdateOperationsInput | number
    startTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    result?: NullableJsonNullValueInput | InputJsonValue
    error?: NullableStringFieldUpdateOperationsInput | string | null
    tokensUsed?: IntFieldUpdateOperationsInput | number
    cost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AgentTaskUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    priority?: IntFieldUpdateOperationsInput | number
    payload?: JsonNullValueInput | InputJsonValue
    dependencies?: AgentTaskUpdatedependenciesInput | string[]
    assignedAgent?: NullableStringFieldUpdateOperationsInput | string | null
    agentProvider?: NullableStringFieldUpdateOperationsInput | string | null
    agentModel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    progress?: FloatFieldUpdateOperationsInput | number
    startTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    result?: NullableJsonNullValueInput | InputJsonValue
    error?: NullableStringFieldUpdateOperationsInput | string | null
    tokensUsed?: IntFieldUpdateOperationsInput | number
    cost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    sessionId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnalysisResultCreateInput = {
    id?: string
    type: string
    category: string
    severity: string
    title: string
    description: string
    file?: string | null
    line?: number | null
    column?: number | null
    codeSnippet?: string | null
    suggestion?: string | null
    ruleId?: string | null
    framework?: string | null
    language?: string | null
    confidence?: number
    impact?: string | null
    effort?: string | null
    fixable?: boolean
    fixSuggestion?: string | null
    data?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    session: AnalysisSessionCreateNestedOneWithoutAnalysisResultsInput
  }

  export type AnalysisResultUncheckedCreateInput = {
    id?: string
    type: string
    category: string
    severity: string
    title: string
    description: string
    file?: string | null
    line?: number | null
    column?: number | null
    codeSnippet?: string | null
    suggestion?: string | null
    ruleId?: string | null
    framework?: string | null
    language?: string | null
    confidence?: number
    impact?: string | null
    effort?: string | null
    fixable?: boolean
    fixSuggestion?: string | null
    data?: NullableJsonNullValueInput | InputJsonValue
    sessionId: string
    createdAt?: Date | string
  }

  export type AnalysisResultUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    severity?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    file?: NullableStringFieldUpdateOperationsInput | string | null
    line?: NullableIntFieldUpdateOperationsInput | number | null
    column?: NullableIntFieldUpdateOperationsInput | number | null
    codeSnippet?: NullableStringFieldUpdateOperationsInput | string | null
    suggestion?: NullableStringFieldUpdateOperationsInput | string | null
    ruleId?: NullableStringFieldUpdateOperationsInput | string | null
    framework?: NullableStringFieldUpdateOperationsInput | string | null
    language?: NullableStringFieldUpdateOperationsInput | string | null
    confidence?: FloatFieldUpdateOperationsInput | number
    impact?: NullableStringFieldUpdateOperationsInput | string | null
    effort?: NullableStringFieldUpdateOperationsInput | string | null
    fixable?: BoolFieldUpdateOperationsInput | boolean
    fixSuggestion?: NullableStringFieldUpdateOperationsInput | string | null
    data?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    session?: AnalysisSessionUpdateOneRequiredWithoutAnalysisResultsNestedInput
  }

  export type AnalysisResultUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    severity?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    file?: NullableStringFieldUpdateOperationsInput | string | null
    line?: NullableIntFieldUpdateOperationsInput | number | null
    column?: NullableIntFieldUpdateOperationsInput | number | null
    codeSnippet?: NullableStringFieldUpdateOperationsInput | string | null
    suggestion?: NullableStringFieldUpdateOperationsInput | string | null
    ruleId?: NullableStringFieldUpdateOperationsInput | string | null
    framework?: NullableStringFieldUpdateOperationsInput | string | null
    language?: NullableStringFieldUpdateOperationsInput | string | null
    confidence?: FloatFieldUpdateOperationsInput | number
    impact?: NullableStringFieldUpdateOperationsInput | string | null
    effort?: NullableStringFieldUpdateOperationsInput | string | null
    fixable?: BoolFieldUpdateOperationsInput | boolean
    fixSuggestion?: NullableStringFieldUpdateOperationsInput | string | null
    data?: NullableJsonNullValueInput | InputJsonValue
    sessionId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnalysisResultCreateManyInput = {
    id?: string
    type: string
    category: string
    severity: string
    title: string
    description: string
    file?: string | null
    line?: number | null
    column?: number | null
    codeSnippet?: string | null
    suggestion?: string | null
    ruleId?: string | null
    framework?: string | null
    language?: string | null
    confidence?: number
    impact?: string | null
    effort?: string | null
    fixable?: boolean
    fixSuggestion?: string | null
    data?: NullableJsonNullValueInput | InputJsonValue
    sessionId: string
    createdAt?: Date | string
  }

  export type AnalysisResultUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    severity?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    file?: NullableStringFieldUpdateOperationsInput | string | null
    line?: NullableIntFieldUpdateOperationsInput | number | null
    column?: NullableIntFieldUpdateOperationsInput | number | null
    codeSnippet?: NullableStringFieldUpdateOperationsInput | string | null
    suggestion?: NullableStringFieldUpdateOperationsInput | string | null
    ruleId?: NullableStringFieldUpdateOperationsInput | string | null
    framework?: NullableStringFieldUpdateOperationsInput | string | null
    language?: NullableStringFieldUpdateOperationsInput | string | null
    confidence?: FloatFieldUpdateOperationsInput | number
    impact?: NullableStringFieldUpdateOperationsInput | string | null
    effort?: NullableStringFieldUpdateOperationsInput | string | null
    fixable?: BoolFieldUpdateOperationsInput | boolean
    fixSuggestion?: NullableStringFieldUpdateOperationsInput | string | null
    data?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnalysisResultUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    severity?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    file?: NullableStringFieldUpdateOperationsInput | string | null
    line?: NullableIntFieldUpdateOperationsInput | number | null
    column?: NullableIntFieldUpdateOperationsInput | number | null
    codeSnippet?: NullableStringFieldUpdateOperationsInput | string | null
    suggestion?: NullableStringFieldUpdateOperationsInput | string | null
    ruleId?: NullableStringFieldUpdateOperationsInput | string | null
    framework?: NullableStringFieldUpdateOperationsInput | string | null
    language?: NullableStringFieldUpdateOperationsInput | string | null
    confidence?: FloatFieldUpdateOperationsInput | number
    impact?: NullableStringFieldUpdateOperationsInput | string | null
    effort?: NullableStringFieldUpdateOperationsInput | string | null
    fixable?: BoolFieldUpdateOperationsInput | boolean
    fixSuggestion?: NullableStringFieldUpdateOperationsInput | string | null
    data?: NullableJsonNullValueInput | InputJsonValue
    sessionId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProviderUsageStatsCreateInput = {
    id?: string
    provider: string
    model: string
    requestCount?: number
    successCount?: number
    errorCount?: number
    totalTokens?: number
    promptTokens?: number
    completionTokens?: number
    totalCost?: Decimal | DecimalJsLike | number | string
    avgLatency?: number
    minLatency?: number
    maxLatency?: number
    date?: Date | string
    period?: string
    user: UserCreateNestedOneWithoutProviderUsageStatsInput
  }

  export type ProviderUsageStatsUncheckedCreateInput = {
    id?: string
    provider: string
    model: string
    requestCount?: number
    successCount?: number
    errorCount?: number
    totalTokens?: number
    promptTokens?: number
    completionTokens?: number
    totalCost?: Decimal | DecimalJsLike | number | string
    avgLatency?: number
    minLatency?: number
    maxLatency?: number
    date?: Date | string
    period?: string
    userId: string
  }

  export type ProviderUsageStatsUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    requestCount?: IntFieldUpdateOperationsInput | number
    successCount?: IntFieldUpdateOperationsInput | number
    errorCount?: IntFieldUpdateOperationsInput | number
    totalTokens?: IntFieldUpdateOperationsInput | number
    promptTokens?: IntFieldUpdateOperationsInput | number
    completionTokens?: IntFieldUpdateOperationsInput | number
    totalCost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    avgLatency?: FloatFieldUpdateOperationsInput | number
    minLatency?: FloatFieldUpdateOperationsInput | number
    maxLatency?: FloatFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    period?: StringFieldUpdateOperationsInput | string
    user?: UserUpdateOneRequiredWithoutProviderUsageStatsNestedInput
  }

  export type ProviderUsageStatsUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    requestCount?: IntFieldUpdateOperationsInput | number
    successCount?: IntFieldUpdateOperationsInput | number
    errorCount?: IntFieldUpdateOperationsInput | number
    totalTokens?: IntFieldUpdateOperationsInput | number
    promptTokens?: IntFieldUpdateOperationsInput | number
    completionTokens?: IntFieldUpdateOperationsInput | number
    totalCost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    avgLatency?: FloatFieldUpdateOperationsInput | number
    minLatency?: FloatFieldUpdateOperationsInput | number
    maxLatency?: FloatFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    period?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
  }

  export type ProviderUsageStatsCreateManyInput = {
    id?: string
    provider: string
    model: string
    requestCount?: number
    successCount?: number
    errorCount?: number
    totalTokens?: number
    promptTokens?: number
    completionTokens?: number
    totalCost?: Decimal | DecimalJsLike | number | string
    avgLatency?: number
    minLatency?: number
    maxLatency?: number
    date?: Date | string
    period?: string
    userId: string
  }

  export type ProviderUsageStatsUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    requestCount?: IntFieldUpdateOperationsInput | number
    successCount?: IntFieldUpdateOperationsInput | number
    errorCount?: IntFieldUpdateOperationsInput | number
    totalTokens?: IntFieldUpdateOperationsInput | number
    promptTokens?: IntFieldUpdateOperationsInput | number
    completionTokens?: IntFieldUpdateOperationsInput | number
    totalCost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    avgLatency?: FloatFieldUpdateOperationsInput | number
    minLatency?: FloatFieldUpdateOperationsInput | number
    maxLatency?: FloatFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    period?: StringFieldUpdateOperationsInput | string
  }

  export type ProviderUsageStatsUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    requestCount?: IntFieldUpdateOperationsInput | number
    successCount?: IntFieldUpdateOperationsInput | number
    errorCount?: IntFieldUpdateOperationsInput | number
    totalTokens?: IntFieldUpdateOperationsInput | number
    promptTokens?: IntFieldUpdateOperationsInput | number
    completionTokens?: IntFieldUpdateOperationsInput | number
    totalCost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    avgLatency?: FloatFieldUpdateOperationsInput | number
    minLatency?: FloatFieldUpdateOperationsInput | number
    maxLatency?: FloatFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    period?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
  }

  export type SystemMetricsCreateInput = {
    id?: string
    metricType: string
    name: string
    value: number
    unit?: string | null
    category?: string | null
    source?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: Date | string
  }

  export type SystemMetricsUncheckedCreateInput = {
    id?: string
    metricType: string
    name: string
    value: number
    unit?: string | null
    category?: string | null
    source?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: Date | string
  }

  export type SystemMetricsUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    metricType?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    value?: FloatFieldUpdateOperationsInput | number
    unit?: NullableStringFieldUpdateOperationsInput | string | null
    category?: NullableStringFieldUpdateOperationsInput | string | null
    source?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SystemMetricsUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    metricType?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    value?: FloatFieldUpdateOperationsInput | number
    unit?: NullableStringFieldUpdateOperationsInput | string | null
    category?: NullableStringFieldUpdateOperationsInput | string | null
    source?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SystemMetricsCreateManyInput = {
    id?: string
    metricType: string
    name: string
    value: number
    unit?: string | null
    category?: string | null
    source?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: Date | string
  }

  export type SystemMetricsUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    metricType?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    value?: FloatFieldUpdateOperationsInput | number
    unit?: NullableStringFieldUpdateOperationsInput | string | null
    category?: NullableStringFieldUpdateOperationsInput | string | null
    source?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SystemMetricsUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    metricType?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    value?: FloatFieldUpdateOperationsInput | number
    unit?: NullableStringFieldUpdateOperationsInput | string | null
    category?: NullableStringFieldUpdateOperationsInput | string | null
    source?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ErrorLogCreateInput = {
    id?: string
    errorType: string
    errorCode?: string | null
    message: string
    stack?: string | null
    source?: string | null
    userId?: string | null
    sessionId?: string | null
    taskId?: string | null
    requestId?: string | null
    userAgent?: string | null
    ipAddress?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: Date | string
  }

  export type ErrorLogUncheckedCreateInput = {
    id?: string
    errorType: string
    errorCode?: string | null
    message: string
    stack?: string | null
    source?: string | null
    userId?: string | null
    sessionId?: string | null
    taskId?: string | null
    requestId?: string | null
    userAgent?: string | null
    ipAddress?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: Date | string
  }

  export type ErrorLogUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    errorType?: StringFieldUpdateOperationsInput | string
    errorCode?: NullableStringFieldUpdateOperationsInput | string | null
    message?: StringFieldUpdateOperationsInput | string
    stack?: NullableStringFieldUpdateOperationsInput | string | null
    source?: NullableStringFieldUpdateOperationsInput | string | null
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    sessionId?: NullableStringFieldUpdateOperationsInput | string | null
    taskId?: NullableStringFieldUpdateOperationsInput | string | null
    requestId?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ErrorLogUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    errorType?: StringFieldUpdateOperationsInput | string
    errorCode?: NullableStringFieldUpdateOperationsInput | string | null
    message?: StringFieldUpdateOperationsInput | string
    stack?: NullableStringFieldUpdateOperationsInput | string | null
    source?: NullableStringFieldUpdateOperationsInput | string | null
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    sessionId?: NullableStringFieldUpdateOperationsInput | string | null
    taskId?: NullableStringFieldUpdateOperationsInput | string | null
    requestId?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ErrorLogCreateManyInput = {
    id?: string
    errorType: string
    errorCode?: string | null
    message: string
    stack?: string | null
    source?: string | null
    userId?: string | null
    sessionId?: string | null
    taskId?: string | null
    requestId?: string | null
    userAgent?: string | null
    ipAddress?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: Date | string
  }

  export type ErrorLogUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    errorType?: StringFieldUpdateOperationsInput | string
    errorCode?: NullableStringFieldUpdateOperationsInput | string | null
    message?: StringFieldUpdateOperationsInput | string
    stack?: NullableStringFieldUpdateOperationsInput | string | null
    source?: NullableStringFieldUpdateOperationsInput | string | null
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    sessionId?: NullableStringFieldUpdateOperationsInput | string | null
    taskId?: NullableStringFieldUpdateOperationsInput | string | null
    requestId?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ErrorLogUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    errorType?: StringFieldUpdateOperationsInput | string
    errorCode?: NullableStringFieldUpdateOperationsInput | string | null
    message?: StringFieldUpdateOperationsInput | string
    stack?: NullableStringFieldUpdateOperationsInput | string | null
    source?: NullableStringFieldUpdateOperationsInput | string | null
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    sessionId?: NullableStringFieldUpdateOperationsInput | string | null
    taskId?: NullableStringFieldUpdateOperationsInput | string | null
    requestId?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AgentConfigurationCreateInput = {
    id?: string
    name: string
    description?: string | null
    version?: string
    agentType: string
    provider: string
    model: string
    temperature?: number
    maxTokens?: number
    timeout?: number
    retries?: number
    config?: JsonNullValueInput | InputJsonValue
    isActive?: boolean
    isDefault?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AgentConfigurationUncheckedCreateInput = {
    id?: string
    name: string
    description?: string | null
    version?: string
    agentType: string
    provider: string
    model: string
    temperature?: number
    maxTokens?: number
    timeout?: number
    retries?: number
    config?: JsonNullValueInput | InputJsonValue
    isActive?: boolean
    isDefault?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AgentConfigurationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    version?: StringFieldUpdateOperationsInput | string
    agentType?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    temperature?: FloatFieldUpdateOperationsInput | number
    maxTokens?: IntFieldUpdateOperationsInput | number
    timeout?: IntFieldUpdateOperationsInput | number
    retries?: IntFieldUpdateOperationsInput | number
    config?: JsonNullValueInput | InputJsonValue
    isActive?: BoolFieldUpdateOperationsInput | boolean
    isDefault?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AgentConfigurationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    version?: StringFieldUpdateOperationsInput | string
    agentType?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    temperature?: FloatFieldUpdateOperationsInput | number
    maxTokens?: IntFieldUpdateOperationsInput | number
    timeout?: IntFieldUpdateOperationsInput | number
    retries?: IntFieldUpdateOperationsInput | number
    config?: JsonNullValueInput | InputJsonValue
    isActive?: BoolFieldUpdateOperationsInput | boolean
    isDefault?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AgentConfigurationCreateManyInput = {
    id?: string
    name: string
    description?: string | null
    version?: string
    agentType: string
    provider: string
    model: string
    temperature?: number
    maxTokens?: number
    timeout?: number
    retries?: number
    config?: JsonNullValueInput | InputJsonValue
    isActive?: boolean
    isDefault?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AgentConfigurationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    version?: StringFieldUpdateOperationsInput | string
    agentType?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    temperature?: FloatFieldUpdateOperationsInput | number
    maxTokens?: IntFieldUpdateOperationsInput | number
    timeout?: IntFieldUpdateOperationsInput | number
    retries?: IntFieldUpdateOperationsInput | number
    config?: JsonNullValueInput | InputJsonValue
    isActive?: BoolFieldUpdateOperationsInput | boolean
    isDefault?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AgentConfigurationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    version?: StringFieldUpdateOperationsInput | string
    agentType?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    temperature?: FloatFieldUpdateOperationsInput | number
    maxTokens?: IntFieldUpdateOperationsInput | number
    timeout?: IntFieldUpdateOperationsInput | number
    retries?: IntFieldUpdateOperationsInput | number
    config?: JsonNullValueInput | InputJsonValue
    isActive?: BoolFieldUpdateOperationsInput | boolean
    isDefault?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type AccountProviderProviderAccountIdCompoundUniqueInput = {
    provider: string
    providerAccountId: string
  }

  export type AccountCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    provider?: SortOrder
    providerAccountId?: SortOrder
    refresh_token?: SortOrder
    access_token?: SortOrder
    expires_at?: SortOrder
    token_type?: SortOrder
    scope?: SortOrder
    id_token?: SortOrder
    session_state?: SortOrder
  }

  export type AccountAvgOrderByAggregateInput = {
    expires_at?: SortOrder
  }

  export type AccountMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    provider?: SortOrder
    providerAccountId?: SortOrder
    refresh_token?: SortOrder
    access_token?: SortOrder
    expires_at?: SortOrder
    token_type?: SortOrder
    scope?: SortOrder
    id_token?: SortOrder
    session_state?: SortOrder
  }

  export type AccountMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    provider?: SortOrder
    providerAccountId?: SortOrder
    refresh_token?: SortOrder
    access_token?: SortOrder
    expires_at?: SortOrder
    token_type?: SortOrder
    scope?: SortOrder
    id_token?: SortOrder
    session_state?: SortOrder
  }

  export type AccountSumOrderByAggregateInput = {
    expires_at?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type SessionCountOrderByAggregateInput = {
    id?: SortOrder
    sessionToken?: SortOrder
    userId?: SortOrder
    expires?: SortOrder
  }

  export type SessionMaxOrderByAggregateInput = {
    id?: SortOrder
    sessionToken?: SortOrder
    userId?: SortOrder
    expires?: SortOrder
  }

  export type SessionMinOrderByAggregateInput = {
    id?: SortOrder
    sessionToken?: SortOrder
    userId?: SortOrder
    expires?: SortOrder
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type AccountListRelationFilter = {
    every?: AccountWhereInput
    some?: AccountWhereInput
    none?: AccountWhereInput
  }

  export type SessionListRelationFilter = {
    every?: SessionWhereInput
    some?: SessionWhereInput
    none?: SessionWhereInput
  }

  export type AnalysisProjectListRelationFilter = {
    every?: AnalysisProjectWhereInput
    some?: AnalysisProjectWhereInput
    none?: AnalysisProjectWhereInput
  }

  export type AnalysisSessionListRelationFilter = {
    every?: AnalysisSessionWhereInput
    some?: AnalysisSessionWhereInput
    none?: AnalysisSessionWhereInput
  }

  export type ProviderUsageStatsListRelationFilter = {
    every?: ProviderUsageStatsWhereInput
    some?: ProviderUsageStatsWhereInput
    none?: ProviderUsageStatsWhereInput
  }

  export type AccountOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SessionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AnalysisProjectOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AnalysisSessionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProviderUsageStatsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    emailVerified?: SortOrder
    image?: SortOrder
    githubId?: SortOrder
    githubLogin?: SortOrder
    preferences?: SortOrder
    subscriptionTier?: SortOrder
    usageQuota?: SortOrder
    usageUsed?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    lastActiveAt?: SortOrder
  }

  export type UserAvgOrderByAggregateInput = {
    githubId?: SortOrder
    usageQuota?: SortOrder
    usageUsed?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    emailVerified?: SortOrder
    image?: SortOrder
    githubId?: SortOrder
    githubLogin?: SortOrder
    subscriptionTier?: SortOrder
    usageQuota?: SortOrder
    usageUsed?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    lastActiveAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    emailVerified?: SortOrder
    image?: SortOrder
    githubId?: SortOrder
    githubLogin?: SortOrder
    subscriptionTier?: SortOrder
    usageQuota?: SortOrder
    usageUsed?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    lastActiveAt?: SortOrder
  }

  export type UserSumOrderByAggregateInput = {
    githubId?: SortOrder
    usageQuota?: SortOrder
    usageUsed?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type VerificationTokenIdentifierTokenCompoundUniqueInput = {
    identifier: string
    token: string
  }

  export type VerificationTokenCountOrderByAggregateInput = {
    identifier?: SortOrder
    token?: SortOrder
    expires?: SortOrder
  }

  export type VerificationTokenMaxOrderByAggregateInput = {
    identifier?: SortOrder
    token?: SortOrder
    expires?: SortOrder
  }

  export type VerificationTokenMinOrderByAggregateInput = {
    identifier?: SortOrder
    token?: SortOrder
    expires?: SortOrder
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type AnalysisProjectUserIdGithubOwnerGithubRepoCompoundUniqueInput = {
    userId: string
    githubOwner: string
    githubRepo: string
  }

  export type AnalysisProjectCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    githubOwner?: SortOrder
    githubRepo?: SortOrder
    githubUrl?: SortOrder
    language?: SortOrder
    framework?: SortOrder
    size?: SortOrder
    complexity?: SortOrder
    hasTests?: SortOrder
    hasDocumentation?: SortOrder
    analysisConfig?: SortOrder
    status?: SortOrder
    totalSessions?: SortOrder
    lastAnalyzedAt?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AnalysisProjectAvgOrderByAggregateInput = {
    totalSessions?: SortOrder
  }

  export type AnalysisProjectMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    githubOwner?: SortOrder
    githubRepo?: SortOrder
    githubUrl?: SortOrder
    language?: SortOrder
    framework?: SortOrder
    size?: SortOrder
    complexity?: SortOrder
    hasTests?: SortOrder
    hasDocumentation?: SortOrder
    status?: SortOrder
    totalSessions?: SortOrder
    lastAnalyzedAt?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AnalysisProjectMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    githubOwner?: SortOrder
    githubRepo?: SortOrder
    githubUrl?: SortOrder
    language?: SortOrder
    framework?: SortOrder
    size?: SortOrder
    complexity?: SortOrder
    hasTests?: SortOrder
    hasDocumentation?: SortOrder
    status?: SortOrder
    totalSessions?: SortOrder
    lastAnalyzedAt?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AnalysisProjectSumOrderByAggregateInput = {
    totalSessions?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type AnalysisProjectScalarRelationFilter = {
    is?: AnalysisProjectWhereInput
    isNot?: AnalysisProjectWhereInput
  }

  export type AgentTaskListRelationFilter = {
    every?: AgentTaskWhereInput
    some?: AgentTaskWhereInput
    none?: AgentTaskWhereInput
  }

  export type AnalysisResultListRelationFilter = {
    every?: AnalysisResultWhereInput
    some?: AnalysisResultWhereInput
    none?: AnalysisResultWhereInput
  }

  export type AgentTaskOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AnalysisResultOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AnalysisSessionCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    analysisType?: SortOrder
    analysisDepth?: SortOrder
    config?: SortOrder
    status?: SortOrder
    progress?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
    estimatedDuration?: SortOrder
    totalTasks?: SortOrder
    completedTasks?: SortOrder
    failedTasks?: SortOrder
    totalCost?: SortOrder
    totalTokens?: SortOrder
    projectId?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AnalysisSessionAvgOrderByAggregateInput = {
    progress?: SortOrder
    estimatedDuration?: SortOrder
    totalTasks?: SortOrder
    completedTasks?: SortOrder
    failedTasks?: SortOrder
    totalCost?: SortOrder
    totalTokens?: SortOrder
  }

  export type AnalysisSessionMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    analysisType?: SortOrder
    analysisDepth?: SortOrder
    status?: SortOrder
    progress?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
    estimatedDuration?: SortOrder
    totalTasks?: SortOrder
    completedTasks?: SortOrder
    failedTasks?: SortOrder
    totalCost?: SortOrder
    totalTokens?: SortOrder
    projectId?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AnalysisSessionMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    analysisType?: SortOrder
    analysisDepth?: SortOrder
    status?: SortOrder
    progress?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
    estimatedDuration?: SortOrder
    totalTasks?: SortOrder
    completedTasks?: SortOrder
    failedTasks?: SortOrder
    totalCost?: SortOrder
    totalTokens?: SortOrder
    projectId?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AnalysisSessionSumOrderByAggregateInput = {
    progress?: SortOrder
    estimatedDuration?: SortOrder
    totalTasks?: SortOrder
    completedTasks?: SortOrder
    failedTasks?: SortOrder
    totalCost?: SortOrder
    totalTokens?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type AnalysisSessionScalarRelationFilter = {
    is?: AnalysisSessionWhereInput
    isNot?: AnalysisSessionWhereInput
  }

  export type AgentTaskCountOrderByAggregateInput = {
    id?: SortOrder
    type?: SortOrder
    priority?: SortOrder
    payload?: SortOrder
    dependencies?: SortOrder
    assignedAgent?: SortOrder
    agentProvider?: SortOrder
    agentModel?: SortOrder
    status?: SortOrder
    progress?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
    result?: SortOrder
    error?: SortOrder
    tokensUsed?: SortOrder
    cost?: SortOrder
    sessionId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AgentTaskAvgOrderByAggregateInput = {
    priority?: SortOrder
    progress?: SortOrder
    tokensUsed?: SortOrder
    cost?: SortOrder
  }

  export type AgentTaskMaxOrderByAggregateInput = {
    id?: SortOrder
    type?: SortOrder
    priority?: SortOrder
    assignedAgent?: SortOrder
    agentProvider?: SortOrder
    agentModel?: SortOrder
    status?: SortOrder
    progress?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
    error?: SortOrder
    tokensUsed?: SortOrder
    cost?: SortOrder
    sessionId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AgentTaskMinOrderByAggregateInput = {
    id?: SortOrder
    type?: SortOrder
    priority?: SortOrder
    assignedAgent?: SortOrder
    agentProvider?: SortOrder
    agentModel?: SortOrder
    status?: SortOrder
    progress?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
    error?: SortOrder
    tokensUsed?: SortOrder
    cost?: SortOrder
    sessionId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AgentTaskSumOrderByAggregateInput = {
    priority?: SortOrder
    progress?: SortOrder
    tokensUsed?: SortOrder
    cost?: SortOrder
  }

  export type AnalysisResultCountOrderByAggregateInput = {
    id?: SortOrder
    type?: SortOrder
    category?: SortOrder
    severity?: SortOrder
    title?: SortOrder
    description?: SortOrder
    file?: SortOrder
    line?: SortOrder
    column?: SortOrder
    codeSnippet?: SortOrder
    suggestion?: SortOrder
    ruleId?: SortOrder
    framework?: SortOrder
    language?: SortOrder
    confidence?: SortOrder
    impact?: SortOrder
    effort?: SortOrder
    fixable?: SortOrder
    fixSuggestion?: SortOrder
    data?: SortOrder
    sessionId?: SortOrder
    createdAt?: SortOrder
  }

  export type AnalysisResultAvgOrderByAggregateInput = {
    line?: SortOrder
    column?: SortOrder
    confidence?: SortOrder
  }

  export type AnalysisResultMaxOrderByAggregateInput = {
    id?: SortOrder
    type?: SortOrder
    category?: SortOrder
    severity?: SortOrder
    title?: SortOrder
    description?: SortOrder
    file?: SortOrder
    line?: SortOrder
    column?: SortOrder
    codeSnippet?: SortOrder
    suggestion?: SortOrder
    ruleId?: SortOrder
    framework?: SortOrder
    language?: SortOrder
    confidence?: SortOrder
    impact?: SortOrder
    effort?: SortOrder
    fixable?: SortOrder
    fixSuggestion?: SortOrder
    sessionId?: SortOrder
    createdAt?: SortOrder
  }

  export type AnalysisResultMinOrderByAggregateInput = {
    id?: SortOrder
    type?: SortOrder
    category?: SortOrder
    severity?: SortOrder
    title?: SortOrder
    description?: SortOrder
    file?: SortOrder
    line?: SortOrder
    column?: SortOrder
    codeSnippet?: SortOrder
    suggestion?: SortOrder
    ruleId?: SortOrder
    framework?: SortOrder
    language?: SortOrder
    confidence?: SortOrder
    impact?: SortOrder
    effort?: SortOrder
    fixable?: SortOrder
    fixSuggestion?: SortOrder
    sessionId?: SortOrder
    createdAt?: SortOrder
  }

  export type AnalysisResultSumOrderByAggregateInput = {
    line?: SortOrder
    column?: SortOrder
    confidence?: SortOrder
  }

  export type ProviderUsageStatsUserIdProviderModelDatePeriodCompoundUniqueInput = {
    userId: string
    provider: string
    model: string
    date: Date | string
    period: string
  }

  export type ProviderUsageStatsCountOrderByAggregateInput = {
    id?: SortOrder
    provider?: SortOrder
    model?: SortOrder
    requestCount?: SortOrder
    successCount?: SortOrder
    errorCount?: SortOrder
    totalTokens?: SortOrder
    promptTokens?: SortOrder
    completionTokens?: SortOrder
    totalCost?: SortOrder
    avgLatency?: SortOrder
    minLatency?: SortOrder
    maxLatency?: SortOrder
    date?: SortOrder
    period?: SortOrder
    userId?: SortOrder
  }

  export type ProviderUsageStatsAvgOrderByAggregateInput = {
    requestCount?: SortOrder
    successCount?: SortOrder
    errorCount?: SortOrder
    totalTokens?: SortOrder
    promptTokens?: SortOrder
    completionTokens?: SortOrder
    totalCost?: SortOrder
    avgLatency?: SortOrder
    minLatency?: SortOrder
    maxLatency?: SortOrder
  }

  export type ProviderUsageStatsMaxOrderByAggregateInput = {
    id?: SortOrder
    provider?: SortOrder
    model?: SortOrder
    requestCount?: SortOrder
    successCount?: SortOrder
    errorCount?: SortOrder
    totalTokens?: SortOrder
    promptTokens?: SortOrder
    completionTokens?: SortOrder
    totalCost?: SortOrder
    avgLatency?: SortOrder
    minLatency?: SortOrder
    maxLatency?: SortOrder
    date?: SortOrder
    period?: SortOrder
    userId?: SortOrder
  }

  export type ProviderUsageStatsMinOrderByAggregateInput = {
    id?: SortOrder
    provider?: SortOrder
    model?: SortOrder
    requestCount?: SortOrder
    successCount?: SortOrder
    errorCount?: SortOrder
    totalTokens?: SortOrder
    promptTokens?: SortOrder
    completionTokens?: SortOrder
    totalCost?: SortOrder
    avgLatency?: SortOrder
    minLatency?: SortOrder
    maxLatency?: SortOrder
    date?: SortOrder
    period?: SortOrder
    userId?: SortOrder
  }

  export type ProviderUsageStatsSumOrderByAggregateInput = {
    requestCount?: SortOrder
    successCount?: SortOrder
    errorCount?: SortOrder
    totalTokens?: SortOrder
    promptTokens?: SortOrder
    completionTokens?: SortOrder
    totalCost?: SortOrder
    avgLatency?: SortOrder
    minLatency?: SortOrder
    maxLatency?: SortOrder
  }

  export type SystemMetricsCountOrderByAggregateInput = {
    id?: SortOrder
    metricType?: SortOrder
    name?: SortOrder
    value?: SortOrder
    unit?: SortOrder
    category?: SortOrder
    source?: SortOrder
    metadata?: SortOrder
    timestamp?: SortOrder
  }

  export type SystemMetricsAvgOrderByAggregateInput = {
    value?: SortOrder
  }

  export type SystemMetricsMaxOrderByAggregateInput = {
    id?: SortOrder
    metricType?: SortOrder
    name?: SortOrder
    value?: SortOrder
    unit?: SortOrder
    category?: SortOrder
    source?: SortOrder
    timestamp?: SortOrder
  }

  export type SystemMetricsMinOrderByAggregateInput = {
    id?: SortOrder
    metricType?: SortOrder
    name?: SortOrder
    value?: SortOrder
    unit?: SortOrder
    category?: SortOrder
    source?: SortOrder
    timestamp?: SortOrder
  }

  export type SystemMetricsSumOrderByAggregateInput = {
    value?: SortOrder
  }

  export type ErrorLogCountOrderByAggregateInput = {
    id?: SortOrder
    errorType?: SortOrder
    errorCode?: SortOrder
    message?: SortOrder
    stack?: SortOrder
    source?: SortOrder
    userId?: SortOrder
    sessionId?: SortOrder
    taskId?: SortOrder
    requestId?: SortOrder
    userAgent?: SortOrder
    ipAddress?: SortOrder
    metadata?: SortOrder
    timestamp?: SortOrder
  }

  export type ErrorLogMaxOrderByAggregateInput = {
    id?: SortOrder
    errorType?: SortOrder
    errorCode?: SortOrder
    message?: SortOrder
    stack?: SortOrder
    source?: SortOrder
    userId?: SortOrder
    sessionId?: SortOrder
    taskId?: SortOrder
    requestId?: SortOrder
    userAgent?: SortOrder
    ipAddress?: SortOrder
    timestamp?: SortOrder
  }

  export type ErrorLogMinOrderByAggregateInput = {
    id?: SortOrder
    errorType?: SortOrder
    errorCode?: SortOrder
    message?: SortOrder
    stack?: SortOrder
    source?: SortOrder
    userId?: SortOrder
    sessionId?: SortOrder
    taskId?: SortOrder
    requestId?: SortOrder
    userAgent?: SortOrder
    ipAddress?: SortOrder
    timestamp?: SortOrder
  }

  export type AgentConfigurationCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    version?: SortOrder
    agentType?: SortOrder
    provider?: SortOrder
    model?: SortOrder
    temperature?: SortOrder
    maxTokens?: SortOrder
    timeout?: SortOrder
    retries?: SortOrder
    config?: SortOrder
    isActive?: SortOrder
    isDefault?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AgentConfigurationAvgOrderByAggregateInput = {
    temperature?: SortOrder
    maxTokens?: SortOrder
    timeout?: SortOrder
    retries?: SortOrder
  }

  export type AgentConfigurationMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    version?: SortOrder
    agentType?: SortOrder
    provider?: SortOrder
    model?: SortOrder
    temperature?: SortOrder
    maxTokens?: SortOrder
    timeout?: SortOrder
    retries?: SortOrder
    isActive?: SortOrder
    isDefault?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AgentConfigurationMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    version?: SortOrder
    agentType?: SortOrder
    provider?: SortOrder
    model?: SortOrder
    temperature?: SortOrder
    maxTokens?: SortOrder
    timeout?: SortOrder
    retries?: SortOrder
    isActive?: SortOrder
    isDefault?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AgentConfigurationSumOrderByAggregateInput = {
    temperature?: SortOrder
    maxTokens?: SortOrder
    timeout?: SortOrder
    retries?: SortOrder
  }

  export type UserCreateNestedOneWithoutAccountsInput = {
    create?: XOR<UserCreateWithoutAccountsInput, UserUncheckedCreateWithoutAccountsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAccountsInput
    connect?: UserWhereUniqueInput
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type UserUpdateOneRequiredWithoutAccountsNestedInput = {
    create?: XOR<UserCreateWithoutAccountsInput, UserUncheckedCreateWithoutAccountsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAccountsInput
    upsert?: UserUpsertWithoutAccountsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutAccountsInput, UserUpdateWithoutAccountsInput>, UserUncheckedUpdateWithoutAccountsInput>
  }

  export type UserCreateNestedOneWithoutSessionsInput = {
    create?: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutSessionsInput
    connect?: UserWhereUniqueInput
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type UserUpdateOneRequiredWithoutSessionsNestedInput = {
    create?: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutSessionsInput
    upsert?: UserUpsertWithoutSessionsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutSessionsInput, UserUpdateWithoutSessionsInput>, UserUncheckedUpdateWithoutSessionsInput>
  }

  export type AccountCreateNestedManyWithoutUserInput = {
    create?: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput> | AccountCreateWithoutUserInput[] | AccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AccountCreateOrConnectWithoutUserInput | AccountCreateOrConnectWithoutUserInput[]
    createMany?: AccountCreateManyUserInputEnvelope
    connect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
  }

  export type SessionCreateNestedManyWithoutUserInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
  }

  export type AnalysisProjectCreateNestedManyWithoutUserInput = {
    create?: XOR<AnalysisProjectCreateWithoutUserInput, AnalysisProjectUncheckedCreateWithoutUserInput> | AnalysisProjectCreateWithoutUserInput[] | AnalysisProjectUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AnalysisProjectCreateOrConnectWithoutUserInput | AnalysisProjectCreateOrConnectWithoutUserInput[]
    createMany?: AnalysisProjectCreateManyUserInputEnvelope
    connect?: AnalysisProjectWhereUniqueInput | AnalysisProjectWhereUniqueInput[]
  }

  export type AnalysisSessionCreateNestedManyWithoutUserInput = {
    create?: XOR<AnalysisSessionCreateWithoutUserInput, AnalysisSessionUncheckedCreateWithoutUserInput> | AnalysisSessionCreateWithoutUserInput[] | AnalysisSessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AnalysisSessionCreateOrConnectWithoutUserInput | AnalysisSessionCreateOrConnectWithoutUserInput[]
    createMany?: AnalysisSessionCreateManyUserInputEnvelope
    connect?: AnalysisSessionWhereUniqueInput | AnalysisSessionWhereUniqueInput[]
  }

  export type ProviderUsageStatsCreateNestedManyWithoutUserInput = {
    create?: XOR<ProviderUsageStatsCreateWithoutUserInput, ProviderUsageStatsUncheckedCreateWithoutUserInput> | ProviderUsageStatsCreateWithoutUserInput[] | ProviderUsageStatsUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ProviderUsageStatsCreateOrConnectWithoutUserInput | ProviderUsageStatsCreateOrConnectWithoutUserInput[]
    createMany?: ProviderUsageStatsCreateManyUserInputEnvelope
    connect?: ProviderUsageStatsWhereUniqueInput | ProviderUsageStatsWhereUniqueInput[]
  }

  export type AccountUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput> | AccountCreateWithoutUserInput[] | AccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AccountCreateOrConnectWithoutUserInput | AccountCreateOrConnectWithoutUserInput[]
    createMany?: AccountCreateManyUserInputEnvelope
    connect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
  }

  export type SessionUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
  }

  export type AnalysisProjectUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<AnalysisProjectCreateWithoutUserInput, AnalysisProjectUncheckedCreateWithoutUserInput> | AnalysisProjectCreateWithoutUserInput[] | AnalysisProjectUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AnalysisProjectCreateOrConnectWithoutUserInput | AnalysisProjectCreateOrConnectWithoutUserInput[]
    createMany?: AnalysisProjectCreateManyUserInputEnvelope
    connect?: AnalysisProjectWhereUniqueInput | AnalysisProjectWhereUniqueInput[]
  }

  export type AnalysisSessionUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<AnalysisSessionCreateWithoutUserInput, AnalysisSessionUncheckedCreateWithoutUserInput> | AnalysisSessionCreateWithoutUserInput[] | AnalysisSessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AnalysisSessionCreateOrConnectWithoutUserInput | AnalysisSessionCreateOrConnectWithoutUserInput[]
    createMany?: AnalysisSessionCreateManyUserInputEnvelope
    connect?: AnalysisSessionWhereUniqueInput | AnalysisSessionWhereUniqueInput[]
  }

  export type ProviderUsageStatsUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<ProviderUsageStatsCreateWithoutUserInput, ProviderUsageStatsUncheckedCreateWithoutUserInput> | ProviderUsageStatsCreateWithoutUserInput[] | ProviderUsageStatsUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ProviderUsageStatsCreateOrConnectWithoutUserInput | ProviderUsageStatsCreateOrConnectWithoutUserInput[]
    createMany?: ProviderUsageStatsCreateManyUserInputEnvelope
    connect?: ProviderUsageStatsWhereUniqueInput | ProviderUsageStatsWhereUniqueInput[]
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type AccountUpdateManyWithoutUserNestedInput = {
    create?: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput> | AccountCreateWithoutUserInput[] | AccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AccountCreateOrConnectWithoutUserInput | AccountCreateOrConnectWithoutUserInput[]
    upsert?: AccountUpsertWithWhereUniqueWithoutUserInput | AccountUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: AccountCreateManyUserInputEnvelope
    set?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    disconnect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    delete?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    connect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    update?: AccountUpdateWithWhereUniqueWithoutUserInput | AccountUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: AccountUpdateManyWithWhereWithoutUserInput | AccountUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: AccountScalarWhereInput | AccountScalarWhereInput[]
  }

  export type SessionUpdateManyWithoutUserNestedInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    upsert?: SessionUpsertWithWhereUniqueWithoutUserInput | SessionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    set?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    disconnect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    delete?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    update?: SessionUpdateWithWhereUniqueWithoutUserInput | SessionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SessionUpdateManyWithWhereWithoutUserInput | SessionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SessionScalarWhereInput | SessionScalarWhereInput[]
  }

  export type AnalysisProjectUpdateManyWithoutUserNestedInput = {
    create?: XOR<AnalysisProjectCreateWithoutUserInput, AnalysisProjectUncheckedCreateWithoutUserInput> | AnalysisProjectCreateWithoutUserInput[] | AnalysisProjectUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AnalysisProjectCreateOrConnectWithoutUserInput | AnalysisProjectCreateOrConnectWithoutUserInput[]
    upsert?: AnalysisProjectUpsertWithWhereUniqueWithoutUserInput | AnalysisProjectUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: AnalysisProjectCreateManyUserInputEnvelope
    set?: AnalysisProjectWhereUniqueInput | AnalysisProjectWhereUniqueInput[]
    disconnect?: AnalysisProjectWhereUniqueInput | AnalysisProjectWhereUniqueInput[]
    delete?: AnalysisProjectWhereUniqueInput | AnalysisProjectWhereUniqueInput[]
    connect?: AnalysisProjectWhereUniqueInput | AnalysisProjectWhereUniqueInput[]
    update?: AnalysisProjectUpdateWithWhereUniqueWithoutUserInput | AnalysisProjectUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: AnalysisProjectUpdateManyWithWhereWithoutUserInput | AnalysisProjectUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: AnalysisProjectScalarWhereInput | AnalysisProjectScalarWhereInput[]
  }

  export type AnalysisSessionUpdateManyWithoutUserNestedInput = {
    create?: XOR<AnalysisSessionCreateWithoutUserInput, AnalysisSessionUncheckedCreateWithoutUserInput> | AnalysisSessionCreateWithoutUserInput[] | AnalysisSessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AnalysisSessionCreateOrConnectWithoutUserInput | AnalysisSessionCreateOrConnectWithoutUserInput[]
    upsert?: AnalysisSessionUpsertWithWhereUniqueWithoutUserInput | AnalysisSessionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: AnalysisSessionCreateManyUserInputEnvelope
    set?: AnalysisSessionWhereUniqueInput | AnalysisSessionWhereUniqueInput[]
    disconnect?: AnalysisSessionWhereUniqueInput | AnalysisSessionWhereUniqueInput[]
    delete?: AnalysisSessionWhereUniqueInput | AnalysisSessionWhereUniqueInput[]
    connect?: AnalysisSessionWhereUniqueInput | AnalysisSessionWhereUniqueInput[]
    update?: AnalysisSessionUpdateWithWhereUniqueWithoutUserInput | AnalysisSessionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: AnalysisSessionUpdateManyWithWhereWithoutUserInput | AnalysisSessionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: AnalysisSessionScalarWhereInput | AnalysisSessionScalarWhereInput[]
  }

  export type ProviderUsageStatsUpdateManyWithoutUserNestedInput = {
    create?: XOR<ProviderUsageStatsCreateWithoutUserInput, ProviderUsageStatsUncheckedCreateWithoutUserInput> | ProviderUsageStatsCreateWithoutUserInput[] | ProviderUsageStatsUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ProviderUsageStatsCreateOrConnectWithoutUserInput | ProviderUsageStatsCreateOrConnectWithoutUserInput[]
    upsert?: ProviderUsageStatsUpsertWithWhereUniqueWithoutUserInput | ProviderUsageStatsUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ProviderUsageStatsCreateManyUserInputEnvelope
    set?: ProviderUsageStatsWhereUniqueInput | ProviderUsageStatsWhereUniqueInput[]
    disconnect?: ProviderUsageStatsWhereUniqueInput | ProviderUsageStatsWhereUniqueInput[]
    delete?: ProviderUsageStatsWhereUniqueInput | ProviderUsageStatsWhereUniqueInput[]
    connect?: ProviderUsageStatsWhereUniqueInput | ProviderUsageStatsWhereUniqueInput[]
    update?: ProviderUsageStatsUpdateWithWhereUniqueWithoutUserInput | ProviderUsageStatsUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ProviderUsageStatsUpdateManyWithWhereWithoutUserInput | ProviderUsageStatsUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ProviderUsageStatsScalarWhereInput | ProviderUsageStatsScalarWhereInput[]
  }

  export type AccountUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput> | AccountCreateWithoutUserInput[] | AccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AccountCreateOrConnectWithoutUserInput | AccountCreateOrConnectWithoutUserInput[]
    upsert?: AccountUpsertWithWhereUniqueWithoutUserInput | AccountUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: AccountCreateManyUserInputEnvelope
    set?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    disconnect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    delete?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    connect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    update?: AccountUpdateWithWhereUniqueWithoutUserInput | AccountUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: AccountUpdateManyWithWhereWithoutUserInput | AccountUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: AccountScalarWhereInput | AccountScalarWhereInput[]
  }

  export type SessionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    upsert?: SessionUpsertWithWhereUniqueWithoutUserInput | SessionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    set?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    disconnect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    delete?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    update?: SessionUpdateWithWhereUniqueWithoutUserInput | SessionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SessionUpdateManyWithWhereWithoutUserInput | SessionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SessionScalarWhereInput | SessionScalarWhereInput[]
  }

  export type AnalysisProjectUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<AnalysisProjectCreateWithoutUserInput, AnalysisProjectUncheckedCreateWithoutUserInput> | AnalysisProjectCreateWithoutUserInput[] | AnalysisProjectUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AnalysisProjectCreateOrConnectWithoutUserInput | AnalysisProjectCreateOrConnectWithoutUserInput[]
    upsert?: AnalysisProjectUpsertWithWhereUniqueWithoutUserInput | AnalysisProjectUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: AnalysisProjectCreateManyUserInputEnvelope
    set?: AnalysisProjectWhereUniqueInput | AnalysisProjectWhereUniqueInput[]
    disconnect?: AnalysisProjectWhereUniqueInput | AnalysisProjectWhereUniqueInput[]
    delete?: AnalysisProjectWhereUniqueInput | AnalysisProjectWhereUniqueInput[]
    connect?: AnalysisProjectWhereUniqueInput | AnalysisProjectWhereUniqueInput[]
    update?: AnalysisProjectUpdateWithWhereUniqueWithoutUserInput | AnalysisProjectUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: AnalysisProjectUpdateManyWithWhereWithoutUserInput | AnalysisProjectUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: AnalysisProjectScalarWhereInput | AnalysisProjectScalarWhereInput[]
  }

  export type AnalysisSessionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<AnalysisSessionCreateWithoutUserInput, AnalysisSessionUncheckedCreateWithoutUserInput> | AnalysisSessionCreateWithoutUserInput[] | AnalysisSessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AnalysisSessionCreateOrConnectWithoutUserInput | AnalysisSessionCreateOrConnectWithoutUserInput[]
    upsert?: AnalysisSessionUpsertWithWhereUniqueWithoutUserInput | AnalysisSessionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: AnalysisSessionCreateManyUserInputEnvelope
    set?: AnalysisSessionWhereUniqueInput | AnalysisSessionWhereUniqueInput[]
    disconnect?: AnalysisSessionWhereUniqueInput | AnalysisSessionWhereUniqueInput[]
    delete?: AnalysisSessionWhereUniqueInput | AnalysisSessionWhereUniqueInput[]
    connect?: AnalysisSessionWhereUniqueInput | AnalysisSessionWhereUniqueInput[]
    update?: AnalysisSessionUpdateWithWhereUniqueWithoutUserInput | AnalysisSessionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: AnalysisSessionUpdateManyWithWhereWithoutUserInput | AnalysisSessionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: AnalysisSessionScalarWhereInput | AnalysisSessionScalarWhereInput[]
  }

  export type ProviderUsageStatsUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<ProviderUsageStatsCreateWithoutUserInput, ProviderUsageStatsUncheckedCreateWithoutUserInput> | ProviderUsageStatsCreateWithoutUserInput[] | ProviderUsageStatsUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ProviderUsageStatsCreateOrConnectWithoutUserInput | ProviderUsageStatsCreateOrConnectWithoutUserInput[]
    upsert?: ProviderUsageStatsUpsertWithWhereUniqueWithoutUserInput | ProviderUsageStatsUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ProviderUsageStatsCreateManyUserInputEnvelope
    set?: ProviderUsageStatsWhereUniqueInput | ProviderUsageStatsWhereUniqueInput[]
    disconnect?: ProviderUsageStatsWhereUniqueInput | ProviderUsageStatsWhereUniqueInput[]
    delete?: ProviderUsageStatsWhereUniqueInput | ProviderUsageStatsWhereUniqueInput[]
    connect?: ProviderUsageStatsWhereUniqueInput | ProviderUsageStatsWhereUniqueInput[]
    update?: ProviderUsageStatsUpdateWithWhereUniqueWithoutUserInput | ProviderUsageStatsUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ProviderUsageStatsUpdateManyWithWhereWithoutUserInput | ProviderUsageStatsUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ProviderUsageStatsScalarWhereInput | ProviderUsageStatsScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutAnalysisProjectsInput = {
    create?: XOR<UserCreateWithoutAnalysisProjectsInput, UserUncheckedCreateWithoutAnalysisProjectsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAnalysisProjectsInput
    connect?: UserWhereUniqueInput
  }

  export type AnalysisSessionCreateNestedManyWithoutProjectInput = {
    create?: XOR<AnalysisSessionCreateWithoutProjectInput, AnalysisSessionUncheckedCreateWithoutProjectInput> | AnalysisSessionCreateWithoutProjectInput[] | AnalysisSessionUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: AnalysisSessionCreateOrConnectWithoutProjectInput | AnalysisSessionCreateOrConnectWithoutProjectInput[]
    createMany?: AnalysisSessionCreateManyProjectInputEnvelope
    connect?: AnalysisSessionWhereUniqueInput | AnalysisSessionWhereUniqueInput[]
  }

  export type AnalysisSessionUncheckedCreateNestedManyWithoutProjectInput = {
    create?: XOR<AnalysisSessionCreateWithoutProjectInput, AnalysisSessionUncheckedCreateWithoutProjectInput> | AnalysisSessionCreateWithoutProjectInput[] | AnalysisSessionUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: AnalysisSessionCreateOrConnectWithoutProjectInput | AnalysisSessionCreateOrConnectWithoutProjectInput[]
    createMany?: AnalysisSessionCreateManyProjectInputEnvelope
    connect?: AnalysisSessionWhereUniqueInput | AnalysisSessionWhereUniqueInput[]
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type UserUpdateOneRequiredWithoutAnalysisProjectsNestedInput = {
    create?: XOR<UserCreateWithoutAnalysisProjectsInput, UserUncheckedCreateWithoutAnalysisProjectsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAnalysisProjectsInput
    upsert?: UserUpsertWithoutAnalysisProjectsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutAnalysisProjectsInput, UserUpdateWithoutAnalysisProjectsInput>, UserUncheckedUpdateWithoutAnalysisProjectsInput>
  }

  export type AnalysisSessionUpdateManyWithoutProjectNestedInput = {
    create?: XOR<AnalysisSessionCreateWithoutProjectInput, AnalysisSessionUncheckedCreateWithoutProjectInput> | AnalysisSessionCreateWithoutProjectInput[] | AnalysisSessionUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: AnalysisSessionCreateOrConnectWithoutProjectInput | AnalysisSessionCreateOrConnectWithoutProjectInput[]
    upsert?: AnalysisSessionUpsertWithWhereUniqueWithoutProjectInput | AnalysisSessionUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: AnalysisSessionCreateManyProjectInputEnvelope
    set?: AnalysisSessionWhereUniqueInput | AnalysisSessionWhereUniqueInput[]
    disconnect?: AnalysisSessionWhereUniqueInput | AnalysisSessionWhereUniqueInput[]
    delete?: AnalysisSessionWhereUniqueInput | AnalysisSessionWhereUniqueInput[]
    connect?: AnalysisSessionWhereUniqueInput | AnalysisSessionWhereUniqueInput[]
    update?: AnalysisSessionUpdateWithWhereUniqueWithoutProjectInput | AnalysisSessionUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: AnalysisSessionUpdateManyWithWhereWithoutProjectInput | AnalysisSessionUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: AnalysisSessionScalarWhereInput | AnalysisSessionScalarWhereInput[]
  }

  export type AnalysisSessionUncheckedUpdateManyWithoutProjectNestedInput = {
    create?: XOR<AnalysisSessionCreateWithoutProjectInput, AnalysisSessionUncheckedCreateWithoutProjectInput> | AnalysisSessionCreateWithoutProjectInput[] | AnalysisSessionUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: AnalysisSessionCreateOrConnectWithoutProjectInput | AnalysisSessionCreateOrConnectWithoutProjectInput[]
    upsert?: AnalysisSessionUpsertWithWhereUniqueWithoutProjectInput | AnalysisSessionUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: AnalysisSessionCreateManyProjectInputEnvelope
    set?: AnalysisSessionWhereUniqueInput | AnalysisSessionWhereUniqueInput[]
    disconnect?: AnalysisSessionWhereUniqueInput | AnalysisSessionWhereUniqueInput[]
    delete?: AnalysisSessionWhereUniqueInput | AnalysisSessionWhereUniqueInput[]
    connect?: AnalysisSessionWhereUniqueInput | AnalysisSessionWhereUniqueInput[]
    update?: AnalysisSessionUpdateWithWhereUniqueWithoutProjectInput | AnalysisSessionUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: AnalysisSessionUpdateManyWithWhereWithoutProjectInput | AnalysisSessionUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: AnalysisSessionScalarWhereInput | AnalysisSessionScalarWhereInput[]
  }

  export type AnalysisProjectCreateNestedOneWithoutAnalysisSessionsInput = {
    create?: XOR<AnalysisProjectCreateWithoutAnalysisSessionsInput, AnalysisProjectUncheckedCreateWithoutAnalysisSessionsInput>
    connectOrCreate?: AnalysisProjectCreateOrConnectWithoutAnalysisSessionsInput
    connect?: AnalysisProjectWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutAnalysisSessionsInput = {
    create?: XOR<UserCreateWithoutAnalysisSessionsInput, UserUncheckedCreateWithoutAnalysisSessionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAnalysisSessionsInput
    connect?: UserWhereUniqueInput
  }

  export type AgentTaskCreateNestedManyWithoutSessionInput = {
    create?: XOR<AgentTaskCreateWithoutSessionInput, AgentTaskUncheckedCreateWithoutSessionInput> | AgentTaskCreateWithoutSessionInput[] | AgentTaskUncheckedCreateWithoutSessionInput[]
    connectOrCreate?: AgentTaskCreateOrConnectWithoutSessionInput | AgentTaskCreateOrConnectWithoutSessionInput[]
    createMany?: AgentTaskCreateManySessionInputEnvelope
    connect?: AgentTaskWhereUniqueInput | AgentTaskWhereUniqueInput[]
  }

  export type AnalysisResultCreateNestedManyWithoutSessionInput = {
    create?: XOR<AnalysisResultCreateWithoutSessionInput, AnalysisResultUncheckedCreateWithoutSessionInput> | AnalysisResultCreateWithoutSessionInput[] | AnalysisResultUncheckedCreateWithoutSessionInput[]
    connectOrCreate?: AnalysisResultCreateOrConnectWithoutSessionInput | AnalysisResultCreateOrConnectWithoutSessionInput[]
    createMany?: AnalysisResultCreateManySessionInputEnvelope
    connect?: AnalysisResultWhereUniqueInput | AnalysisResultWhereUniqueInput[]
  }

  export type AgentTaskUncheckedCreateNestedManyWithoutSessionInput = {
    create?: XOR<AgentTaskCreateWithoutSessionInput, AgentTaskUncheckedCreateWithoutSessionInput> | AgentTaskCreateWithoutSessionInput[] | AgentTaskUncheckedCreateWithoutSessionInput[]
    connectOrCreate?: AgentTaskCreateOrConnectWithoutSessionInput | AgentTaskCreateOrConnectWithoutSessionInput[]
    createMany?: AgentTaskCreateManySessionInputEnvelope
    connect?: AgentTaskWhereUniqueInput | AgentTaskWhereUniqueInput[]
  }

  export type AnalysisResultUncheckedCreateNestedManyWithoutSessionInput = {
    create?: XOR<AnalysisResultCreateWithoutSessionInput, AnalysisResultUncheckedCreateWithoutSessionInput> | AnalysisResultCreateWithoutSessionInput[] | AnalysisResultUncheckedCreateWithoutSessionInput[]
    connectOrCreate?: AnalysisResultCreateOrConnectWithoutSessionInput | AnalysisResultCreateOrConnectWithoutSessionInput[]
    createMany?: AnalysisResultCreateManySessionInputEnvelope
    connect?: AnalysisResultWhereUniqueInput | AnalysisResultWhereUniqueInput[]
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type AnalysisProjectUpdateOneRequiredWithoutAnalysisSessionsNestedInput = {
    create?: XOR<AnalysisProjectCreateWithoutAnalysisSessionsInput, AnalysisProjectUncheckedCreateWithoutAnalysisSessionsInput>
    connectOrCreate?: AnalysisProjectCreateOrConnectWithoutAnalysisSessionsInput
    upsert?: AnalysisProjectUpsertWithoutAnalysisSessionsInput
    connect?: AnalysisProjectWhereUniqueInput
    update?: XOR<XOR<AnalysisProjectUpdateToOneWithWhereWithoutAnalysisSessionsInput, AnalysisProjectUpdateWithoutAnalysisSessionsInput>, AnalysisProjectUncheckedUpdateWithoutAnalysisSessionsInput>
  }

  export type UserUpdateOneRequiredWithoutAnalysisSessionsNestedInput = {
    create?: XOR<UserCreateWithoutAnalysisSessionsInput, UserUncheckedCreateWithoutAnalysisSessionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAnalysisSessionsInput
    upsert?: UserUpsertWithoutAnalysisSessionsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutAnalysisSessionsInput, UserUpdateWithoutAnalysisSessionsInput>, UserUncheckedUpdateWithoutAnalysisSessionsInput>
  }

  export type AgentTaskUpdateManyWithoutSessionNestedInput = {
    create?: XOR<AgentTaskCreateWithoutSessionInput, AgentTaskUncheckedCreateWithoutSessionInput> | AgentTaskCreateWithoutSessionInput[] | AgentTaskUncheckedCreateWithoutSessionInput[]
    connectOrCreate?: AgentTaskCreateOrConnectWithoutSessionInput | AgentTaskCreateOrConnectWithoutSessionInput[]
    upsert?: AgentTaskUpsertWithWhereUniqueWithoutSessionInput | AgentTaskUpsertWithWhereUniqueWithoutSessionInput[]
    createMany?: AgentTaskCreateManySessionInputEnvelope
    set?: AgentTaskWhereUniqueInput | AgentTaskWhereUniqueInput[]
    disconnect?: AgentTaskWhereUniqueInput | AgentTaskWhereUniqueInput[]
    delete?: AgentTaskWhereUniqueInput | AgentTaskWhereUniqueInput[]
    connect?: AgentTaskWhereUniqueInput | AgentTaskWhereUniqueInput[]
    update?: AgentTaskUpdateWithWhereUniqueWithoutSessionInput | AgentTaskUpdateWithWhereUniqueWithoutSessionInput[]
    updateMany?: AgentTaskUpdateManyWithWhereWithoutSessionInput | AgentTaskUpdateManyWithWhereWithoutSessionInput[]
    deleteMany?: AgentTaskScalarWhereInput | AgentTaskScalarWhereInput[]
  }

  export type AnalysisResultUpdateManyWithoutSessionNestedInput = {
    create?: XOR<AnalysisResultCreateWithoutSessionInput, AnalysisResultUncheckedCreateWithoutSessionInput> | AnalysisResultCreateWithoutSessionInput[] | AnalysisResultUncheckedCreateWithoutSessionInput[]
    connectOrCreate?: AnalysisResultCreateOrConnectWithoutSessionInput | AnalysisResultCreateOrConnectWithoutSessionInput[]
    upsert?: AnalysisResultUpsertWithWhereUniqueWithoutSessionInput | AnalysisResultUpsertWithWhereUniqueWithoutSessionInput[]
    createMany?: AnalysisResultCreateManySessionInputEnvelope
    set?: AnalysisResultWhereUniqueInput | AnalysisResultWhereUniqueInput[]
    disconnect?: AnalysisResultWhereUniqueInput | AnalysisResultWhereUniqueInput[]
    delete?: AnalysisResultWhereUniqueInput | AnalysisResultWhereUniqueInput[]
    connect?: AnalysisResultWhereUniqueInput | AnalysisResultWhereUniqueInput[]
    update?: AnalysisResultUpdateWithWhereUniqueWithoutSessionInput | AnalysisResultUpdateWithWhereUniqueWithoutSessionInput[]
    updateMany?: AnalysisResultUpdateManyWithWhereWithoutSessionInput | AnalysisResultUpdateManyWithWhereWithoutSessionInput[]
    deleteMany?: AnalysisResultScalarWhereInput | AnalysisResultScalarWhereInput[]
  }

  export type AgentTaskUncheckedUpdateManyWithoutSessionNestedInput = {
    create?: XOR<AgentTaskCreateWithoutSessionInput, AgentTaskUncheckedCreateWithoutSessionInput> | AgentTaskCreateWithoutSessionInput[] | AgentTaskUncheckedCreateWithoutSessionInput[]
    connectOrCreate?: AgentTaskCreateOrConnectWithoutSessionInput | AgentTaskCreateOrConnectWithoutSessionInput[]
    upsert?: AgentTaskUpsertWithWhereUniqueWithoutSessionInput | AgentTaskUpsertWithWhereUniqueWithoutSessionInput[]
    createMany?: AgentTaskCreateManySessionInputEnvelope
    set?: AgentTaskWhereUniqueInput | AgentTaskWhereUniqueInput[]
    disconnect?: AgentTaskWhereUniqueInput | AgentTaskWhereUniqueInput[]
    delete?: AgentTaskWhereUniqueInput | AgentTaskWhereUniqueInput[]
    connect?: AgentTaskWhereUniqueInput | AgentTaskWhereUniqueInput[]
    update?: AgentTaskUpdateWithWhereUniqueWithoutSessionInput | AgentTaskUpdateWithWhereUniqueWithoutSessionInput[]
    updateMany?: AgentTaskUpdateManyWithWhereWithoutSessionInput | AgentTaskUpdateManyWithWhereWithoutSessionInput[]
    deleteMany?: AgentTaskScalarWhereInput | AgentTaskScalarWhereInput[]
  }

  export type AnalysisResultUncheckedUpdateManyWithoutSessionNestedInput = {
    create?: XOR<AnalysisResultCreateWithoutSessionInput, AnalysisResultUncheckedCreateWithoutSessionInput> | AnalysisResultCreateWithoutSessionInput[] | AnalysisResultUncheckedCreateWithoutSessionInput[]
    connectOrCreate?: AnalysisResultCreateOrConnectWithoutSessionInput | AnalysisResultCreateOrConnectWithoutSessionInput[]
    upsert?: AnalysisResultUpsertWithWhereUniqueWithoutSessionInput | AnalysisResultUpsertWithWhereUniqueWithoutSessionInput[]
    createMany?: AnalysisResultCreateManySessionInputEnvelope
    set?: AnalysisResultWhereUniqueInput | AnalysisResultWhereUniqueInput[]
    disconnect?: AnalysisResultWhereUniqueInput | AnalysisResultWhereUniqueInput[]
    delete?: AnalysisResultWhereUniqueInput | AnalysisResultWhereUniqueInput[]
    connect?: AnalysisResultWhereUniqueInput | AnalysisResultWhereUniqueInput[]
    update?: AnalysisResultUpdateWithWhereUniqueWithoutSessionInput | AnalysisResultUpdateWithWhereUniqueWithoutSessionInput[]
    updateMany?: AnalysisResultUpdateManyWithWhereWithoutSessionInput | AnalysisResultUpdateManyWithWhereWithoutSessionInput[]
    deleteMany?: AnalysisResultScalarWhereInput | AnalysisResultScalarWhereInput[]
  }

  export type AgentTaskCreatedependenciesInput = {
    set: string[]
  }

  export type AnalysisSessionCreateNestedOneWithoutAgentTasksInput = {
    create?: XOR<AnalysisSessionCreateWithoutAgentTasksInput, AnalysisSessionUncheckedCreateWithoutAgentTasksInput>
    connectOrCreate?: AnalysisSessionCreateOrConnectWithoutAgentTasksInput
    connect?: AnalysisSessionWhereUniqueInput
  }

  export type AgentTaskUpdatedependenciesInput = {
    set?: string[]
    push?: string | string[]
  }

  export type AnalysisSessionUpdateOneRequiredWithoutAgentTasksNestedInput = {
    create?: XOR<AnalysisSessionCreateWithoutAgentTasksInput, AnalysisSessionUncheckedCreateWithoutAgentTasksInput>
    connectOrCreate?: AnalysisSessionCreateOrConnectWithoutAgentTasksInput
    upsert?: AnalysisSessionUpsertWithoutAgentTasksInput
    connect?: AnalysisSessionWhereUniqueInput
    update?: XOR<XOR<AnalysisSessionUpdateToOneWithWhereWithoutAgentTasksInput, AnalysisSessionUpdateWithoutAgentTasksInput>, AnalysisSessionUncheckedUpdateWithoutAgentTasksInput>
  }

  export type AnalysisSessionCreateNestedOneWithoutAnalysisResultsInput = {
    create?: XOR<AnalysisSessionCreateWithoutAnalysisResultsInput, AnalysisSessionUncheckedCreateWithoutAnalysisResultsInput>
    connectOrCreate?: AnalysisSessionCreateOrConnectWithoutAnalysisResultsInput
    connect?: AnalysisSessionWhereUniqueInput
  }

  export type AnalysisSessionUpdateOneRequiredWithoutAnalysisResultsNestedInput = {
    create?: XOR<AnalysisSessionCreateWithoutAnalysisResultsInput, AnalysisSessionUncheckedCreateWithoutAnalysisResultsInput>
    connectOrCreate?: AnalysisSessionCreateOrConnectWithoutAnalysisResultsInput
    upsert?: AnalysisSessionUpsertWithoutAnalysisResultsInput
    connect?: AnalysisSessionWhereUniqueInput
    update?: XOR<XOR<AnalysisSessionUpdateToOneWithWhereWithoutAnalysisResultsInput, AnalysisSessionUpdateWithoutAnalysisResultsInput>, AnalysisSessionUncheckedUpdateWithoutAnalysisResultsInput>
  }

  export type UserCreateNestedOneWithoutProviderUsageStatsInput = {
    create?: XOR<UserCreateWithoutProviderUsageStatsInput, UserUncheckedCreateWithoutProviderUsageStatsInput>
    connectOrCreate?: UserCreateOrConnectWithoutProviderUsageStatsInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutProviderUsageStatsNestedInput = {
    create?: XOR<UserCreateWithoutProviderUsageStatsInput, UserUncheckedCreateWithoutProviderUsageStatsInput>
    connectOrCreate?: UserCreateOrConnectWithoutProviderUsageStatsInput
    upsert?: UserUpsertWithoutProviderUsageStatsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutProviderUsageStatsInput, UserUpdateWithoutProviderUsageStatsInput>, UserUncheckedUpdateWithoutProviderUsageStatsInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type UserCreateWithoutAccountsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    githubId?: number | null
    githubLogin?: string | null
    preferences?: NullableJsonNullValueInput | InputJsonValue
    subscriptionTier?: string
    usageQuota?: number
    usageUsed?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    lastActiveAt?: Date | string | null
    sessions?: SessionCreateNestedManyWithoutUserInput
    analysisProjects?: AnalysisProjectCreateNestedManyWithoutUserInput
    analysisSessions?: AnalysisSessionCreateNestedManyWithoutUserInput
    providerUsageStats?: ProviderUsageStatsCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutAccountsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    githubId?: number | null
    githubLogin?: string | null
    preferences?: NullableJsonNullValueInput | InputJsonValue
    subscriptionTier?: string
    usageQuota?: number
    usageUsed?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    lastActiveAt?: Date | string | null
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    analysisProjects?: AnalysisProjectUncheckedCreateNestedManyWithoutUserInput
    analysisSessions?: AnalysisSessionUncheckedCreateNestedManyWithoutUserInput
    providerUsageStats?: ProviderUsageStatsUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutAccountsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutAccountsInput, UserUncheckedCreateWithoutAccountsInput>
  }

  export type UserUpsertWithoutAccountsInput = {
    update: XOR<UserUpdateWithoutAccountsInput, UserUncheckedUpdateWithoutAccountsInput>
    create: XOR<UserCreateWithoutAccountsInput, UserUncheckedCreateWithoutAccountsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutAccountsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutAccountsInput, UserUncheckedUpdateWithoutAccountsInput>
  }

  export type UserUpdateWithoutAccountsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    githubId?: NullableIntFieldUpdateOperationsInput | number | null
    githubLogin?: NullableStringFieldUpdateOperationsInput | string | null
    preferences?: NullableJsonNullValueInput | InputJsonValue
    subscriptionTier?: StringFieldUpdateOperationsInput | string
    usageQuota?: IntFieldUpdateOperationsInput | number
    usageUsed?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sessions?: SessionUpdateManyWithoutUserNestedInput
    analysisProjects?: AnalysisProjectUpdateManyWithoutUserNestedInput
    analysisSessions?: AnalysisSessionUpdateManyWithoutUserNestedInput
    providerUsageStats?: ProviderUsageStatsUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutAccountsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    githubId?: NullableIntFieldUpdateOperationsInput | number | null
    githubLogin?: NullableStringFieldUpdateOperationsInput | string | null
    preferences?: NullableJsonNullValueInput | InputJsonValue
    subscriptionTier?: StringFieldUpdateOperationsInput | string
    usageQuota?: IntFieldUpdateOperationsInput | number
    usageUsed?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    analysisProjects?: AnalysisProjectUncheckedUpdateManyWithoutUserNestedInput
    analysisSessions?: AnalysisSessionUncheckedUpdateManyWithoutUserNestedInput
    providerUsageStats?: ProviderUsageStatsUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateWithoutSessionsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    githubId?: number | null
    githubLogin?: string | null
    preferences?: NullableJsonNullValueInput | InputJsonValue
    subscriptionTier?: string
    usageQuota?: number
    usageUsed?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    lastActiveAt?: Date | string | null
    accounts?: AccountCreateNestedManyWithoutUserInput
    analysisProjects?: AnalysisProjectCreateNestedManyWithoutUserInput
    analysisSessions?: AnalysisSessionCreateNestedManyWithoutUserInput
    providerUsageStats?: ProviderUsageStatsCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutSessionsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    githubId?: number | null
    githubLogin?: string | null
    preferences?: NullableJsonNullValueInput | InputJsonValue
    subscriptionTier?: string
    usageQuota?: number
    usageUsed?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    lastActiveAt?: Date | string | null
    accounts?: AccountUncheckedCreateNestedManyWithoutUserInput
    analysisProjects?: AnalysisProjectUncheckedCreateNestedManyWithoutUserInput
    analysisSessions?: AnalysisSessionUncheckedCreateNestedManyWithoutUserInput
    providerUsageStats?: ProviderUsageStatsUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutSessionsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
  }

  export type UserUpsertWithoutSessionsInput = {
    update: XOR<UserUpdateWithoutSessionsInput, UserUncheckedUpdateWithoutSessionsInput>
    create: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutSessionsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutSessionsInput, UserUncheckedUpdateWithoutSessionsInput>
  }

  export type UserUpdateWithoutSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    githubId?: NullableIntFieldUpdateOperationsInput | number | null
    githubLogin?: NullableStringFieldUpdateOperationsInput | string | null
    preferences?: NullableJsonNullValueInput | InputJsonValue
    subscriptionTier?: StringFieldUpdateOperationsInput | string
    usageQuota?: IntFieldUpdateOperationsInput | number
    usageUsed?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accounts?: AccountUpdateManyWithoutUserNestedInput
    analysisProjects?: AnalysisProjectUpdateManyWithoutUserNestedInput
    analysisSessions?: AnalysisSessionUpdateManyWithoutUserNestedInput
    providerUsageStats?: ProviderUsageStatsUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    githubId?: NullableIntFieldUpdateOperationsInput | number | null
    githubLogin?: NullableStringFieldUpdateOperationsInput | string | null
    preferences?: NullableJsonNullValueInput | InputJsonValue
    subscriptionTier?: StringFieldUpdateOperationsInput | string
    usageQuota?: IntFieldUpdateOperationsInput | number
    usageUsed?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accounts?: AccountUncheckedUpdateManyWithoutUserNestedInput
    analysisProjects?: AnalysisProjectUncheckedUpdateManyWithoutUserNestedInput
    analysisSessions?: AnalysisSessionUncheckedUpdateManyWithoutUserNestedInput
    providerUsageStats?: ProviderUsageStatsUncheckedUpdateManyWithoutUserNestedInput
  }

  export type AccountCreateWithoutUserInput = {
    id?: string
    type: string
    provider: string
    providerAccountId: string
    refresh_token?: string | null
    access_token?: string | null
    expires_at?: number | null
    token_type?: string | null
    scope?: string | null
    id_token?: string | null
    session_state?: string | null
  }

  export type AccountUncheckedCreateWithoutUserInput = {
    id?: string
    type: string
    provider: string
    providerAccountId: string
    refresh_token?: string | null
    access_token?: string | null
    expires_at?: number | null
    token_type?: string | null
    scope?: string | null
    id_token?: string | null
    session_state?: string | null
  }

  export type AccountCreateOrConnectWithoutUserInput = {
    where: AccountWhereUniqueInput
    create: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput>
  }

  export type AccountCreateManyUserInputEnvelope = {
    data: AccountCreateManyUserInput | AccountCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type SessionCreateWithoutUserInput = {
    id?: string
    sessionToken: string
    expires: Date | string
  }

  export type SessionUncheckedCreateWithoutUserInput = {
    id?: string
    sessionToken: string
    expires: Date | string
  }

  export type SessionCreateOrConnectWithoutUserInput = {
    where: SessionWhereUniqueInput
    create: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput>
  }

  export type SessionCreateManyUserInputEnvelope = {
    data: SessionCreateManyUserInput | SessionCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type AnalysisProjectCreateWithoutUserInput = {
    id?: string
    name: string
    description?: string | null
    githubOwner: string
    githubRepo: string
    githubUrl: string
    language?: string | null
    framework?: string | null
    size?: string | null
    complexity?: string | null
    hasTests?: boolean
    hasDocumentation?: boolean
    analysisConfig?: JsonNullValueInput | InputJsonValue
    status?: string
    totalSessions?: number
    lastAnalyzedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    analysisSessions?: AnalysisSessionCreateNestedManyWithoutProjectInput
  }

  export type AnalysisProjectUncheckedCreateWithoutUserInput = {
    id?: string
    name: string
    description?: string | null
    githubOwner: string
    githubRepo: string
    githubUrl: string
    language?: string | null
    framework?: string | null
    size?: string | null
    complexity?: string | null
    hasTests?: boolean
    hasDocumentation?: boolean
    analysisConfig?: JsonNullValueInput | InputJsonValue
    status?: string
    totalSessions?: number
    lastAnalyzedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    analysisSessions?: AnalysisSessionUncheckedCreateNestedManyWithoutProjectInput
  }

  export type AnalysisProjectCreateOrConnectWithoutUserInput = {
    where: AnalysisProjectWhereUniqueInput
    create: XOR<AnalysisProjectCreateWithoutUserInput, AnalysisProjectUncheckedCreateWithoutUserInput>
  }

  export type AnalysisProjectCreateManyUserInputEnvelope = {
    data: AnalysisProjectCreateManyUserInput | AnalysisProjectCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type AnalysisSessionCreateWithoutUserInput = {
    id?: string
    name?: string | null
    description?: string | null
    analysisType?: string
    analysisDepth?: string
    config?: JsonNullValueInput | InputJsonValue
    status?: string
    progress?: number
    startTime?: Date | string
    endTime?: Date | string | null
    estimatedDuration?: number | null
    totalTasks?: number
    completedTasks?: number
    failedTasks?: number
    totalCost?: Decimal | DecimalJsLike | number | string
    totalTokens?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    project: AnalysisProjectCreateNestedOneWithoutAnalysisSessionsInput
    agentTasks?: AgentTaskCreateNestedManyWithoutSessionInput
    analysisResults?: AnalysisResultCreateNestedManyWithoutSessionInput
  }

  export type AnalysisSessionUncheckedCreateWithoutUserInput = {
    id?: string
    name?: string | null
    description?: string | null
    analysisType?: string
    analysisDepth?: string
    config?: JsonNullValueInput | InputJsonValue
    status?: string
    progress?: number
    startTime?: Date | string
    endTime?: Date | string | null
    estimatedDuration?: number | null
    totalTasks?: number
    completedTasks?: number
    failedTasks?: number
    totalCost?: Decimal | DecimalJsLike | number | string
    totalTokens?: number
    projectId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    agentTasks?: AgentTaskUncheckedCreateNestedManyWithoutSessionInput
    analysisResults?: AnalysisResultUncheckedCreateNestedManyWithoutSessionInput
  }

  export type AnalysisSessionCreateOrConnectWithoutUserInput = {
    where: AnalysisSessionWhereUniqueInput
    create: XOR<AnalysisSessionCreateWithoutUserInput, AnalysisSessionUncheckedCreateWithoutUserInput>
  }

  export type AnalysisSessionCreateManyUserInputEnvelope = {
    data: AnalysisSessionCreateManyUserInput | AnalysisSessionCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type ProviderUsageStatsCreateWithoutUserInput = {
    id?: string
    provider: string
    model: string
    requestCount?: number
    successCount?: number
    errorCount?: number
    totalTokens?: number
    promptTokens?: number
    completionTokens?: number
    totalCost?: Decimal | DecimalJsLike | number | string
    avgLatency?: number
    minLatency?: number
    maxLatency?: number
    date?: Date | string
    period?: string
  }

  export type ProviderUsageStatsUncheckedCreateWithoutUserInput = {
    id?: string
    provider: string
    model: string
    requestCount?: number
    successCount?: number
    errorCount?: number
    totalTokens?: number
    promptTokens?: number
    completionTokens?: number
    totalCost?: Decimal | DecimalJsLike | number | string
    avgLatency?: number
    minLatency?: number
    maxLatency?: number
    date?: Date | string
    period?: string
  }

  export type ProviderUsageStatsCreateOrConnectWithoutUserInput = {
    where: ProviderUsageStatsWhereUniqueInput
    create: XOR<ProviderUsageStatsCreateWithoutUserInput, ProviderUsageStatsUncheckedCreateWithoutUserInput>
  }

  export type ProviderUsageStatsCreateManyUserInputEnvelope = {
    data: ProviderUsageStatsCreateManyUserInput | ProviderUsageStatsCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type AccountUpsertWithWhereUniqueWithoutUserInput = {
    where: AccountWhereUniqueInput
    update: XOR<AccountUpdateWithoutUserInput, AccountUncheckedUpdateWithoutUserInput>
    create: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput>
  }

  export type AccountUpdateWithWhereUniqueWithoutUserInput = {
    where: AccountWhereUniqueInput
    data: XOR<AccountUpdateWithoutUserInput, AccountUncheckedUpdateWithoutUserInput>
  }

  export type AccountUpdateManyWithWhereWithoutUserInput = {
    where: AccountScalarWhereInput
    data: XOR<AccountUpdateManyMutationInput, AccountUncheckedUpdateManyWithoutUserInput>
  }

  export type AccountScalarWhereInput = {
    AND?: AccountScalarWhereInput | AccountScalarWhereInput[]
    OR?: AccountScalarWhereInput[]
    NOT?: AccountScalarWhereInput | AccountScalarWhereInput[]
    id?: StringFilter<"Account"> | string
    userId?: StringFilter<"Account"> | string
    type?: StringFilter<"Account"> | string
    provider?: StringFilter<"Account"> | string
    providerAccountId?: StringFilter<"Account"> | string
    refresh_token?: StringNullableFilter<"Account"> | string | null
    access_token?: StringNullableFilter<"Account"> | string | null
    expires_at?: IntNullableFilter<"Account"> | number | null
    token_type?: StringNullableFilter<"Account"> | string | null
    scope?: StringNullableFilter<"Account"> | string | null
    id_token?: StringNullableFilter<"Account"> | string | null
    session_state?: StringNullableFilter<"Account"> | string | null
  }

  export type SessionUpsertWithWhereUniqueWithoutUserInput = {
    where: SessionWhereUniqueInput
    update: XOR<SessionUpdateWithoutUserInput, SessionUncheckedUpdateWithoutUserInput>
    create: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput>
  }

  export type SessionUpdateWithWhereUniqueWithoutUserInput = {
    where: SessionWhereUniqueInput
    data: XOR<SessionUpdateWithoutUserInput, SessionUncheckedUpdateWithoutUserInput>
  }

  export type SessionUpdateManyWithWhereWithoutUserInput = {
    where: SessionScalarWhereInput
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyWithoutUserInput>
  }

  export type SessionScalarWhereInput = {
    AND?: SessionScalarWhereInput | SessionScalarWhereInput[]
    OR?: SessionScalarWhereInput[]
    NOT?: SessionScalarWhereInput | SessionScalarWhereInput[]
    id?: StringFilter<"Session"> | string
    sessionToken?: StringFilter<"Session"> | string
    userId?: StringFilter<"Session"> | string
    expires?: DateTimeFilter<"Session"> | Date | string
  }

  export type AnalysisProjectUpsertWithWhereUniqueWithoutUserInput = {
    where: AnalysisProjectWhereUniqueInput
    update: XOR<AnalysisProjectUpdateWithoutUserInput, AnalysisProjectUncheckedUpdateWithoutUserInput>
    create: XOR<AnalysisProjectCreateWithoutUserInput, AnalysisProjectUncheckedCreateWithoutUserInput>
  }

  export type AnalysisProjectUpdateWithWhereUniqueWithoutUserInput = {
    where: AnalysisProjectWhereUniqueInput
    data: XOR<AnalysisProjectUpdateWithoutUserInput, AnalysisProjectUncheckedUpdateWithoutUserInput>
  }

  export type AnalysisProjectUpdateManyWithWhereWithoutUserInput = {
    where: AnalysisProjectScalarWhereInput
    data: XOR<AnalysisProjectUpdateManyMutationInput, AnalysisProjectUncheckedUpdateManyWithoutUserInput>
  }

  export type AnalysisProjectScalarWhereInput = {
    AND?: AnalysisProjectScalarWhereInput | AnalysisProjectScalarWhereInput[]
    OR?: AnalysisProjectScalarWhereInput[]
    NOT?: AnalysisProjectScalarWhereInput | AnalysisProjectScalarWhereInput[]
    id?: StringFilter<"AnalysisProject"> | string
    name?: StringFilter<"AnalysisProject"> | string
    description?: StringNullableFilter<"AnalysisProject"> | string | null
    githubOwner?: StringFilter<"AnalysisProject"> | string
    githubRepo?: StringFilter<"AnalysisProject"> | string
    githubUrl?: StringFilter<"AnalysisProject"> | string
    language?: StringNullableFilter<"AnalysisProject"> | string | null
    framework?: StringNullableFilter<"AnalysisProject"> | string | null
    size?: StringNullableFilter<"AnalysisProject"> | string | null
    complexity?: StringNullableFilter<"AnalysisProject"> | string | null
    hasTests?: BoolFilter<"AnalysisProject"> | boolean
    hasDocumentation?: BoolFilter<"AnalysisProject"> | boolean
    analysisConfig?: JsonFilter<"AnalysisProject">
    status?: StringFilter<"AnalysisProject"> | string
    totalSessions?: IntFilter<"AnalysisProject"> | number
    lastAnalyzedAt?: DateTimeNullableFilter<"AnalysisProject"> | Date | string | null
    userId?: StringFilter<"AnalysisProject"> | string
    createdAt?: DateTimeFilter<"AnalysisProject"> | Date | string
    updatedAt?: DateTimeFilter<"AnalysisProject"> | Date | string
  }

  export type AnalysisSessionUpsertWithWhereUniqueWithoutUserInput = {
    where: AnalysisSessionWhereUniqueInput
    update: XOR<AnalysisSessionUpdateWithoutUserInput, AnalysisSessionUncheckedUpdateWithoutUserInput>
    create: XOR<AnalysisSessionCreateWithoutUserInput, AnalysisSessionUncheckedCreateWithoutUserInput>
  }

  export type AnalysisSessionUpdateWithWhereUniqueWithoutUserInput = {
    where: AnalysisSessionWhereUniqueInput
    data: XOR<AnalysisSessionUpdateWithoutUserInput, AnalysisSessionUncheckedUpdateWithoutUserInput>
  }

  export type AnalysisSessionUpdateManyWithWhereWithoutUserInput = {
    where: AnalysisSessionScalarWhereInput
    data: XOR<AnalysisSessionUpdateManyMutationInput, AnalysisSessionUncheckedUpdateManyWithoutUserInput>
  }

  export type AnalysisSessionScalarWhereInput = {
    AND?: AnalysisSessionScalarWhereInput | AnalysisSessionScalarWhereInput[]
    OR?: AnalysisSessionScalarWhereInput[]
    NOT?: AnalysisSessionScalarWhereInput | AnalysisSessionScalarWhereInput[]
    id?: StringFilter<"AnalysisSession"> | string
    name?: StringNullableFilter<"AnalysisSession"> | string | null
    description?: StringNullableFilter<"AnalysisSession"> | string | null
    analysisType?: StringFilter<"AnalysisSession"> | string
    analysisDepth?: StringFilter<"AnalysisSession"> | string
    config?: JsonFilter<"AnalysisSession">
    status?: StringFilter<"AnalysisSession"> | string
    progress?: FloatFilter<"AnalysisSession"> | number
    startTime?: DateTimeFilter<"AnalysisSession"> | Date | string
    endTime?: DateTimeNullableFilter<"AnalysisSession"> | Date | string | null
    estimatedDuration?: IntNullableFilter<"AnalysisSession"> | number | null
    totalTasks?: IntFilter<"AnalysisSession"> | number
    completedTasks?: IntFilter<"AnalysisSession"> | number
    failedTasks?: IntFilter<"AnalysisSession"> | number
    totalCost?: DecimalFilter<"AnalysisSession"> | Decimal | DecimalJsLike | number | string
    totalTokens?: IntFilter<"AnalysisSession"> | number
    projectId?: StringFilter<"AnalysisSession"> | string
    userId?: StringFilter<"AnalysisSession"> | string
    createdAt?: DateTimeFilter<"AnalysisSession"> | Date | string
    updatedAt?: DateTimeFilter<"AnalysisSession"> | Date | string
  }

  export type ProviderUsageStatsUpsertWithWhereUniqueWithoutUserInput = {
    where: ProviderUsageStatsWhereUniqueInput
    update: XOR<ProviderUsageStatsUpdateWithoutUserInput, ProviderUsageStatsUncheckedUpdateWithoutUserInput>
    create: XOR<ProviderUsageStatsCreateWithoutUserInput, ProviderUsageStatsUncheckedCreateWithoutUserInput>
  }

  export type ProviderUsageStatsUpdateWithWhereUniqueWithoutUserInput = {
    where: ProviderUsageStatsWhereUniqueInput
    data: XOR<ProviderUsageStatsUpdateWithoutUserInput, ProviderUsageStatsUncheckedUpdateWithoutUserInput>
  }

  export type ProviderUsageStatsUpdateManyWithWhereWithoutUserInput = {
    where: ProviderUsageStatsScalarWhereInput
    data: XOR<ProviderUsageStatsUpdateManyMutationInput, ProviderUsageStatsUncheckedUpdateManyWithoutUserInput>
  }

  export type ProviderUsageStatsScalarWhereInput = {
    AND?: ProviderUsageStatsScalarWhereInput | ProviderUsageStatsScalarWhereInput[]
    OR?: ProviderUsageStatsScalarWhereInput[]
    NOT?: ProviderUsageStatsScalarWhereInput | ProviderUsageStatsScalarWhereInput[]
    id?: StringFilter<"ProviderUsageStats"> | string
    provider?: StringFilter<"ProviderUsageStats"> | string
    model?: StringFilter<"ProviderUsageStats"> | string
    requestCount?: IntFilter<"ProviderUsageStats"> | number
    successCount?: IntFilter<"ProviderUsageStats"> | number
    errorCount?: IntFilter<"ProviderUsageStats"> | number
    totalTokens?: IntFilter<"ProviderUsageStats"> | number
    promptTokens?: IntFilter<"ProviderUsageStats"> | number
    completionTokens?: IntFilter<"ProviderUsageStats"> | number
    totalCost?: DecimalFilter<"ProviderUsageStats"> | Decimal | DecimalJsLike | number | string
    avgLatency?: FloatFilter<"ProviderUsageStats"> | number
    minLatency?: FloatFilter<"ProviderUsageStats"> | number
    maxLatency?: FloatFilter<"ProviderUsageStats"> | number
    date?: DateTimeFilter<"ProviderUsageStats"> | Date | string
    period?: StringFilter<"ProviderUsageStats"> | string
    userId?: StringFilter<"ProviderUsageStats"> | string
  }

  export type UserCreateWithoutAnalysisProjectsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    githubId?: number | null
    githubLogin?: string | null
    preferences?: NullableJsonNullValueInput | InputJsonValue
    subscriptionTier?: string
    usageQuota?: number
    usageUsed?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    lastActiveAt?: Date | string | null
    accounts?: AccountCreateNestedManyWithoutUserInput
    sessions?: SessionCreateNestedManyWithoutUserInput
    analysisSessions?: AnalysisSessionCreateNestedManyWithoutUserInput
    providerUsageStats?: ProviderUsageStatsCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutAnalysisProjectsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    githubId?: number | null
    githubLogin?: string | null
    preferences?: NullableJsonNullValueInput | InputJsonValue
    subscriptionTier?: string
    usageQuota?: number
    usageUsed?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    lastActiveAt?: Date | string | null
    accounts?: AccountUncheckedCreateNestedManyWithoutUserInput
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    analysisSessions?: AnalysisSessionUncheckedCreateNestedManyWithoutUserInput
    providerUsageStats?: ProviderUsageStatsUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutAnalysisProjectsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutAnalysisProjectsInput, UserUncheckedCreateWithoutAnalysisProjectsInput>
  }

  export type AnalysisSessionCreateWithoutProjectInput = {
    id?: string
    name?: string | null
    description?: string | null
    analysisType?: string
    analysisDepth?: string
    config?: JsonNullValueInput | InputJsonValue
    status?: string
    progress?: number
    startTime?: Date | string
    endTime?: Date | string | null
    estimatedDuration?: number | null
    totalTasks?: number
    completedTasks?: number
    failedTasks?: number
    totalCost?: Decimal | DecimalJsLike | number | string
    totalTokens?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutAnalysisSessionsInput
    agentTasks?: AgentTaskCreateNestedManyWithoutSessionInput
    analysisResults?: AnalysisResultCreateNestedManyWithoutSessionInput
  }

  export type AnalysisSessionUncheckedCreateWithoutProjectInput = {
    id?: string
    name?: string | null
    description?: string | null
    analysisType?: string
    analysisDepth?: string
    config?: JsonNullValueInput | InputJsonValue
    status?: string
    progress?: number
    startTime?: Date | string
    endTime?: Date | string | null
    estimatedDuration?: number | null
    totalTasks?: number
    completedTasks?: number
    failedTasks?: number
    totalCost?: Decimal | DecimalJsLike | number | string
    totalTokens?: number
    userId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    agentTasks?: AgentTaskUncheckedCreateNestedManyWithoutSessionInput
    analysisResults?: AnalysisResultUncheckedCreateNestedManyWithoutSessionInput
  }

  export type AnalysisSessionCreateOrConnectWithoutProjectInput = {
    where: AnalysisSessionWhereUniqueInput
    create: XOR<AnalysisSessionCreateWithoutProjectInput, AnalysisSessionUncheckedCreateWithoutProjectInput>
  }

  export type AnalysisSessionCreateManyProjectInputEnvelope = {
    data: AnalysisSessionCreateManyProjectInput | AnalysisSessionCreateManyProjectInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutAnalysisProjectsInput = {
    update: XOR<UserUpdateWithoutAnalysisProjectsInput, UserUncheckedUpdateWithoutAnalysisProjectsInput>
    create: XOR<UserCreateWithoutAnalysisProjectsInput, UserUncheckedCreateWithoutAnalysisProjectsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutAnalysisProjectsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutAnalysisProjectsInput, UserUncheckedUpdateWithoutAnalysisProjectsInput>
  }

  export type UserUpdateWithoutAnalysisProjectsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    githubId?: NullableIntFieldUpdateOperationsInput | number | null
    githubLogin?: NullableStringFieldUpdateOperationsInput | string | null
    preferences?: NullableJsonNullValueInput | InputJsonValue
    subscriptionTier?: StringFieldUpdateOperationsInput | string
    usageQuota?: IntFieldUpdateOperationsInput | number
    usageUsed?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accounts?: AccountUpdateManyWithoutUserNestedInput
    sessions?: SessionUpdateManyWithoutUserNestedInput
    analysisSessions?: AnalysisSessionUpdateManyWithoutUserNestedInput
    providerUsageStats?: ProviderUsageStatsUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutAnalysisProjectsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    githubId?: NullableIntFieldUpdateOperationsInput | number | null
    githubLogin?: NullableStringFieldUpdateOperationsInput | string | null
    preferences?: NullableJsonNullValueInput | InputJsonValue
    subscriptionTier?: StringFieldUpdateOperationsInput | string
    usageQuota?: IntFieldUpdateOperationsInput | number
    usageUsed?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accounts?: AccountUncheckedUpdateManyWithoutUserNestedInput
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    analysisSessions?: AnalysisSessionUncheckedUpdateManyWithoutUserNestedInput
    providerUsageStats?: ProviderUsageStatsUncheckedUpdateManyWithoutUserNestedInput
  }

  export type AnalysisSessionUpsertWithWhereUniqueWithoutProjectInput = {
    where: AnalysisSessionWhereUniqueInput
    update: XOR<AnalysisSessionUpdateWithoutProjectInput, AnalysisSessionUncheckedUpdateWithoutProjectInput>
    create: XOR<AnalysisSessionCreateWithoutProjectInput, AnalysisSessionUncheckedCreateWithoutProjectInput>
  }

  export type AnalysisSessionUpdateWithWhereUniqueWithoutProjectInput = {
    where: AnalysisSessionWhereUniqueInput
    data: XOR<AnalysisSessionUpdateWithoutProjectInput, AnalysisSessionUncheckedUpdateWithoutProjectInput>
  }

  export type AnalysisSessionUpdateManyWithWhereWithoutProjectInput = {
    where: AnalysisSessionScalarWhereInput
    data: XOR<AnalysisSessionUpdateManyMutationInput, AnalysisSessionUncheckedUpdateManyWithoutProjectInput>
  }

  export type AnalysisProjectCreateWithoutAnalysisSessionsInput = {
    id?: string
    name: string
    description?: string | null
    githubOwner: string
    githubRepo: string
    githubUrl: string
    language?: string | null
    framework?: string | null
    size?: string | null
    complexity?: string | null
    hasTests?: boolean
    hasDocumentation?: boolean
    analysisConfig?: JsonNullValueInput | InputJsonValue
    status?: string
    totalSessions?: number
    lastAnalyzedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutAnalysisProjectsInput
  }

  export type AnalysisProjectUncheckedCreateWithoutAnalysisSessionsInput = {
    id?: string
    name: string
    description?: string | null
    githubOwner: string
    githubRepo: string
    githubUrl: string
    language?: string | null
    framework?: string | null
    size?: string | null
    complexity?: string | null
    hasTests?: boolean
    hasDocumentation?: boolean
    analysisConfig?: JsonNullValueInput | InputJsonValue
    status?: string
    totalSessions?: number
    lastAnalyzedAt?: Date | string | null
    userId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AnalysisProjectCreateOrConnectWithoutAnalysisSessionsInput = {
    where: AnalysisProjectWhereUniqueInput
    create: XOR<AnalysisProjectCreateWithoutAnalysisSessionsInput, AnalysisProjectUncheckedCreateWithoutAnalysisSessionsInput>
  }

  export type UserCreateWithoutAnalysisSessionsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    githubId?: number | null
    githubLogin?: string | null
    preferences?: NullableJsonNullValueInput | InputJsonValue
    subscriptionTier?: string
    usageQuota?: number
    usageUsed?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    lastActiveAt?: Date | string | null
    accounts?: AccountCreateNestedManyWithoutUserInput
    sessions?: SessionCreateNestedManyWithoutUserInput
    analysisProjects?: AnalysisProjectCreateNestedManyWithoutUserInput
    providerUsageStats?: ProviderUsageStatsCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutAnalysisSessionsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    githubId?: number | null
    githubLogin?: string | null
    preferences?: NullableJsonNullValueInput | InputJsonValue
    subscriptionTier?: string
    usageQuota?: number
    usageUsed?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    lastActiveAt?: Date | string | null
    accounts?: AccountUncheckedCreateNestedManyWithoutUserInput
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    analysisProjects?: AnalysisProjectUncheckedCreateNestedManyWithoutUserInput
    providerUsageStats?: ProviderUsageStatsUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutAnalysisSessionsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutAnalysisSessionsInput, UserUncheckedCreateWithoutAnalysisSessionsInput>
  }

  export type AgentTaskCreateWithoutSessionInput = {
    id?: string
    type: string
    priority?: number
    payload?: JsonNullValueInput | InputJsonValue
    dependencies?: AgentTaskCreatedependenciesInput | string[]
    assignedAgent?: string | null
    agentProvider?: string | null
    agentModel?: string | null
    status?: string
    progress?: number
    startTime?: Date | string | null
    endTime?: Date | string | null
    result?: NullableJsonNullValueInput | InputJsonValue
    error?: string | null
    tokensUsed?: number
    cost?: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AgentTaskUncheckedCreateWithoutSessionInput = {
    id?: string
    type: string
    priority?: number
    payload?: JsonNullValueInput | InputJsonValue
    dependencies?: AgentTaskCreatedependenciesInput | string[]
    assignedAgent?: string | null
    agentProvider?: string | null
    agentModel?: string | null
    status?: string
    progress?: number
    startTime?: Date | string | null
    endTime?: Date | string | null
    result?: NullableJsonNullValueInput | InputJsonValue
    error?: string | null
    tokensUsed?: number
    cost?: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AgentTaskCreateOrConnectWithoutSessionInput = {
    where: AgentTaskWhereUniqueInput
    create: XOR<AgentTaskCreateWithoutSessionInput, AgentTaskUncheckedCreateWithoutSessionInput>
  }

  export type AgentTaskCreateManySessionInputEnvelope = {
    data: AgentTaskCreateManySessionInput | AgentTaskCreateManySessionInput[]
    skipDuplicates?: boolean
  }

  export type AnalysisResultCreateWithoutSessionInput = {
    id?: string
    type: string
    category: string
    severity: string
    title: string
    description: string
    file?: string | null
    line?: number | null
    column?: number | null
    codeSnippet?: string | null
    suggestion?: string | null
    ruleId?: string | null
    framework?: string | null
    language?: string | null
    confidence?: number
    impact?: string | null
    effort?: string | null
    fixable?: boolean
    fixSuggestion?: string | null
    data?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AnalysisResultUncheckedCreateWithoutSessionInput = {
    id?: string
    type: string
    category: string
    severity: string
    title: string
    description: string
    file?: string | null
    line?: number | null
    column?: number | null
    codeSnippet?: string | null
    suggestion?: string | null
    ruleId?: string | null
    framework?: string | null
    language?: string | null
    confidence?: number
    impact?: string | null
    effort?: string | null
    fixable?: boolean
    fixSuggestion?: string | null
    data?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AnalysisResultCreateOrConnectWithoutSessionInput = {
    where: AnalysisResultWhereUniqueInput
    create: XOR<AnalysisResultCreateWithoutSessionInput, AnalysisResultUncheckedCreateWithoutSessionInput>
  }

  export type AnalysisResultCreateManySessionInputEnvelope = {
    data: AnalysisResultCreateManySessionInput | AnalysisResultCreateManySessionInput[]
    skipDuplicates?: boolean
  }

  export type AnalysisProjectUpsertWithoutAnalysisSessionsInput = {
    update: XOR<AnalysisProjectUpdateWithoutAnalysisSessionsInput, AnalysisProjectUncheckedUpdateWithoutAnalysisSessionsInput>
    create: XOR<AnalysisProjectCreateWithoutAnalysisSessionsInput, AnalysisProjectUncheckedCreateWithoutAnalysisSessionsInput>
    where?: AnalysisProjectWhereInput
  }

  export type AnalysisProjectUpdateToOneWithWhereWithoutAnalysisSessionsInput = {
    where?: AnalysisProjectWhereInput
    data: XOR<AnalysisProjectUpdateWithoutAnalysisSessionsInput, AnalysisProjectUncheckedUpdateWithoutAnalysisSessionsInput>
  }

  export type AnalysisProjectUpdateWithoutAnalysisSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    githubOwner?: StringFieldUpdateOperationsInput | string
    githubRepo?: StringFieldUpdateOperationsInput | string
    githubUrl?: StringFieldUpdateOperationsInput | string
    language?: NullableStringFieldUpdateOperationsInput | string | null
    framework?: NullableStringFieldUpdateOperationsInput | string | null
    size?: NullableStringFieldUpdateOperationsInput | string | null
    complexity?: NullableStringFieldUpdateOperationsInput | string | null
    hasTests?: BoolFieldUpdateOperationsInput | boolean
    hasDocumentation?: BoolFieldUpdateOperationsInput | boolean
    analysisConfig?: JsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    totalSessions?: IntFieldUpdateOperationsInput | number
    lastAnalyzedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutAnalysisProjectsNestedInput
  }

  export type AnalysisProjectUncheckedUpdateWithoutAnalysisSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    githubOwner?: StringFieldUpdateOperationsInput | string
    githubRepo?: StringFieldUpdateOperationsInput | string
    githubUrl?: StringFieldUpdateOperationsInput | string
    language?: NullableStringFieldUpdateOperationsInput | string | null
    framework?: NullableStringFieldUpdateOperationsInput | string | null
    size?: NullableStringFieldUpdateOperationsInput | string | null
    complexity?: NullableStringFieldUpdateOperationsInput | string | null
    hasTests?: BoolFieldUpdateOperationsInput | boolean
    hasDocumentation?: BoolFieldUpdateOperationsInput | boolean
    analysisConfig?: JsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    totalSessions?: IntFieldUpdateOperationsInput | number
    lastAnalyzedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUpsertWithoutAnalysisSessionsInput = {
    update: XOR<UserUpdateWithoutAnalysisSessionsInput, UserUncheckedUpdateWithoutAnalysisSessionsInput>
    create: XOR<UserCreateWithoutAnalysisSessionsInput, UserUncheckedCreateWithoutAnalysisSessionsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutAnalysisSessionsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutAnalysisSessionsInput, UserUncheckedUpdateWithoutAnalysisSessionsInput>
  }

  export type UserUpdateWithoutAnalysisSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    githubId?: NullableIntFieldUpdateOperationsInput | number | null
    githubLogin?: NullableStringFieldUpdateOperationsInput | string | null
    preferences?: NullableJsonNullValueInput | InputJsonValue
    subscriptionTier?: StringFieldUpdateOperationsInput | string
    usageQuota?: IntFieldUpdateOperationsInput | number
    usageUsed?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accounts?: AccountUpdateManyWithoutUserNestedInput
    sessions?: SessionUpdateManyWithoutUserNestedInput
    analysisProjects?: AnalysisProjectUpdateManyWithoutUserNestedInput
    providerUsageStats?: ProviderUsageStatsUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutAnalysisSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    githubId?: NullableIntFieldUpdateOperationsInput | number | null
    githubLogin?: NullableStringFieldUpdateOperationsInput | string | null
    preferences?: NullableJsonNullValueInput | InputJsonValue
    subscriptionTier?: StringFieldUpdateOperationsInput | string
    usageQuota?: IntFieldUpdateOperationsInput | number
    usageUsed?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accounts?: AccountUncheckedUpdateManyWithoutUserNestedInput
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    analysisProjects?: AnalysisProjectUncheckedUpdateManyWithoutUserNestedInput
    providerUsageStats?: ProviderUsageStatsUncheckedUpdateManyWithoutUserNestedInput
  }

  export type AgentTaskUpsertWithWhereUniqueWithoutSessionInput = {
    where: AgentTaskWhereUniqueInput
    update: XOR<AgentTaskUpdateWithoutSessionInput, AgentTaskUncheckedUpdateWithoutSessionInput>
    create: XOR<AgentTaskCreateWithoutSessionInput, AgentTaskUncheckedCreateWithoutSessionInput>
  }

  export type AgentTaskUpdateWithWhereUniqueWithoutSessionInput = {
    where: AgentTaskWhereUniqueInput
    data: XOR<AgentTaskUpdateWithoutSessionInput, AgentTaskUncheckedUpdateWithoutSessionInput>
  }

  export type AgentTaskUpdateManyWithWhereWithoutSessionInput = {
    where: AgentTaskScalarWhereInput
    data: XOR<AgentTaskUpdateManyMutationInput, AgentTaskUncheckedUpdateManyWithoutSessionInput>
  }

  export type AgentTaskScalarWhereInput = {
    AND?: AgentTaskScalarWhereInput | AgentTaskScalarWhereInput[]
    OR?: AgentTaskScalarWhereInput[]
    NOT?: AgentTaskScalarWhereInput | AgentTaskScalarWhereInput[]
    id?: StringFilter<"AgentTask"> | string
    type?: StringFilter<"AgentTask"> | string
    priority?: IntFilter<"AgentTask"> | number
    payload?: JsonFilter<"AgentTask">
    dependencies?: StringNullableListFilter<"AgentTask">
    assignedAgent?: StringNullableFilter<"AgentTask"> | string | null
    agentProvider?: StringNullableFilter<"AgentTask"> | string | null
    agentModel?: StringNullableFilter<"AgentTask"> | string | null
    status?: StringFilter<"AgentTask"> | string
    progress?: FloatFilter<"AgentTask"> | number
    startTime?: DateTimeNullableFilter<"AgentTask"> | Date | string | null
    endTime?: DateTimeNullableFilter<"AgentTask"> | Date | string | null
    result?: JsonNullableFilter<"AgentTask">
    error?: StringNullableFilter<"AgentTask"> | string | null
    tokensUsed?: IntFilter<"AgentTask"> | number
    cost?: DecimalFilter<"AgentTask"> | Decimal | DecimalJsLike | number | string
    sessionId?: StringFilter<"AgentTask"> | string
    createdAt?: DateTimeFilter<"AgentTask"> | Date | string
    updatedAt?: DateTimeFilter<"AgentTask"> | Date | string
  }

  export type AnalysisResultUpsertWithWhereUniqueWithoutSessionInput = {
    where: AnalysisResultWhereUniqueInput
    update: XOR<AnalysisResultUpdateWithoutSessionInput, AnalysisResultUncheckedUpdateWithoutSessionInput>
    create: XOR<AnalysisResultCreateWithoutSessionInput, AnalysisResultUncheckedCreateWithoutSessionInput>
  }

  export type AnalysisResultUpdateWithWhereUniqueWithoutSessionInput = {
    where: AnalysisResultWhereUniqueInput
    data: XOR<AnalysisResultUpdateWithoutSessionInput, AnalysisResultUncheckedUpdateWithoutSessionInput>
  }

  export type AnalysisResultUpdateManyWithWhereWithoutSessionInput = {
    where: AnalysisResultScalarWhereInput
    data: XOR<AnalysisResultUpdateManyMutationInput, AnalysisResultUncheckedUpdateManyWithoutSessionInput>
  }

  export type AnalysisResultScalarWhereInput = {
    AND?: AnalysisResultScalarWhereInput | AnalysisResultScalarWhereInput[]
    OR?: AnalysisResultScalarWhereInput[]
    NOT?: AnalysisResultScalarWhereInput | AnalysisResultScalarWhereInput[]
    id?: StringFilter<"AnalysisResult"> | string
    type?: StringFilter<"AnalysisResult"> | string
    category?: StringFilter<"AnalysisResult"> | string
    severity?: StringFilter<"AnalysisResult"> | string
    title?: StringFilter<"AnalysisResult"> | string
    description?: StringFilter<"AnalysisResult"> | string
    file?: StringNullableFilter<"AnalysisResult"> | string | null
    line?: IntNullableFilter<"AnalysisResult"> | number | null
    column?: IntNullableFilter<"AnalysisResult"> | number | null
    codeSnippet?: StringNullableFilter<"AnalysisResult"> | string | null
    suggestion?: StringNullableFilter<"AnalysisResult"> | string | null
    ruleId?: StringNullableFilter<"AnalysisResult"> | string | null
    framework?: StringNullableFilter<"AnalysisResult"> | string | null
    language?: StringNullableFilter<"AnalysisResult"> | string | null
    confidence?: FloatFilter<"AnalysisResult"> | number
    impact?: StringNullableFilter<"AnalysisResult"> | string | null
    effort?: StringNullableFilter<"AnalysisResult"> | string | null
    fixable?: BoolFilter<"AnalysisResult"> | boolean
    fixSuggestion?: StringNullableFilter<"AnalysisResult"> | string | null
    data?: JsonNullableFilter<"AnalysisResult">
    sessionId?: StringFilter<"AnalysisResult"> | string
    createdAt?: DateTimeFilter<"AnalysisResult"> | Date | string
  }

  export type AnalysisSessionCreateWithoutAgentTasksInput = {
    id?: string
    name?: string | null
    description?: string | null
    analysisType?: string
    analysisDepth?: string
    config?: JsonNullValueInput | InputJsonValue
    status?: string
    progress?: number
    startTime?: Date | string
    endTime?: Date | string | null
    estimatedDuration?: number | null
    totalTasks?: number
    completedTasks?: number
    failedTasks?: number
    totalCost?: Decimal | DecimalJsLike | number | string
    totalTokens?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    project: AnalysisProjectCreateNestedOneWithoutAnalysisSessionsInput
    user: UserCreateNestedOneWithoutAnalysisSessionsInput
    analysisResults?: AnalysisResultCreateNestedManyWithoutSessionInput
  }

  export type AnalysisSessionUncheckedCreateWithoutAgentTasksInput = {
    id?: string
    name?: string | null
    description?: string | null
    analysisType?: string
    analysisDepth?: string
    config?: JsonNullValueInput | InputJsonValue
    status?: string
    progress?: number
    startTime?: Date | string
    endTime?: Date | string | null
    estimatedDuration?: number | null
    totalTasks?: number
    completedTasks?: number
    failedTasks?: number
    totalCost?: Decimal | DecimalJsLike | number | string
    totalTokens?: number
    projectId: string
    userId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    analysisResults?: AnalysisResultUncheckedCreateNestedManyWithoutSessionInput
  }

  export type AnalysisSessionCreateOrConnectWithoutAgentTasksInput = {
    where: AnalysisSessionWhereUniqueInput
    create: XOR<AnalysisSessionCreateWithoutAgentTasksInput, AnalysisSessionUncheckedCreateWithoutAgentTasksInput>
  }

  export type AnalysisSessionUpsertWithoutAgentTasksInput = {
    update: XOR<AnalysisSessionUpdateWithoutAgentTasksInput, AnalysisSessionUncheckedUpdateWithoutAgentTasksInput>
    create: XOR<AnalysisSessionCreateWithoutAgentTasksInput, AnalysisSessionUncheckedCreateWithoutAgentTasksInput>
    where?: AnalysisSessionWhereInput
  }

  export type AnalysisSessionUpdateToOneWithWhereWithoutAgentTasksInput = {
    where?: AnalysisSessionWhereInput
    data: XOR<AnalysisSessionUpdateWithoutAgentTasksInput, AnalysisSessionUncheckedUpdateWithoutAgentTasksInput>
  }

  export type AnalysisSessionUpdateWithoutAgentTasksInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    analysisType?: StringFieldUpdateOperationsInput | string
    analysisDepth?: StringFieldUpdateOperationsInput | string
    config?: JsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    progress?: FloatFieldUpdateOperationsInput | number
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    estimatedDuration?: NullableIntFieldUpdateOperationsInput | number | null
    totalTasks?: IntFieldUpdateOperationsInput | number
    completedTasks?: IntFieldUpdateOperationsInput | number
    failedTasks?: IntFieldUpdateOperationsInput | number
    totalCost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalTokens?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    project?: AnalysisProjectUpdateOneRequiredWithoutAnalysisSessionsNestedInput
    user?: UserUpdateOneRequiredWithoutAnalysisSessionsNestedInput
    analysisResults?: AnalysisResultUpdateManyWithoutSessionNestedInput
  }

  export type AnalysisSessionUncheckedUpdateWithoutAgentTasksInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    analysisType?: StringFieldUpdateOperationsInput | string
    analysisDepth?: StringFieldUpdateOperationsInput | string
    config?: JsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    progress?: FloatFieldUpdateOperationsInput | number
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    estimatedDuration?: NullableIntFieldUpdateOperationsInput | number | null
    totalTasks?: IntFieldUpdateOperationsInput | number
    completedTasks?: IntFieldUpdateOperationsInput | number
    failedTasks?: IntFieldUpdateOperationsInput | number
    totalCost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalTokens?: IntFieldUpdateOperationsInput | number
    projectId?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    analysisResults?: AnalysisResultUncheckedUpdateManyWithoutSessionNestedInput
  }

  export type AnalysisSessionCreateWithoutAnalysisResultsInput = {
    id?: string
    name?: string | null
    description?: string | null
    analysisType?: string
    analysisDepth?: string
    config?: JsonNullValueInput | InputJsonValue
    status?: string
    progress?: number
    startTime?: Date | string
    endTime?: Date | string | null
    estimatedDuration?: number | null
    totalTasks?: number
    completedTasks?: number
    failedTasks?: number
    totalCost?: Decimal | DecimalJsLike | number | string
    totalTokens?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    project: AnalysisProjectCreateNestedOneWithoutAnalysisSessionsInput
    user: UserCreateNestedOneWithoutAnalysisSessionsInput
    agentTasks?: AgentTaskCreateNestedManyWithoutSessionInput
  }

  export type AnalysisSessionUncheckedCreateWithoutAnalysisResultsInput = {
    id?: string
    name?: string | null
    description?: string | null
    analysisType?: string
    analysisDepth?: string
    config?: JsonNullValueInput | InputJsonValue
    status?: string
    progress?: number
    startTime?: Date | string
    endTime?: Date | string | null
    estimatedDuration?: number | null
    totalTasks?: number
    completedTasks?: number
    failedTasks?: number
    totalCost?: Decimal | DecimalJsLike | number | string
    totalTokens?: number
    projectId: string
    userId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    agentTasks?: AgentTaskUncheckedCreateNestedManyWithoutSessionInput
  }

  export type AnalysisSessionCreateOrConnectWithoutAnalysisResultsInput = {
    where: AnalysisSessionWhereUniqueInput
    create: XOR<AnalysisSessionCreateWithoutAnalysisResultsInput, AnalysisSessionUncheckedCreateWithoutAnalysisResultsInput>
  }

  export type AnalysisSessionUpsertWithoutAnalysisResultsInput = {
    update: XOR<AnalysisSessionUpdateWithoutAnalysisResultsInput, AnalysisSessionUncheckedUpdateWithoutAnalysisResultsInput>
    create: XOR<AnalysisSessionCreateWithoutAnalysisResultsInput, AnalysisSessionUncheckedCreateWithoutAnalysisResultsInput>
    where?: AnalysisSessionWhereInput
  }

  export type AnalysisSessionUpdateToOneWithWhereWithoutAnalysisResultsInput = {
    where?: AnalysisSessionWhereInput
    data: XOR<AnalysisSessionUpdateWithoutAnalysisResultsInput, AnalysisSessionUncheckedUpdateWithoutAnalysisResultsInput>
  }

  export type AnalysisSessionUpdateWithoutAnalysisResultsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    analysisType?: StringFieldUpdateOperationsInput | string
    analysisDepth?: StringFieldUpdateOperationsInput | string
    config?: JsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    progress?: FloatFieldUpdateOperationsInput | number
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    estimatedDuration?: NullableIntFieldUpdateOperationsInput | number | null
    totalTasks?: IntFieldUpdateOperationsInput | number
    completedTasks?: IntFieldUpdateOperationsInput | number
    failedTasks?: IntFieldUpdateOperationsInput | number
    totalCost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalTokens?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    project?: AnalysisProjectUpdateOneRequiredWithoutAnalysisSessionsNestedInput
    user?: UserUpdateOneRequiredWithoutAnalysisSessionsNestedInput
    agentTasks?: AgentTaskUpdateManyWithoutSessionNestedInput
  }

  export type AnalysisSessionUncheckedUpdateWithoutAnalysisResultsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    analysisType?: StringFieldUpdateOperationsInput | string
    analysisDepth?: StringFieldUpdateOperationsInput | string
    config?: JsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    progress?: FloatFieldUpdateOperationsInput | number
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    estimatedDuration?: NullableIntFieldUpdateOperationsInput | number | null
    totalTasks?: IntFieldUpdateOperationsInput | number
    completedTasks?: IntFieldUpdateOperationsInput | number
    failedTasks?: IntFieldUpdateOperationsInput | number
    totalCost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalTokens?: IntFieldUpdateOperationsInput | number
    projectId?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    agentTasks?: AgentTaskUncheckedUpdateManyWithoutSessionNestedInput
  }

  export type UserCreateWithoutProviderUsageStatsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    githubId?: number | null
    githubLogin?: string | null
    preferences?: NullableJsonNullValueInput | InputJsonValue
    subscriptionTier?: string
    usageQuota?: number
    usageUsed?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    lastActiveAt?: Date | string | null
    accounts?: AccountCreateNestedManyWithoutUserInput
    sessions?: SessionCreateNestedManyWithoutUserInput
    analysisProjects?: AnalysisProjectCreateNestedManyWithoutUserInput
    analysisSessions?: AnalysisSessionCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutProviderUsageStatsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    githubId?: number | null
    githubLogin?: string | null
    preferences?: NullableJsonNullValueInput | InputJsonValue
    subscriptionTier?: string
    usageQuota?: number
    usageUsed?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    lastActiveAt?: Date | string | null
    accounts?: AccountUncheckedCreateNestedManyWithoutUserInput
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    analysisProjects?: AnalysisProjectUncheckedCreateNestedManyWithoutUserInput
    analysisSessions?: AnalysisSessionUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutProviderUsageStatsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutProviderUsageStatsInput, UserUncheckedCreateWithoutProviderUsageStatsInput>
  }

  export type UserUpsertWithoutProviderUsageStatsInput = {
    update: XOR<UserUpdateWithoutProviderUsageStatsInput, UserUncheckedUpdateWithoutProviderUsageStatsInput>
    create: XOR<UserCreateWithoutProviderUsageStatsInput, UserUncheckedCreateWithoutProviderUsageStatsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutProviderUsageStatsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutProviderUsageStatsInput, UserUncheckedUpdateWithoutProviderUsageStatsInput>
  }

  export type UserUpdateWithoutProviderUsageStatsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    githubId?: NullableIntFieldUpdateOperationsInput | number | null
    githubLogin?: NullableStringFieldUpdateOperationsInput | string | null
    preferences?: NullableJsonNullValueInput | InputJsonValue
    subscriptionTier?: StringFieldUpdateOperationsInput | string
    usageQuota?: IntFieldUpdateOperationsInput | number
    usageUsed?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accounts?: AccountUpdateManyWithoutUserNestedInput
    sessions?: SessionUpdateManyWithoutUserNestedInput
    analysisProjects?: AnalysisProjectUpdateManyWithoutUserNestedInput
    analysisSessions?: AnalysisSessionUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutProviderUsageStatsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    githubId?: NullableIntFieldUpdateOperationsInput | number | null
    githubLogin?: NullableStringFieldUpdateOperationsInput | string | null
    preferences?: NullableJsonNullValueInput | InputJsonValue
    subscriptionTier?: StringFieldUpdateOperationsInput | string
    usageQuota?: IntFieldUpdateOperationsInput | number
    usageUsed?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accounts?: AccountUncheckedUpdateManyWithoutUserNestedInput
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    analysisProjects?: AnalysisProjectUncheckedUpdateManyWithoutUserNestedInput
    analysisSessions?: AnalysisSessionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type AccountCreateManyUserInput = {
    id?: string
    type: string
    provider: string
    providerAccountId: string
    refresh_token?: string | null
    access_token?: string | null
    expires_at?: number | null
    token_type?: string | null
    scope?: string | null
    id_token?: string | null
    session_state?: string | null
  }

  export type SessionCreateManyUserInput = {
    id?: string
    sessionToken: string
    expires: Date | string
  }

  export type AnalysisProjectCreateManyUserInput = {
    id?: string
    name: string
    description?: string | null
    githubOwner: string
    githubRepo: string
    githubUrl: string
    language?: string | null
    framework?: string | null
    size?: string | null
    complexity?: string | null
    hasTests?: boolean
    hasDocumentation?: boolean
    analysisConfig?: JsonNullValueInput | InputJsonValue
    status?: string
    totalSessions?: number
    lastAnalyzedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AnalysisSessionCreateManyUserInput = {
    id?: string
    name?: string | null
    description?: string | null
    analysisType?: string
    analysisDepth?: string
    config?: JsonNullValueInput | InputJsonValue
    status?: string
    progress?: number
    startTime?: Date | string
    endTime?: Date | string | null
    estimatedDuration?: number | null
    totalTasks?: number
    completedTasks?: number
    failedTasks?: number
    totalCost?: Decimal | DecimalJsLike | number | string
    totalTokens?: number
    projectId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProviderUsageStatsCreateManyUserInput = {
    id?: string
    provider: string
    model: string
    requestCount?: number
    successCount?: number
    errorCount?: number
    totalTokens?: number
    promptTokens?: number
    completionTokens?: number
    totalCost?: Decimal | DecimalJsLike | number | string
    avgLatency?: number
    minLatency?: number
    maxLatency?: number
    date?: Date | string
    period?: string
  }

  export type AccountUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    providerAccountId?: StringFieldUpdateOperationsInput | string
    refresh_token?: NullableStringFieldUpdateOperationsInput | string | null
    access_token?: NullableStringFieldUpdateOperationsInput | string | null
    expires_at?: NullableIntFieldUpdateOperationsInput | number | null
    token_type?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    id_token?: NullableStringFieldUpdateOperationsInput | string | null
    session_state?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type AccountUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    providerAccountId?: StringFieldUpdateOperationsInput | string
    refresh_token?: NullableStringFieldUpdateOperationsInput | string | null
    access_token?: NullableStringFieldUpdateOperationsInput | string | null
    expires_at?: NullableIntFieldUpdateOperationsInput | number | null
    token_type?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    id_token?: NullableStringFieldUpdateOperationsInput | string | null
    session_state?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type AccountUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    providerAccountId?: StringFieldUpdateOperationsInput | string
    refresh_token?: NullableStringFieldUpdateOperationsInput | string | null
    access_token?: NullableStringFieldUpdateOperationsInput | string | null
    expires_at?: NullableIntFieldUpdateOperationsInput | number | null
    token_type?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    id_token?: NullableStringFieldUpdateOperationsInput | string | null
    session_state?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type SessionUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionToken?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionToken?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionToken?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnalysisProjectUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    githubOwner?: StringFieldUpdateOperationsInput | string
    githubRepo?: StringFieldUpdateOperationsInput | string
    githubUrl?: StringFieldUpdateOperationsInput | string
    language?: NullableStringFieldUpdateOperationsInput | string | null
    framework?: NullableStringFieldUpdateOperationsInput | string | null
    size?: NullableStringFieldUpdateOperationsInput | string | null
    complexity?: NullableStringFieldUpdateOperationsInput | string | null
    hasTests?: BoolFieldUpdateOperationsInput | boolean
    hasDocumentation?: BoolFieldUpdateOperationsInput | boolean
    analysisConfig?: JsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    totalSessions?: IntFieldUpdateOperationsInput | number
    lastAnalyzedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    analysisSessions?: AnalysisSessionUpdateManyWithoutProjectNestedInput
  }

  export type AnalysisProjectUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    githubOwner?: StringFieldUpdateOperationsInput | string
    githubRepo?: StringFieldUpdateOperationsInput | string
    githubUrl?: StringFieldUpdateOperationsInput | string
    language?: NullableStringFieldUpdateOperationsInput | string | null
    framework?: NullableStringFieldUpdateOperationsInput | string | null
    size?: NullableStringFieldUpdateOperationsInput | string | null
    complexity?: NullableStringFieldUpdateOperationsInput | string | null
    hasTests?: BoolFieldUpdateOperationsInput | boolean
    hasDocumentation?: BoolFieldUpdateOperationsInput | boolean
    analysisConfig?: JsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    totalSessions?: IntFieldUpdateOperationsInput | number
    lastAnalyzedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    analysisSessions?: AnalysisSessionUncheckedUpdateManyWithoutProjectNestedInput
  }

  export type AnalysisProjectUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    githubOwner?: StringFieldUpdateOperationsInput | string
    githubRepo?: StringFieldUpdateOperationsInput | string
    githubUrl?: StringFieldUpdateOperationsInput | string
    language?: NullableStringFieldUpdateOperationsInput | string | null
    framework?: NullableStringFieldUpdateOperationsInput | string | null
    size?: NullableStringFieldUpdateOperationsInput | string | null
    complexity?: NullableStringFieldUpdateOperationsInput | string | null
    hasTests?: BoolFieldUpdateOperationsInput | boolean
    hasDocumentation?: BoolFieldUpdateOperationsInput | boolean
    analysisConfig?: JsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    totalSessions?: IntFieldUpdateOperationsInput | number
    lastAnalyzedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnalysisSessionUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    analysisType?: StringFieldUpdateOperationsInput | string
    analysisDepth?: StringFieldUpdateOperationsInput | string
    config?: JsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    progress?: FloatFieldUpdateOperationsInput | number
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    estimatedDuration?: NullableIntFieldUpdateOperationsInput | number | null
    totalTasks?: IntFieldUpdateOperationsInput | number
    completedTasks?: IntFieldUpdateOperationsInput | number
    failedTasks?: IntFieldUpdateOperationsInput | number
    totalCost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalTokens?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    project?: AnalysisProjectUpdateOneRequiredWithoutAnalysisSessionsNestedInput
    agentTasks?: AgentTaskUpdateManyWithoutSessionNestedInput
    analysisResults?: AnalysisResultUpdateManyWithoutSessionNestedInput
  }

  export type AnalysisSessionUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    analysisType?: StringFieldUpdateOperationsInput | string
    analysisDepth?: StringFieldUpdateOperationsInput | string
    config?: JsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    progress?: FloatFieldUpdateOperationsInput | number
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    estimatedDuration?: NullableIntFieldUpdateOperationsInput | number | null
    totalTasks?: IntFieldUpdateOperationsInput | number
    completedTasks?: IntFieldUpdateOperationsInput | number
    failedTasks?: IntFieldUpdateOperationsInput | number
    totalCost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalTokens?: IntFieldUpdateOperationsInput | number
    projectId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    agentTasks?: AgentTaskUncheckedUpdateManyWithoutSessionNestedInput
    analysisResults?: AnalysisResultUncheckedUpdateManyWithoutSessionNestedInput
  }

  export type AnalysisSessionUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    analysisType?: StringFieldUpdateOperationsInput | string
    analysisDepth?: StringFieldUpdateOperationsInput | string
    config?: JsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    progress?: FloatFieldUpdateOperationsInput | number
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    estimatedDuration?: NullableIntFieldUpdateOperationsInput | number | null
    totalTasks?: IntFieldUpdateOperationsInput | number
    completedTasks?: IntFieldUpdateOperationsInput | number
    failedTasks?: IntFieldUpdateOperationsInput | number
    totalCost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalTokens?: IntFieldUpdateOperationsInput | number
    projectId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProviderUsageStatsUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    requestCount?: IntFieldUpdateOperationsInput | number
    successCount?: IntFieldUpdateOperationsInput | number
    errorCount?: IntFieldUpdateOperationsInput | number
    totalTokens?: IntFieldUpdateOperationsInput | number
    promptTokens?: IntFieldUpdateOperationsInput | number
    completionTokens?: IntFieldUpdateOperationsInput | number
    totalCost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    avgLatency?: FloatFieldUpdateOperationsInput | number
    minLatency?: FloatFieldUpdateOperationsInput | number
    maxLatency?: FloatFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    period?: StringFieldUpdateOperationsInput | string
  }

  export type ProviderUsageStatsUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    requestCount?: IntFieldUpdateOperationsInput | number
    successCount?: IntFieldUpdateOperationsInput | number
    errorCount?: IntFieldUpdateOperationsInput | number
    totalTokens?: IntFieldUpdateOperationsInput | number
    promptTokens?: IntFieldUpdateOperationsInput | number
    completionTokens?: IntFieldUpdateOperationsInput | number
    totalCost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    avgLatency?: FloatFieldUpdateOperationsInput | number
    minLatency?: FloatFieldUpdateOperationsInput | number
    maxLatency?: FloatFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    period?: StringFieldUpdateOperationsInput | string
  }

  export type ProviderUsageStatsUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    requestCount?: IntFieldUpdateOperationsInput | number
    successCount?: IntFieldUpdateOperationsInput | number
    errorCount?: IntFieldUpdateOperationsInput | number
    totalTokens?: IntFieldUpdateOperationsInput | number
    promptTokens?: IntFieldUpdateOperationsInput | number
    completionTokens?: IntFieldUpdateOperationsInput | number
    totalCost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    avgLatency?: FloatFieldUpdateOperationsInput | number
    minLatency?: FloatFieldUpdateOperationsInput | number
    maxLatency?: FloatFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    period?: StringFieldUpdateOperationsInput | string
  }

  export type AnalysisSessionCreateManyProjectInput = {
    id?: string
    name?: string | null
    description?: string | null
    analysisType?: string
    analysisDepth?: string
    config?: JsonNullValueInput | InputJsonValue
    status?: string
    progress?: number
    startTime?: Date | string
    endTime?: Date | string | null
    estimatedDuration?: number | null
    totalTasks?: number
    completedTasks?: number
    failedTasks?: number
    totalCost?: Decimal | DecimalJsLike | number | string
    totalTokens?: number
    userId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AnalysisSessionUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    analysisType?: StringFieldUpdateOperationsInput | string
    analysisDepth?: StringFieldUpdateOperationsInput | string
    config?: JsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    progress?: FloatFieldUpdateOperationsInput | number
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    estimatedDuration?: NullableIntFieldUpdateOperationsInput | number | null
    totalTasks?: IntFieldUpdateOperationsInput | number
    completedTasks?: IntFieldUpdateOperationsInput | number
    failedTasks?: IntFieldUpdateOperationsInput | number
    totalCost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalTokens?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutAnalysisSessionsNestedInput
    agentTasks?: AgentTaskUpdateManyWithoutSessionNestedInput
    analysisResults?: AnalysisResultUpdateManyWithoutSessionNestedInput
  }

  export type AnalysisSessionUncheckedUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    analysisType?: StringFieldUpdateOperationsInput | string
    analysisDepth?: StringFieldUpdateOperationsInput | string
    config?: JsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    progress?: FloatFieldUpdateOperationsInput | number
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    estimatedDuration?: NullableIntFieldUpdateOperationsInput | number | null
    totalTasks?: IntFieldUpdateOperationsInput | number
    completedTasks?: IntFieldUpdateOperationsInput | number
    failedTasks?: IntFieldUpdateOperationsInput | number
    totalCost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalTokens?: IntFieldUpdateOperationsInput | number
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    agentTasks?: AgentTaskUncheckedUpdateManyWithoutSessionNestedInput
    analysisResults?: AnalysisResultUncheckedUpdateManyWithoutSessionNestedInput
  }

  export type AnalysisSessionUncheckedUpdateManyWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    analysisType?: StringFieldUpdateOperationsInput | string
    analysisDepth?: StringFieldUpdateOperationsInput | string
    config?: JsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    progress?: FloatFieldUpdateOperationsInput | number
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    estimatedDuration?: NullableIntFieldUpdateOperationsInput | number | null
    totalTasks?: IntFieldUpdateOperationsInput | number
    completedTasks?: IntFieldUpdateOperationsInput | number
    failedTasks?: IntFieldUpdateOperationsInput | number
    totalCost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalTokens?: IntFieldUpdateOperationsInput | number
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AgentTaskCreateManySessionInput = {
    id?: string
    type: string
    priority?: number
    payload?: JsonNullValueInput | InputJsonValue
    dependencies?: AgentTaskCreatedependenciesInput | string[]
    assignedAgent?: string | null
    agentProvider?: string | null
    agentModel?: string | null
    status?: string
    progress?: number
    startTime?: Date | string | null
    endTime?: Date | string | null
    result?: NullableJsonNullValueInput | InputJsonValue
    error?: string | null
    tokensUsed?: number
    cost?: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AnalysisResultCreateManySessionInput = {
    id?: string
    type: string
    category: string
    severity: string
    title: string
    description: string
    file?: string | null
    line?: number | null
    column?: number | null
    codeSnippet?: string | null
    suggestion?: string | null
    ruleId?: string | null
    framework?: string | null
    language?: string | null
    confidence?: number
    impact?: string | null
    effort?: string | null
    fixable?: boolean
    fixSuggestion?: string | null
    data?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AgentTaskUpdateWithoutSessionInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    priority?: IntFieldUpdateOperationsInput | number
    payload?: JsonNullValueInput | InputJsonValue
    dependencies?: AgentTaskUpdatedependenciesInput | string[]
    assignedAgent?: NullableStringFieldUpdateOperationsInput | string | null
    agentProvider?: NullableStringFieldUpdateOperationsInput | string | null
    agentModel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    progress?: FloatFieldUpdateOperationsInput | number
    startTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    result?: NullableJsonNullValueInput | InputJsonValue
    error?: NullableStringFieldUpdateOperationsInput | string | null
    tokensUsed?: IntFieldUpdateOperationsInput | number
    cost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AgentTaskUncheckedUpdateWithoutSessionInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    priority?: IntFieldUpdateOperationsInput | number
    payload?: JsonNullValueInput | InputJsonValue
    dependencies?: AgentTaskUpdatedependenciesInput | string[]
    assignedAgent?: NullableStringFieldUpdateOperationsInput | string | null
    agentProvider?: NullableStringFieldUpdateOperationsInput | string | null
    agentModel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    progress?: FloatFieldUpdateOperationsInput | number
    startTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    result?: NullableJsonNullValueInput | InputJsonValue
    error?: NullableStringFieldUpdateOperationsInput | string | null
    tokensUsed?: IntFieldUpdateOperationsInput | number
    cost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AgentTaskUncheckedUpdateManyWithoutSessionInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    priority?: IntFieldUpdateOperationsInput | number
    payload?: JsonNullValueInput | InputJsonValue
    dependencies?: AgentTaskUpdatedependenciesInput | string[]
    assignedAgent?: NullableStringFieldUpdateOperationsInput | string | null
    agentProvider?: NullableStringFieldUpdateOperationsInput | string | null
    agentModel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    progress?: FloatFieldUpdateOperationsInput | number
    startTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    result?: NullableJsonNullValueInput | InputJsonValue
    error?: NullableStringFieldUpdateOperationsInput | string | null
    tokensUsed?: IntFieldUpdateOperationsInput | number
    cost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnalysisResultUpdateWithoutSessionInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    severity?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    file?: NullableStringFieldUpdateOperationsInput | string | null
    line?: NullableIntFieldUpdateOperationsInput | number | null
    column?: NullableIntFieldUpdateOperationsInput | number | null
    codeSnippet?: NullableStringFieldUpdateOperationsInput | string | null
    suggestion?: NullableStringFieldUpdateOperationsInput | string | null
    ruleId?: NullableStringFieldUpdateOperationsInput | string | null
    framework?: NullableStringFieldUpdateOperationsInput | string | null
    language?: NullableStringFieldUpdateOperationsInput | string | null
    confidence?: FloatFieldUpdateOperationsInput | number
    impact?: NullableStringFieldUpdateOperationsInput | string | null
    effort?: NullableStringFieldUpdateOperationsInput | string | null
    fixable?: BoolFieldUpdateOperationsInput | boolean
    fixSuggestion?: NullableStringFieldUpdateOperationsInput | string | null
    data?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnalysisResultUncheckedUpdateWithoutSessionInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    severity?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    file?: NullableStringFieldUpdateOperationsInput | string | null
    line?: NullableIntFieldUpdateOperationsInput | number | null
    column?: NullableIntFieldUpdateOperationsInput | number | null
    codeSnippet?: NullableStringFieldUpdateOperationsInput | string | null
    suggestion?: NullableStringFieldUpdateOperationsInput | string | null
    ruleId?: NullableStringFieldUpdateOperationsInput | string | null
    framework?: NullableStringFieldUpdateOperationsInput | string | null
    language?: NullableStringFieldUpdateOperationsInput | string | null
    confidence?: FloatFieldUpdateOperationsInput | number
    impact?: NullableStringFieldUpdateOperationsInput | string | null
    effort?: NullableStringFieldUpdateOperationsInput | string | null
    fixable?: BoolFieldUpdateOperationsInput | boolean
    fixSuggestion?: NullableStringFieldUpdateOperationsInput | string | null
    data?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnalysisResultUncheckedUpdateManyWithoutSessionInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    severity?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    file?: NullableStringFieldUpdateOperationsInput | string | null
    line?: NullableIntFieldUpdateOperationsInput | number | null
    column?: NullableIntFieldUpdateOperationsInput | number | null
    codeSnippet?: NullableStringFieldUpdateOperationsInput | string | null
    suggestion?: NullableStringFieldUpdateOperationsInput | string | null
    ruleId?: NullableStringFieldUpdateOperationsInput | string | null
    framework?: NullableStringFieldUpdateOperationsInput | string | null
    language?: NullableStringFieldUpdateOperationsInput | string | null
    confidence?: FloatFieldUpdateOperationsInput | number
    impact?: NullableStringFieldUpdateOperationsInput | string | null
    effort?: NullableStringFieldUpdateOperationsInput | string | null
    fixable?: BoolFieldUpdateOperationsInput | boolean
    fixSuggestion?: NullableStringFieldUpdateOperationsInput | string | null
    data?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}